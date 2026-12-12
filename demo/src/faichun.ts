import { lightDismiss, quantity, sliderFill, tabs } from 'inkpaperui-utils';

/* 寫揮春: a brush on red paper. Three stacked canvases: the paper (red with gold flecks), the
   guide (米 grid and a faint phrase to trace) and the ink. Only paper and ink are saved. */

type Locale = 'en' | 'zh-Hant' | 'zh-Hans';
type Format = 'strip' | 'diamond' | 'banner' | 'hundred' | 'card';
type Hand = 'italic' | 'blackletter';
type InkName = 'black' | 'gold';

interface Phrase {
  hant: string;
  hans: string;
  en: string;
}

const PHRASES: Record<Format, Phrase[]> = {
  strip: [
    { hant: '恭喜發財', hans: '恭喜发财', en: 'May you prosper' },
    { hant: '新年快樂', hans: '新年快乐', en: 'Happy New Year' },
    { hant: '萬事如意', hans: '万事如意', en: 'May all go as you wish' },
    { hant: '身體健康', hans: '身体健康', en: 'Good health' },
    { hant: '龍馬精神', hans: '龙马精神', en: 'Spirit of the dragon horse' },
    { hant: '學業進步', hans: '学业进步', en: 'Do well at school' },
    { hant: '年年有餘', hans: '年年有余', en: 'Plenty every year' },
    { hant: '出入平安', hans: '出入平安', en: 'Safe coming and going' },
  ],
  diamond: [
    { hant: '福', hans: '福', en: 'Good fortune' },
    { hant: '春', hans: '春', en: 'Spring' },
    { hant: '吉', hans: '吉', en: 'Luck' },
    { hant: '財', hans: '财', en: 'Wealth' },
    { hant: '喜', hans: '喜', en: 'Joy' },
  ],
  // 西洋書法: the English line is what you write; the Chinese is its meaning in the menu.
  card: [
    { hant: '新年快樂', hans: '新年快乐', en: 'Happy New Year' },
    { hant: '好運', hans: '好运', en: 'Good Fortune' },
    { hant: '興旺', hans: '兴旺', en: 'Prosperity' },
    { hant: '健康快樂', hans: '健康快乐', en: 'Health & Joy' },
    { hant: '平安', hans: '平安', en: 'Peace' },
    { hant: '春', hans: '春', en: 'Spring' },
  ],
  hundred: [
    { hant: '福', hans: '福', en: 'A hundred fortunes' },
    { hant: '壽', hans: '寿', en: 'A hundred long lives' },
    { hant: '春', hans: '春', en: 'A hundred springs' },
  ],
  banner: [
    { hant: '吉祥如意', hans: '吉祥如意', en: 'Luck as you wish' },
    { hant: '新春大吉', hans: '新春大吉', en: 'Great luck this spring' },
    { hant: '五福臨門', hans: '五福临门', en: 'Five blessings at the door' },
    { hant: '花開富貴', hans: '花开富贵', en: 'Flowers bloom, riches come' },
  ],
};

