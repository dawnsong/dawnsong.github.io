function normalizeFavoriteRating(value) {
  if (value === true) return 5;
  if (value === false || value == null) return null;
  const rating = Number(value);
  return Number.isInteger(rating) && rating >= 1 && rating <= 5 ? rating : null;
}

function parseJsonResponses(text) {
  try {
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    const responses = [];
    let start = -1;
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let index = 0; index < text.length; index++) {
      const character = text[index];
      if (inString) {
        if (escaped) escaped = false;
        else if (character === "\\") escaped = true;
        else if (character === '"') inString = false;
        continue;
      }
      if (character === '"') inString = true;
      else if (character === "{") {
        if (depth === 0) start = index;
        depth++;
      } else if (character === "}" && --depth === 0 && start !== -1) {
        responses.push(JSON.parse(text.slice(start, index + 1)));
        start = -1;
      }
    }
    if (!responses.length || depth !== 0)
      throw new Error("Invalid Firebase favorites response.");
    return responses;
  }
}

async function requestJson(url, idToken, body) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${idToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const maxResponseBytes = 64 * 1024;
    const reader = response.body && response.body.getReader();
    let responseText = "";
    if (reader) {
      const decoder = new TextDecoder();
      let responseBytes = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        responseBytes += value.byteLength;
        if (responseBytes > maxResponseBytes) {
          await reader.cancel();
          throw new Error("Firebase favorites response exceeded 64 KiB.");
        }
        responseText += decoder.decode(value, { stream: true });
      }
      responseText += decoder.decode();
    } else {
      const responseBuffer = await response.arrayBuffer();
      if (responseBuffer.byteLength > maxResponseBytes) {
        throw new Error("Firebase favorites response exceeded 64 KiB.");
      }
      responseText = new TextDecoder().decode(responseBuffer);
    }

    if (!response.ok) {
      throw new Error(
        `Firebase favorites request failed (${
          response.status
        }): ${responseText.slice(0, 1000)}`
      );
    }
    return responseText;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Firebase favorites request timed out.");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function syncFavorites({
  projectId,
  userId,
  idToken,
  profile,
  localRecords,
}) {
  const startedAt = performance.now();
  if (
    !profile ||
    profile.uid !== userId ||
    typeof profile.displayName !== "string" ||
    typeof profile.email !== "string" ||
    !Number.isFinite(Number(profile.updatedAt))
  ) {
    throw new Error("Invalid Firebase user profile in sync request.");
  }
  if (!Array.isArray(localRecords) || localRecords.length > 10) {
    throw new Error("A favorites sync must contain no more than 10 songs.");
  }
  const records = localRecords.filter(
    (record) =>
      record &&
      typeof record.key === "string" &&
      record.key.length > 0 &&
      (record.fav == null ||
        typeof record.fav === "boolean" ||
        (typeof record.fav === "number" &&
          Number.isInteger(record.fav) &&
          record.fav >= 1 &&
          record.fav <= 5)) &&
      Number.isFinite(Number(record.updatedAt))
  );
  if (records.length !== localRecords.length)
    throw new Error("Invalid favorite record in sync request.");
  console.warn("[favorite-worker] sync-started", { songCount: records.length });
  const database = `projects/${encodeURIComponent(
    projectId
  )}/databases/(default)/documents`;
  const userDocument = `${database}/users/${encodeURIComponent(userId)}`;
  const collection = `${database}/users/${encodeURIComponent(
    userId
  )}/favorites`;
  const documentIds = await Promise.all(
    records.map(async (record) => {
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(record.key)
      );
      return Array.from(new Uint8Array(digest), (byte) =>
        byte.toString(16).padStart(2, "0")
      ).join("");
    })
  );
  console.warn("[favorite-worker] document-ids-ready", {
    elapsedMs: Math.round(performance.now() - startedAt),
    count: documentIds.length,
  });
  let responseText = "";
  if (documentIds.length) {
    responseText = await requestJson(
      `https://firestore.googleapis.com/v1/${database}:batchGet`,
      idToken,
      { documents: documentIds.map((id) => `${collection}/${id}`) }
    );
    console.warn("[favorite-worker] remote-read-completed", {
      elapsedMs: Math.round(performance.now() - startedAt),
      responseBytes: new TextEncoder().encode(responseText).length,
    });
  }
  const remoteByDocumentId = new Map();
  (responseText ? parseJsonResponses(responseText) : []).forEach((response) => {
    if (!response.found) return;
    const documentId = response.found.name.split("/").pop();
    const fields = response.found.fields || {};
    remoteByDocumentId.set(documentId, {
      key: fields.key && fields.key.stringValue,
      fav:
        fields.fav && fields.fav.booleanValue !== undefined
          ? normalizeFavoriteRating(fields.fav.booleanValue)
          : fields.fav && fields.fav.integerValue !== undefined
            ? normalizeFavoriteRating(fields.fav.integerValue)
            : null,
      updatedAt:
        Number(
          fields.updatedAt &&
            (fields.updatedAt.integerValue || fields.updatedAt.doubleValue)
        ) || 0,
    });
  });

  const remoteUpdates = [];
  const writes = [];
  records.forEach((local, index) => {
    const documentId = documentIds[index];
    const remote = remoteByDocumentId.get(documentId);
    if (remote && remote.key === local.key) {
      if (remote.updatedAt >= Number(local.updatedAt))
        remoteUpdates.push(remote);
      else if (local.exists) writes.push({ local, documentId });
    } else if (local.exists) {
      writes.push({ local, documentId });
    }
  });

  const profileWrite = {
    update: {
      name: userDocument,
      fields: {
        uid: { stringValue: profile.uid },
        displayName: { stringValue: profile.displayName },
        email: { stringValue: profile.email },
        updatedAt: {
          integerValue: String(Math.trunc(Number(profile.updatedAt))),
        },
      },
    },
    updateMask: {
      fieldPaths: ["uid", "displayName", "email", "updatedAt"],
    },
  };
  if (writes.length || profile) {
    console.warn("[favorite-worker] remote-write-started", {
      favoriteCount: writes.length,
      profile: true,
    });
    await requestJson(
      `https://firestore.googleapis.com/v1/${database}:commit`,
      idToken,
      {
        writes: [
          ...writes.map(({ local, documentId }) => ({
            update: {
              name: `${collection}/${documentId}`,
              fields: {
                key: { stringValue: local.key },
                fav:
                  normalizeFavoriteRating(local.fav) === null
                    ? { nullValue: null }
                    : {
                        integerValue: String(
                          normalizeFavoriteRating(local.fav)
                        ),
                      },
                updatedAt: {
                  integerValue: String(Math.trunc(Number(local.updatedAt))),
                },
              },
            },
          })),
          profileWrite,
        ],
      }
    );
    console.warn("[favorite-worker] remote-write-completed", {
      elapsedMs: Math.round(performance.now() - startedAt),
      favoriteCount: writes.length,
      profile: true,
    });
  }
  console.warn("[favorite-worker] sync-completed", {
    elapsedMs: Math.round(performance.now() - startedAt),
    downloadedCount: remoteByDocumentId.size,
    uploadedCount: writes.length,
    remoteUpdateCount: remoteUpdates.length,
  });
  return {
    downloadedCount: remoteByDocumentId.size,
    uploadedCount: writes.length,
    remoteUpdates,
  };
}

self.addEventListener("message", async (event) => {
  const { id, type, ...request } = event.data || {};
  if (type !== "sync") return;
  console.warn(`[favorite-worker:${id}] request-received`);
  try {
    const result = await syncFavorites(request);
    self.postMessage({ id, result });
  } catch (error) {
    console.error(`[favorite-worker:${id}] request-failed`, {
      message: error.message || String(error),
    });
    self.postMessage({ id, error: error.message || String(error) });
  }
});
