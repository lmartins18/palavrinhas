// A cozinha: hungry friends at the table to feed, a fridge full of food, pots that play music,
// a toaster, a microwave and a birthday cake that plays "Parabéns a você".
(() => {
  const find = (cat, pt) => CATEGORIES.find(c => c.id === cat).items.find(it => it.pt === pt);
  const food = pt => find('comida', pt);
  const W = {
    frigorifico: { pt: 'frigorífico', g: 'm', en: 'fridge' },
    torradeira: { pt: 'torradeira', g: 'f', en: 'toaster' },
    microondas: { pt: 'micro-ondas', g: 'm', en: 'microwave' },
    ursinho: { pt: 'ursinho', g: 'm', en: 'teddy' },
  };
  const FRIENDS = [
    { it: find('familia', 'bebé'), e: 'bebé', likes: ['leite', 'banana', 'morango'] },
    { it: W.ursinho, e: 'ursinho', likes: ['bolo', 'morango', 'maçã'] },
    { it: find('familia', 'avó'), e: 'avó', likes: ['pão', 'queijo', 'laranja', 'ovo'] },
  ];
  // The fridge hands these out, four at a time.
  const POOL = ['maçã', 'banana', 'morango', 'laranja', 'pão', 'leite', 'bolo', 'queijo', 'ovo'].map(food);
  const eats = (a, f) => `${cap(withArticle(a))} ${f.pt === 'leite' ? 'bebe' : 'come'} ${withArticle(f)}!`;
  const noThanks = a => (a.g === 'f' ? 'Não, obrigada!' : SAY.noThanks);

  const phrases = ['Há mais comida!', 'Uma torrada!', 'Está pronto!', 'Parabéns!', 'Que música bonita!', 'Não, obrigada!'];
  for (const f of FRIENDS) for (const pt of f.likes) phrases.push(eats(f.it, food(pt)));

  // "Parabéns a você", as [note, beats].
  const HZ = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  const SONG = [
    ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
    ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
    ['G4', .75], ['G4', .25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
    ['F5', .75], ['F5', .25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2],
  ];
  const POTS = [['C', '#ef4444', '#b91c1c'], ['E', '#fb923c', '#c2410c'], ['G', '#facc15', '#ca8a04'],
                ['A', '#22c55e', '#15803d'], ['C2', '#3b82f6', '#1d4ed8']];
  const SLOTS = [35, 43.5, 52, 60.5];

  const BACKDROP = `<svg viewBox="0 0 100 100">
    <defs>
      <pattern id="kitchen-tile" width="5" height="10.85" patternUnits="userSpaceOnUse">
        <rect width="5" height="10.85" fill="#f4f8ff"/>
        <rect width="5" height="10.85" fill="none" stroke="#c7d7f0" stroke-width=".15"/>
        <path d="M2.5 3 L3.4 5.42 L2.5 7.85 L1.6 5.42Z" fill="#8fb0e6"/>
        <ellipse cx="2.5" cy="5.42" rx=".35" ry=".75" fill="#2f5fb3"/>
        <ellipse cx="0" cy="0" rx=".55" ry="1.2" fill="#8fb0e6"/><ellipse cx="5" cy="0" rx=".55" ry="1.2" fill="#8fb0e6"/>
        <ellipse cx="0" cy="10.85" rx=".55" ry="1.2" fill="#8fb0e6"/><ellipse cx="5" cy="10.85" rx=".55" ry="1.2" fill="#8fb0e6"/>
      </pattern>
      <pattern id="kitchen-floor" width="6" height="13" patternUnits="userSpaceOnUse">
        <rect width="6" height="13" fill="#e8a172"/><rect width="3" height="6.5" fill="#f6d2b0"/><rect x="3" y="6.5" width="3" height="6.5" fill="#f6d2b0"/>
      </pattern>
      <pattern id="kitchen-cloth" width="2" height="4.34" patternUnits="userSpaceOnUse">
        <rect width="2" height="4.34" fill="#fff"/>
        <rect width="1" height="4.34" fill="#ff6b6b" opacity=".55"/><rect width="2" height="2.17" fill="#ff6b6b" opacity=".55"/>
      </pattern>
      <linearGradient id="kitchen-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8ff"/><stop offset="1" stop-color="#d8f1ff"/></linearGradient>
    </defs>
    <rect width="100" height="100" fill="#fff3d6"/>
    <rect x="0" y="46" width="100" height="38" fill="url(#kitchen-tile)"/>
    <rect x="0" y="45" width="100" height="1.4" fill="#2f5fb3"/>
    <rect x="0" y="84" width="100" height="16" fill="url(#kitchen-floor)"/>
    <rect x="0" y="83.5" width="100" height="1" fill="#b8693e"/>

    <rect x="38.5" y="16.5" width="19" height="23" rx="1" fill="#fff"/>
    <rect x="40" y="18.5" width="16" height="19" fill="url(#kitchen-sky)"/>
    <ellipse cx="52" cy="23.5" rx="2.1" ry="4.4" fill="#ffd60a"/>
    <ellipse cx="44" cy="26" rx="3" ry="2.6" fill="#fff"/><ellipse cx="46.5" cy="25" rx="2.6" ry="3" fill="#fff"/>
    <rect x="47.6" y="18.5" width=".8" height="19" fill="#fff"/><rect x="40" y="27.6" width="16" height="1.3" fill="#fff"/>
    <rect x="37.5" y="38.5" width="21" height="2" rx=".6" fill="#f0e2c4"/>
    <path d="M37 15.5 H42 Q41 27 38.5 37 H37Z" fill="#ff6b6b"/><path d="M59 15.5 H54 Q55 27 57.5 37 H59Z" fill="#ff6b6b"/>
    <rect x="36.5" y="14.5" width="23" height="1.6" rx=".8" fill="#a0703f"/>

    <ellipse cx="31" cy="26" rx="3.4" ry="7.2" fill="#fff" stroke="#2f5fb3" stroke-width=".6"/>
    <path d="M31 26 V21 M31 26 H33" stroke="#2d1b69" stroke-width=".5" stroke-linecap="round"/>

    <rect x="65" y="21" width="33" height="1" rx=".5" fill="#6b7280"/>
    ${[68, 74.5, 81, 87.5, 94].map(x => `<rect x="${x - .15}" y="21.5" width=".3" height="2.4" fill="#6b7280"/>`).join('')}

    <rect x="64" y="55.5" width="36" height="3.5" rx=".8" fill="#f5e6c8"/>
    <rect x="65" y="59" width="35" height="29" fill="#7cc6b4"/>
    ${[65.5, 77.5, 89.5].map(x => `<rect x="${x}" y="61" width="10.5" height="25" rx="1" fill="#8fd3c2" stroke="#5aa894" stroke-width=".3"/>
      <ellipse cx="${x + 8.8}" cy="73" rx=".55" ry="1.2" fill="#2d1b69"/>`).join('')}
    <rect x="65" y="88" width="35" height="2" fill="#4f8f80"/>

    ${[37, 48, 59].map(x => `<rect x="${x - 4.5}" y="41" width="9" height="20" rx="3" fill="#b5793f"/>
      <rect x="${x - 3.3}" y="43" width="6.6" height="14" rx="2" fill="#cf9659"/>`).join('')}
    <rect x="31.5" y="73" width="2.2" height="20" rx=".6" fill="#8b5a2b"/><rect x="62.3" y="73" width="2.2" height="20" rx=".6" fill="#8b5a2b"/>
    <rect x="30" y="60" width="36" height="13" rx="1" fill="url(#kitchen-cloth)"/>
    <path d="M30 72 ${Array.from({ length: 12 }, (_, i) => `Q${31.5 + i * 3} 77 ${33 + i * 3} 72`).join(' ')} V71 H30Z" fill="url(#kitchen-cloth)"/>
    ${SLOTS.map(x => `<ellipse cx="${x}" cy="68" rx="3.8" ry="2.6" fill="#fff" stroke="#d1d5db" stroke-width=".3"/>`).join('')}
  </svg>`;

  const FRIDGE = `<svg viewBox="0 0 60 160" width="100%" height="100%" style="overflow:visible">
    <rect x="2" y="2" width="56" height="156" rx="8" fill="#8cc4f0"/>
    <rect x="6" y="54" width="48" height="98" rx="4" fill="#fffbe0"/>
    <rect x="6" y="84" width="48" height="2.5" fill="#e8dfb0"/><rect x="6" y="116" width="48" height="2.5" fill="#e8dfb0"/>
    <svg x="8" y="63" width="20" height="20" viewBox="0 0 100 100">${ART['leite']()}</svg><svg x="31" y="63" width="20" height="20" viewBox="0 0 100 100">${ART['maçã']()}</svg>
    <svg x="8" y="95" width="20" height="20" viewBox="0 0 100 100">${ART['queijo']()}</svg><svg x="31" y="95" width="20" height="20" viewBox="0 0 100 100">${ART['morango']()}</svg>
    <svg x="8" y="128" width="20" height="20" viewBox="0 0 100 100">${ART['ovo']()}</svg><svg x="31" y="128" width="20" height="20" viewBox="0 0 100 100">${ART['laranja']()}</svg>
    <rect x="2" y="2" width="56" height="48" rx="8" fill="#b8e0ff" stroke="#8cc4f0" stroke-width="1.5"/>
    <rect x="46" y="14" width="4.5" height="22" rx="2.2" fill="#5b8db8"/>
    <g class="door" style="transform-box: fill-box; transform-origin: 0% 50%">
      <rect x="2" y="52" width="56" height="106" rx="8" fill="#b8e0ff" stroke="#8cc4f0" stroke-width="1.5"/>
      <rect x="46" y="64" width="4.5" height="34" rx="2.2" fill="#5b8db8"/>
      <circle cx="15" cy="68" r="4.5" fill="#ff6b6b"/><circle cx="28" cy="74" r="3.8" fill="#ffd60a"/>
      <g transform="rotate(-7 21 104)">
        <rect x="9" y="94" width="24" height="20" fill="#fff"/>
        <circle cx="16" cy="101" r="3.5" fill="#ffd60a"/>
        <path d="M11 112 Q17 105 22 110 Q26 106 31 112Z" fill="#34c759"/>
      </g>
      <circle cx="21" cy="93" r="2.2" fill="#0a84ff"/>
    </g>
  </svg>`;

  const TOASTER = `<svg viewBox="0 0 70 50" width="100%" height="100%" style="overflow:visible">
    <g class="toast" style="transform-box: fill-box; transform-origin: 50% 100%">
      <rect x="16" y="1" width="16" height="19" rx="5" fill="#e3a25a" stroke="#b9772f" stroke-width="2"/>
      <rect x="38" y="1" width="16" height="19" rx="5" fill="#e3a25a" stroke="#b9772f" stroke-width="2"/>
    </g>
    <rect x="4" y="10" width="62" height="38" rx="12" fill="#ff6b6b"/>
    <rect x="9" y="13" width="52" height="7" rx="3.5" fill="#ff9a9a"/>
    <rect x="14" y="10" width="20" height="4" rx="2" fill="#7a1e1e"/><rect x="36" y="10" width="20" height="4" rx="2" fill="#7a1e1e"/>
    <rect x="63" y="25" width="7" height="5" rx="2" fill="#4b5563"/>
    <circle cx="17" cy="35" r="4" fill="#fff" opacity=".75"/>
    <rect x="10" y="46" width="8" height="4" rx="1.5" fill="#4b5563"/><rect x="52" y="46" width="8" height="4" rx="1.5" fill="#4b5563"/>
  </svg>`;

  const MICROWAVE = `<svg viewBox="0 0 80 52" width="100%" height="100%" style="overflow:visible">
    <rect x="2" y="2" width="76" height="48" rx="7" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2"/>
    <rect class="glass" x="8" y="8" width="46" height="36" rx="4" fill="#374151"/>
    <ellipse cx="31" cy="38" rx="16" ry="3" fill="#6b7280"/>
    <g class="spin" style="transform-box: fill-box; transform-origin: 50% 50%"><svg x="21" y="20" width="20" height="20" viewBox="0 0 100 100">${ART['leite']()}</svg></g>
    <rect x="58.5" y="8" width="16" height="10" rx="2" fill="#111827"/>
    <text class="time" x="66.5" y="15.2" font-size="5.6" fill="#34d399" text-anchor="middle" font-family="ui-monospace, Menlo, monospace">0:00</text>
    <circle cx="66.5" cy="27" r="3.6" fill="#9ca3af"/><circle cx="66.5" cy="38" r="3.6" fill="#9ca3af"/>
  </svg>`;

  const pot = (c, rim) => `<svg viewBox="0 0 60 56" width="100%" height="100%" style="overflow:visible">
    <circle cx="30" cy="5" r="4" fill="none" stroke="#6b7280" stroke-width="2.5"/>
    <rect x="26" y="8" width="8" height="8" rx="2" fill="#6b7280"/>
    <path d="M7 18 H53 V35 Q53 53 30 53 Q7 53 7 35Z" fill="${c}"/>
    <rect x="3" y="14" width="54" height="7" rx="3.5" fill="${rim}"/>
    <ellipse cx="19" cy="33" rx="4" ry="9" fill="#fff" opacity=".35"/>
  </svg>`;

  registerScene({
    id: 'kitchen',
    name: 'A cozinha!',
    label: 'Cozinha',
    icon: 'morango',
    intro: ['A cozinha!', 'Os amigos têm fome!'],
    phrases,
    words: [W.frigorifico, W.torradeira, W.microondas, W.ursinho],

    mount(api) {
      const { say, sfx, act, travel, fx, burst, after, every, pick, shuffle, english } = api;
      api.backdrop(BACKDROP);
      const svgThing = (svg, opts) => { const el = api.thing({ idle: null, ...opts }); el.innerHTML = svg; return el; };
      const at = el => [parseFloat(el.style.left), parseFloat(el.style.top)];

      // Friends at the table, hungry.
      const eaters = FRIENDS.map((f, i) => {
        const x = 37 + i * 11;
        const el = api.thing({ e: f.e, x, y: 52, size: 17, ask: f.it, onTap: el => {
          act(el, pick(['jump', 'wiggle', 'hop']), 700);
          say(SAY.name(f.it), english(f.it), SAY.hungry);
        } });
        return { el, it: f.it, likes: f.likes };
      });

      // Food on the plates. The fridge swaps them for others.
      let order = shuffle(POOL.slice(4));
      const foods = POOL.slice(0, 4).map((it, i) => {
        const x = SLOTS[i], y = 66;
        const el = api.thing({ e: it.pt, x, y, size: 11, idle: 'breathe' });
        return { el, x, y, it };
      });
      api.feeder({
        foods, eaters,
        likes: (f, eater) => eater.likes.includes(f.it.pt),
        onSelect: f => say(SAY.name(f.it), english(f.it)),
        onEat: (f, eater) => {
          act(eater.el, 'jump', 800);
          const [x, y] = at(eater.el);
          burst(x, y - 6, ['fx-coração', 'fx-estrela', 'fx-delicioso'], 7, { size: 4.5, spread: 12, up: true });
          say(eats(eater.it, f.it), SAY.yum);
        },
        onRefuse: (f, eater) => { act(eater.el, 'shake', 700); say(noThanks(eater.it)); },
      });

      // The fridge: open it and four new foods fly out onto the plates.
      let fridgeBusy = false;
      svgThing(FRIDGE, { x: 19, y: 55, w: 24, h: 64, z: 10, ask: W.frigorifico, onTap: el => {
        if (fridgeBusy) { act(el, 'wiggle', 500); return; }
        fridgeBusy = true;
        const door = el.querySelector('.door');
        door.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(-0.3)' }], { duration: 350, easing: 'ease-out', fill: 'forwards' });
        sfx.whoosh();
        say(SAY.name(W.frigorifico), english(W.frigorifico), 'Há mais comida!');
        if (order.length < 4) order = order.concat(shuffle(POOL.filter(it => !foods.some(f => f.it === it) && !order.includes(it))));
        const next = order.splice(0, 4);
        foods.forEach((f, i) => after(450 + i * 260, () => {
          order.push(f.it);
          f.it = next[i];
          f.el.style.transition = 'none';
          f.el.style.left = '21%'; f.el.style.top = '52%';
          f.el.innerHTML = art(f.it.pt);
          void f.el.offsetWidth;
          sfx.pop();
          travel(f.el, f.x, f.y, 650, { face: false }).then(() => act(f.el, 'squash', 400));
        }));
        after(450 + 4 * 260 + 700, () => {
          door.animate([{ transform: 'scaleX(-0.3)' }, { transform: 'scaleX(1)' }], { duration: 300, easing: 'ease-in', fill: 'forwards' });
          after(320, () => { sfx.tap(); fridgeBusy = false; });
        });
      } });

      // Pots on the rail: each one plays a note.
      let potTaps = 0;
      POTS.forEach(([note, c, rim], i) => {
        const w = 13 - i;
        const el = svgThing(pot(c, rim), { x: 68 + i * 6.5, y: 23 + w * .47, w, h: w * 56 / 60, z: 25, idle: 'sway', onTap: el => {
          sfx.note(NOTES[note]);
          act(el, 'wiggle', 600);
          const [x, y] = at(el);
          burst(x, y + 3, ['fx-nota', 'fx-nota'], 3, { size: 4, spread: 9, up: true });
          act(pick(eaters).el, 'hop', 450);
          if (++potTaps % 6 === 0) say('Que música bonita!');
        } });
        el.style.transformOrigin = '50% 0';
      });

      // The toaster pops up toast.
      let toasting = false;
      svgThing(TOASTER, { x: 81, y: 50.5, w: 15, h: 10.7, ask: W.torradeira, onTap: el => {
        if (toasting) return;
        toasting = true;
        say(SAY.name(W.torradeira), english(W.torradeira), 'Uma torrada!');
        act(el, 'squash', 500);
        after(450, () => {
          sfx.boing();
          el.querySelector('.toast').animate([
            { transform: 'translateY(0)' }, { transform: 'translateY(-260%) rotate(-25deg)', offset: .4 },
            { transform: 'translateY(-260%) rotate(25deg)', offset: .6 }, { transform: 'translateY(0)' },
          ], { duration: 1200, easing: 'ease-in-out' }).finished.then(() => { sfx.pop(); toasting = false; });
        });
      } });

      // The microwave heats the milk, counts down and dings.
      let cooking = false;
      svgThing(MICROWAVE, { x: 93, y: 49, w: 17, h: 11, ask: W.microondas, onTap: el => {
        if (cooking) return;
        cooking = true;
        say(SAY.name(W.microondas), english(W.microondas));
        const time = el.querySelector('.time');
        el.querySelector('.glass').animate([{ fill: '#374151' }, { fill: '#fde68a', offset: .08 }, { fill: '#fde68a', offset: .92 }, { fill: '#374151' }],
          { duration: 3000 });
        el.querySelector('.spin').animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(-1)' }, { transform: 'scaleX(1)' }],
          { duration: 1000, iterations: 3 });
        [3, 2, 1, 0].forEach((n, i) => after(i * 1000, () => { time.textContent = `0:0${n}`; if (n) sfx.tap(); }));
        after(3000, () => {
          sfx.note(NOTES.C2 * 2); after(250, () => sfx.note(NOTES.C2 * 2));
          act(el, 'jump', 700);
          const [x, y] = at(el);
          burst(x, y - 4, 'fx-fumo', 4, { size: 4.5, spread: 9, up: true });
          say('Está pronto!');
          after(700, () => { cooking = false; });
        });
      } });

      // The birthday cake plays "Parabéns a você", then the candles blow out.
      let singing = false;
      api.thing({ e: 'bolo-velas', x: 71, y: 49, size: 14, idle: 'breathe', onTap: el => {
        if (singing) return;
        singing = true;
        say('Parabéns!');
        el.classList.add('glow');
        burst(71, 44, 'fx-brilho', 6, { size: 4, spread: 10, up: true });
        const beat = 360;
        let t = 1100, beats = 0;
        for (const [n, len] of SONG) {
          const f = HZ[n], down = beats % 3 === 0;
          after(t, () => { sfx.note(f); if (down) act(pick(eaters).el, 'hop', 400); });
          t += len * beat; beats += len;
        }
        after(t + 300, () => {
          el.classList.remove('glow');
          fx(71, 42, 'fx-fumo', [{ transform: 'translateX(-6vmin) scale(.5)', opacity: 0 }, { transform: 'translateX(0) scale(1.3)', opacity: 1, offset: .4 },
            { transform: 'translateX(4vmin) scale(1.6)', opacity: 0 }], { size: 8, ms: 900, z: 150 });
          sfx.whoosh();
          eaters.forEach(({ el: e }) => act(e, 'jump', 800));
          api.celebrate('Parabéns!');
          after(1500, () => { singing = false; });
        });
      } });

      // A little bird visits the window sill.
      const bird = find('animais', 'pássaro');
      api.thing({ e: 'pássaro', x: 53, y: 36, size: 8, ask: bird, onTap: async el => {
        say(SAY.name(bird), SAY.sound(bird), english(bird));
        if (el.dataset.flying) return;
        el.dataset.flying = '1';
        await travel(el, 44, 24, 700);
        await travel(el, 53, 36, 700);
        el.style.scale = '1 1';
        delete el.dataset.flying;
      } });

      // Somebody at the table fidgets now and then.
      every(4500, () => {
        const { el } = pick(eaters);
        if (!el.getAnimations().some(a => !(a instanceof CSSAnimation))) act(el, pick(['hop', 'wiggle', 'squash']), 600);
      });
    },
  });
})();