const TEXT: Record<Locale, Record<string, string>> = {
  en: {
    back: '← inkpaperUI',
    title: 'Write a 揮春',
    intro: 'Pick a phrase, then write over the faint guide with the brush. Press harder or move slower for a thicker line; flick fast and the brush runs dry.',
    tools: 'Brush and paper',
    format: 'Paper',
    formatStrip: 'Strip',
    formatDiamond: 'Diamond',
    formatBanner: 'Banner',
    formatHundred: '100 福',
    formatCard: 'Calligraphy',
    hand: 'Hand',
    handItalic: 'Italic',
    handBlackletter: 'Blackletter',
    ownWordsHintCard: 'Up to 24 letters',
    printSummaryCard: '{perPage} per page · {pages} pages of A4 · x-height about {cm} cm',
    printSummaryCardOne: '{perPage} per page · 1 page of A4 · x-height about {cm} cm',
    phrase: 'Phrase',
    ownWords: 'Or your own words',
    ownWordsHint: 'Up to 4 characters',
    ownWordsHintOne: 'One character',
    ink: 'Ink',
    inkBlack: 'Black ink',
    inkGold: 'Gold',
    size: 'Brush size',
    guide: 'Show the guide',
    grid: 'Show the 米 grid',
    gridCard: 'Show the guide lines',
    undo: 'Undo',
    clear: 'New sheet',
    save: 'Save picture',
    export: 'Export',
    saveInk: 'Ink only',
    print: 'Print',
    share: 'Share',
    exportHint: 'Ink only has a clear background, for printing on your own red paper.',
    printA4: 'Print on A4 to write by hand',
    printIntro: 'Print copies with the guide on them, then write on them with a real brush or pen.',
    copies: 'Copies',
    fewer: 'Fewer',
    more: 'More',
    printPaper: 'Background',
    paperRed: 'Print the red',
    paperPlain: 'No background',
    includeInk: 'Include what I wrote',
    printNotes: 'No background saves ink: put red paper in the printer. The guide and grid follow the switches beside the sheet.',
    printGo: 'Print on A4',
    printSummary: '{perPage} per page · {pages} pages of A4 · characters about {cm} cm',
    printSummaryOne: '{perPage} per page · 1 page of A4 · characters about {cm} cm',
    sheet: 'Red paper',
    canvasLabel: 'Red paper to write on',
    clearTitle: 'Start a new sheet?',
    clearBody: 'What you wrote on this one goes away.',
    keep: 'Keep writing',
    clearYes: 'New sheet',
    footer: 'Made with inkpaperUI. Nothing you write leaves your browser.',
    saved: 'Saved. Print it, or send it to family.',
    resized: 'The paper changed size, so this is a new sheet.',
    nothing: 'Write something first.',
  },
  'zh-Hant': {
    back: '← inkpaperUI',
    title: '寫揮春',
    intro: '揀一句吉祥話，跟住淡淡嘅字樣用毛筆寫。落力啲或者寫慢啲，筆畫就粗；一下撇得快，筆就會乾，寫出飛白。',
    tools: '筆同紙',
    format: '紙',
    formatStrip: '直條',
    formatDiamond: '斗方',
    formatBanner: '橫批',
    formatHundred: '百福圖',
    formatCard: '西洋書法',
    hand: '字體',
    handItalic: '意大利體',
    handBlackletter: '哥德體',
    ownWordsHintCard: '最多 24 個英文字母',
    printSummaryCard: '每版 {perPage} 張 · 共 {pages} 版 A4 · 小寫字母高大約 {cm} 厘米',
    printSummaryCardOne: '每版 {perPage} 張 · 共 1 版 A4 · 小寫字母高大約 {cm} 厘米',
    phrase: '吉祥話',
    ownWords: '或者自己寫',
    ownWordsHint: '最多四個字',
    ownWordsHintOne: '一個字',
    ink: '墨',
    inkBlack: '黑墨',
    inkGold: '金墨',
    size: '筆嘅大細',
    guide: '顯示字樣',
    grid: '顯示米字格',
    gridCard: '顯示橫線',
    undo: '還原',
    clear: '換過張紙',
    save: '儲存圖片',
    export: '匯出',
    saveInk: '淨係墨',
    print: '打印',
    share: '分享',
    exportHint: '「淨係墨」冇背景，可以印落你自己嘅紅紙度。',
    printA4: '印 A4 親手寫',
    printIntro: '印幾份有字樣嘅紙，再用真毛筆或者鋼筆喺上面寫。',
    copies: '份數',
    fewer: '少啲',
    more: '多啲',
    printPaper: '底色',
    paperRed: '印埋紅色',
    paperPlain: '唔印底色',
    includeInk: '連埋我寫咗嘅字',
    printNotes: '唔印底色可以慳墨：將紅紙放入打印機。字樣同米字格跟紙旁邊嘅開關。',
    printGo: '印 A4',
    printSummary: '每版 {perPage} 張 · 共 {pages} 版 A4 · 每個字大約 {cm} 厘米',
    printSummaryOne: '每版 {perPage} 張 · 共 1 版 A4 · 每個字大約 {cm} 厘米',
    sheet: '紅紙',
    canvasLabel: '寫揮春嘅紅紙',
    clearTitle: '換過張新紙？',
    clearBody: '呢張紙寫咗嘅嘢會冇咗。',
    keep: '繼續寫',
    clearYes: '換過張紙',
    footer: '用 inkpaperUI 整。你寫嘅嘢唔會離開你部機。',
    saved: '儲存咗。可以打印出嚟，或者傳俾屋企人。',
    resized: '紙嘅大細變咗，所以換咗張新紙。',
    nothing: '寫咗先啦。',
  },
  'zh-Hans': {
    back: '← inkpaperUI',
    title: '写挥春',
    intro: '选一句吉祥话，照着淡淡的字样用毛笔写。用力一点或写慢一点，笔画就粗；一下撇得快，笔会变干，写出飞白。',
    tools: '笔和纸',
    format: '纸',
    formatStrip: '直条',
    formatDiamond: '斗方',
    formatBanner: '横批',
    formatHundred: '百福图',
    formatCard: '西洋书法',
    hand: '字体',
    handItalic: '意大利体',
    handBlackletter: '哥特体',
    ownWordsHintCard: '最多 24 个英文字母',
    printSummaryCard: '每页 {perPage} 张 · 共 {pages} 页 A4 · 小写字母高约 {cm} 厘米',
    printSummaryCardOne: '每页 {perPage} 张 · 共 1 页 A4 · 小写字母高约 {cm} 厘米',
    phrase: '吉祥话',
    ownWords: '或者自己写',
    ownWordsHint: '最多四个字',
    ownWordsHintOne: '一个字',
    ink: '墨',
    inkBlack: '黑墨',
    inkGold: '金墨',
    size: '笔的大小',
    guide: '显示字样',
    grid: '显示米字格',
    gridCard: '显示横线',
    undo: '撤销',
    clear: '换一张纸',
    save: '保存图片',
    export: '导出',
    saveInk: '只要墨迹',
    print: '打印',
    share: '分享',
    exportHint: '「只要墨迹」没有背景，可以打印在你自己的红纸上。',
    printA4: '打印 A4 亲手写',
    printIntro: '打印几份带字样的纸，再用真毛笔或钢笔在上面写。',
    copies: '份数',
    fewer: '减少',
    more: '增加',
    printPaper: '底色',
    paperRed: '打印红底',
    paperPlain: '不印底色',
    includeInk: '连同我写的字',
    printNotes: '不印底色可以省墨：把红纸放进打印机。字样和米字格跟随纸旁边的开关。',
    printGo: '打印 A4',
    printSummary: '每页 {perPage} 张 · 共 {pages} 页 A4 · 每个字约 {cm} 厘米',
    printSummaryOne: '每页 {perPage} 张 · 共 1 页 A4 · 每个字约 {cm} 厘米',
    sheet: '红纸',
    canvasLabel: '写挥春的红纸',
    clearTitle: '换一张新纸？',
    clearBody: '这张纸上写的会消失。',
    keep: '继续写',
    clearYes: '换一张纸',
    footer: '用 inkpaperUI 制作。你写的内容不会离开你的浏览器。',
    saved: '已保存。可以打印出来，或者发给家人。',
    resized: '纸的大小变了，所以换了一张新纸。',
    nothing: '先写点什么吧。',
  },
};

const LOCALES: Locale[] = ['en', 'zh-Hant', 'zh-Hans'];
const LOCALE_KEY = 'inkpaperui-demo-locale';
const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

