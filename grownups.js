// Palavrinhas for grown-ups: the card after each adventure (today's words, how to say them, and ways
// to use them at home), the progress report with every adventure's tips, and the family's own voices:
// a parent or grandparent can record a word and Pipo plays it instead of his. Builds on index.html
// (state, say, art) and adventure.js (ADVENTURES, progress, level).

// *Portuguese* in a tip is shown highlighted.
const tipHTML = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]).replace(/\*(.+?)\*/g, '<i>$1</i>');
const sheet = id => $(`#${id}`);
function openSheet(id, html) {
  const s = sheet(id);
  $('.panel', s).innerHTML = html;
  s.classList.add('on');
  $('.panel', s).scrollTop = 0;
  return s;
}
const closeSheet = id => sheet(id).classList.remove('on');

// A word as a chip: picture, Portuguese, English and how well he knows it. Tap to hear it.
function chip(id, stars = true) {
  const it = word(id), lv = level(id);
  return `<button class="chip" data-word="${id}">${artHTML(it)}<span><b>${it.pt}</b><small>${it.en}</small>${stars
    ? `<span class="lv">${[1, 2, 3].map(k => art('ui-estrela', lv >= k ? 'on' : '')).join('')}</span>` : ''}</span></button>`;
}
function hearChips(root) {
  root.querySelectorAll('.chip[data-word]').forEach(c => c.addEventListener('click', () => {
    const it = word(c.dataset.word);
    sfx.tap(); say(LINES.exclaim(it));
  }));
}

// ---------- After an adventure: what he learned and how to keep using it ----------
function showCoach(a) {
  const s = openSheet('coach', `
    <div class="big">${art(a.icon)}<div><h2>${a.title}</h2><p class="note">Today's words. Tap one to hear how it's said.</p></div></div>
    <div class="chips">${taught(a).map(id => chip(id, false)).join('')}</div>
    <h3>Try at home</h3>
    <ul class="tips">${(a.home || []).map(t => `<li>${tipHTML(t)}</li>`).join('')}</ul>
    <div class="row"><button class="primary" data-close>Got it</button></div>`);
  s.style.setProperty('--c', a.colour);
  hearChips(s);
  $('[data-close]', s).addEventListener('click', () => closeSheet('coach'));
}

// ---------- Progress and tips ----------
function playedThisWeek() {
  const week = Date.now() - 7 * 864e5;
  return (progress().days || []).filter(d => new Date(d).getTime() >= week).length;
}
function openReport() {
  closeSettings();
  const ids = ADVENTURES.flatMap(taught);
  const met = ids.filter(id => level(id) > 0).length, well = ids.filter(id => level(id) === 3).length;
  const weak = ids.filter(id => level(id) > 0 && level(id) < 3).slice(0, 8);
  const s = openSheet('report', `
    <h2>Progress and tips</h2>
    <p class="note">${ADVENTURES.filter(isDone).length} of ${ADVENTURES.length} adventures done · ${met} of ${ids.length} words met · ${well} known well
      · played on ${playedThisWeek()} of the last 7 days</p>
    ${weak.length ? `<h3>Still learning</h3><div class="chips">${weak.map(id => chip(id)).join('')}</div>
      <p class="note">These come back at the start of the next adventure, and in Treinar on the words screen.</p>` : ''}
    ${ADVENTURES.map((a, i) => `
      <h3>${art(a.icon)}${i + 1}. ${a.title}<span class="state${isDone(a) ? '' : ' todo'}">${isDone(a) ? 'Done' : isOpen(i) ? 'Up next' : 'Not yet'}</span></h3>
      <div class="chips">${taught(a).map(id => chip(id)).join('')}</div>
      <ul class="tips">${(a.home || []).map(t => `<li>${tipHTML(t)}</li>`).join('')}</ul>`).join('')}
    <div class="row"><button class="primary" data-close>Done</button></div>`);
  hearChips(s);
  $('[data-close]', s).addEventListener('click', () => closeSheet('report'));
}

