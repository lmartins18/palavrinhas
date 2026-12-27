// A rua: a city street full of vehicles. Cars, a bus, a lorry, a motorbike, a fire engine and an
// ambulance drive in two lanes and stop at the traffic light; a bike rides on the pavement, a train
// chugs over the viaduct, a plane flies past, a helicopter hovers and a boat sails on the river.
(() => {
  const vehicle = pt => CATEGORIES.find(c => c.id === 'transportes').items.find(it => it.pt === pt);
  const colour = pt => COLOURS.find(c => c.pt === pt);
  const W = {
    bombeiros: { pt: 'carro dos bombeiros', g: 'm', en: 'fire engine', sound: 'Ni-nó, ni-nó!' },
    ambulancia: { pt: 'ambulância', g: 'f', en: 'ambulance', sound: 'Ni-nó, ni-nó!' },
    helicoptero: { pt: 'helicóptero', g: 'm', en: 'helicopter' },
    semaforo: { pt: 'semáforo', g: 'm', en: 'traffic light' },
  };

  const BUILDINGS = [
    [0, 24, 9, '#ffd166'], [9, 20, 8, '#ef8fa8'], [17, 27, 10, '#7ec8e3'], [27, 22, 8, '#f4f1de'],
    [35, 26, 9, '#ffb38a'], [44, 19, 8, '#b9e28c'], [52, 25, 9, '#c3a6ff'],
  ];
  const building = ([x, top, w, c]) => {
    const rows = Math.floor((49 - top - 5) / 5.5), cols = Math.max(2, Math.floor(w / 3));
    const windows = [];
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < cols; k++) {
        windows.push(`<rect x="${x + 1 + k * ((w - 2) / cols) + 0.4}" y="${top + 4 + r * 5.5}" width="${(w - 2) / cols - 0.8}" height="3.2" rx="0.4" fill="${(r + k) % 3 ? '#5aa9e6' : '#fff3b0'}"/>`);
      }
    }
    return `<path d="M${x - 0.3} ${top} L${x + w / 2} ${top - 4} L${x + w + 0.3} ${top}Z" fill="#e2683c"/>
      <rect x="${x}" y="${top}" width="${w}" height="${50 - top}" fill="${c}"/>${windows.join('')}`;
  };
  const BACKDROP = `<svg viewBox="0 0 100 100">
    <defs>
      <linearGradient id="street-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec3ff"/><stop offset="1" stop-color="#d6f0ff"/></linearGradient>
      <linearGradient id="street-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ab8ff"/><stop offset="1" stop-color="#2f86e0"/></linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#street-sky)"/>
    <g fill="#fff" opacity=".85">
      <ellipse cx="70" cy="22" rx="7" ry="3"/><ellipse cx="75" cy="20" rx="5" ry="3.2"/>
      <ellipse cx="90" cy="31" rx="5" ry="2.2"/><ellipse cx="38" cy="14" rx="5" ry="2.2"/>
    </g>
    <rect x="60" y="37" width="40" height="15" fill="url(#street-river)"/>
    <path d="M62 41 h6 M74 44 h7 M86 40 h6 M66 47 h5 M80 48 h8" stroke="#bfe6ff" stroke-width="0.6" stroke-linecap="round"/>
    <path d="M60 37 Q61 36 62 37 V52 H60Z" fill="#7fbf5f"/>
    ${BUILDINGS.map(building).join('')}
    <rect x="0" y="49" width="100" height="2.6" fill="#8e8e93"/>
    <rect x="0" y="48.4" width="100" height="0.7" fill="#3a3a3c"/>
    <g fill="#a1a1a6">
      ${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 10} 51.6 h10 v4.4 h-1.6 a3.4 3.4 0 0 0 -6.8 0 h-1.6Z"/>`).join('')}
    </g>
    <rect x="0" y="56" width="100" height="8" fill="#ddd6c8"/>
    ${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 5}" y="56" width="0.25" height="8" fill="#c4bba9"/>`).join('')}
    <rect x="0" y="63.2" width="100" height="0.9" fill="#a39a88"/>
    <rect x="0" y="64" width="100" height="36" fill="#4a4a55"/>
    ${Array.from({ length: 13 }, (_, i) => i * 8 + 1).filter(x => x + 4 < 43 || x > 51)
      .map(x => `<rect x="${x}" y="80.6" width="4" height="0.9" rx="0.3" fill="#f5f5f5"/>`).join('')}
    ${[66, 70, 74, 78, 82, 86, 90, 94].map(y => `<rect x="44" y="${y}" width="6" height="2" fill="#f5f5f5"/>`).join('')}
    <rect x="51" y="65" width="0.6" height="15" fill="#f5f5f5"/>
    <rect x="42.4" y="81.5" width="0.6" height="15.5" fill="#f5f5f5"/>
  </svg>`;

  const LIGHT_SVG = `<svg viewBox="0 0 40 104" width="100%" height="100%" aria-hidden="true">
    <rect x="17" y="56" width="6" height="48" rx="2" fill="#636366"/>
    <rect x="4" y="2" width="32" height="60" rx="9" fill="#2c2c2e"/>
    ${['vermelho', 'amarelo', 'verde'].map((c, i) => `
      <circle class="glow-${c}" cx="20" cy="${15 + i * 18}" r="11" opacity="0"/>
      <circle class="lamp-${c}" cx="20" cy="${15 + i * 18}" r="7.5"/>`).join('')}
  </svg>`;
  const LAMP = {
    vermelho: ['#ff3b30', '#4d1b18'], amarelo: ['#ffcc00', '#4d4212'], verde: ['#34c759', '#163d20'],
  };
  const NEXT = { verde: 'amarelo', amarelo: 'vermelho', vermelho: 'verde' };
  const HOLD = { verde: 9000, amarelo: 2200, vermelho: 6500 };

  registerScene({
    id: 'street',
    name: 'A rua!',
    label: 'Rua',
    icon: 'carro',
    intro: ['A rua!', 'Olha os carros!'],
    phrases: ['Trrim, trrim!', 'Pára!', 'Vamos!'],
    words: [W.bombeiros, W.ambulancia, W.helicoptero, W.semaforo],

    mount(api) {
      const { say, sfx, act, travel, fx, burst, after, every, english } = api;
      api.backdrop(BACKDROP);
      const hello = it => say(SAY.name(it), SAY.sound(it), english(it));
      const rect = () => api.stage.getBoundingClientRect();
      // Sizes are in vmin; road positions are % of the stage width.
      let vminPct = 1;
      const measure = () => { const r = rect(); vminPct = Math.min(r.width, r.height) / r.width; };
      measure();
      addEventListener('resize', measure);

      const siren = el => {
        [0, 550, 1100, 1650].forEach(ms => after(ms, () => sfx.honk()));
        const lamp = document.createElement('span');
        lamp.innerHTML = art('fx-sirene');
        lamp.style.cssText = 'position:absolute;left:50%;top:-32%;translate:-50% 0;width:42%;height:42%;pointer-events:none';
        el.append(lamp);
        lamp.animate([{ opacity: 1, transform: 'scale(1.15)' }, { opacity: 0.2, transform: 'scale(.9)' }],
          { duration: 230, iterations: 14, direction: 'alternate' }).finished.then(() => lamp.remove(), () => lamp.remove());
      };
      const wheelie = el => el.animate([{ transform: 'none' }, { transform: 'rotate(16deg) translateY(-8%)', offset: 0.3 },
        { transform: 'rotate(12deg) translateY(-6%)', offset: 0.7 }, { transform: 'none' }], { duration: 1000, easing: 'ease-out' });
      const bell = () => { sfx.note(2093); after(180, () => sfx.note(2093)); };
      const rotor = () => { for (let i = 0; i < 10; i++) after(i * 85, () => sfx.tap()); };

      // ---------- The traffic light: tap to change colour; cars stop on red and go on green ----------
      let light = 'verde', changedAt = Date.now(), crossingUntil = 0;
      const lightEl = api.thing({ x: 53, y: 50, w: 10, h: 26, size: 10, idle: null, ask: W.semaforo, label: 'semáforo', onTap: el => {
        setLight(NEXT[light]);
        sfx.tap(); act(el, 'squash', 500);
        const col = colour(light);
        say(SAY.colour(col), light === 'vermelho' ? 'Pára!' : light === 'verde' ? 'Vamos!' : null);
      } });
      lightEl.innerHTML = LIGHT_SVG;
      const paint = () => {
        for (const [c, [on, off]] of Object.entries(LAMP)) {
          lightEl.querySelector(`.lamp-${c}`).setAttribute('fill', c === light ? on : off);
          const glow = lightEl.querySelector(`.glow-${c}`);
          glow.setAttribute('fill', on);
          glow.setAttribute('opacity', c === light ? '0.45' : '0');
        }
      };
      function setLight(c) {
        light = c; changedAt = Date.now(); paint();
        if (c === 'vermelho') after(700, crossRoad);
      }
      paint();
      every(250, () => { if (Date.now() - changedAt > HOLD[light]) setLight(NEXT[light]); });

      // On red, people (and a dog) walk over the zebra crossing.
      function crossRoad() {
        if (light !== 'vermelho') return;
        const walkers = api.shuffle(['criança', 'senhora', 'cão', 'gato']).slice(0, 2);
        crossingUntil = Date.now() + 5600;
        walkers.forEach((e, i) => after(i * 900, () => {
          const frames = Array.from({ length: 11 }, (_, k) => ({
            transform: `translateY(${k * 4.6}vmin) rotate(${k % 2 ? 6 : -6}deg)`, opacity: k === 10 ? 0 : 1,
          }));
          fx(47, 60, e, frames, { size: 9, ms: 4600, easing: 'linear', z: 96 });
        }));
      }

      // ---------- Road traffic: two lanes that wrap around ----------
      const X0 = -20, X1 = 120, L = X1 - X0;
      const lanes = [
        { y: 72, dir: -1, stopX: 51.6, cars: [] }, // drives to the left, stops right of the crossing
        { y: 88, dir: 1, stopX: 42.8, cars: [] }, // drives to the right, stops left of the crossing
      ];
      const xOf = (lane, s) => (lane.dir > 0 ? X0 + s : X1 - s);
      const stopAt = (lane, len) => (lane.dir > 0 ? lane.stopX - len / 2 - X0 : X1 - (lane.stopX + len / 2));
      const road = (lane, { e, it, size, speed, ask = true, tap }) => {
        const car = { lane, size, v: speed, cur: speed, s: 0, rush: 0 };
        car.el = api.thing({ e, x: -30, y: lane.y, size, idle: null, ask: ask ? it : undefined, onTap: el => {
          hello(it); act(el, 'hop', 500); tap(el, car);
        } });
        car.el.style.transition = 'none';
        if (lane.dir > 0) car.el.style.scale = '-1 1';
        lane.cars.push(car);
        return car;
      };
      const honk = () => { sfx.honk(); };
      road(lanes[0], { e: 'carro', it: vehicle('carro'), size: 14, speed: 9, tap: honk });
      road(lanes[0], { e: 'autocarro', it: vehicle('autocarro'), size: 18, speed: 7.5, tap: honk });
      road(lanes[0], { e: 'bombeiros', it: W.bombeiros, size: 16, speed: 8.5, tap: (el, car) => { siren(el); car.rush = performance.now() + 3000; } });
      road(lanes[0], { e: 'mota', it: vehicle('mota'), size: 13, speed: 10, tap: el => { sfx.whoosh(); wheelie(el); } });
      road(lanes[1], { e: 'camião', it: vehicle('camião'), size: 17, speed: 7, tap: honk });
      road(lanes[1], { e: 'ambulância', it: W.ambulancia, size: 15, speed: 8.5, tap: (el, car) => { siren(el); car.rush = performance.now() + 3000; } });
      road(lanes[1], { e: 'jipe', it: vehicle('carro'), size: 14, speed: 9, ask: false, tap: honk });
      for (const lane of lanes) {
        lane.cars.forEach((car, i) => { car.s = (i * L) / lane.cars.length + Math.random() * 6; });
      }

      function drive(dt, now) {
        const stopping = light !== 'verde' || Date.now() < crossingUntil;
        for (const lane of lanes) {
          for (const car of lane.cars) {
            const len = car.size * vminPct * 1.1;
            // Keep a gap behind whoever is ahead in this lane.
            let cap = Infinity;
            for (const other of lane.cars) {
              if (other === car) continue;
              const ahead = (other.s - car.s + L) % L;
              cap = Math.min(cap, car.s + ahead - (len + other.size * vminPct * 1.1) / 2 - 2.5);
            }
            if (stopping) {
              const line = stopAt(lane, len);
              const goOnAmber = light === 'amarelo' && Date.now() >= crossingUntil && line - car.s < 6;
              if (car.s <= line + 0.3 && !goOnAmber) cap = Math.min(cap, line);
            }
            const want = Math.min(car.rush > now ? car.v * 1.8 : car.v, Math.max(0, cap - car.s) * 2.2);
            car.cur += (want - car.cur) * Math.min(1, dt * (want < car.cur ? 8 : 1.5));
            car.s = Math.max(car.s, Math.min(car.s + car.cur * dt, cap));
            if (car.s >= L) car.s -= L;
            car.el.style.left = `${xOf(lane, car.s)}%`;
          }
        }
      }

      // ---------- The bike rides along the pavement ----------
      const bikeIt = vehicle('bicicleta');
      const bike = { s: 30 };
      const bikeEl = api.thing({ e: 'bicicleta', x: 10, y: 58.5, size: 12, idle: null, ask: bikeIt, onTap: el => {
        bell(); act(el, 'hop', 500);
        say(SAY.name(bikeIt), 'Trrim, trrim!', english(bikeIt));
      } });
      bikeEl.style.transition = 'none';
      bikeEl.style.scale = '-1 1';

      // ---------- The train over the viaduct ----------
      const trainIt = vehicle('comboio');
      const train = { x: 200, active: false };
      const trainTap = el => {
        sfx.squeak(); after(260, () => sfx.squeak());
        act(el, 'hop', 500);
        say(SAY.name(trainIt), SAY.sound(trainIt), english(trainIt));
      };
      const cars = ['comboio', 'carruagem', 'carruagem', 'carruagem'].map((e, i) => {
        const el = api.thing({ e, x: 200, y: 43.5, size: 13, idle: null, z: 44, onTap: trainTap });
        el.style.transition = 'none';
        return el;
      });
      const startTrain = () => {
        if (train.active) return;
        train.active = true;
        train.x = 115;
        sfx.squeak();
      };
      after(2500, startTrain);
      every(24000, startTrain);
      every(320, () => {
        if (!train.active || train.x > 100 || train.x < -5) return;
        fx(train.x - 13 * vminPct * 0.18, 36.5, 'nuvem', [{ transform: 'translate(0, 0) scale(.4)', opacity: 0.9 },
          { transform: 'translate(5vmin, -9vmin) scale(1.4)', opacity: 0 }], { size: 4.5, ms: 1500, z: 43 });
      });
      function runTrain(dt) {
        if (!train.active) return;
        train.x -= 11 * dt;
        const gap = 13 * vminPct * 0.98;
        cars.forEach((el, i) => { el.style.left = `${train.x + i * gap}%`; });
        if (train.x + 4 * gap < -15) { train.active = false; cars.forEach(el => { el.style.left = '200%'; }); }
      }

      // ---------- The plane flies across the sky now and then ----------
      const planeIt = vehicle('avião');
      let flying = false;
      const plane = api.thing({ e: 'avião', x: -14, y: 22, size: 12, idle: null, z: 30, onTap: el => {
        sfx.whoosh(); act(el, 'spin', 900);
        say(SAY.name(planeIt), english(planeIt));
      } });
      plane.style.rotate = '45deg';
      plane.style.transition = 'none';
      const fly = async () => {
        if (flying) return;
        flying = true;
        await travel(plane, 114, null, 8000, { face: false });
        plane.style.transition = 'none';
        plane.style.left = '-14%';
        flying = false;
      };
      every(250, () => {
        if (!flying) return;
        const r = plane.getBoundingClientRect(), s = rect();
        const x = ((r.left + r.width * 0.15 - s.left) / s.width) * 100;
        if (x > 0 && x < 100) fx(x, 22.5, 'fx-fumo', [{ opacity: 0.8, transform: 'scale(.5)' }, { opacity: 0, transform: 'scale(1.3)' }],
          { size: 2.4, ms: 1200, z: 29 });
      });
      after(6000, fly);
      every(17000, fly);

      // ---------- The helicopter hovers over the town ----------
      const heliIt = W.helicoptero;
      const heli = api.thing({ e: 'helicóptero', x: 24, y: 32, size: 13, idle: 'bob', z: 31, ask: heliIt, onTap: el => {
        rotor(); act(el, 'jump', 900);
        say(SAY.name(heliIt), english(heliIt));
      } });
      every(9000, () => travel(heli, 14 + Math.random() * 30, 29 + Math.random() * 6, 3200));

      // ---------- The boat on the river ----------
      const boatIt = vehicle('barco');
      const boat = api.thing({ e: 'barco', x: 84, y: 41, size: 13, idle: 'sway', z: 42, ask: boatIt, onTap: el => {
        sfx.honk(); act(el, 'hop', 600);
        burst(parseFloat(el.style.left), 46, 'fx-gota', 5, { size: 3, spread: 8, up: true });
        say(SAY.name(boatIt), english(boatIt));
      } });
      every(10000, () => travel(boat, 70 + Math.random() * 24, null, 4000));

      // One loop moves everything that drives.
      let last = performance.now(), raf = 0, running = true;
      const frame = now => {
        if (!running) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        drive(dt, now);
        bike.s = (bike.s + 6 * dt) % L;
        bikeEl.style.left = `${X0 + bike.s}%`;
        runTrain(dt);
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);

      return () => { running = false; cancelAnimationFrame(raf); removeEventListener('resize', measure); };
    },
  });
})();