const CELL = 400;
const MARGIN = 70;
const DIAMOND = 1100;
const INK_COLOUR: Record<InkName, string> = { black: '#171313', gold: '#f2c75c' };
const HUNDRED = 10; // the 百福圖 is ten by ten
const HUNDRED_CELL = 160;
const CARD_WIDTH = 1740; // 西洋書法 card
const CARD_HEIGHT = 560;
const CARD_LETTERS = 24;
const UNDO_LIMIT = 30;

/**
 * The two Western hands. x-height is measured in nib widths, as calligraphers rule their paper;
 * the nib is held at a fixed angle, so the line is thick or thin by direction, not by pressure.
 */
const HANDS: Record<Hand, { font: string; nibsPerX: number; angle: number; slant: number }> = {
  italic: { font: '400 100px Felipa', nibsPerX: 5, angle: 40, slant: 7 },
  blackletter: { font: '600 100px "Grenze Gotisch"', nibsPerX: 4, angle: 35, slant: 0 },
};
const UNDO_BYTES = 160_000_000; // a big sheet keeps fewer undo steps

const sheet = document.querySelector<HTMLElement>('[data-sheet]')!;
const paper = document.querySelector<HTMLCanvasElement>('[data-layer="paper"]')!;
const guide = document.querySelector<HTMLCanvasElement>('[data-layer="guide"]')!;
const ink = document.querySelector<HTMLCanvasElement>('[data-layer="ink"]')!;
const inkCtx = ink.getContext('2d')!;
const phraseSelect = document.querySelector<HTMLSelectElement>('[data-phrase]')!;
const ownInput = document.querySelector<HTMLInputElement>('[data-own]')!;
const sizeInput = document.querySelector<HTMLInputElement>('[data-size]')!;
const sizeValue = document.querySelector<HTMLElement>('[data-size-value]')!;
const guideToggle = document.querySelector<HTMLInputElement>('[data-guide]')!;
const gridToggle = document.querySelector<HTMLInputElement>('[data-grid]')!;
const undoButton = document.querySelector<HTMLButtonElement>('[data-undo]')!;
const status = document.querySelector<HTMLElement>('[data-status]')!;
const handField = document.querySelector<HTMLElement>('[data-hand-field]')!;
const handSelect = document.querySelector<HTMLSelectElement>('[data-hand]')!;
const gridLabel = document.querySelector<HTMLElement>('[data-grid-label]')!;

let locale: Locale = 'en';
let format: Format = 'strip';
let inkName: InkName = 'black';
let hand: Hand = 'italic';
let undoStack: ImageData[] = [];
let written = false;

const say = (key: string): string => TEXT[locale][key] ?? key;
const script = (phrase: Phrase): string => (locale === 'zh-Hans' ? phrase.hans : phrase.hant);

/** Papers that hold a single character (the 百福圖 repeats it a hundred times). */
const oneCharacter = (): boolean => format === 'diamond' || format === 'hundred';

/** The characters to write: your own words if any, else the chosen phrase. */
function words(): string[] {
  const phrase = PHRASES[format][Number(phraseSelect.value)] ?? PHRASES[format][0]!;
  if (format === 'card') return [ownInput.value.trim().slice(0, CARD_LETTERS) || phrase.en];
  const own = [...ownInput.value.replace(/\s/g, '')].slice(0, oneCharacter() ? 1 : 4);
  const chars = own.length ? own : [...script(phrase)];
  return format === 'hundred' ? Array<string>(HUNDRED * HUNDRED).fill(chars[0]!) : chars;
}

/** A name for files and the share sheet: 百福圖 for the grid, else the words themselves. */
const title = (): string => (format === 'hundred' ? `百${words()[0]}圖` : words().join(''));

/** Top-left corner and size of each character cell, in canvas pixels. */
function cells(count: number): { x: number; y: number; size: number }[] {
  if (format === 'diamond') {
    const size = DIAMOND * 0.5;
    return [{ x: (DIAMOND - size) / 2, y: (DIAMOND - size) / 2, size }];
  }
  if (format === 'card') return [{ x: MARGIN, y: MARGIN, size: CARD_HEIGHT - MARGIN * 2 }];
  if (format === 'hundred') {
    return Array.from({ length: HUNDRED * HUNDRED }, (_, i) => ({
      x: MARGIN + (i % HUNDRED) * HUNDRED_CELL,
      y: MARGIN + Math.floor(i / HUNDRED) * HUNDRED_CELL,
      size: HUNDRED_CELL,
    }));
  }
  return Array.from({ length: count }, (_, i) => {
    const along = MARGIN + i * CELL;
    return format === 'strip' ? { x: MARGIN, y: along, size: CELL } : { x: along, y: MARGIN, size: CELL };
  });
}

function sheetSize(count: number): { width: number; height: number } {
  if (format === 'diamond') return { width: DIAMOND, height: DIAMOND };
  if (format === 'card') return { width: CARD_WIDTH, height: CARD_HEIGHT };
  if (format === 'hundred') return { width: MARGIN * 2 + HUNDRED * HUNDRED_CELL, height: MARGIN * 2 + HUNDRED * HUNDRED_CELL };
  const long = MARGIN * 2 + count * CELL;
  const short = MARGIN * 2 + CELL;
  return format === 'strip' ? { width: short, height: long } : { width: long, height: short };
}

function paperPath(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  ctx.beginPath();
  if (format === 'diamond') {
    const inset = 20;
    ctx.moveTo(width / 2, inset);
    ctx.lineTo(width - inset, height / 2);
    ctx.lineTo(width / 2, height - inset);
    ctx.lineTo(inset, height / 2);
    ctx.closePath();
  } else {
    ctx.rect(0, 0, width, height);
  }
}