// ---------- Family voices ----------
// Recordings live in the browser on this device only (IndexedDB), keyed by word.
const voiceDB = {
  db: null,
  open() {
    return (this.db ||= new Promise((resolve, reject) => {
      const q = indexedDB.open('palavrinhas', 1);
      q.onupgradeneeded = () => q.result.createObjectStore('voices');
      q.onsuccess = () => resolve(q.result);
      q.onerror = () => reject(q.error);
    }));
  },
  async run(mode, fn) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const t = db.transaction('voices', mode), q = fn(t.objectStore('voices'));
      t.oncomplete = () => resolve(q.result);
      t.onerror = () => reject(t.error);
    });
  },
  get: id => voiceDB.run('readonly', s => s.get(id)),
  put: (id, blob) => voiceDB.run('readwrite', s => s.put(blob, id)),
  remove: id => voiceDB.run('readwrite', s => s.delete(id)),
  ids: () => voiceDB.run('readonly', s => s.getAllKeys()),
};
let familyIds = new Set();
voiceDB.ids().then(ids => { familyIds = new Set(ids); }).catch(() => {});
const familyBuffers = new Map();
// Pipo says a word as "Vaca!": that's the line a family recording replaces.
const familyLine = new Map(Object.values(WORDS).map(it => [LINES.exclaim(it), it.id]));
async function familyBuffer(id) {
  if (!familyIds.has(id) || !audio) return null;
  if (!familyBuffers.has(id)) {
    familyBuffers.set(id, voiceDB.get(id).then(blob => blob.arrayBuffer())
      .then(buf => new Promise((res, rej) => audio.decodeAudioData(buf, res, rej)))
      .catch(() => { familyBuffers.delete(id); return null; }));
  }
  return familyBuffers.get(id);
}
familyVoice = text => (familyLine.has(text) ? familyBuffer(familyLine.get(text)) : Promise.resolve(null));

const ICON = {
  rec: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="#fff"/></svg>',
  stop: '<svg viewBox="0 0 20 20"><rect x="4" y="4" width="12" height="12" rx="2" fill="#fff"/></svg>',
  play: '<svg viewBox="0 0 20 20"><path d="M6 3 L17 10 L6 17Z" fill="#2d1b69"/></svg>',
  remove: '<svg viewBox="0 0 20 20"><path d="M5 5 L15 15 M15 5 L5 15" stroke="#2d1b69" stroke-width="3" stroke-linecap="round"/></svg>',
};
function openFamily() {
  closeSettings();
  const canRecord = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder && window.indexedDB);
  const s = openSheet('family', `
    <h2>Family voices</h2>
    <p class="note">${canRecord
      ? 'Record yourself, or Grandma, saying a word, and Pipo plays your voice whenever he says it. Tap the red button, say the word after the beep, and it stops by itself. Recordings stay on this device.'
      : 'Recording needs the game opened from its web address (https), not from a file, in a browser that allows the microphone.'}</p>
    ${ADVENTURES.map(a => `<h3>${art(a.icon)}${a.title}</h3>${taught(a).map(id => `
      <div class="fam" data-word="${id}">${chip(id, false)}
        <button class="round play" ${familyIds.has(id) ? '' : 'hidden'} aria-label="Play">${ICON.play}</button>
        <button class="round remove" ${familyIds.has(id) ? '' : 'hidden'} aria-label="Remove">${ICON.remove}</button>
        <button class="round rec" ${canRecord ? '' : 'hidden'} aria-label="Record">${ICON.rec}</button>
      </div>`).join('')}`).join('')}
    <div class="row"><button class="primary" data-close>Done</button></div>`);
  hearChips(s);
  $('[data-close]', s).addEventListener('click', () => closeSheet('family'));
  s.querySelectorAll('.fam').forEach(row => {
    const id = row.dataset.word, [play, remove, rec] = ['.play', '.remove', '.rec'].map(c => $(c, row));
    const refresh = () => { play.hidden = remove.hidden = !familyIds.has(id); };
    play.addEventListener('click', async () => { startAudio(); const b = await familyBuffer(id); if (b) playRecording(b); });
    remove.addEventListener('click', async () => {
      await voiceDB.remove(id).catch(() => {});
      familyIds.delete(id); familyBuffers.delete(id); refresh();
    });
    rec.addEventListener('click', () => recordWord(id, rec).then(refresh));
  });
}
let micRecorder = null;
async function recordWord(id, btn) {
  if (micRecorder) { micRecorder.stop(); return; }
  startAudio();
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch { return; }
  const rec = new MediaRecorder(stream), chunks = [];
  rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  const stopped = new Promise(res => { rec.onstop = res; });
  tone(880, 0, .12, { gain: .15 }); // the beep
  await new Promise(res => setTimeout(res, 250));
  rec.start();
  micRecorder = rec;
  btn.classList.add('recording'); btn.innerHTML = ICON.stop;
  const timer = setTimeout(() => rec.state === 'recording' && rec.stop(), 2600);
  await stopped;
  clearTimeout(timer);
  micRecorder = null;
  stream.getTracks().forEach(t => t.stop());
  btn.classList.remove('recording'); btn.innerHTML = ICON.rec;
  if (!chunks.length) return;
  const blob = new Blob(chunks, { type: rec.mimeType || 'audio/mp4' });
  await voiceDB.put(id, blob).catch(() => {});
  familyIds.add(id); familyBuffers.delete(id);
  const b = await familyBuffer(id);
  if (b) playRecording(b);
}

const closeSettings = () => $('#settings').classList.remove('active');
$('#set-report').addEventListener('click', openReport);
$('#set-family').addEventListener('click', openFamily);
