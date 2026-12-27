// A quinta: farm animals to poke and feed, a sun, a rain cloud, a hen that lays eggs that hatch,
// a mouse in the barn and a tractor that drives past.
(() => {
  const animal = pt => CATEGORIES.find(c => c.id === 'animais').items.find(it => it.pt === pt);
  const W = {
    sol: { pt: 'sol', g: 'm', en: 'sun' },
    nuvem: { pt: 'nuvem', g: 'f', en: 'cloud' },
    celeiro: { pt: 'celeiro', g: 'm', en: 'barn' },
    rato: { pt: 'rato', g: 'm', en: 'mouse', sound: 'Chi, chi!' },
    trator: { pt: 'trator', g: 'm', en: 'tractor', sound: 'Vrum, vrum!' },
    pintainho: { pt: 'pintainho', g: 'm', en: 'chick', sound: 'Piu, piu!' },
    cenoura: { pt: 'cenoura', g: 'f', en: 'carrot' },
    milho: { pt: 'milho', g: 'm', en: 'corn' },
    osso: { pt: 'osso', g: 'm', en: 'bone' },
    erva: { pt: 'erva', g: 'f', en: 'grass' },
    maca: CATEGORIES.find(c => c.id === 'comida').items.find(it => it.pt === 'maçã'),
    peixe: { pt: 'peixe', g: 'm', en: 'fish' },
  };
  const FOODS = [
    { e: 'cenoura', it: W.cenoura }, { e: 'milho', it: W.milho }, { e: 'maçã', it: W.maca },
    { e: 'osso', it: W.osso }, { e: 'peixe', it: W.peixe }, { e: 'erva', it: W.erva },
  ];
  // Who eats what.
  const LIKES = {
    vaca: ['erva'], ovelha: ['erva'], cavalo: ['cenoura', 'maçã', 'erva'], porco: ['maçã', 'milho', 'cenoura'],
    pato: ['milho'], galinha: ['milho'], 'cão': ['osso'], gato: ['peixe'],
  };
  const eats = (a, f) => `${cap(withArticle(a))} come ${withArticle(f)}!`;
  const noThanks = a => (a.g === 'f' ? 'Não, obrigada!' : SAY.noThanks);

  const phrases = ['Está a chover!', 'Um arco-íris!', 'A galinha pôs um ovo!', 'Um pintainho!', 'Não, obrigada!'];
  for (const [pt, foods] of Object.entries(LIKES)) {
    for (const f of foods) phrases.push(eats(animal(pt), FOODS.find(x => x.it.pt === f).it));
  }

  const BACKDROP = `<svg viewBox="0 0 100 100">
    <defs>
      <linearGradient id="farm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8ff"/><stop offset="1" stop-color="#d8f1ff"/></linearGradient>
      <linearGradient id="farm-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ee06a"/><stop offset="1" stop-color="#4fb447"/></linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#farm-sky)"/>
    <path d="M0 46 Q14 34 30 42 Q46 30 62 40 Q80 30 100 40 V60 H0Z" fill="#a8df8a"/>
    <path d="M0 52 Q25 42 50 50 Q75 42 100 50 V100 H0Z" fill="url(#farm-grass)"/>
    <g fill="#c98b4f">
      <rect x="0" y="45" width="100" height="1.4"/><rect x="0" y="50" width="100" height="1.4"/>
      ${Array.from({ length: 26 }, (_, i) => `<rect x="${i * 4}" y="43" width="0.9" height="10" rx="0.4"/>`).join('')}
    </g>
    <path d="M5 34 L14 22 L23 34Z" fill="#a52a2a"/>
    <rect x="6" y="33" width="16" height="27" fill="#d63c3c"/>
    <rect x="11" y="45" width="6" height="15" fill="#7a1e1e"/>
    <path d="M11 45 L17 60 M17 45 L11 60" stroke="#fff" stroke-width="0.6"/>
    <rect x="11" y="45" width="6" height="15" fill="none" stroke="#fff" stroke-width="0.6"/>
    <rect x="12.5" y="36" width="3" height="5" fill="#fff3c4" stroke="#fff" stroke-width="0.5"/>
    <g class="rainbow" opacity="0" fill="none" stroke-width="2.2">
      ${['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#0a84ff', '#5e5ce6', '#bf5af2'].map((c, i) =>
        `<path d="M${30 + i * 2.2} 52 A${22 - i * 2.2} ${30 - i * 2.6} 0 0 1 ${74 - i * 2.2} 52" stroke="${c}"/>`).join('')}
    </g>
    <ellipse cx="72" cy="63" rx="13" ry="6.5" fill="#4aa8ff"/>
    <ellipse cx="70" cy="62" rx="9" ry="3.5" fill="#8fd0ff" opacity=".7"/>
    <ellipse cx="43" cy="68" rx="8" ry="3.5" fill="#8b5a2b"/>
    <ellipse cx="42" cy="67.5" rx="5" ry="1.8" fill="#a0703f"/>
    <rect x="30" y="84" width="64" height="13" rx="3" fill="#c98b4f"/>
    <rect x="30" y="84" width="64" height="3" rx="1.5" fill="#e0a868"/>
  </svg>`;

  registerScene({
    id: 'farm',
    name: 'A quinta!',
    label: 'Quinta',
    icon: 'vaca',
    intro: ['A quinta!', 'Os animais têm fome!'],
    phrases,
    words: [W.sol, W.nuvem, W.celeiro, W.rato, W.trator, W.pintainho, W.cenoura, W.milho, W.osso, W.erva, W.peixe],

    mount(api) {
      const { say, sfx, act, travel, fx, burst, after, every, pick, english } = api;
      const sky = api.backdrop(BACKDROP);
      const hello = it => say(SAY.name(it), SAY.sound(it), english(it));

      // The sky: a sun to poke and a cloud that rains, then shows a rainbow.
      api.thing({ e: 'sol', x: 72, y: 22, size: 16, idle: 'breathe', ask: W.sol, onTap: el => {
        sfx.boing(); act(el, 'spin', 900); burst(72, 22, 'fx-brilho', 8);
        say(SAY.name(W.sol), english(W.sol));
      } });
      let raining = false;
      const cloud = api.thing({ e: 'nuvem', x: 40, y: 22, size: 17, idle: 'sway', ask: W.nuvem, onTap: el => {
        act(el, 'squash', 600);
        if (raining) return;
        raining = true;
        say('Está a chover!');
        const x = parseFloat(el.style.left);
        let drops = 0;
        const rain = every(90, () => {
          if (drops % 8 === 0) sfx.splash();
          fx(x - 7 + Math.random() * 14, 28, 'fx-gota', [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(38vmin)', opacity: 0.2 }],
            { size: 3.5, ms: 900, easing: 'ease-in', z: 60 });
          if (++drops > 34) {
            clearInterval(rain);
            sky.querySelector('.rainbow').animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }],
              { duration: 7000 });
            after(500, () => { say('Um arco-íris!'); sfx.yay(); });
            after(7000, () => { raining = false; });
          }
        });
      } });
      every(16000, () => travel(cloud, 30 + Math.random() * 28, null, 6000, { face: false }));

      // The barn: tap it and a mouse peeks out of the door.
      api.thing({ hotspot: true, idle: null, x: 14, y: 42, w: 36, h: 38, z: 30, ask: W.celeiro, onTap: () => {
        sfx.squeak();
        fx(14, 55, 'rato', [{ transform: 'translateY(60%) scale(.4)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1, offset: 0.2 },
          { transform: 'translateY(0) rotate(-8deg)', offset: 0.5 }, { transform: 'translateY(0) rotate(8deg)', offset: 0.7 },
          { transform: 'translateY(60%) scale(.4)', opacity: 0 }], { size: 10, ms: 2600, z: 35 });
        say(SAY.name(W.rato), SAY.sound(W.rato), english(W.rato));
      } });

      // The animals. Each one does its own thing when poked.
      const eaters = [];
      const add = (pt, e, x, y, size, move) => {
        const it = animal(pt);
        const el = api.thing({ e, x, y, size, ask: it, onTap: el => move(el, hello(it)) });
        eaters.push({ el, it });
        return el;
      };
      add('vaca', 'vaca', 31, 53, 19, el => { sfx.boing(); act(el, 'jump', 800); });
      add('ovelha', 'ovelha', 87, 47, 15, el => { sfx.boing(); act(el, 'spin', 900); burst(87, 47, 'nuvem', 5, { size: 4, spread: 10 }); });
      let galloping = false;
      add('cavalo', 'cavalo', 57, 48, 18, async el => {
        if (galloping) return;
        galloping = true;
        sfx.whoosh();
        await travel(el, 94, null, 1300);
        await travel(el, 57, null, 1300);
        el.style.scale = '1 1';
        galloping = false;
      });
      add('porco', 'porco', 43, 64, 15, el => {
        sfx.splash(); act(el, 'roll', 900); burst(43, 68, 'fx-lama', 7, { size: 2.5, spread: 9, up: true });
      });
      let swimming = false;
      add('pato', 'pato', 66, 60, 12, async el => {
        if (swimming) return;
        swimming = true;
        act(el, 'hop', 500);
        await travel(el, 79, null, 1800);
        burst(79, 64, 'fx-gota', 4, { size: 3, spread: 6, up: true });
        await travel(el, 66, null, 1800);
        el.style.scale = '1 1';
        swimming = false;
      });
      let eggs = 0;
      add('galinha', 'galinha', 21, 71, 12, (el, said) => {
        act(el, 'hop', 500);
        if (eggs >= 3) return;
        eggs++;
        said.then(() => { if (el.isConnected) layEgg(parseFloat(el.style.left) + 1 + eggs * 4.5); });
      });
      add('cão', 'cão', 57, 75, 14, el => { act(el, 'wiggle', 800); burst(57, 70, 'fx-coração', 5, { size: 4, spread: 10, up: true }); });
      add('gato', 'gato', 91, 66, 12, el => act(el, 'stretch', 900));

      function layEgg(x) {
        sfx.pop();
        say('A galinha pôs um ovo!');
        let hatched = false;
        const egg = api.thing({ e: 'ovo', x, y: 78, size: 7, idle: null, onTap: el => {
          if (hatched) return;
          hatched = true;
          act(el, 'wiggle', 600);
          after(600, () => { el.innerHTML = art('pintainho-ovo'); sfx.pop(); act(el, 'grow', 500); });
          after(1300, () => {
            el.innerHTML = art('pintainho'); sfx.squeak();
            el.classList.add('idle-bob');
            say('Um pintainho!', SAY.sound(W.pintainho));
            wander(el);
          });
        } });
        act(egg, 'grow', 500);
        return egg;
      }
      // A chick pecks around for a while, then runs off.
      function wander(chick) {
        let steps = 0;
        const t = every(2500, () => {
          if (++steps > 5) {
            clearInterval(t);
            travel(chick, -10, null, 2500).then(() => { chick.remove(); eggs--; });
            return;
          }
          travel(chick, 15 + Math.random() * 18, 72 + Math.random() * 8, 1400);
        });
      }

      // The tractor drives along behind the fence now and then.
      const tractor = api.thing({ e: 'trator', x: -12, y: 41, size: 10, idle: null, z: 20, onTap: el => {
        sfx.honk(); act(el, 'hop', 500);
        say(SAY.name(W.trator), SAY.sound(W.trator), english(W.trator));
      } });
      const drive = async () => {
        if (parseFloat(tractor.style.left) < 50) { await travel(tractor, 112, null, 9000); }
        else { await travel(tractor, -12, null, 9000); }
      };
      after(4000, drive);
      every(22000, drive);

      // Now and then somebody moves on their own, so the farm feels alive.
      every(5000, () => {
        const { el } = pick(eaters);
        if (!el.getAnimations().some(a => !(a instanceof CSSAnimation))) act(el, pick(['hop', 'wiggle', 'squash']), 600);
      });

      // Feeding: a tray of food along the bottom.
      const foods = FOODS.map((f, i) => {
        const x = 37 + i * 10.5, y = 90;
        const el = api.thing({ e: f.e, x, y, size: 10, idle: null, ask: f.it });
        return { el, x, y, it: f.it };
      });
      api.feeder({
        foods, eaters,
        likes: (food, eater) => LIKES[eater.it.pt].includes(food.it.pt),
        onSelect: food => say(SAY.name(food.it), english(food.it)),
        onEat: (food, eater) => {
          act(eater.el, 'jump', 800);
          const r = eater.el.style;
          burst(parseFloat(r.left), parseFloat(r.top) - 6, 'fx-coração', 6, { size: 4.5, spread: 11, up: true });
          say(eats(eater.it, food.it), SAY.yum);
        },
        onRefuse: (food, eater) => { act(eater.el, 'shake', 700); say(noThanks(eater.it)); },
      });
    },
  });
})();