/** A seeded random, so the gold flecks stay put when the guide is redrawn. */
function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function drawPaper(): void {
  const ctx = paper.getContext('2d')!;
  ctx.clearRect(0, 0, paper.width, paper.height);
  paintPaper(ctx, paper.width, paper.height);
}

/** Red paper with fibres and gold flecks, in sheet units (the caller may have scaled ctx). */
function paintPaper(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  ctx.save();
  paperPath(ctx, width, height);
  ctx.clip();
  const shade = ctx.createLinearGradient(0, 0, width, height);
  shade.addColorStop(0, '#b3262b');
  shade.addColorStop(0.55, '#a01e25');
  shade.addColorStop(1, '#86161d');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);
  const random = seeded(width * 7 + height);
  // Fibres in the paper.
  ctx.lineCap = 'round';
  for (let i = 0; i < (width * height) / 900; i++) {
    const x = random() * width;
    const y = random() * height;
    const angle = random() * Math.PI;
    const length = 6 + random() * 22;
    ctx.strokeStyle = random() > 0.5 ? 'rgba(255, 210, 190, 0.07)' : 'rgba(70, 0, 8, 0.08)';
    ctx.lineWidth = 0.8 + random();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.stroke();
  }
  // 灑金: gold leaf flecks.
  for (let i = 0; i < (width * height) / 6000; i++) {
    const x = random() * width;
    const y = random() * height;
    const r = 1 + random() * random() * 7;
    ctx.fillStyle = `rgba(240, 196, 92, ${0.35 + random() * 0.5})`;
    ctx.beginPath();
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + random();
      const rr = r * (0.5 + random() * 0.7);
      ctx[k === 0 ? 'moveTo' : 'lineTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

interface GuideStyle {
  guide: boolean;
  grid: boolean;
  /** 'screen' is a faint fill to write over; 'red' and 'white' are outlines (雙鉤) for paper. */
  look: 'screen' | 'red' | 'white';
}

const GUIDE_INK: Record<GuideStyle['look'], { grid: string; fill: string; outline: string }> = {
  screen: { grid: 'rgba(244, 205, 120, 0.42)', fill: 'rgba(255, 228, 170, 0.24)', outline: '' },
  red: { grid: 'rgba(244, 205, 120, 0.6)', fill: 'rgba(255, 228, 170, 0.12)', outline: 'rgba(255, 226, 160, 0.8)' },
  white: { grid: 'rgba(160, 40, 40, 0.45)', fill: 'rgba(160, 40, 40, 0.06)', outline: 'rgba(160, 40, 40, 0.7)' },
};

async function drawGuide(): Promise<void> {
  const ctx = guide.getContext('2d')!;
  ctx.clearRect(0, 0, guide.width, guide.height);
  await paintGuide(ctx, { guide: guideToggle.checked, grid: gridToggle.checked, look: 'screen' });
}

interface CardLayout {
  font: string;
  baseline: number;
  ascender: number;
  xHeight: number;
  descender: number;
  nib: number;
}

/** Last card layout drawn, so the pen knows its nib width. */
let card: CardLayout | null = null;

/** Fits the greeting across the card and reads the hand's ascender, x-height and descender. */
function cardLayout(ctx: CanvasRenderingContext2D, text: string): CardLayout {
  const { font, nibsPerX } = HANDS[hand];
  ctx.save();
  ctx.font = font;
  const width = Math.max(1, ctx.measureText(text).width);
  const ascender = ctx.measureText('hdlk').actualBoundingBoxAscent;
  const xHeight = ctx.measureText('xzvw').actualBoundingBoxAscent;
  const descender = ctx.measureText('pgqy').actualBoundingBoxDescent;
  ctx.restore();
  const room = CARD_HEIGHT - MARGIN * 2;
  const scale = Math.min((CARD_WIDTH - MARGIN * 2 - 60) / width, room / (ascender + descender), 3.2);
  const size = 100 * scale;
  const top = MARGIN + (room - (ascender + descender) * scale) / 2;
  return {
    font: font.replace('100px', `${size.toFixed(1)}px`),
    baseline: top + ascender * scale,
    ascender: ascender * scale,
    xHeight: xHeight * scale,
    descender: descender * scale,
    nib: (xHeight * scale) / nibsPerX,
  };
}

/** 西洋書法 ruling: ascender, x-height, baseline and descender lines, slant lines for italic,
 *  a ladder of nib widths at the left, and the greeting to trace. */
async function paintCardGuide(ctx: CanvasRenderingContext2D, style: GuideStyle): Promise<void> {
  const text = words()[0]!;
  const colours = GUIDE_INK[style.look];
  await document.fonts.load(HANDS[hand].font, text).catch(() => undefined);
  const layout = cardLayout(ctx, text);
  card = layout;
  const { baseline, ascender, xHeight, descender, nib } = layout;
  const left = MARGIN;
  const right = CARD_WIDTH - MARGIN;
  if (style.grid) {
    ctx.strokeStyle = colours.grid;
    const rule = (y: number, width: number, dash: number[]): void => {
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
    };
    rule(baseline, 3, []);
    rule(baseline - xHeight, 3, []);
    rule(baseline - ascender, 1.5, [14, 10]);
    rule(baseline + descender, 1.5, [14, 10]);
    const slant = HANDS[hand].slant;
    if (slant) {
      // Slant lines keep the letters leaning together.
      const rise = ascender + descender;
      const lean = Math.tan((slant * Math.PI) / 180) * rise;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([6, 10]);
      ctx.beginPath();
      for (let x = left + 40; x + lean < right; x += xHeight * 1.4) {
        ctx.moveTo(x, baseline + descender);
        ctx.lineTo(x + lean, baseline - ascender);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // The nib ladder: squares one nib wide, stacked to show the x-height.
    ctx.fillStyle = colours.grid;
    for (let i = 0; i < HANDS[hand].nibsPerX; i++) {
      ctx.fillRect(left * 0.15 + (i % 2) * nib, baseline - (i + 1) * nib, nib, nib);
    }
  }
  if (style.guide) {
    ctx.font = layout.font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = style.look === 'screen' ? 'rgba(255, 228, 170, 0.28)' : colours.fill;
    ctx.fillText(text, CARD_WIDTH / 2, baseline);
    if (colours.outline) {
      ctx.strokeStyle = colours.outline;
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, CARD_WIDTH / 2, baseline);
    }
  }
}

/** The 米 grid and the phrase to trace, in sheet units. */
async function paintGuide(ctx: CanvasRenderingContext2D, style: GuideStyle): Promise<void> {
  if (format === 'card') return paintCardGuide(ctx, style);
  const chars = words();
  const boxes = cells(chars.length);
  const colours = GUIDE_INK[style.look];
  const font = `${Math.round(boxes[0]!.size * 0.82)}px "Ma Shan Zheng", "LXGW WenKai TC", serif`;
  if (style.guide) await document.fonts.load(font, chars.join('')).catch(() => undefined);
  for (const [i, box] of boxes.entries()) {
    // Line widths, insets and dashes follow the cell, so the 百福圖's small squares stay light.
    const line = box.size / 200;
    if (style.grid) {
      const { x, y, size } = box;
      const inset = size * 0.02;
      ctx.strokeStyle = colours.grid;
      ctx.lineWidth = line;
      ctx.setLineDash([]);
      ctx.strokeRect(x + inset, y + inset, size - inset * 2, size - inset * 2);
      ctx.setLineDash([size * 0.025, size * 0.025]);
      ctx.lineWidth = line * 0.75;
      ctx.beginPath();
      ctx.moveTo(x + inset, y + inset);
      ctx.lineTo(x + size - inset, y + size - inset);
      ctx.moveTo(x + size - inset, y + inset);
      ctx.lineTo(x + inset, y + size - inset);
      ctx.moveTo(x + size / 2, y + inset);
      ctx.lineTo(x + size / 2, y + size - inset);
      ctx.moveTo(x + inset, y + size / 2);
      ctx.lineTo(x + size - inset, y + size / 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (style.guide) {
      const x = box.x + box.size / 2;
      const y = box.y + box.size / 2 + box.size * 0.03;
      ctx.font = font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = colours.fill;
      ctx.fillText(chars[i]!, x, y);
      if (colours.outline) {
        ctx.strokeStyle = colours.outline;
        ctx.lineWidth = line * 1.25;
        ctx.lineJoin = 'round';
        ctx.strokeText(chars[i]!, x, y);
      }
    }
  }
}

/** Sizes the sheet to the current format and words. Clears the ink only if the size changed. */
function layout(): void {
  const count = words().length;
  const { width, height } = sheetSize(count);
  const changed = ink.width !== width || ink.height !== height;
  sheet.dataset.format = format;
  sheet.style.aspectRatio = `${width} / ${height}`;
  if (changed) {
    if (written) status.textContent = say('resized');
    for (const canvas of [paper, guide, ink]) {
      canvas.width = width;
      canvas.height = height;
    }
    undoStack = [];
    written = false;
    undoButton.disabled = true;
    drawPaper();
  }
  void drawGuide();
  showPrintPlan();
}

/* ---------- The brush ---------- */

interface Bristle {
  dx: number;
  dy: number;
  r: number;
  thirst: number;
}

// A round brush held a little slanted: tufts across an ellipse, the outer ones run dry first.
const BRISTLES: Bristle[] = Array.from({ length: 46 }, (_, i) => {
  const angle = i * 2.39996;
  const radius = Math.sqrt((i + 0.5) / 46);
  const tilt = -0.6;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius * 0.78;
  return {
    dx: x * Math.cos(tilt) - y * Math.sin(tilt),
    dy: x * Math.sin(tilt) + y * Math.cos(tilt),
    r: 0.2 + (1 - radius) * 0.22,
    thirst: 0.35 + radius * 0.9,
  };
});

interface Stroke {
  x: number;
  y: number;
  t: number;
  width: number;
  speed: number;
  load: number;
  angle: number;
}

let stroke: Stroke | null = null;

const baseWidth = (): number =>
  (format === 'card' ? (card?.nib ?? 24) : cells(1)[0]!.size * 0.075) * (Number(sizeInput.value) / 100);

/**
 * 西洋書法's broad nib: the flat edge stays at the hand's angle, so moving across it lays a wide
 * band and moving along it a hairline. Each move fills the shape the edge sweeps.
 */
function nibSweep(x0: number, y0: number, x1: number, y1: number, width: number): void {
  const angle = (HANDS[hand].angle * Math.PI) / 180;
  const hx = (Math.cos(angle) * width) / 2;
  const hy = (-Math.sin(angle) * width) / 2;
  inkCtx.globalAlpha = 1;
  inkCtx.beginPath();
  inkCtx.moveTo(x0 - hx, y0 - hy);
  inkCtx.lineTo(x0 + hx, y0 + hy);
  inkCtx.lineTo(x1 + hx, y1 + hy);
  inkCtx.lineTo(x1 - hx, y1 - hy);
  inkCtx.closePath();
  inkCtx.fill();
  // A real nib still leaves a hairline when it moves along its own edge.
  inkCtx.strokeStyle = inkCtx.fillStyle;
  inkCtx.lineWidth = width * 0.07;
  inkCtx.lineJoin = 'round';
  inkCtx.stroke();
}

function toCanvas(event: PointerEvent): { x: number; y: number } {
  const rect = ink.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * ink.width,
    y: ((event.clientY - rect.top) / rect.height) * ink.height,
  };
}

/** One press of the brush: a solid belly while wet, then separate tufts as it dries. */
function stamp(x: number, y: number, width: number, dryness: number): void {
  if (dryness < 0.35) {
    inkCtx.globalAlpha = 0.95;
    inkCtx.beginPath();
    inkCtx.ellipse(x, y, width * 0.72, width * 0.6, -0.6, 0, Math.PI * 2);
    inkCtx.fill();
  }
  inkCtx.globalAlpha = 0.82;
  inkCtx.beginPath();
  for (const bristle of BRISTLES) {
    if (Math.random() < dryness * bristle.thirst) continue;
    const bx = x + bristle.dx * width + (Math.random() - 0.5) * width * 0.06;
    const by = y + bristle.dy * width + (Math.random() - 0.5) * width * 0.06;
    const r = bristle.r * width * (0.9 + Math.random() * 0.2);
    inkCtx.moveTo(bx + r, by);
    inkCtx.arc(bx, by, r, 0, Math.PI * 2);
  }
  inkCtx.fill();
}

function dryness(speed: number, load: number): number {
  return Math.min(0.88, Math.max(0, (speed - 1.6) * 0.32) + Math.max(0, 0.55 - load) * 1.3);
}

/** Lays stamps from the last point to this one, easing the width between them. */
function drag(x: number, y: number, t: number, pressure: number, pen: boolean): void {
  if (!stroke) return;
  const dx = x - stroke.x;
  const dy = y - stroke.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 0.5) return;
  if (format === 'card') {
    nibSweep(stroke.x, stroke.y, x, y, baseWidth());
    stroke = { ...stroke, x, y, t };
    return;
  }
  const elapsed = Math.max(1, t - stroke.t);
  const speed = stroke.speed * 0.7 + (distance / elapsed) * 0.3;
  const press = pen && pressure > 0 ? 0.35 + pressure * 1.1 : 1;
  const target = baseWidth() * press * Math.min(1.3, Math.max(0.3, 1.3 - speed * 0.28));
  const startWidth = stroke.width;
  const endWidth = startWidth + (target - startWidth) * 0.3;
  const steps = Math.max(1, Math.ceil(distance / Math.max(1.5, endWidth * 0.14)));
  for (let i = 1; i <= steps; i++) {
    const f = i / steps;
    const load = stroke.load - (distance * f) / 2600;
    stamp(stroke.x + dx * f, stroke.y + dy * f, startWidth + (endWidth - startWidth) * f, dryness(speed, load));
  }
  stroke = { x, y, t, width: endWidth, speed, load: stroke.load - distance / 2600, angle: Math.atan2(dy, dx) };
}

function beginStroke(event: PointerEvent): void {
  if (event.button !== 0) return;
  event.preventDefault();
  ink.setPointerCapture(event.pointerId);
  undoStack.push(inkCtx.getImageData(0, 0, ink.width, ink.height));
  const limit = Math.max(5, Math.min(UNDO_LIMIT, Math.floor(UNDO_BYTES / (ink.width * ink.height * 4))));
  while (undoStack.length > limit) undoStack.shift();
  undoButton.disabled = false;
  written = true;
  status.textContent = '';
  inkCtx.save();
  inkCtx.fillStyle = INK_COLOUR[inkName];
  paperPath(inkCtx, ink.width, ink.height);
  inkCtx.clip();
  const { x, y } = toCanvas(event);
  const width = baseWidth() * 0.85;
  stroke = { x, y, t: event.timeStamp, width, speed: 0, load: 1, angle: 0 };
  if (format === 'card') {
    nibSweep(x, y, x, y, baseWidth()); // the nib's edge where it lands
    return;
  }
  // 落筆: the brush touches down and the ink spreads a little.
  stamp(x, y, width * 0.9, 0);
}

function moveStroke(event: PointerEvent): void {
  if (!stroke) return;
  const events = typeof event.getCoalescedEvents === 'function' ? event.getCoalescedEvents() : [];
  for (const e of events.length ? events : [event]) {
    const { x, y } = toCanvas(e);
    drag(x, y, e.timeStamp, e.pressure, e.pointerType === 'pen');
  }
}

function endStroke(): void {
  if (!stroke) return;
  // 出鋒: a quick stroke lifts off into a thin dry tip; a slow one just stops. A nib just lifts.
  if (format !== 'card' && stroke.speed > 0.7) {
    const length = stroke.width * Math.min(3, 1 + stroke.speed * 0.5);
    const steps = Math.ceil(length / 2);
    for (let i = 1; i <= steps; i++) {
      const f = i / steps;
      stamp(
        stroke.x + Math.cos(stroke.angle) * length * f,
        stroke.y + Math.sin(stroke.angle) * length * f,
        stroke.width * (1 - f) ** 1.4,
        Math.min(0.9, dryness(stroke.speed, stroke.load) + f * 0.5),
      );
    }
  }
  inkCtx.restore();
  inkCtx.globalAlpha = 1;
  stroke = null;
}

ink.addEventListener('pointerdown', beginStroke);
ink.addEventListener('pointermove', moveStroke);
ink.addEventListener('pointerup', endStroke);
ink.addEventListener('pointercancel', endStroke);
ink.addEventListener('lostpointercapture', endStroke);

/* ---------- Controls ---------- */

function fillPhrases(): void {
  const chosen = phraseSelect.value;
  phraseSelect.replaceChildren(
    ...PHRASES[format].map((phrase, i) => {
      const option = document.createElement('option');
      option.value = String(i);
      if (format === 'card') {
        option.lang = 'en';
        option.textContent = locale === 'en' ? phrase.en : `${phrase.en} · ${script(phrase)}`;
      } else {
        option.lang = locale === 'zh-Hans' ? 'zh-Hans' : 'zh-Hant';
        option.textContent = locale === 'en' ? `${phrase.hant} · ${phrase.en}` : script(phrase);
      }
      return option;
    }),
  );
  if (chosen && Number(chosen) < PHRASES[format].length) phraseSelect.value = chosen;
  ownInput.maxLength = format === 'card' ? CARD_LETTERS : oneCharacter() ? 1 : 4;
  ownInput.placeholder = say(format === 'card' ? 'ownWordsHintCard' : oneCharacter() ? 'ownWordsHintOne' : 'ownWordsHint');
  ownInput.lang = format === 'card' ? 'en' : locale === 'zh-Hans' ? 'zh-Hans' : 'zh-Hant';
  handField.hidden = format !== 'card';
  gridLabel.dataset.i18n = format === 'card' ? 'gridCard' : 'grid';
  gridLabel.textContent = say(gridLabel.dataset.i18n);
}

function setLocale(next: Locale): void {
  locale = next;
  const text = TEXT[next];
  document.documentElement.lang = next;
  for (const node of document.querySelectorAll<HTMLElement>('[data-i18n]')) node.textContent = text[node.dataset.i18n!] ?? node.textContent;
  for (const node of document.querySelectorAll<HTMLElement>('[data-i18n-label]')) node.setAttribute('aria-label', text[node.dataset.i18nLabel!] ?? '');
  localStorage.setItem(LOCALE_KEY, next);
  fillPhrases();
  void drawGuide();
  showPrintPlan();
}

const langTabs = tabs(document.querySelector<HTMLElement>('[data-lang-tabs]')!, (tab) => {
  if (isLocale(tab.dataset.lang) && tab.dataset.lang !== locale) setLocale(tab.dataset.lang);
});

tabs(document.querySelector<HTMLElement>('[data-formats]')!, (tab) => {
  const next = tab.dataset.format as Format;
  if (next === format) return;
  // Chinese characters and English letters don't carry over between the two kinds of paper.
  if ((next === 'card') !== (format === 'card')) ownInput.value = '';
  format = next;
  phraseSelect.value = '0';
  if (oneCharacter()) ownInput.value = [...ownInput.value].slice(0, 1).join('');
  fillPhrases();
  layout();
});

phraseSelect.addEventListener('change', () => {
  ownInput.value = '';
  layout();
});
ownInput.addEventListener('input', layout);
guideToggle.addEventListener('change', () => void drawGuide());
handSelect.addEventListener('change', () => {
  hand = handSelect.value as Hand;
  void drawGuide().then(showPrintPlan);
});
gridToggle.addEventListener('change', () => void drawGuide());

sliderFill();
const showSize = (): void => {
  sizeValue.textContent = `${sizeInput.value}%`;
};
sizeInput.addEventListener('input', showSize);
showSize();

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-inks] [data-ink]')) {
  button.addEventListener('click', () => {
    inkName = button.dataset.ink as InkName;
    for (const other of document.querySelectorAll('[data-inks] [data-ink]')) other.setAttribute('aria-pressed', String(other === button));
  });
}

undoButton.addEventListener('click', () => {
  const last = undoStack.pop();
  if (last) inkCtx.putImageData(last, 0, 0);
  undoButton.disabled = undoStack.length === 0;
  written = undoStack.length > 0;
});

const clearDialog = document.querySelector<HTMLDialogElement>('[data-dialog="clear"]')!;
lightDismiss(clearDialog);
for (const button of clearDialog.querySelectorAll('[data-close]')) button.addEventListener('click', () => clearDialog.close());
const clearSheet = (): void => {
  inkCtx.clearRect(0, 0, ink.width, ink.height);
  undoStack = [];
  written = false;
  undoButton.disabled = true;
  status.textContent = '';
};
document.querySelector('[data-clear]')!.addEventListener('click', () => (written ? clearDialog.showModal() : clearSheet()));
document.querySelector('[data-confirm-clear]')!.addEventListener('click', () => {
  clearSheet();
  clearDialog.close();
});

/* ---------- Export ---------- */

/** The finished sheet as a PNG: paper and ink, or the ink alone on a clear background. */
function render(withPaper: boolean): Promise<Blob | null> {
  const out = document.createElement('canvas');
  out.width = ink.width;
  out.height = ink.height;
  const ctx = out.getContext('2d')!;
  if (withPaper) ctx.drawImage(paper, 0, 0);
  ctx.drawImage(ink, 0, 0);
  return new Promise((resolve) => out.toBlob(resolve, 'image/png'));
}

const fileName = (suffix = ''): string => `揮春-${title()}${suffix}.png`;

function download(blob: Blob, name: string): void {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

const shareButton = document.querySelector<HTMLButtonElement>('[data-export="share"]')!;
const probe = new File([new Blob()], 'probe.png', { type: 'image/png' });
shareButton.hidden = !(typeof navigator.canShare === 'function' && navigator.canShare({ files: [probe] }));

const EXPORTS: Record<string, () => Promise<void>> = {
  png: async () => {
    const blob = await render(true);
    if (blob) download(blob, fileName());
    status.textContent = say('saved');
  },
  ink: async () => {
    const blob = await render(false);
    if (blob) download(blob, fileName('-ink'));
    status.textContent = say('saved');
  },
  share: async () => {
    const blob = await render(true);
    if (!blob) return;
    try {
      await navigator.share({ files: [new File([blob], fileName(), { type: 'image/png' })], title: title() });
    } catch (error) {
      if ((error as DOMException).name !== 'AbortError') console.error('[faichun] share failed', error);
    }
  },
};

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-export]')) {
  button.addEventListener('click', () => {
    if (!written) {
      status.textContent = say('nothing');
      return;
    }
    void EXPORTS[button.dataset.export!]?.();
  });
}

