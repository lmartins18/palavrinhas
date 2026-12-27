// Render icons/icon.svg (Pipo) to the PNG app icons the phone uses. Square corners: the phone rounds them.
//   node tools/make_icons.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const pw = process.env.PLAYWRIGHT || '/Users/luismartins/.npm/_npx/415707992c4a6678/node_modules/playwright-core/index.mjs';
const { chromium } = await import(pathToFileURL(pw).href);
const svg = fs.readFileSync(path.join(root, 'icons/icon.svg'), 'utf8').replace(' rx="44"', '');

const browser = await chromium.launch();
for (const size of [180, 192, 512]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await page.screenshot({ path: path.join(root, `icons/icon-${size}.png`) });
  await page.close();
}
await browser.close();
