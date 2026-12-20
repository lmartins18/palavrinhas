// Draw every illustration (or only some) on one page and save a screenshot, to check the art by eye.
//   ART_SIZE=300 node tools/art_sheet.mjs out.png [file-or-id ...]
// With names, it shows the drawings from those art/ files (e.g. animals) or those ids (e.g. vaca).
// Playwright comes from the npx cache, or set PLAYWRIGHT to its index.mjs.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const pw = process.env.PLAYWRIGHT || '/Users/luismartins/.npm/_npx/415707992c4a6678/node_modules/playwright-core/index.mjs';
const { chromium } = await import(pathToFileURL(pw).href);

const [out = 'art-sheet.png', ...only] = process.argv.slice(2);
const size = Number(process.env.ART_SIZE) || 134;
const files = ['art.js', ...fs.readdirSync(path.join(root, 'art')).filter(f => f.endsWith('.js')).sort().map(f => `art/${f}`)];
const sources = files.map(f => ({ file: path.basename(f, '.js'), code: fs.readFileSync(path.join(root, f), 'utf8') }));

const html = `<!doctype html><meta charset="utf-8"><style>
  body { margin: 0; padding: 16px; font: 13px ui-rounded, system-ui, sans-serif; color: #2d1b69; background: #fff; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, ${size + 16}px); gap: 12px; }
  figure { margin: 0; background: #eef6ff; border-radius: 16px; padding: 8px; text-align: center; }
  figure:nth-child(odd) { background: #fff6e6; }
  svg { width: ${size}px; height: ${size}px; display: block; }
  figcaption { margin-top: 4px; font-weight: 700; }
</style><div class="grid"></div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1300, height: 800 }, deviceScaleFactor: 1 });
await page.setContent(html);
const shown = await page.evaluate(({ sources, only }) => {
  const owner = {};
  for (const { file, code } of sources) {
    const before = new Set(Object.keys(window.ART || {}));
    (0, eval)(code);
    for (const k of Object.keys(window.ART)) if (!before.has(k)) owner[k] = file;
  }
  const ids = Object.keys(ART).filter(id => !only.length || only.includes(owner[id]) || only.includes(id));
  document.querySelector('.grid').innerHTML = ids.map(id => `<figure>${art(id)}<figcaption>${id}</figcaption></figure>`).join('');
  return ids.length;
}, { sources: sources.map(s => ({ ...s, code: s.code.replace(/^const (\w+) =/gm, 'var $1 =').replace(/^function art\(/m, 'window.art = function art(') })), only });
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(`${shown} drawings → ${out}`);
