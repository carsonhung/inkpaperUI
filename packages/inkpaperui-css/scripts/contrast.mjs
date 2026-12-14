/** Text contrast of every pen on every board, from the base colours in tokens.css.
    Main text (--color-ip-ink) must reach 4.5:1 on both paper colours of every surface.
    Soft text (--color-ip-ink-soft) is checked for lamp black, the default pen.
    Pairs listed in KNOWN are below 4.5:1 today (all on kraft, the darkest sheet); each has a
    floor so it cannot get worse, and must be removed from the list once it passes.
    Grain is not measured here: tiles are noise drawn by the browser. Keep dark grain layers at
    low alpha and check new textures in the demo. */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'tokens.css'), 'utf8');

const MIN = 4.5;
/** Pairs under 4.5:1 today. The number is the floor each must stay above. */
const KNOWN = {
  'gold ink on kraft paper-deep': 4.25,
  'crayon ink on kraft paper-deep': 4.45,
  'chalk ink on kraft paper-deep': 4.4,
  'pencil ink on kraft paper-deep': 4.45,
  'fire ink on kraft paper-deep': 4.45,
  'bricks ink on kraft paper-deep': 4.35,
  'soft lamp text on kraft paper': 4,
  'soft lamp text on kraft paper-deep': 3.5,
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (hex) => {
  const [r, g, b] = rgb(hex).map((c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** Blocks like `[data-ip-surface="kraft"] { … }`, as name → { token: #hex }. */
const blocks = (attr) => {
  const found = {};
  for (const [, name, body] of css.matchAll(new RegExp(`\\[${attr}="([a-z]+)"\\] \\{([\\s\\S]*?)\\n  \\}`, 'g'))) {
    found[name] = Object.fromEntries([...body.matchAll(/(--color-ip-[a-z-]+): (#[0-9a-f]{6})\b/g)].map(([, k, v]) => [k, v]));
  }
  return found;
};
const surfaces = blocks('data-ip-surface');
const inks = blocks('data-ip-ink');
if (Object.keys(surfaces).length < 40 || Object.keys(inks).length < 30) {
  console.error('contrast: could not read the surface and ink blocks from tokens.css');
  process.exit(1);
}

const problems = [];
let pairs = 0;
const seen = new Set();
const judge = (key, r) => {
  pairs += 1;
  const floor = KNOWN[key] ?? MIN;
  if (key in KNOWN) seen.add(key);
  if (r < floor) problems.push(`${key} is ${r.toFixed(2)}:1 (needs ${floor})`);
  else if (key in KNOWN && r >= MIN) problems.push(`${key} now reaches ${MIN}:1; remove it from KNOWN`);
};
for (const [surface, board] of Object.entries(surfaces)) {
  for (const paper of ['--color-ip-paper', '--color-ip-paper-deep']) {
    const sheet = `${surface} ${paper.slice(11)}`;
    for (const [ink, pen] of Object.entries(inks)) judge(`${ink} ink on ${sheet}`, ratio(pen['--color-ip-ink'], board[paper]));
    judge(`soft lamp text on ${sheet}`, ratio(inks.lamp['--color-ip-ink-soft'], board[paper]));
  }
}

for (const key of Object.keys(KNOWN)) if (!seen.has(key)) problems.push(`KNOWN lists "${key}", which no longer exists`);

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${pairs} ink and board pairs checked: ${pairs - seen.size} reach ${MIN}:1, ${seen.size} known exceptions on kraft hold their floor.`);
