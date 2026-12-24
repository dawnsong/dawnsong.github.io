---
layout: page
title: 春联
description: 春节门上的对联传统与名联
importance: 1
category: 中国
date: 2026-12-24
---

春联是春节期间张贴在门上的对句，常配横批。上下联通常字数相等、词性相对，以工整的对仗表达辞旧迎新、祈福纳祥的愿望。传统张贴方式通常是面对门时上联在右、下联在左。

春联的前身常与桃符联系起来。王安石《元日》写道：“千门万户曈曈日，总把新桃换旧符”，记录了新年更换桃符的习俗。五代后蜀孟昶题写桃符的“新年纳余庆，嘉节号长春”，则常被视为现存史料中最早的春联之一。春节本身还包含团聚、祝福和社区庆祝等丰富习俗，已列入联合国教科文组织人类非物质文化遗产代表作名录[^unesco].

## 自制春联

填写上联、下联和可选的横批，点击“生成预览”。每联最多 12 字，横批最多 8 字。预览中面对门时上联在右、下联在左；建议上下联字数相同。

<style>
  .chunlian-maker {
    margin: 1.5rem 0 2rem;
  }

  .chunlian-maker form {
    display: grid;
    gap: 0.75rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
    align-items: end;
  }

  .chunlian-maker label {
    display: grid;
    gap: 0.25rem;
    font-weight: 600;
  }

  .chunlian-maker input {
    border: 1px solid #999;
    border-radius: 0.25rem;
    font: inherit;
    font-weight: 400;
    padding: 0.45rem 0.6rem;
    width: 100%;
  }

  .chunlian-maker select {
    border: 1px solid #999;
    border-radius: 0.25rem;
    font: inherit;
    font-weight: 400;
    padding: 0.45rem 0.6rem;
    width: 100%;
  }

  .chunlian-maker button {
    background: #a51d24;
    border: 1px solid #741117;
    border-radius: 0.25rem;
    color: #fff3cc;
    cursor: pointer;
    font: inherit;
    font-weight: 600;
    padding: 0.5rem 0.85rem;
  }

  .chunlian-maker button:focus-visible,
  .chunlian-maker input:focus-visible,
  .chunlian-maker select:focus-visible {
    outline: 2px solid #bd8b28;
    outline-offset: 2px;
  }

  .chunlian-maker-status {
    min-height: 1.5em;
  }

  .chunlian-door-preview {
    display: grid;
    gap: 0.5rem;
    grid-template-columns: minmax(3.25rem, 0.8fr) minmax(7rem, 2fr) minmax(3.25rem, 0.8fr);
    grid-template-rows: auto minmax(19rem, auto);
    margin: 1rem auto 0;
    max-width: 32rem;
    padding: 0.75rem;
  }

  .chunlian-plaque,
  .chunlian-banner {
    align-items: center;
    background: linear-gradient(110deg, #a71920, #c82b2b 48%, #9d171e);
    border: 2px solid #e1b34d;
    box-shadow: 0 2px 6px #0005, inset 0 0 0 2px #a77a31;
    color: #ffe7a0;
    display: flex;
    justify-content: center;
    text-shadow: 0 1px 2px #64200b;
  }

  .chunlian-door-preview[data-font="kaiti"] {
    font-family: KaiTi, STKaiti, "Kaiti SC", "Noto Serif CJK SC", serif;
  }

  .chunlian-door-preview[data-font="songti"] {
    font-family: SimSun, "Songti SC", "Noto Serif CJK SC", serif;
  }

  .chunlian-door-preview[data-font="heiti"] {
    font-family: SimHei, "Heiti SC", "Noto Sans CJK SC", sans-serif;
  }

  .chunlian-door-preview[data-font="fangsong"] {
    font-family: FangSong, "FangSong_GB2312", "FangSong SC", "Noto Serif CJK SC", serif;
  }

  .chunlian-door-preview[data-font="sans"] {
    font-family: "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif;
  }

  .chunlian-plaque {
    font-size: clamp(1.1rem, 4vw, 1.6rem);
    grid-column: 2;
    grid-row: 1;
    min-height: 2.5rem;
    padding: 0.25rem 0.5rem;
    text-align: center;
  }

  .chunlian-plaque[hidden] {
    display: none;
  }

  .chunlian-banner {
    font-size: clamp(1.1rem, 4vw, 1.65rem);
    grid-row: 2;
    min-height: 19rem;
    padding: 0.75rem 0.25rem;
    writing-mode: vertical-rl;
    text-orientation: upright;
    white-space: nowrap;
  }

  .chunlian-lower {
    grid-column: 1;
  }

  .chunlian-upper {
    grid-column: 3;
  }

  .chunlian-door {
    background:
      radial-gradient(circle at 79% 51%, #f3cf72 0 0.35rem, #8b5a24 0.4rem 0.55rem, transparent 0.6rem),
      repeating-linear-gradient(0deg, transparent 0 5.2rem, #3e261c 5.25rem 5.5rem),
      linear-gradient(90deg, #623b22, #88542d 18%, #704323 50%, #86532d 82%, #56331e);
    border: 0.65rem solid #4a2d1d;
    box-shadow: inset 0 0 0 0.25rem #b27b3a, 0 4px 8px #0005;
    grid-column: 2;
    grid-row: 2;
    min-height: 19rem;
    position: relative;
  }

  @media (max-width: 480px) {
    .chunlian-door-preview {
      gap: 0.3rem;
      grid-template-columns: minmax(2.7rem, 0.8fr) minmax(4.5rem, 2fr) minmax(2.7rem, 0.8fr);
      padding: 0.25rem;
    }

    .chunlian-banner {
      font-size: clamp(1rem, 5vw, 1.35rem);
      padding-inline: 0.1rem;
    }
  }
</style>

<section class="chunlian-maker" aria-label="春联生成器">
  <form id="chunlian-form">
    <label for="chunlian-upper-input">
      上联（贴在门右侧）
      <input id="chunlian-upper-input" name="upper" type="text" maxlength="12" value="春回大地千山秀" required>
    </label>
    <label for="chunlian-lower-input">
      下联（贴在门左侧）
      <input id="chunlian-lower-input" name="lower" type="text" maxlength="12" value="福降人间万户欢" required>
    </label>
    <label for="chunlian-plaque-input">
      横批（选填）
      <input id="chunlian-plaque-input" name="plaque" type="text" maxlength="8" value="万象更新">
    </label>
    <label for="chunlian-font-input">
      预览字体（按本机可用字体显示）
      <select id="chunlian-font-input" name="font">
        <option value="kaiti">楷体</option>
        <option value="songti">宋体</option>
        <option value="heiti">黑体</option>
        <option value="fangsong">仿宋</option>
        <option value="sans">微软雅黑／无衬线</option>
      </select>
    </label>
    <button type="submit">生成预览</button>
  </form>
  <p id="chunlian-status" class="chunlian-maker-status" role="status" aria-live="polite"></p>
  <div class="chunlian-door-preview" data-font="kaiti" aria-label="春联贴在门上的效果预览">
    <div id="chunlian-plaque-preview" class="chunlian-plaque" aria-label="横批">万象更新</div>
    <div id="chunlian-lower-preview" class="chunlian-banner chunlian-lower" aria-label="下联">福降人间万户欢</div>
    <div class="chunlian-door" aria-hidden="true"></div>
    <div id="chunlian-upper-preview" class="chunlian-banner chunlian-upper" aria-label="上联">春回大地千山秀</div>
  </div>
</section>

<script>
  const chunlianFontInput = document.getElementById('chunlian-font-input');
  const chunlianDoorPreview = document.querySelector('.chunlian-door-preview');
  const chunlianFontChoices = new Set(['kaiti', 'songti', 'heiti', 'fangsong', 'sans']);
  function updateChunlianPreviewFont() {
    if (chunlianFontChoices.has(chunlianFontInput.value)) {
      chunlianDoorPreview.dataset.font = chunlianFontInput.value;
    }
  }

  chunlianFontInput.addEventListener('change', updateChunlianPreviewFont);
  document.getElementById('chunlian-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const upper = document.getElementById('chunlian-upper-input').value.trim();
    const lower = document.getElementById('chunlian-lower-input').value.trim();
    const plaque = document.getElementById('chunlian-plaque-input').value.trim();
    const upperPreview = document.getElementById('chunlian-upper-preview');
    const lowerPreview = document.getElementById('chunlian-lower-preview');
    const plaquePreview = document.getElementById('chunlian-plaque-preview');
    const status = document.getElementById('chunlian-status');

    if (!upper || !lower) {
      status.textContent = '请填写上联和下联。';
      return;
    }

    upperPreview.textContent = upper;
    lowerPreview.textContent = lower;
    plaquePreview.textContent = plaque;
    plaquePreview.hidden = !plaque;
    updateChunlianPreviewFont();

    const upperLength = Array.from(upper).length;
    const lowerLength = Array.from(lower).length;
    status.textContent = upperLength === lowerLength
      ? `已生成：上下联各 ${upperLength} 字。`
      : `已生成预览；上下联字数不同（上联 ${upperLength} 字，下联 ${lowerLength} 字）。`;
  });
</script>

## 名联举例

### 五代后蜀·孟昶

> 新年纳余庆  
> 嘉节号长春

这副题在桃符上的联语见于《蜀梼杌》记载[^shutaowu]。“余庆”指延续而来的福泽，“长春”既点出节令，也寄托长久吉祥的祝愿。

### 民间常见吉语（作者无考）

> 天增岁月人增寿  
> 春满乾坤福满门

上联把岁月增长与添寿相连，下联以“春满”“福满”层层铺开，表达对家人安康、家宅有福的祝愿。这是流传广泛的节庆联语，未见可靠的个人作者归属。

### 常见新年联语（作者无考）

> 一元复始  
> 万象更新

“一元复始”说新的一年重新开始，“万象更新”写万事万物焕然一新。简短有力，常用于春节门联或新年贺语；此联语也没有可靠的个人作者归属。

### 和顺一门有百福，平安二字值千金（民间常见）

> 和顺一门有百福  
> 平安二字值千金

把“和顺”与“平安”放在祝福的中心：家人和睦、生活安稳，比财富更值得珍惜。

### 春回大地千山秀，日照神州百业兴（民间常见）

> 春回大地千山秀  
> 日照神州百业兴

上联描绘春回山河的景象，下联由自然景色转向社会生活，寄托万物兴盛、事业向好的愿望。

### 爆竹声中辞旧岁，梅花香里报新春（民间常见）

> 爆竹声中辞旧岁  
> 梅花香里报新春

以爆竹和梅花这两种年节意象，一动一静地写出送别旧岁、迎接新春的气氛。

### 春风送暖千家乐，旭日融和万户新（民间常见）

> 春风送暖千家乐  
> 旭日融和万户新

“千家”“万户”相对，把春日暖意延伸到家家户户，表达对新年安乐、生活更新的祝愿。

### 门迎百福福星照，户纳千祥祥云开（民间常见）

> 门迎百福福星照  
> 户纳千祥祥云开

“迎”与“纳”把门户写成迎接吉祥的入口；“百福”“千祥”用成双的数字表达多福多喜。

### 一帆风顺年年好，万事如意步步高（民间常见）

> 一帆风顺年年好  
> 万事如意步步高

上联祝愿岁岁顺遂，下联祝愿事事进步。用语直白、节奏明快，适合表达对家庭与事业的祝福。

### 绿竹别其三分景，红梅正报万家春（民间常见）

> 绿竹别其三分景  
> 红梅正报万家春

以绿竹、红梅写庭院景致，并借梅花报春点明节令；“三分景”与“万家春”形成由小院到人间的铺展。

### 更多贺岁春联（民间常见，作者多无考）

以下联语在节庆中广泛使用，各地常有不同写法。

#### 国泰民安逢盛世，风调雨顺颂华年

> 国泰民安逢盛世  
> 风调雨顺颂华年

把国家安定、百姓安居与风调雨顺并举，寄托对太平丰年的祝愿。

#### 春临大地百花艳，节至人间万象新

> 春临大地百花艳  
> 节至人间万象新

以百花盛开写春回大地，再用“万象新”概括辞旧迎新的气象。

#### 五湖四海皆春色，万水千山尽朝晖

> 五湖四海皆春色  
> 万水千山尽朝晖

借山河景象铺展春意，表达春光普照、处处欣欣向荣的愿景。

#### 春风得意财源广，和气致祥家业兴

> 春风得意财源广  
> 和气致祥家业兴

上联祝事业顺遂、财源广进，下联强调和睦带来吉祥与兴旺。

#### 瑞雪纷飞丰稔岁，香梅吐艳吉祥年

> 瑞雪纷飞丰稔岁  
> 香梅吐艳吉祥年

以瑞雪、梅花点出冬春交替的节令意象，并祝愿新年五谷丰登、吉祥顺遂。

#### 春雨丝丝润万物，红梅点点绣千山

> 春雨丝丝润万物  
> 红梅点点绣千山

用细雨滋养万物、红梅点缀山野描绘春景，画面由近及远。

#### 东风送暖家家暖，瑞雪迎春处处春

> 东风送暖家家暖  
> 瑞雪迎春处处春

“家家”与“处处”把自然的暖意扩展到人间，写出普天同庆的节日气氛。

#### 迎新春江山锦绣，辞旧岁事泰辉煌

> 迎新春江山锦绣  
> 辞旧岁事泰辉煌

上联迎接新春的山河新景，下联回望旧岁、祝愿生活安泰兴盛。

#### 春满人间百花吐艳，福临小院四季常安

> 春满人间百花吐艳  
> 福临小院四季常安

以“春满”对“福临”，既描写春日花开，也祝愿一家四季平安。

#### 门庭多福春常在，家宅安康喜事多

> 门庭多福春常在  
> 家宅安康喜事多

以门庭、家宅为落点，祝愿福气常伴、家人安康、喜事连连。

### 祝愿健康长寿的春联

以下多为民间常见贺语，作者通常无考。

#### 福如东海长流水，寿比南山不老松

> 福如东海长流水  
> 寿比南山不老松

以东海之广、南山之稳寄托福泽绵长、健康长寿的祝愿。

#### 松鹤延年春永驻，芝兰满室福常临

> 松鹤延年春永驻  
> 芝兰满室福常临

松、鹤常用来象征长寿，芝兰则寓意美好品德与祥瑞，合起来祝愿身心安泰、家中常有福气。

#### 身强体健精神爽，心宽气和岁月安

> 身强体健精神爽  
> 心宽气和岁月安

上联祝身体康健、精神充沛，下联祝心境平和、生活安宁。

#### 春风送暖身心健，瑞气盈门福寿长

> 春风送暖身心健  
> 瑞气盈门福寿长

把春日暖意与身心健康相连，再以“福寿长”表达对长久安康的祝愿。

#### 笑口常开身健朗，欢声常伴福绵长

> 笑口常开身健朗  
> 欢声常伴福绵长

以开朗乐观的生活状态祝愿身体健朗，也祝家庭和乐、福气长久。

#### 老少平安添百福，家门康泰纳千祥

> 老少平安添百福  
> 家门康泰纳千祥

祝愿全家老少平安康泰，并以“百福”“千祥”表达多重祝福。

#### 一家和睦常康乐，四季平安永吉祥

> 一家和睦常康乐  
> 四季平安永吉祥

把家人和睦与身心安乐并提，祝愿一年四季平安顺遂。

#### 身体康健如松柏，精神矍铄似春光

> 身体康健如松柏  
> 精神矍铄似春光

以常青松柏比喻健康长久，以明亮春光描绘精神焕发的样子。

#### 康健无忧添百福，平安有喜享天伦

> 康健无忧添百福  
> 平安有喜享天伦

祝愿身体无恙、生活平安，也寄托与家人共享天伦之乐的心愿。

#### 益寿延年人健朗，心宽气顺岁安康

> 益寿延年人健朗  
> 心宽气顺岁安康

上联祝愿长寿健朗，下联祝心境舒畅、年岁安康。

## 参考资料

- [王安石《元日》](https://www.gushiwen.cn/shiwenv_45c396367f59.aspx)：诗中“总把新桃换旧符”写新年更换桃符的习俗。

[^unesco]: 联合国教科文组织，[“Spring Festival: social practices of the Chinese people in celebration of traditional New Year”](https://ich.unesco.org/en/RL/spring-festival-social-practices-of-the-chinese-people-in-celebration-of-traditional-new-year-02126)。
[^shutaowu]: 张唐英《蜀梼杌》卷下，[维基文库文本](https://zh.wikisource.org/wiki/%E8%9C%80%E6%A2%BC%E6%A2%8C/%E5%8D%B7%E4%B8%8B)。
