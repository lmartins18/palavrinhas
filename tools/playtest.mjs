// Play adventures in a headless browser, answering like a toddler would (sometimes wrong first),
// and save screenshots along the way. Reports script errors and any sentence without a recording.
//   python3 -m http.server 8766 &   (from the project folder)
//   node tools/playtest.mjs out-dir [adventure-number ...] [--pt] [--slow] [--portrait] [--games]
import fs from 'fs';
import { pathToFileURL } from 'url';

const pw = process.env.PLAYWRIGHT || '/Users/luismartins/.npm/_npx/415707992c4a6678/node_modules/playwright-core/index.mjs';
const { chromium } = await import(pathToFileURL(pw).href);
const args = process.argv.slice(2);
const out = args.find(a => !a.startsWith('--') && !/^\d+$/.test(a)) || 'playtest';
const which = args.filter(a => /^\d+$/.test(a)).map(Number);
const quick = !args.includes('--slow');
const portrait = args.includes('--portrait');
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: portrait ? { width: 390, height: 844 } : { width: 844, height: 390 }, deviceScaleFactor: 2 });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('http://localhost:8766/');
await page.evaluate(({ quick, pt }) => {
  localStorage.clear();
  window.__quick = quick;
  if (pt) localStorage.setItem('palavrinhas', JSON.stringify({ lang: 'pt' }));
}, { quick, pt: args.includes('--pt') });
await page.reload();
await page.evaluate(q => { window.__quick = q; }, quick);
await page.waitForTimeout(500);
await page.$eval('#play', b => b.click());
await page.waitForTimeout(1200);
await page.screenshot({ path: `${out}/00-map.png` });

const count = await page.evaluate(() => window.__app.ADVENTURES.length);
const list = which.length ? which : Array.from({ length: count }, (_, i) => i + 1);
for (const n of list) {
  await page.evaluate(i => window.__app.startAdventure(i), n - 1);
  const seen = new Set();
  let shots = 0, taps = 0;
  for (let t = 0; t < 4000; t++) {
    const s = await page.evaluate(() => {
      const r = window.__app.run;
      return { running: !!r, waiting: !!(r && r.waiting), map: document.querySelector('#adv .adv-map.on') != null,
        listening: document.querySelector('#adv .bubble.on') != null, kind: document.querySelector('#adv .adv-center')?.firstElementChild?.className || '' };
    });
    if (!s.running) break;
    const key = s.map ? 'map' : s.listening ? 'listen' : s.waiting ? `wait:${s.kind}` : '';
    if (key && !seen.has(key) && shots < 9) {
      seen.add(key);
      await page.waitForTimeout(quick ? 350 : 600);
      await page.screenshot({ path: `${out}/${String(n).padStart(2, '0')}-${String(++shots).padStart(2, '0')}-${key.replace(/[^a-z]+/gi, '_')}.png` });
    }
    if (s.waiting) {
      // Tap a wrong answer now and then, like a toddler; otherwise the right one.
      await page.evaluate(wrongFirst => {
        const w = window.__app.run.waiting;
        const tap = e => e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
        // Sorting: pick a card up, then tap where it goes (or, now and then, the wrong place).
        if (w.binFor) { const c = w.els[0]; tap(c); tap(wrongFirst ? w.bins.find(b => b !== w.binFor(c)) : w.binFor(c)); return; }
        const wrong = w.els.filter(e => e !== w.hint);
        tap(wrongFirst && wrong.length ? wrong[0] : (w.hint || w.els[0]));
      }, ++taps % 4 === 0);
    }
    await page.waitForTimeout(quick ? 60 : 250);
  }
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${out}/${String(n).padStart(2, '0')}-zz-after.png` });
  const done = await page.evaluate(id => !!window.__app.state.saved.progress.done[id], (await page.evaluate(i => window.__app.ADVENTURES[i].id, n - 1)));
  console.log(`adventure ${n}: ${done ? 'finished' : 'DID NOT FINISH'} (${taps} taps)`);
}
if (args.includes('--games')) {
  for (const g of await page.evaluate(() => window.__app.GAMES.map(g => g.id))) {
    await page.evaluate(id => window.__app.startGame(window.__app.GAMES.find(g => g.id === id)), g);
    let taps = 0;
    for (let t = 0; t < 3000; t++) {
      const waiting = await page.evaluate(() => { const r = window.__app.run; return r ? !!r.waiting : null; });
      if (waiting === null) break;
      if (waiting) await page.evaluate(wrongFirst => {
        const w = window.__app.run.waiting, tap = e => e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
        if (w.binFor) { const c = w.els[0]; tap(c); tap(wrongFirst ? w.bins.find(b => b !== w.binFor(c)) : w.binFor(c)); return; }
        tap(wrongFirst ? (w.els.find(e => e !== w.hint) || w.els[0]) : (w.hint || w.els[0]));
      }, ++taps % 4 === 0);
      await page.waitForTimeout(quick ? 60 : 250);
    }
    const done = await page.evaluate(id => !!window.__app.state.saved.progress.done[`game:${id}`], g);
    console.log(`game ${g}: ${done ? 'finished' : 'DID NOT FINISH'} (${taps} taps)`);
  }
}
await page.evaluate(() => window.__app.openWords());
await page.waitForTimeout(700);
await page.screenshot({ path: `${out}/90-words.png` });
const missing = await page.evaluate(() => [...window.__app.missing]);
console.log(`errors: ${errors.length ? '\n  ' + [...new Set(errors)].join('\n  ') : 'none'}`);
console.log(`missing recordings: ${missing.length}${missing.length ? '\n  ' + missing.slice(0, 40).join('\n  ') : ''}`);
await browser.close();