/* ---------- Print on A4 ---------- */

const A4 = { width: 194, height: 280, gap: 4 }; // millimetres inside 8 mm page margins
const PRINT_DPI = 300;
// Millimetres per sheet unit: strip and banner characters come out 6 cm, the diamond's 6.9 cm,
// the 百福圖 fills one A4 page with 1.8 cm squares, and four calligraphy cards share a page.
const MM_PER_UNIT: Record<Format, number> = { strip: 0.15, banner: 0.15, diamond: 0.125, hundred: 0.11, card: 0.11 };

const copiesInput = document.querySelector<HTMLInputElement>('[data-copies] input')!;
const printInk = document.querySelector<HTMLInputElement>('[data-print-ink]')!;
const printSummary = document.querySelector<HTMLElement>('[data-print-summary]')!;
const printSheets = document.querySelector<HTMLElement>('[data-print-sheets]')!;
let printPaper: 'red' | 'white' = 'red';

/** How one copy sits on A4: its size in mm, whether it is turned on its side, and how many fit. */
function printPlan(): { width: number; height: number; rotate: boolean; perPage: number; copies: number; pages: number; cm: number } {
  const units = sheetSize(words().length);
  const mm = MM_PER_UNIT[format];
  let width = units.width * mm;
  let height = units.height * mm;
  // A banner is too wide for portrait A4, so it prints standing up; turn the paper to read it.
  const rotate = width > A4.width;
  if (rotate) [width, height] = [height, width];
  const fit = (room: number, size: number): number => Math.max(1, Math.floor((room + A4.gap) / (size + A4.gap)));
  const perPage = fit(A4.width, width) * fit(A4.height, height);
  const copies = Math.min(40, Math.max(1, Math.round(Number(copiesInput.value) || 1)));
  // Chinese: the size of one character, to the centimetre. Calligraphy: the x-height, to the millimetre.
  const cm = format === 'card' ? Math.round(((card?.xHeight ?? 100) * mm) / 1) / 10 : Math.round((cells(words().length)[0]!.size * mm) / 10);
  return { width, height, rotate, perPage, copies, pages: Math.ceil(copies / perPage), cm };
}

