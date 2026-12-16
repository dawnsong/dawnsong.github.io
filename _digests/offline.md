---
layout: page
title: 离线
description: play when my data runs out
img: assets/img/1.jpg
importance: 1
category: Big-data
related_publications: true
date: 2025-12-14
---

<!--todo: fix the citation and references in page/digest -->

<div class="row">
    <div class="col-sm mt-3 mt-md-0" id='cover4yiGongZi'>
        {% include figure.liquid loading="eager" path="assets/img/yiGongZi_suShi/意公子講蘇軾_001__蘇東坡式的自嘲：活著的意義，也許是那些渡過人生低谷時的經歷【意公子】-mJyZ8-o4gsg.jpg" title="yiGongZi_suShi" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Current playing episode.
</div>

{% details Manage local indexedDB cached MP3s %}

<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<link rel="stylesheet" href="https://cdn.datatables.net/2.3.5/css/dataTables.dataTables.css" />
<script src="https://cdn.datatables.net/2.0.7/js/dataTables.min.js"></script>
<script src="https://cdn.datatables.net/select/3.1.3/js/dataTables.select.js"></script>
<script src="https://cdn.datatables.net/select/3.1.3/js/select.dataTables.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.30.1/moment.min.js"></script>

<style>
  .offline-favorite-rating {
    display: inline-flex;
    gap: 1px;
    white-space: nowrap;
  }

  .offline-favorite-rating button {
    border: 0;
    background: transparent;
    color: #777;
    cursor: pointer;
    font-size: 1.2em;
    line-height: 1;
    padding: 0 1px;
  }

  .offline-favorite-rating button.is-favorite {
    color: #ff3b65;
  }

  .offline-favorite-rating button:focus-visible {
    outline: 2px solid #ff3b65;
    outline-offset: 1px;
  }

  #tbl4idb-select-page {
    cursor: pointer;
  }

  #divTbl4idb .dt-button.offline-action-button {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    border-radius: 6px;
    color: #fff;
    font-weight: 600;
    padding: 0.45rem 0.8rem;
    transition: background-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
  }

  #divTbl4idb .dt-button.offline-play-button {
    background: #2563eb;
    border-color: #2563eb;
  }

  #divTbl4idb .dt-button.offline-play-button:hover {
    background: #1d4ed8;
    border-color: #1d4ed8;
  }

  #divTbl4idb .dt-button.offline-refresh-button {
    background: #0f766e;
    border-color: #0f766e;
  }

  #divTbl4idb .dt-button.offline-refresh-button:hover {
    background: #115e59;
    border-color: #115e59;
  }

  #divTbl4idb .dt-button.offline-action-button:hover {
    color: #fff;
    box-shadow: 0 2px 6px rgb(0 0 0 / 20%);
    transform: translateY(-1px);
  }

  #divTbl4idb .dt-button.offline-action-button:focus-visible {
    outline: 2px solid #1d4ed8;
    outline-offset: 2px;
  }

  #divTbl4idb .dt-button.offline-remove-selected {
    background: #b42318;
    border-color: #b42318;
    color: #fff;
  }

  #divTbl4idb .dt-button.offline-remove-selected:hover {
    background: #8f1d14;
    border-color: #8f1d14;
    color: #fff;
  }
</style>

<div id="divTbl4idb">
<table id="tbl4idb" class="stripe row-border order-column" cellspacing="0" width="100%">
    <thead>
        <tr> <th><input id="tbl4idb-select-page" type="checkbox" aria-label="Select all rows on this page"></th>
          <th>artist</th>
          <th>name</th>
          <th>mimeType</th>
          <th>size</th>
          <th>timestamp</th>
          <th>fav</th>
        </tr>
    </thead>    
</table>
</div>
{% enddetails %}

