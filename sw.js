// Offline play: keeps the game and every recording on the phone, so it works in the car or with the
// Mac switched off. The game itself is fetched fresh whenever there is a network (so a new version
// shows up straight away) and comes from here when there isn't. Recordings never change (their names
// are hashes of what they say), so once saved they are always played from here.
importScripts('audio/manifest.js', 'audio/songs/timing.js');
const CACHE = 'palavrinhas';
const GAME = ['./', 'index.html', 'manifest.webmanifest', 'audio/manifest.js', 'audio/silence.wav', 'icons/icon.svg', 'icons/icon-180.png',
  'words.js', 'lessons.js', 'songs.js', 'audio/songs/timing.js', 'adventure.js', 'sing.js', 'grownups.js', 'art.js',
  ...['ui', 'animals', 'things', 'people', 'vehicles', 'scenery', 'season2', 'freeplay'].map(f => `art/${f}.js`),
  ...['farm', 'street', 'kitchen', 'bath'].map(f => `scenes/${f}.js`)];
const RECORDINGS = [...new Set(Object.values(VOICE_MANIFEST))].map(f => `audio/${f}`)
  .concat(Object.values(SONG_TIMING).map(t => `audio/songs/${t.file}`));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(GAME)).then(() => self.skipWaiting()));
});

// Save every recording in the background (a few at a time), and drop ones nothing says any more.
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const have = new Set((await cache.keys()).map(r => new URL(r.url).pathname.split('/').pop()));
    const want = new Set(RECORDINGS.map(p => p.split('/').pop()));
    for (const r of await cache.keys()) {
      const name = new URL(r.url).pathname.split('/').pop();
      if (name.endsWith('.mp3') && !want.has(name)) await cache.delete(r);
    }
    const todo = RECORDINGS.filter(p => !have.has(p.split('/').pop()));
    const next = async () => { for (let p; (p = todo.shift());) await cache.add(p).catch(() => {}); };
    await Promise.all([next(), next(), next(), next()]);
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (/\.(mp3|png|wav)$/.test(new URL(req.url).pathname)) {
    event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  // The game: the network first (giving up after a few seconds), then the saved copy.
  event.respondWith((async () => {
    try {
      const res = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(no, 4000))]);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    } catch {
      return (await caches.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});