function showPrintPlan(): void {
  const plan = printPlan();
  const key = `printSummary${format === 'card' ? 'Card' : ''}${plan.pages === 1 ? 'One' : ''}`;
  printSummary.textContent = say(key)
    .replace('{perPage}', String(plan.perPage))
    .replace('{pages}', String(plan.pages))
    .replace('{cm}', String(plan.cm));
}

/** One copy at print resolution: paper (or a dashed cut line), the guide, and the ink if wanted. */
async function renderCopy(plan: ReturnType<typeof printPlan>): Promise<Blob | null> {
  const units = sheetSize(words().length);
  const scale = (MM_PER_UNIT[format] * PRINT_DPI) / 25.4;
  const out = document.createElement('canvas');
  out.width = Math.round(plan.width * (PRINT_DPI / 25.4));
  out.height = Math.round(plan.height * (PRINT_DPI / 25.4));
  const ctx = out.getContext('2d')!;
  if (plan.rotate) {
    ctx.translate(out.width, 0);
    ctx.rotate(Math.PI / 2);
  }
  ctx.scale(scale, scale);
  if (printPaper === 'red') {
    paintPaper(ctx, units.width, units.height);
  } else {
    ctx.save();
    paperPath(ctx, units.width, units.height);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 10]);
    ctx.stroke();
    ctx.restore();
  }
  await paintGuide(ctx, { guide: guideToggle.checked, grid: gridToggle.checked, look: printPaper });
  if (printInk.checked) ctx.drawImage(ink, 0, 0);
  return new Promise((resolve) => out.toBlob(resolve, 'image/png'));
}