<script defer>
function waitForElement(selector, callback) {
  const observer = new MutationObserver((mutations, obs) => {
    const element = document.querySelector(selector);
    if (element) {
      obs.disconnect(); // Stop observing once the element is found
      callback(element);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  }); // Observe changes in the entire body
}
// Example usage:
waitForElement('#xplayer', (divElement) => {
  console.log('xplayer exists:', divElement);  
  // Perform actions on divElement
});
// // Simulate dynamic element creation
// setTimeout(() => {
//   const newDiv = document.createElement('div');
//   newDiv.id = 'myDynamicDiv';
//   newDiv.textContent = 'This is a dynamically added div.';
//   document.body.appendChild(newDiv);
// }, 1500);
//------------------------------------------------------------------------------

async function idb2dataArray(idb, storeName){
  return new Promise((resolve, reject) => {
    const transaction = idb.transaction([storeName], "readonly");
    const objectStore = transaction.objectStore(storeName);
    const allRecords = [];
    objectStore.openCursor().onsuccess = (event) => {
      const cursor = event.target.result;
      if (cursor) {
        let oneRow=cursor.value;
        //get basename and remove ext, i.e., get the stem
        let stem=oneRow['fileName'].split('/').pop().replace(/\.[^/.]+$/, '');
        oneRow['artist']=stem.split('__')[0];
        oneRow['name']=stem.split('__')[1];
        oneRow['size']=formatAsByteString(oneRow['size']);
        allRecords.push(oneRow);
        cursor.continue();
      } else {
        // All records have been retrieved, now convert to JSON
        try {
          // const jsonString = JSON.stringify(allRecords, null, 2); // null, 2 for pretty printing
          // resolve(jsonString);
          resolve(allRecords);
        } catch (error) {
          reject(`Error converting allRecords to JSON: ${error}`);
        }
      }
    };
    transaction.onerror = (event) => {
      reject(`Transaction error: ${event.target.errorCode}`);
    }; 
  });
}

function updateCoverImg(rIdx){
  let srcSet=document.querySelector(".responsive-img-srcset") || document.querySelector('img[title="yiGongZi_suShi"]');//only need to change the responsive source set!        
  if(typeof xplayer === 'undefined' || !xplayer) return;
  let currentSong=xplayer.list.audios[rIdx];
  console.log(`updateCoverImg: ${JSON.stringify(currentSong)} / rIdx=${rIdx}`)
  if(srcSet && currentSong){
    const cover = currentSong.cover || currentSong.meta?.cover;
    if (typeof cover === 'string' && cover.trim() && cover !== 'undefined') {
      srcSet.srcset = cover;
    }
    let divCaption=document.querySelector("div.caption");
    divCaption.innerHTML   =`<p style='text-align: center;'>${currentSong.name}<br>${currentSong.artist}</p>`;
  }
}

async function addFavoriteStatus(records) {
  return new Promise((resolve, reject) => {
    const transaction = idb4songs.transaction([favoritesStoreName], "readonly");
    const request = transaction.objectStore(favoritesStoreName).openCursor();
    const favoriteByFileName = new Map();

    request.onsuccess = (event) => {
      const cursor = event.target.result;
      if (cursor) {
        favoriteByFileName.set(cursor.value.fileName, normalizeFavoriteRating(cursor.value.fav));
        cursor.continue();
        return;
      }

      records.forEach(record => {
        record.fav = normalizeFavoriteRating(favoriteByFileName.get(record.fileName));
      });
      resolve(records);
    };
    request.onerror = () => reject(request.error);
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error || new Error('Favorite lookup transaction aborted.'));
  });
}

const currentUrl = new URL(window.location.href);
const params = currentUrl.searchParams;
let cpPlaylist=params.get('playlist') ;
cpPlaylist=cpPlaylist !== null ? cpPlaylist : 'random';
console.log(cpPlaylist);
if(cpPlaylist=='random'){//no param has been passed yet to set the xPlayer
    params.set('playlist','offline');
    params.set('x','100');
    params.set('r','1');
    currentUrl.search = params.toString();
    console.log(currentUrl);
    window.location.href = currentUrl.toString();    
}else{
    console.log(params)
    setTimeout(async () => {
        if (typeof xplayer !== 'undefined' && xplayer) {
          xplayer.audio.addEventListener('play', async function(){
              updateCoverImg(xplayer.list.index);
          });
        }
        //list cached songs to the table
        if(typeof idb4songs !== 'undefined' && idb4songs!==null){
          if(typeof storeName === 'undefined')throw(`storeName cannot be found!!!`);
          let data4tbl=await addFavoriteStatus(await idb2dataArray(idb4songs, storeName));
          // console.log(data4tbl);  
          renderData2table(data4tbl);
        }
        //randomly init the cover image since the default expiring days is 7 in google storage
        rIdx=Math.floor(Math.random() * 39);
        updateCoverImg(rIdx);
    }, 3000); //allow time for XPlayer and IndexedDB to initialize
}

let dt=null, dt4desc=null;
const favoriteRatingsUpdating = new Set();
function normalizeFavoriteRating(value) {
  if (value === true) return 5;
  if (value === false || value == null) return null;
  const rating = Number(value);
  return Number.isInteger(rating) && rating >= 1 && rating <= 5 ? rating : null;
}

function saveFavoriteRating(fileName, rating) {
  return new Promise((resolve, reject) => {
    const transaction = idb4songs.transaction([favoritesStoreName], 'readwrite');
    const objectStore = transaction.objectStore(favoritesStoreName);
    const normalizedRating = normalizeFavoriteRating(rating);
    objectStore.put({
      [storeKey]: fileName,
      fav: normalizedRating,
      updatedAt: Date.now()
    });
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error || new Error('Favorite transaction aborted'));
  });
}

