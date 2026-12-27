// O banho: a bubbly bath with a baby, a dog and a rubber duck to wash, bubbles that carry little
// pictures, a xylophone of colours on the side of the tub, a shower, a fish and a boat.
(() => {
  const word = pt => CATEGORIES.flatMap(c => c.items).find(it => it.pt === pt);
  const W = {
    patinho: { pt: 'patinho', g: 'm', en: 'rubber duck', sound: 'Quá, quá!' },
    chuveiro: { pt: 'chuveiro', g: 'm', en: 'shower' },
    toalha: { pt: 'toalha', g: 'f', en: 'towel' },
    sabonete: { pt: 'sabonete', g: 'm', en: 'soap' },
    esponja: { pt: 'esponja', g: 'f', en: 'sponge' },
    escova: { pt: 'escova de dentes', g: 'f', en: 'toothbrush' },
  };
  // What each bath-time tool does when it reaches someone.
  const USE = { 'escova de dentes': 'Escova os dentes!', sabonete: 'Tanta espuma!', esponja: 'Lava, lava!' };
  // Xylophone bars, longest (lowest note) first, in rainbow order.
  const BARS = ['vermelho', 'laranja', 'amarelo', 'verde', 'azul', 'roxo', 'cor-de-rosa', 'castanho']
    .map((pt, i) => ({ col: COLOURS.find(c => c.pt === pt), note: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C2'][i] }));

  const DUCK = `<svg viewBox="0 0 100 80" width="100%" height="100%" style="display:block;overflow:visible">
    <path d="M70 40 L98 26 L90 52Z" fill="#ffc400"/>
    <ellipse cx="58" cy="54" rx="40" ry="22" fill="#ffd60a"/>
    <ellipse cx="64" cy="50" rx="20" ry="11" fill="#ffc400"/>
    <circle cx="32" cy="28" r="21" fill="#ffd60a"/>
    <path d="M14 30 Q0 31 2 38 Q10 42 19 37Z" fill="#ff7a1a"/>
    <circle cx="27" cy="22" r="5" fill="#1d1d1f"/><circle cx="25.5" cy="20.5" r="1.8" fill="#fff"/>
    <ellipse cx="38" cy="32" rx="5" ry="3.5" fill="#ffa8c0"/>
  </svg>`;
  const TOWEL = `<svg viewBox="0 0 60 100" width="100%" height="100%" style="display:block;overflow:visible">
    <rect x="0" y="4" width="60" height="6" rx="3" fill="#b0b8c4"/>
    <path d="M8 7 H52 V92 Q52 98 46 98 H14 Q8 98 8 92Z" fill="#ff8fab"/>
    <rect x="8" y="70" width="44" height="6" fill="#fff"/><rect x="8" y="80" width="44" height="3" fill="#fff"/>
    <path d="M8 7 H52 V18 H8Z" fill="#ff6f96"/>
  </svg>`;

  // Wall, floor, the water and the back rim of the tub, behind everything.
  const BACKDROP = `<svg viewBox="0 0 100 100">
    <defs>
      <pattern id="bath-tiles" width="5" height="9" patternUnits="userSpaceOnUse">
        <rect width="5" height="9" fill="#a9dcff"/><rect x=".3" y=".5" width="4.4" height="8" rx=".7" fill="#d4efff"/>
      </pattern>
      <pattern id="bath-floor" width="8" height="10" patternUnits="userSpaceOnUse">
        <rect width="8" height="10" fill="#f6e7cf"/><rect width="4" height="5" fill="#ecd3ad"/><rect x="4" y="5" width="4" height="5" fill="#ecd3ad"/>
      </pattern>
    </defs>
    <rect width="100" height="64" fill="url(#bath-tiles)"/>
    <rect y="62" width="100" height="38" fill="url(#bath-floor)"/>
    <rect y="61.5" width="100" height="1.5" fill="#8fc0e6"/>
    <ellipse cx="60" cy="28" rx="6" ry="12.5" fill="#8fd3ff" stroke="#fff" stroke-width="8" vector-effect="non-scaling-stroke"/>
    <ellipse cx="58.5" cy="26" rx="2.6" ry="3" fill="#fff" opacity=".9"/><ellipse cx="61" cy="27.5" rx="2.2" ry="2.6" fill="#fff" opacity=".9"/>
    <rect x="1.5" y="41" width="19" height="2.2" rx="1" fill="#c98b4f"/>
    <rect x="92.4" y="0" width="1.4" height="24" fill="#9aa4b2"/>
    <circle cx="93.1" cy="24" r="1.2" fill="#9aa4b2"/>
    <rect x="20" y="47" width="74" height="7" fill="#7fd3ff"/>
    <rect x="19" y="46" width="76" height="2.6" rx="1.3" fill="#f2f7fc"/>
  </svg>`;
  // The front of the tub with its foam, in front of whoever is in the bath but behind the xylophone.
  const FRONT = `<svg viewBox="0 0 100 100">
    <path d="M19 52 H95 V82 Q95 92 85 92 H29 Q19 92 19 82Z" fill="#fff"/>
    <path d="M21 54 H93 V58 H21Z" fill="#e6f2fb"/>
    <ellipse cx="26" cy="93" rx="2.5" ry="2" fill="#ffcc00"/><ellipse cx="88" cy="93" rx="2.5" ry="2" fill="#ffcc00"/>
    <rect x="25" y="69" width="68" height="1.4" rx=".7" fill="#a0703f"/>
    <rect x="25" y="82.5" width="68" height="1.4" rx=".7" fill="#a0703f"/>
    <g fill="#fff">
      ${Array.from({ length: 30 }, (_, i) => {
        const x = 20 + i * 2.55, r = 2.6 + ((i * 7) % 5) * 0.45;
        return `<ellipse cx="${x}" cy="${49.5 - (i % 3) * 0.8}" rx="${(r * 0.55).toFixed(2)}" ry="${r.toFixed(2)}"/>`;
      }).join('')}
    </g>
    <g fill="#e9f6ff">
      ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${23 + i * 6.3}" cy="${47.5 + (i % 2)}" rx="1.1" ry="2"/>`).join('')}
    </g>
    <rect x="18" y="51" width="78" height="3" rx="1.5" fill="#fff"/>
  </svg>`;

  registerScene({
    id: 'bath',
    name: 'O banho!',
    label: 'Banho',
    icon: 'banheira',
    intro: ['O banho!', 'Vamos tomar banho!'],
    phrases: ['Chape, chape!', 'Água quentinha!', ...Object.values(USE)],
    words: Object.values(W),

    mount(api) {
      const { say, sfx, act, travel, fx, burst, after, every, pick, english } = api;
      api.backdrop(BACKDROP);
      const front = api.backdrop(FRONT);
      front.style.zIndex = 55;
      front.style.pointerEvents = 'none';
      const hello = it => say(SAY.name(it), SAY.sound(it), english(it));
      const at = el => [parseFloat(el.style.left), parseFloat(el.style.top)];

      // Splash anywhere in the water.
      api.thing({ hotspot: true, idle: null, x: 57, y: 50, w: 160, h: 9, z: 40, onTap: (el, ev) => {
        const r = api.stage.getBoundingClientRect();
        const x = ((ev.clientX - r.left) / r.width) * 100 || 57;
        sfx.splash();
        burst(x, 48, ['fx-gota', 'fx-gota'], 7, { size: 4, spread: 12, up: true });
        say('Chape, chape!');
      } });

      // Who's in the bath.
      const baby = api.thing({ e: 'bebé', x: 40, y: 37.5, size: 18, z: 44, idle: 'breathe', ask: word('bebé'), onTap: el => {
        sfx.squeak(); act(el, 'jump', 800);
        burst(...at(el), 'fx-bolha', 6, { size: 5, spread: 12, up: true });
        say(SAY.name(word('bebé')), english(word('bebé')));
      } });
      const dog = api.thing({ e: 'cão', x: 56, y: 38, size: 17, z: 44, idle: 'bob', ask: word('cão'), onTap: el => {
        sfx.splash(); act(el, 'shake', 700);
        burst(...at(el), 'fx-gota', 8, { size: 4, spread: 13 });
        hello(word('cão'));
      } });
      let swimming = false;
      const duck = api.thing({ x: 72, y: 42, w: 17, h: 13.5, z: 48, idle: 'sway', ask: W.patinho, onTap: async el => {
        sfx.squeak(); act(el, 'squash', 500);
        hello(W.patinho);
        if (swimming) return;
        swimming = true;
        const home = parseFloat(el.style.left);
        await travel(el, home < 72 ? 80 : 64, null, 1600);
        el.style.scale = '1 1';
        swimming = false;
      } });
      duck.innerHTML = DUCK;
      let sailing = false;
      api.thing({ e: 'barco', x: 84, y: 37, size: 14, z: 43, idle: 'sway', ask: word('barco'), onTap: async el => {
        sfx.whoosh(); act(el, 'wiggle', 800);
        say(SAY.name(word('barco')), english(word('barco')));
        if (sailing) return;
        sailing = true;
        await travel(el, 78, null, 1500);
        await travel(el, 84, null, 1500);
        el.style.scale = '1 1';
        sailing = false;
      } });
      const fish = api.thing({ e: 'peixe', x: 27, y: 43, size: 12, z: 46, idle: 'bob', ask: word('peixe'), onTap: el => {
        sfx.splash(); act(el, 'jump', 800);
        burst(...at(el), 'fx-gota', 6, { size: 4, spread: 10, up: true });
        say(SAY.name(word('peixe')), english(word('peixe')));
      } });
      every(7000, () => {
        const x = parseFloat(fish.style.left) < 26 ? 28 + Math.random() * 1.5 : 24 + Math.random() * 1.5;
        travel(fish, x, null, 2500).then(() => { fish.style.scale = '1 1'; });
      });

      // The shower rains warm water into the tub.
      let showering = false;
      api.thing({ e: 'chuveiro', x: 89, y: 29, size: 13, idle: null, z: 30, ask: W.chuveiro, onTap: el => {
        act(el, 'wiggle', 600);
        say(SAY.name(W.chuveiro), 'Água quentinha!');
        if (showering) return;
        showering = true;
        let drops = 0;
        const rain = every(70, () => {
          if (drops % 10 === 0) sfx.splash();
          fx(84 + Math.random() * 5, 33, 'fx-gota', [{ transform: 'translate(0, 0)', opacity: 1 },
            { transform: `translate(${-4 - Math.random() * 8}vmin, 16vmin)`, opacity: 0.2 }], { size: 3, ms: 650, easing: 'ease-in', z: 50 });
          if (++drops > 45) { clearInterval(rain); showering = false; }
        });
      } });

      // The towel swings on its rail.
      const towel = api.thing({ x: 27, y: 27, w: 12, h: 19, z: 20, idle: null, ask: W.toalha, onTap: el => {
        sfx.whoosh(); act(el, 'wiggle', 900);
        say(SAY.name(W.toalha), english(W.toalha));
      } });
      towel.innerHTML = TOWEL;
      towel.style.transformOrigin = '50% 5%';

      // The xylophone on the side of the tub: each bar sings its note and says its colour.
      let notes = 0;
      BARS.forEach(({ col, note }, i) => {
        const x = 28.5 + i * 8.6, y = 76;
        const bar = api.thing({ hotspot: true, idle: null, x, y, w: 13, h: 24 - i * 1.3, z: 76, label: col.pt, onTap: el => {
          sfx.note(NOTES[note]); act(el, 'squash', 350);
          burst(x, y - 12, ['fx-nota', 'fx-nota'], 2, { size: 5, spread: 9, up: true });
          say(SAY.colour(col));
          if (++notes % 12 === 0) after(900, () => api.party(7000));
        } });
        Object.assign(bar.style, {
          background: `linear-gradient(${col.c}, ${col.c}) padding-box, linear-gradient(rgba(255,255,255,.5), rgba(0,0,0,.18)) border-box`,
          border: '0.6vmin solid transparent', borderRadius: '2.5vmin',
          boxShadow: `inset 0 1.2vmin 0 rgba(255,255,255,.35), 0 1vmin 0 rgba(0,0,0,.18)`,
        });
      });

      // Bath-time tools: drag one (or tap it, then tap someone) to wash the baby, the dog or the duck.
      const tools = [
        { e: 'escova de dentes', it: W.escova, x: 6, y: 34, size: 10 },
        { e: 'sabonete', it: W.sabonete, x: 14, y: 36, size: 9 },
        { e: 'esponja', it: W.esponja, x: 15, y: 64, size: 10 },
      ].map(t => ({ ...t, el: api.thing({ e: t.e, x: t.x, y: t.y, size: t.size, idle: null, ask: t.it }) }));
      api.feeder({
        foods: tools,
        eaters: [{ el: baby, it: word('bebé') }, { el: dog, it: word('cão') }, { el: duck, it: W.patinho }],
        // The duck has no teeth to brush.
        likes: (tool, who) => !(who.it === W.patinho && tool.it === W.escova),
        sound: () => sfx.splash(),
        onSelect: tool => say(SAY.name(tool.it), english(tool.it)),
        onEat: (tool, who) => {
          act(who.el, 'wiggle', 800);
          const [x, y] = at(who.el);
          burst(x, y, tool.it === W.escova ? 'fx-brilho' : 'fx-bolha', 9, { size: 5, spread: 13, up: true });
          if (tool.it === W.sabonete) for (let i = 0; i < 3; i++) after(i * 250, () => bubble(x - 6 + i * 6));
          say(USE[tool.it.pt]);
        },
        onRefuse: (tool, who) => { act(who.el, 'shake', 700); say(SAY.noThanks); },
      });

      // Bubbles float up out of the bath, each with a little picture inside. Pop!
      const pictures = CATEGORIES.filter(c => ['animais', 'transportes', 'comida'].includes(c.id)).flatMap(c => c.items);
      const pop = (el, it, tapped) => {
        if (!el.isConnected || el.dataset.popped) return;
        el.dataset.popped = '1';
        const [x, y] = at(el);
        if (tapped) {
          sfx.pop();
          burst(x, y, ['fx-bolha', 'fx-brilho'], 6, { size: 4, spread: 10 });
          say(SAY.name(it), SAY.sound(it), english(it));
        }
        el.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }], { duration: tapped ? 220 : 500 })
          .finished.then(() => el.remove(), () => el.remove());
      };
      function bubble(x = 25 + Math.random() * 62) {
        if (document.querySelectorAll('#stage .bubble').length >= 5) return;
        const showing = new Set([...document.querySelectorAll('#stage .bubble')].map(b => b.textContent));
        const it = pick(pictures.filter(p => !showing.has(p.e)));
        const el = api.thing({ e: it.e, x, y: 47, w: 16, h: 16, size: 8.5, z: 60, idle: 'sway', onTap: () => pop(el, it, true) });
        el.classList.add('bubble');
        Object.assign(el.style, {
          borderRadius: '50%', border: '0.5vmin solid rgba(255,255,255,.85)',
          background: 'radial-gradient(circle at 30% 28%, rgba(255,255,255,.95) 0 9%, rgba(255,255,255,.25) 10% 45%, rgba(160,215,255,.35) 75%, rgba(255,160,230,.35))',
        });
        act(el, 'grow', 500);
        const top = 24 + Math.random() * 8;
        travel(el, Math.min(90, Math.max(22, x - 6 + Math.random() * 12)), top, 6500 + Math.random() * 2500, { face: false })
          .then(() => after(1200, () => pop(el, it, false)));
      }
      after(800, bubble);
      every(2200, () => bubble());

      // Now and then somebody splashes about on their own.
      every(6000, () => {
        const el = pick([baby, dog, duck]);
        if (!el.getAnimations().some(a => !(a instanceof CSSAnimation))) act(el, pick(['hop', 'wiggle', 'squash']), 600);
      });
    },
  });
})();