function clearPrint(): void {
  const img = printSheets.querySelector('img');
  if (img) URL.revokeObjectURL(img.src);
  printSheets.replaceChildren();
}
window.addEventListener('afterprint', clearPrint);

document.querySelector('[data-print-a4]')!.addEventListener('click', async () => {
  const plan = printPlan();
  const blob = await renderCopy(plan);
  if (!blob) return;
  clearPrint();
  const url = URL.createObjectURL(blob);
  const images: HTMLImageElement[] = [];
  for (let page = 0; page < plan.pages; page++) {
    const sheetOfPaper = document.createElement('div');
    sheetOfPaper.className = 'fc-page';
    const onThisPage = Math.min(plan.perPage, plan.copies - page * plan.perPage);
    for (let i = 0; i < onThisPage; i++) {
      const img = document.createElement('img');
      img.src = url;
      img.alt = '';
      img.style.width = `${plan.width}mm`;
      img.style.height = `${plan.height}mm`;
      images.push(img);
      sheetOfPaper.append(img);
    }
    printSheets.append(sheetOfPaper);
  }
  await Promise.all(images.map((img) => img.decode().catch(() => undefined)));
  window.print();
});

quantity(document.querySelector<HTMLElement>('[data-copies]')!);
copiesInput.addEventListener('input', showPrintPlan);
copiesInput.addEventListener('change', showPrintPlan);
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copies] [data-step]')) button.addEventListener('click', showPrintPlan);
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-print-paper] [data-paper]')) {
  button.addEventListener('click', () => {
    printPaper = button.dataset.paper as 'red' | 'white';
    for (const other of document.querySelectorAll('[data-print-paper] [data-paper]')) other.setAttribute('aria-pressed', String(other === button));
  });
}

const savedLocale = localStorage.getItem(LOCALE_KEY);
const startLocale: Locale = isLocale(savedLocale)
  ? savedLocale
  : navigator.language.startsWith('zh')
    ? /^zh-(CN|SG|Hans)/i.test(navigator.language)
      ? 'zh-Hans'
      : 'zh-Hant'
    : 'en';
locale = startLocale;
fillPhrases();
layout();
setLocale(startLocale);
langTabs.select(LOCALES.indexOf(startLocale), false);