function rmKey(key) {
  return new Promise((resolve, reject) => {
    if (!idb4songs) {
      reject(new Error('Database not initialized.'));
      return;
    }
    // 1. Initiate a read-write transaction
    const transaction = idb4songs.transaction([storeName], 'readwrite');
    const store = transaction.objectStore(storeName);
    // 2. Request to delete the specific key
    const request = store.delete(key);
    request.onerror = (event) => {
      console.error('Error deleting key:', event.target.error);
      reject(event.target.error);
    };
    request.onsuccess = (event) => {
      console.log(`Key '${key}' deleted successfully.`);
      resolve();
    };
  });
}
function renderData2table(arr4tb){ 
  if(dt!==null) {dt.destroy();}//restore to simple html table, still kept in DOM
  // Initialise the DataTable
  dt=new DataTable('#tbl4idb', {
    columnDefs: [
      {
        orderable: false,
        render: function (data, type) {
          if (type === 'display') {
            return '<input type="checkbox" class="tbl4idb-row-select" aria-label="Select row">';
          }
          return '';
        },
        targets: 0,
        searchable: false
      }
    ],
    columns: [{ data: null }, { data: 'artist' },{ data: 'name' }, { data: 'mimeType' }, { data: 'size' }, 
      { data: 'timestamp', render: function (data, type, row) {
        if (type === 'display' || type === 'filter') {
            // Assuming 'data' is a timestamp in milliseconds
            // const date = new Date(data);//traditional JS way
            // const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
            // return date.toLocaleDateString('en-US', options); 
            return moment(data).format('YYYYMMDD HH:mm');
        }
        return data; // For sorting and other types, return original data
      }},
      { data: 'fav', render: function (data, type, row) {
        const rating = normalizeFavoriteRating(data);
        if (type === 'display') {
          const hearts = [1, 2, 3, 4, 5].map(value => {
            const label = rating === value ? `Remove ${value}-heart rating` : `Set ${value}-heart rating`;
            return `<button type="button" class="${value <= rating ? 'is-favorite' : ''}" data-rating="${value}" aria-label="${label}" title="${label}">${value <= rating ? '♥' : '♡'}</button>`;
          }).join('');
          return `<span class="offline-favorite-rating" data-file-name="${encodeURIComponent(row.fileName)}">${hearts}</span>`;
        }
        if (type === 'filter') return rating === null ? 'Unfavorited' : `${rating} heart${rating === 1 ? '' : 's'}`;
        return rating === null ? 0 : rating;
      }}],
    data: arr4tb,
    // layout: {
    //   topStart: { }
    // },
    order: [[6, 'desc']],
    // select: true
    select: {
        style: 'os',
        selector: 'td:first-child'
    }
  });
  dt.on('click', '.offline-favorite-rating button', async function(event) {
    event.preventDefault();
    event.stopPropagation();
    const button = event.currentTarget;
    const rating = Number(button.dataset.rating);
    const rowApi = dt.row(button.closest('tr'));
    const row = rowApi.data();
    if (!row) {
      console.error('Cannot update favorite rating because the table row is unavailable.');
      return;
    }
    if (favoriteRatingsUpdating.has(row.fileName)) return;
    const currentRating = normalizeFavoriteRating(row.fav);
    const nextRating = currentRating === rating ? null : rating;
    const ratingButtons = button.closest('.offline-favorite-rating').querySelectorAll('button');
    favoriteRatingsUpdating.add(row.fileName);
    ratingButtons.forEach(ratingButton => ratingButton.disabled = true);
    try {
      await saveFavoriteRating(row.fileName, nextRating);
      rowApi.data({ ...row, fav: nextRating }).draw('page');
    } catch (error) {
      console.error(`Failed to save favorite rating for ${row.fileName}:`, error);
      ratingButtons.forEach(ratingButton => ratingButton.disabled = false);
    } finally {
      favoriteRatingsUpdating.delete(row.fileName);
    }
  });
  const pageSelectCheckbox = document.querySelector('#tbl4idb-select-page');
  function updatePageSelectionControl() {
    if (!pageSelectCheckbox) return;
    const pageRows = dt.rows({ page: 'current' });
    let selectedCount = 0;
    let rowCount = 0;
    pageRows.nodes().each(function(row) {
      rowCount++;
      const rowApi = dt.row(row);
      const isSelected = rowApi.selected();
      const rowCheckbox = row.querySelector('.tbl4idb-row-select');
      if (rowCheckbox) rowCheckbox.checked = isSelected;
      if (isSelected) selectedCount++;
    });
    pageSelectCheckbox.checked = rowCount > 0 && selectedCount === rowCount;
    pageSelectCheckbox.indeterminate = selectedCount > 0 && selectedCount < rowCount;
  }

  pageSelectCheckbox.onchange = function() {
    const pageRows = dt.rows({ page: 'current' });
    if (pageSelectCheckbox.checked) pageRows.select();
    else pageRows.deselect();
  };

  dt.on('click', '.tbl4idb-row-select', function(event) {
    event.stopPropagation();
    const row = dt.row(event.currentTarget.closest('tr'));
    if (row.selected()) row.deselect();
    else row.select();
  });

  dt.on('draw select deselect', updatePageSelectionControl);
  updatePageSelectionControl();
  //make a `rm` btn to rm selected rows
  const btnRm = document.createElement('button');
  btnRm.textContent ="⚠ RM Selected ... ";
  btnRm.id='btnRm';
  btnRm.classList.add("dt-button", "offline-remove-selected");
  dtSearchParentDiv=document.querySelector("#divTbl4idb .dt-layout-cell.dt-end");
  dtSearchParentDiv.insertBefore(btnRm, dtSearchParentDiv.firstChild);
  
  btnRm.addEventListener('click', async () => {    
    var selectedRowsData = dt.rows({ selected: true }).data();
    // Iterate through the selected rows' data
    if (
      confirm(`Removing cached ${selectedRowsData.length} songs?`) &&
      confirm(`Confirm permanent deletion of ${selectedRowsData.length} selected songs?`)
    ) {
      selectedRowsData.each(async function(rowData) {
          console.log(rowData); // rowData will contain the data for each selected row        
          // if(await keyExists(rowData['fileName'])>0){
          await rmKey(rowData['fileName']);
          // }
      });
    }
    //reload the data
    let data4tbl=await addFavoriteStatus(await idb2dataArray(idb4songs, storeName));
    renderData2table(data4tbl);
  });  

  const btnPlaySelected= document.createElement('button');
  btnPlaySelected.innerHTML = '<span aria-hidden="true">▶</span> Play Selected';
  btnPlaySelected.setAttribute('aria-label', 'Play selected songs');
  btnPlaySelected.classList.add("dt-button", "offline-action-button", "offline-play-button");
  dtSearchParentDiv.insertBefore(btnPlaySelected, dtSearchParentDiv.firstChild);
  btnPlaySelected.addEventListener('click', async () => { 
    if (typeof xplayer === 'undefined' || !xplayer) {
      console.error('Cannot play selected offline songs because XPlayer is not initialized.');
      return;
    }
    xplayer.list.clear();
    var selectedRowsData = dt.rows({ selected: true }).data();    
    selectedRowsData.each(async function(rowData) {
      aBlob=await loadAudioBlob(rowData['fileName']); 
      if(aBlob != null )
      if('meta' in rowData)
        xplayer.list.add([{"name":rowData['name'], "artist":rowData['artist'], "url":URL.createObjectURL(aBlob.data), "cover":rowData['meta']["cover"]}]);
      else
        xplayer.list.add([{"name":rowData['name'], "artist":rowData['artist'], "url":URL.createObjectURL(aBlob.data)}]);
    });    
  });

  const btnRefresh = document.createElement('button');
  btnRefresh.innerHTML = '<span aria-hidden="true">↻</span> Refresh';
  btnRefresh.setAttribute('aria-label', 'Refresh cached songs');
  btnRefresh.classList.add("dt-button", "offline-action-button", "offline-refresh-button");
  dtSearchParentDiv.insertBefore(btnRefresh, btnRm);
  btnRefresh.addEventListener('click', async () => {
    const data4tbl = await addFavoriteStatus(await idb2dataArray(idb4songs, storeName));
    renderData2table(data4tbl);
  });
}

async function renderSuShi(){
  let data4suShi=await json2array('/hifini/yiGongZi/suShi-desc.json');
  console.log(data4suShi);
  let dt4desc=new DataTable('#tbl4desc', {
    columnDefs: [
        {//checkbox for the 1st select col
            orderable: false,
            render: DataTable.render.select(),
            targets: 0,
            searchable: false            
        }
    ],
    columns: [{data:0}, { data: 'index' },{ data: 'desc' }],
    order: [[1, 'asc']],
    data: data4suShi,    
    // select: true
    select: {
        style: 'os',
        selector: 'td:first-child'
    }
  });
}
// setTimeout(async () => { await renderSuShi(); }, 5000);

</script>>
