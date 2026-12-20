// Palavrinhas illustrations: food and things.

// ---------- Food ----------
ART['banana'] = () => `
  ${shadow(50, 91, 34)}
  <path d="M80 34 L82 21 Q83 17 86.5 17 Q90 17 90 21 L88 34Z" fill="#b08a3e"/>
  <rect x="82" y="14" width="8" height="5.5" rx="2.5" fill="#6b4a2a"/>
  <path d="M14 52 Q30 74 52 72 Q72 68 80 32 L88 32 Q90 82 52 88 Q18 92 12 58Z" fill="#ffd93b"/>
  <path d="M88 32 Q90 82 52 88 Q18 92 12 58 Q26 82 54 80 Q82 74 85 32Z" fill="#f4b41f"/>
  <path d="M22 62 Q38 72 54 69 Q70 64 77 42" stroke="#fff3b0" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  <ellipse cx="12.8" cy="55" rx="3" ry="3.8" fill="#6b4a2a"/>`;

ART['pão'] = () => `
  ${shadow(50, 91, 40)}
  <path d="M8 68 Q8 42 50 40 Q92 42 92 68 Q92 88 50 88 Q8 88 8 68Z" fill="#eba94f"/>
  <path d="M92 68 Q92 88 50 88 Q8 88 8 68 Q16 82 50 81 Q84 80 90 58 Q92 62 92 68Z" fill="#cf8436"/>
  <g fill="#d98f3e">
    <ellipse cx="31.5" cy="63.5" rx="4.6" ry="13" transform="rotate(40 31.5 63.5)"/>
    <ellipse cx="51.5" cy="62.5" rx="4.6" ry="14" transform="rotate(40 51.5 62.5)"/>
    <ellipse cx="71.5" cy="63.5" rx="4.6" ry="13" transform="rotate(40 71.5 63.5)"/></g>
  <g fill="#fbd99a">
    <ellipse cx="30" cy="62" rx="4.2" ry="12.5" transform="rotate(40 30 62)"/>
    <ellipse cx="50" cy="61" rx="4.2" ry="13.5" transform="rotate(40 50 61)"/>
    <ellipse cx="70" cy="62" rx="4.2" ry="12.5" transform="rotate(40 70 62)"/></g>
  ${shine(24, 50, 8, 3.2, -14, .45)}`;

ART['leite'] = () => `
  ${shadow(50, 91, 34)}<g transform="translate(49 88) scale(1.13) translate(-49 -88)">
  <path d="M22 40 H60 V86 Q60 88 58 88 H24 Q22 88 22 86Z" fill="#f3f8fe"/>
  <path d="M60 40 L76 34 V82 Q76 84 74 84.7 L60 88Z" fill="#dfe8f5"/>
  <path d="M22 62 Q31 55 41 61 Q51 67 60 61 V86 Q60 88 58 88 H24 Q22 88 22 86Z" fill="#4f9dff"/>
  <path d="M60 61 Q68 55 76 56 V82 Q76 84 74 84.7 L60 88Z" fill="#3a80e0"/>
  <path d="M22 40 L30 21 H68 L60 40Z" fill="#6fb2ff"/>
  <path d="M60 40 L68 21 L76 34Z" fill="#3a80e0"/>
  <rect x="30" y="15" width="38" height="6.5" rx="2" fill="#4f9dff"/>
  <path d="M41 67 Q47 74 47 78 Q47 83 41 83 Q35 83 35 78 Q35 74 41 67Z" fill="#fff"/>
  <rect x="25" y="66" width="3" height="18" rx="1.5" fill="#fff" opacity=".35"/>
  ${shine(34, 30, 7, 2.2, -22, .5)}</g>`;

ART['água'] = () => `
  ${shadow(50, 91, 24)}
  <path d="M25 16 L33 85 Q34 90 40 90 H60 Q66 90 67 85 L75 16Z" fill="#dcedfb"/>
  <path d="M64 16 H75 L67 85 Q66 90 60 90 H56 Q61 88 62 82Z" fill="#c4dff5"/>
  <path d="M29.5 38 L35.5 82 Q36 85 40 85 H60 Q64 85 64.5 82 L70.5 38Z" fill="#7cc4ff"/>
  <path d="M62 38 H70.5 L64.5 82 Q64 85 60 85 H56 Q60 83 60.5 78Z" fill="#5aaef0"/>
  <ellipse cx="50" cy="38" rx="20.5" ry="4" fill="#a9dbff"/>
  <ellipse cx="50" cy="16" rx="25" ry="5" fill="#c4dff5"/>
  <ellipse cx="50" cy="16" rx="22.5" ry="3.6" fill="#eef7ff"/>
  <path d="M31 24 L36.5 76" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".85"/>
  <circle cx="38" cy="82" r="1.6" fill="#fff" opacity=".85"/>`;

{
  // Pink icing poured over a round cake: the top ellipse plus a band that drips down the front.
  const icing = (cx, cy, rx, ry, band, drips) => {
    const n = Math.ceil(rx * 1.4), pts = [];
    for (let i = 0; i <= n; i++) {
      const x = cx + rx - (2 * rx * i) / n;
      let y = cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2)) + band;
      for (const [dx, w, len] of drips) { const u = (x - dx) / w; if (Math.abs(u) < 1) y += len * Math.sqrt(1 - u * u); }
      pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return `M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy} L${pts.join(' L')}Z`;
  };

  ART['bolo'] = () => `
    ${shadow(50, 91, 40)}
    <ellipse cx="50" cy="85" rx="40" ry="6.5" fill="#bcd8f7"/>
    <ellipse cx="50" cy="84" rx="35" ry="4.5" fill="#deedfc"/>
    <path d="M18 46 V78 A32 7 0 0 0 82 78 V46Z" fill="#fbd49e"/>
    <path d="M70 46 H82 V78 A32 7 0 0 1 64 84.3 Q71 76 70 46Z" fill="#eeb877"/>
    <path d="M18 63 A32 7 0 0 0 82 63 V68 A32 7 0 0 1 18 68Z" fill="#ff8fb1"/>
    <path d="${icing(50, 46, 32, 9, 2, [[75, 3, 6], [62, 3.4, 9], [47, 3, 5], [33, 3.4, 8], [22, 2.6, 4]])}" fill="#ff8fb1"/>
    <ellipse cx="50" cy="45.5" rx="29" ry="7" fill="#ffaccb"/>
    ${shine(32, 60, 2, 8, 0, .4)}
    <path d="M50 28 Q51 19 59 13" stroke="#5c8a2e" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <circle cx="50" cy="35" r="8" fill="#e8283c"/>
    <path d="M58 35 A8 8 0 0 1 43.5 39.5 Q54 41 57 31 Q58 33 58 35Z" fill="#c21a30"/>
    ${shine(46.5, 32, 2.6, 1.6, -30, .6)}`;

  ART['bolo-velas'] = () => `
    ${shadow(50, 91, 44)}
    <ellipse cx="50" cy="87" rx="46" ry="4.2" fill="#bcd8f7"/>
    <path d="M10 62 V82 A40 6 0 0 0 90 82 V62Z" fill="#fbd49e"/>
    <path d="M76 62 H90 V82 A40 6 0 0 1 70 87.2 Q77 80 76 62Z" fill="#eeb877"/>
    <path d="M10 73 A40 6 0 0 0 90 73 V77 A40 6 0 0 1 10 77Z" fill="#ff8fb1"/>
    <path d="${icing(50, 62, 40, 7, 1.5, [[82, 3, 5], [68, 3.2, 7], [53, 3, 4.5], [38, 3.2, 7], [22, 3, 5]])}" fill="#ff8fb1"/>
    <ellipse cx="50" cy="61.6" rx="37" ry="5.4" fill="#ffaccb"/>
    <g stroke-width="2.2" stroke-linecap="round">
      <path d="M20 79 l2 2" stroke="#4aa3ff"/><path d="M32 82 l2.4 -1" stroke="#ffd23f"/><path d="M45 83 l2 1.6" stroke="#5cc765"/>
      <path d="M58 83 l2.4 -1.2" stroke="#4aa3ff"/><path d="M70 82 l2 1.8" stroke="#ffd23f"/><path d="M27 72 l2.2 -1" stroke="#5cc765"/></g>
    ${shine(24, 60, 10, 2, -6, .45)}`;
}

ART['bolachas'] = () => {
  const chips = [[-.42, -.18], [.22, -.48], [.4, .18], [-.1, .44], [-.05, -.02]];
  const cookie = (x, y, r) => `
    <circle cx="${x}" cy="${y}" r="${r}" fill="#cf8a3e"/>
    <circle cx="${x - 1.3}" cy="${y - 1.5}" r="${r - 2.4}" fill="#eaab5c"/>
    ${chips.map(([u, v]) => `<ellipse cx="${(x + u * r).toFixed(1)}" cy="${(y + v * r).toFixed(1)}" rx="2.7" ry="2.2" fill="#6b3e26"/>`).join('')}
    ${shine(x - r * .45, y - r * .5, r * .28, r * .13, -40, .5)}`;
  return `
    ${shadow(50, 91, 42)}
    <ellipse cx="50" cy="84" rx="42" ry="7" fill="#bcd8f7"/>
    <ellipse cx="50" cy="83" rx="35" ry="4.6" fill="#deedfc"/>
    ${cookie(31, 66, 19)}${cookie(69, 66, 19)}${cookie(50, 36, 19)}`;
};

ART['cenoura'] = () => `
  ${shadow(42, 91, 24)}
  <g transform="translate(-6 2) rotate(32 50 52)">
    <path d="M50 28 Q40 8 47 4 Q53 12 50 28Z" fill="#4fb85a"/>
    <path d="M50 28 Q34 14 28 19 Q36 28 50 28Z" fill="#3fa64a"/>
    <path d="M50 28 Q60 6 67 11 Q63 22 50 28Z" fill="#5cc765"/>
    <path d="M36 32 Q36 24 50 24 Q64 24 64 32 Q64 52 54 86 Q50 94 46 86 Q36 52 36 32Z" fill="#ff8a3d"/>
    <path d="M64 32 Q64 52 54 86 Q50 94 46 86 Q57 56 56 25 Q64 26 64 32Z" fill="#ec6a1f"/>
    <path d="M39 42 H45 M42 58 H47 M56 49 H61 M45 72 H49" stroke="#e0641c" stroke-width="2" stroke-linecap="round"/>
    ${shine(43, 38, 2.6, 8, 0, .45)}
  </g>`;

// ---------- Things ----------
ART['cesto'] = () => {
  // Gingham cloth: a pink-red shape with white and red squares on a grid, keeping only squares fully inside it.
  const gingham = (inside, x0, y0, cols, rows, size = 4.4) => {
    const d = { w: '', r: '' };
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (r % 2 !== c % 2) continue;
      const x = +(x0 + c * size).toFixed(1), y = +(y0 + r * size).toFixed(1);
      if ([[x, y], [x + size, y], [x, y + size], [x + size, y + size]].every(([u, v]) => inside(u, v))) d[r % 2 ? 'r' : 'w'] += `M${x} ${y}h${size}v${size}h-${size}z`;
    }
    return `<path d="${d.w}" fill="#fff"/><path d="${d.r}" fill="#e8364a"/>`;
  };
  // The cloth puffs up as a rounded block between the handle's sides.
  const inDome = (x, y) => x >= 22 && x <= 78 && y >= 27 && y <= 52
    && !(x < 30 && y < 35 && (x - 30) ** 2 + (y - 35) ** 2 > 64) && !(x > 70 && y < 35 && (x - 70) ** 2 + (y - 35) ** 2 > 64);
  const tri = [[56, 47], [80, 47], [70, 68]];
  const inFlap = (x, y) => tri.every(([ax, ay], i) => { const [bx, by] = tri[(i + 1) % 3]; return (bx - ax) * (y - ay) - (by - ay) * (x - ax) >= -.5; });
  return `
  ${shadow(50, 91, 38)}
  <path d="M20 50 Q20 8 50 8 Q80 8 80 50 H73 Q73 15 50 15 Q27 15 27 50Z" fill="#c98e4a"/>
  <path d="M23.5 40 Q25 14 46 11.6" stroke="#e8b878" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M22 52 V35 Q22 27 30 27 Q50 24 70 27 Q78 27 78 35 V52Z" fill="#ff8a90"/>
  ${gingham(inDome, 22, 27.2, 14, 5, 4)}
  <path d="M16 52 H84 L78 84 Q77 89 72 89 H28 Q23 89 22 84Z" fill="#d99a52"/>
  <path d="M70 52 H84 L78 84 Q77 89 72 89 H64 Q70 84 70 52Z" fill="#bf7f3b"/>
  <g stroke="#b97a38" stroke-width="5">
    <path d="M20 62 H80" stroke-dasharray="5 4"/><path d="M21.5 71 H78.5" stroke-dasharray="5 4" stroke-dashoffset="4.5"/><path d="M23 80 H77" stroke-dasharray="5 4"/></g>
  <rect x="12" y="45" width="76" height="10" rx="5" fill="#c98e4a"/>
  <path d="M12 50 H88 Q88 55 83 55 H17 Q12 55 12 50Z" fill="#b07436"/>
  <path d="M17 48.5 H83" stroke="#e8b878" stroke-width="2.2" stroke-dasharray="4 3" stroke-linecap="round"/>
  <path d="M56 46 H80 Q81.5 46 80.8 47.5 L71.4 66.5 Q70 69 68.6 66.5 L55.2 47.5 Q54.5 46 56 46Z" fill="#ff8a90"/>
  ${gingham(inFlap, 56, 46.4, 7, 6, 3.6)}
  ${shine(24, 62, 3, 8, 10, .35)}`;
};

ART['tintas'] = () => {
  const shape = 'M48 14 Q82 10 92 38 Q98 62 78 76 Q62 88 50 80 Q44 74 36 78 Q18 86 9 66 Q2 42 18 26 Q30 14 48 14Z M20 58 A6.5 6 0 1 0 33 58 A6.5 6 0 1 0 20 58Z';
  const blob = (x, y, r, c, dark) => `
    <circle cx="${x}" cy="${y}" r="${r}" fill="${dark}"/><circle cx="${x - 1}" cy="${y - 1.2}" r="${r - 1.6}" fill="${c}"/>
    ${shine(x - r * .4, y - r * .45, r * .32, r * .18, -35, .55)}`;
  return `
    <path d="${shape}" fill="#d9a662" fill-rule="evenodd" transform="translate(2.5 2.5)"/>
    <path d="${shape}" fill="#f4cd8e" fill-rule="evenodd"/>
    ${shine(28, 26, 8, 3.5, -35, .45)}
    ${blob(32, 34, 8, '#ff4f5e', '#d92e40')}${blob(52, 26, 8, '#ffd23f', '#e8b100')}
    ${blob(71, 32, 8, '#5cc765', '#3a9c45')}${blob(80, 52, 7.5, '#4aa3ff', '#2f7fd6')}
    <path d="M86 92 L64 66" stroke="#ff8a3d" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M86 92 L74 77.8" stroke="#e86a1f" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <path d="M65 67 L60 61" stroke="#c9c3d9" stroke-width="6.5" stroke-linecap="butt"/>
    <path d="M61.5 61.5 Q54 54 51 47 Q57 49 62 57Z" fill="#7a4a2a"/>
    <path d="M55.5 53.5 Q52.5 50 51 47 Q55 48.5 57.5 52Z" fill="#4aa3ff"/>`;
};

ART['arco-íris'] = () => {
  const cols = ['#ff5a5f', '#ff9f43', '#ffd84d', '#5cc96b', '#4aa3ff', '#a27bff'];
  const band = (R, r) => `M${50 - R} 74 A${R} ${R} 0 0 1 ${50 + R} 74 H${50 + r} A${r} ${r} 0 0 0 ${50 - r} 74Z`;
  const cloud = (x) => `
    <path d="M${x - 14} 88 Q${x - 22} 88 ${x - 22} 80 Q${x - 22} 72 ${x - 14} 72 Q${x - 14} 62 ${x - 4} 62 Q${x + 2} 55 ${x + 9} 60 Q${x + 18} 60 ${x + 18} 70 Q${x + 23} 72 ${x + 23} 79 Q${x + 23} 88 ${x + 14} 88Z" fill="#f1f7ff"/>
    <path d="M${x - 22} 80 Q${x - 22} 88 ${x - 14} 88 H${x + 14} Q${x + 23} 88 ${x + 23} 79 Q${x + 19} 84 ${x + 12} 84 H${x - 14} Q${x - 20} 84 ${x - 22} 80Z" fill="#cfe1f8"/>
    ${shine(x - 4, 68, 6, 2.6, -20, .9)}`;
  return `
    ${cols.map((c, i) => `<path d="${band(44 - i * 5, 39 - i * 5)}" fill="${c}"/>`).join('')}
    <path d="M10 66 A41.5 41.5 0 0 1 30 37" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".45"/>
    ${cloud(22)}<g transform="matrix(-1 0 0 1 100 0)">${cloud(22)}</g>`;
};

ART['balão'] = () => `
  <path d="M50 72 Q45 79 51 85 Q56 91 50 97" stroke="#9b8fb3" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  <path d="M50 6 Q78 6 78 34 Q78 56 54 67 Q50 69 46 67 Q22 56 22 34 Q22 6 50 6Z" fill="#ff4f5e"/>
  <path d="M78 34 Q78 56 54 67 Q50 69 46 67 Q60 60 66 46 Q72 30 66 12 Q78 20 78 34Z" fill="#e23649"/>
  <path d="M50 66 L45 73 Q50 75 55 73Z" fill="#e23649"/>
  ${shine(36, 24, 6, 11, 25, .5)}
  <ellipse cx="42" cy="42" rx="2" ry="3" fill="#fff" opacity=".4"/>`;

ART['presente'] = () => `
  ${shadow(50, 91, 40)}<g transform="translate(50 89) scale(1.1) translate(-50 -89)">
  <rect x="18" y="48" width="64" height="41" rx="4" fill="#ff5a5f"/>
  <path d="M66 48 H82 V85 Q82 89 78 89 H66Z" fill="#e23649"/>
  <rect x="18" y="49" width="64" height="4" fill="#c42a3f" opacity=".45"/>
  <rect x="44" y="48" width="12" height="41" fill="#ffd23f"/>
  <rect x="52" y="48" width="4" height="41" fill="#f2b705"/>
  <rect x="13" y="36" width="74" height="14" rx="4" fill="#ff6b70"/>
  <path d="M70 36 H83 Q87 36 87 40 V46 Q87 50 83 50 H70Z" fill="#e8464f"/>
  <rect x="43" y="36" width="14" height="14" fill="#ffd23f"/>
  <rect x="53" y="36" width="4" height="14" fill="#f2b705"/>
  <path d="M50 36 C40 18 21 15 23 28 C24 36 38 38 50 36Z" fill="#ffd23f"/>
  <path d="M50 36 C60 18 79 15 77 28 C76 36 62 38 50 36Z" fill="#f2b705"/>
  <path d="M46 34 C38 25 30 23 30 28 C30 32 38 34 46 34Z" fill="#e8a800"/>
  <path d="M54 34 C62 25 70 23 70 28 C70 32 62 34 54 34Z" fill="#d99c00"/>
  <ellipse cx="50" cy="35.5" rx="6.5" ry="5.5" fill="#ffc21a"/>
  ${shine(26, 41, 7, 2.2, -5, .5)}${shine(28, 23, 3, 1.6, -40, .55)}</g>`;

{
  // One striped birthday candle; lit and blown-out share every coordinate.
  const candle = () => `
    ${shadow(50, 91, 16)}
    <rect x="39" y="42" width="22" height="47" rx="3" fill="#ff7fa6"/>
    <path d="M39 52 L61 44 V51 L39 59Z M39 66 L61 58 V65 L39 73Z M39 80 L61 72 V79 L39 87Z" fill="#fff"/>
    <path d="M54 42 H58 Q61 42 61 45 V86 Q61 89 58 89 H54Z" fill="#a0104a" opacity=".16"/>
    <rect x="42" y="45" width="3" height="40" rx="1.5" fill="#fff" opacity=".4"/>
    <ellipse cx="50" cy="42.5" rx="11" ry="2.6" fill="#ffb3c9"/>`;

  ART['vela'] = () => `
    <circle cx="50" cy="27" r="15" fill="#ffe066" opacity=".28"/>
    ${candle()}
    <path d="M50 42 V35" stroke="#4a3b32" stroke-width="2" stroke-linecap="round"/>
    <path d="M50 10 Q60 22 60 29 Q60 37 50 37 Q40 37 40 29 Q40 22 50 10Z" fill="#ffa53b"/>
    <path d="M50 18 Q55.5 25 55.5 30 Q55.5 35 50 35 Q44.5 35 44.5 30 Q44.5 25 50 18Z" fill="#ffe066"/>
    <ellipse cx="48" cy="30" rx="1.8" ry="3" fill="#fff" opacity=".7"/>`;

  ART['vela-apagada'] = () => `
    ${candle()}
    <path d="M50 42 V35" stroke="#3b3355" stroke-width="2" stroke-linecap="round"/>
    <path d="M50 32 Q45 27 49 22 Q53 17 49 11" stroke="#b9b1cc" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".85"/>`;
}

ART['ramo de flores'] = () => {
  const daisy = (x, y, r, c, centre) => Array.from({ length: 5 }, (_, i) => {
    const a = (i * 72 - 90) * Math.PI / 180;
    return `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${(r * .8).toFixed(1)}" fill="${c}"/>`;
  }).join('') + `<circle cx="${x}" cy="${y}" r="${(r * .62).toFixed(1)}" fill="${centre}"/>`;
  return `
    <path d="M12 30 L44 88 H56 L88 30 Q50 44 12 30Z" fill="#a98ce6"/>
    <ellipse cx="22" cy="42" rx="12" ry="5" transform="rotate(-35 22 42)" fill="#4fb85a"/>
    <ellipse cx="78" cy="42" rx="12" ry="5" transform="rotate(35 78 42)" fill="#3fa64a"/>
    ${daisy(30, 32, 8, '#ff8fb1', '#ffd23f')}${daisy(70, 32, 8, '#ffd23f', '#ff9f43')}
    <path d="M40 14 L45 21 L50 11 L55 21 L60 14 V28 Q60 37 50 37 Q40 37 40 28Z" fill="#ff4f5e"/>
    <path d="M55 21 L60 14 V28 Q60 37 50 37 Q56 33 55 21Z" fill="#e23649"/>
    ${daisy(50, 44, 6, '#7cc4ff', '#fff3a8')}
    <path d="M20 46 L46 88 Q50 92 54 88 L80 46 Q50 58 20 46Z" fill="#d2bdff"/>
    <path d="M50 52.5 Q66 51 80 46 L54 88 Q52 90.4 50 90.6Z" fill="#b99cf5"/>
    ${shine(32, 58, 2.4, 9, -30, .45)}
    <path d="M50 72 Q40 62 36 68 Q36 75 50 72Z" fill="#ff5a7a"/>
    <path d="M50 72 Q60 62 64 68 Q64 75 50 72Z" fill="#e8406a"/>
    <path d="M49 73 L44 84 M51 73 L56 84" stroke="#ff5a7a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="72" r="3.6" fill="#e8406a"/>`;
};

ART['mapa'] = () => `
  <path d="M18 20 Q34 14 50 20 Q66 26 82 20 V80 Q66 86 50 80 Q34 74 18 80Z" fill="#f7dea6"/>
  <path d="M82 20 V80 Q66 86 50 80 Q34 74 18 80 V73 Q34 68 50 74 Q66 80 75 74 Q80 50 82 20Z" fill="#ecc985"/>
  <path d="M24 70 Q28 58 36 61 Q40 54 47 60 Q50 66 46 70Z" fill="#7fd38a"/>
  <path d="M30 63 L35 55 L40 63Z" fill="#b5864b"/>
  <path d="M28 70 Q34 54 46 55 Q58 56 58 45 Q58 36 66 33" stroke="#b5562f" stroke-width="2.6" stroke-dasharray="0.1 5.4" stroke-linecap="round" fill="none"/>
  <path d="M63 25 L73 35 M73 25 L63 35" stroke="#e23649" stroke-width="3.8" stroke-linecap="round"/>
  <path d="M72 62 q3 -2.4 6 0 M68 68 q3 -2.4 6 0" stroke="#7cb8e8" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  ${shine(32, 28, 9, 2.4, -16, .5)}
  <rect x="8" y="16" width="13" height="68" rx="6.5" fill="#e3b46a"/>
  <path d="M15 16.2 Q21 17 21 22.5 V77.5 Q21 84 14.5 84 Q18 80 18 74 V24 Q18 18 15 16.2Z" fill="#c9954d"/>
  <rect x="10.6" y="22" width="2.6" height="56" rx="1.3" fill="#fff" opacity=".35"/>
  <rect x="79" y="16" width="13" height="68" rx="6.5" fill="#e3b46a"/>
  <path d="M86 16.2 Q92 17 92 22.5 V77.5 Q92 84 85.5 84 Q89 80 89 74 V24 Q89 18 86 16.2Z" fill="#c9954d"/>
  <rect x="81.6" y="22" width="2.6" height="56" rx="1.3" fill="#fff" opacity=".35"/>`;

ART['escova de dentes'] = () => `
  <g transform="rotate(-20 50 58)">
    <rect x="6" y="58" width="58" height="13" rx="6.5" fill="#4aa3ff"/>
    <path d="M56 60 H90 Q94 60 94 64 V66 Q94 70 90 70 H56Z" fill="#4aa3ff"/>
    <path d="M7 66 H94 Q94 70 90 70 H62 Q58 71 52 71 H12.5 Q8 71 7 66Z" fill="#2f86e6"/>
    <rect x="16" y="61" width="28" height="4" rx="2" fill="#a9dbff" opacity=".9"/>
    <rect x="66" y="47" width="26" height="14" rx="3" fill="#eef6ff"/>
    <rect x="66" y="56" width="26" height="5" fill="#cfe2f6"/>
    <path d="M72.5 49 V60 M79 49 V60 M85.5 49 V60" stroke="#c2d6ee" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M64 48 Q61 41 68 40 Q69 33 77 35 Q83 30 88 36 Q95 36 94 43 Q95 48 90 48Z" fill="#fff"/>
    <path d="M64 48 Q63 45 66 44 Q78 46 94 43 Q95 48 90 48Z" fill="#d6e8f8"/>
    <path d="M67 43 Q74 38 80 40 Q86 38 91 41" stroke="#5fd3b5" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <path d="M72 37 Q76 35 80 36.5" stroke="#5fd3b5" stroke-width="2" stroke-linecap="round" fill="none"/>
  </g>`;

ART['cama'] = () => `
  ${shadow(50, 91, 42)}
  <rect x="12" y="80" width="7" height="10" rx="2.5" fill="#8f5a2c"/><rect x="81" y="80" width="7" height="10" rx="2.5" fill="#8f5a2c"/>
  <path d="M18 62 V26 Q18 16 26 15 Q50 8 74 15 Q82 16 82 26 V62Z" fill="#c98a4b"/>
  <path d="M64 12.7 Q70 13.5 74 15 Q82 16 82 26 V62 H64Z" fill="#b57a3e"/>
  <rect x="11" y="16" width="9" height="48" rx="4.5" fill="#b57a3e"/><circle cx="15.5" cy="14.5" r="5.5" fill="#c98a4b"/>
  <rect x="80" y="16" width="9" height="48" rx="4.5" fill="#a96f37"/><circle cx="84.5" cy="14.5" r="5.5" fill="#b57a3e"/>
  ${shine(30, 21, 6, 2.2, -14, .45)}${shine(14, 12.5, 1.8, 1.1, -40, .5)}
  <path d="M28 33 Q29 29 34 29.5 Q50 27 66 29.5 Q71 29 72 33 Q74 42 72 51 Q71 55 66 54.5 Q50 57 34 54.5 Q29 55 28 51 Q26 42 28 33Z" fill="#f6f9ff"/>
  <path d="M26.6 44 Q30 48 50 48.5 Q70 48 73.4 44 Q73.2 47.6 72 51 Q71 55 66 54.5 Q50 57 34 54.5 Q29 55 28 51 Q26.8 47.6 26.6 44Z" fill="#cfdff3"/>
  ${shine(39, 35, 7, 2, -6, .9)}
  <path d="M20 53 H80 L82.5 59 H17.5Z" fill="#fff"/>
  <path d="M17.5 59 H82.5 L83.5 61.5 H16.5Z" fill="#dfe8f5"/>
  <path d="M16.5 61.5 H83.5 L90 74 H10Z" fill="#6fb6ff"/>
  <path d="M10 74 H90 V82 Q90 86 86 86 H14 Q10 86 10 82Z" fill="#3d8ff0"/>
  <g fill="#bfe2ff"><circle cx="30" cy="67" r="2.4"/><circle cx="50" cy="66" r="2.4"/><circle cx="70" cy="67" r="2.4"/><circle cx="40" cy="71" r="2.2"/><circle cx="60" cy="71" r="2.2"/></g>
  <g fill="#7cc0ff"><circle cx="22" cy="80" r="2.4"/><circle cx="38" cy="80" r="2.4"/><circle cx="54" cy="80" r="2.4"/><circle cx="70" cy="80" r="2.4"/><circle cx="84" cy="80" r="2"/></g>
  ${shine(24, 66, 6, 1.6, -10, .45)}`;

ART['livro'] = () => `
  ${shadow(50, 91, 42)}
  <path d="M6 42 Q28 34 50 42 Q72 34 94 42 V88 Q72 80 50 88 Q28 80 6 88Z" fill="#4aa3ff"/>
  <path d="M50 42 Q72 34 94 42 V88 Q72 80 50 88Z" fill="#2f86e6"/>
  <path d="M10 82 Q30 76 50 84 Q70 76 90 82 V85 Q70 79 50 87 Q30 79 10 85Z" fill="#efdfbd"/>
  <path d="M10 34 Q30 26 50 36 V83 Q30 75 10 81Z" fill="#fff8e6"/>
  <path d="M50 36 Q70 26 90 34 V81 Q70 75 50 83Z" fill="#fbf0d8"/>
  <path d="M50 36 Q54 34 58 33 V80 Q54 81 50 83Z" fill="#efdfbd"/>
  <circle cx="23" cy="45" r="5" fill="#ffd84d"/>
  <path d="M13 72 Q22 56 34 62 Q40 58 46 66 V76 Q30 70 13 75Z" fill="#5cc96b"/>
  <path d="M28 61 Q30 54 33 61Z" fill="#ff5a5f"/>
  <g stroke="#d9c7a3" stroke-width="3" stroke-linecap="round" fill="none">
    <path d="M60 44 Q71 39 82 41"/><path d="M60 53 Q71 48 82 50"/><path d="M60 62 Q71 57 82 59"/><path d="M60 71 Q67 68 74 68"/></g>
  ${shine(18, 38, 6, 1.6, -18, .7)}`;

ART['lua'] = () => {
  const d = 'M55.8 10.4 A40 40 0 1 0 86.4 66.6 A32 32 0 0 1 55.8 10.4Z';
  return `
    <path d="${d}" fill="#ffc21a"/>
    <path d="${d}" fill="#ffd84d" transform="translate(1.8 -2.2)"/>
    ${shine(28, 26, 7, 3.4, -45, .45)}
    <g stroke="${INK}" stroke-width="2.2" stroke-linecap="round" fill="none">
      <path d="M17 46 Q21.5 50 26 46"/><path d="M30 48 Q34.5 52 39 48"/></g>
    ${cheek(17, 56, 3.4)}${cheek(39, 58, 3.4)}
    ${smile(29, 59, 4.5, 2.2)}`;
};

ART['estrela'] = () => {
  const star = (cx, cy, R, r, k) => {
    const p = Array.from({ length: 10 }, (_, i) => {
      const a = (i * 36 - 90) * Math.PI / 180, len = i % 2 ? r : R;
      return [cx + Math.cos(a) * len, cy + Math.sin(a) * len];
    });
    const at = (a, b, t) => `${(a[0] + (b[0] - a[0]) * t).toFixed(1)} ${(a[1] + (b[1] - a[1]) * t).toFixed(1)}`;
    return p.map((v, i) => {
      const t = i % 2 ? k * .45 : k;
      return `${i ? 'L' : 'M'}${at(v, p[(i + 9) % 10], t)} Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${at(v, p[(i + 1) % 10], t)}`;
    }).join(' ') + 'Z';
  };
  return `
    <path d="${star(50, 54, 46, 23, .3)}" fill="#f5b400"/>
    <path d="${star(48.6, 52.4, 44, 22, .3)}" fill="#ffd23f"/>
    ${shine(36, 36, 6, 3.2, -40, .5)}
    ${eyes(41, 59, 51, 3.8)}
    ${cheek(34, 60, 3.6)}${cheek(66, 60, 3.6)}
    ${smile(50, 60, 6, 2.4)}`;
};

ART['ursinho'] = () => `
  ${shadow(50, 91, 34)}
  <circle cx="31" cy="19" r="9" fill="#d9965a"/><circle cx="31" cy="19" r="5" fill="#f2c896"/>
  <circle cx="69" cy="19" r="9" fill="#c98648"/><circle cx="69" cy="19" r="5" fill="#f2c896"/>
  <ellipse cx="50" cy="67" rx="23" ry="21" fill="#d9965a"/>
  <path d="M73 67 A23 21 0 0 1 38 85 Q62 84 69 55 Q73 60 73 67Z" fill="#bf7b40"/>
  <ellipse cx="50" cy="71" rx="13" ry="12" fill="#f2c896"/>
  <path d="M50 61 V82" stroke="#c98a55" stroke-width="1.4" stroke-dasharray="2.4 2.4" stroke-linecap="round"/>
  <ellipse cx="26" cy="63" rx="7" ry="11" transform="rotate(35 26 63)" fill="#cd8a4e"/>
  <ellipse cx="74" cy="63" rx="7" ry="11" transform="rotate(-35 74 63)" fill="#bf7b40"/>
  <ellipse cx="30" cy="81" rx="11" ry="9.5" fill="#d9965a"/><ellipse cx="70" cy="81" rx="11" ry="9.5" fill="#c98648"/>
  <ellipse cx="29" cy="82" rx="6.5" ry="5.5" fill="#f2c896"/><ellipse cx="71" cy="82" rx="6.5" ry="5.5" fill="#f2c896"/>
  <g stroke="#c98a55" stroke-width="1.2" stroke-dasharray="1.8 1.8" fill="none"><ellipse cx="29" cy="82" rx="4.6" ry="3.7"/><ellipse cx="71" cy="82" rx="4.6" ry="3.7"/></g>
  <circle cx="50" cy="36" r="22" fill="#d9965a"/>
  <path d="M72 36 A22 22 0 0 1 34 51 Q60 54 68 23 Q72 29 72 36Z" fill="#bf7b40"/>
  <path d="M50 14.5 V24" stroke="#c98a55" stroke-width="1.4" stroke-dasharray="2.4 2.4" stroke-linecap="round"/>
  <ellipse cx="50" cy="45" rx="10" ry="7.5" fill="#f2c896"/>
  <ellipse cx="50" cy="41.5" rx="3.8" ry="2.8" fill="#4a3b32"/>
  <path d="M50 44 V46.5 M46.5 47.5 Q50 50.5 53.5 47.5" stroke="#4a3b32" stroke-width="1.6" stroke-linecap="round" fill="none"/>
  ${eyes(41.5, 58.5, 33, 3.2)}
  ${cheek(35.5, 43, 3)}${cheek(64.5, 43, 3)}
  <path d="M50 58 L38 51 Q35 57.5 38 64Z" fill="#ff5a7a"/><path d="M50 58 L62 51 Q65 57.5 62 64Z" fill="#e8406a"/>
  <circle cx="50" cy="58" r="3.8" fill="#e8406a"/>
  ${shine(39, 24, 5, 2.8, -30, .4)}`;

ART['cachecol'] = () => {
  const ring = (t) => [50 + 30 * Math.cos(t), 26 + 15 * Math.sin(t), 50 + 18 * Math.cos(t), 24 + 7 * Math.sin(t)];
  const stripe = (a, b) => {
    const [o1x, o1y, i1x, i1y] = ring(a * Math.PI / 180), [o2x, o2y, i2x, i2y] = ring(b * Math.PI / 180);
    return `M${o1x.toFixed(1)} ${o1y.toFixed(1)} L${o2x.toFixed(1)} ${o2y.toFixed(1)} L${i2x.toFixed(1)} ${i2y.toFixed(1)} L${i1x.toFixed(1)} ${i1y.toFixed(1)}Z`;
  };
  const tail = (w, h, base, dark) => `
    <rect x="0" y="0" width="${w}" height="${h}" rx="3" fill="${base}"/>
    <path d="M0 9h${w}v6h-${w}z M0 22h${w}v6h-${w}z M0 35h${w}v6h-${w}z" fill="#ffd23f"/>
    <rect x="${w * .66}" y="0" width="${w * .34}" height="${h}" fill="${dark}" opacity=".22"/>
    <path d="M${w / 2} 2 V${h - 2}" stroke="#fff" stroke-width="1.4" stroke-dasharray="2 2.6" opacity=".35"/>
    <path d="${Array.from({ length: 4 }, (_, i) => `M${(w / 8) * (2 * i + 1)} ${h} v5`).join(' ')}" stroke="${base}" stroke-width="2.4" stroke-linecap="round"/>`;
  return `
    <path d="M20 26 A30 15 0 0 1 80 26 L68 24 A18 7 0 0 0 32 24Z" fill="#d93a4a"/>
    <g transform="translate(55 37) rotate(-10)">${tail(16, 40, '#ff5a5f', '#8a1f3d')}</g>
    <path d="M20 26 A30 15 0 0 0 80 26 L68 24 A18 7 0 0 1 32 24Z" fill="#ff5a5f"/>
    <path d="${[[28, 38], [62, 72], [96, 106], [130, 140]].map(([a, b]) => stripe(a, b)).join(' ')}" fill="#ffd23f"/>
    <g transform="translate(30 35) rotate(7)">${tail(18, 48, '#ff5a5f', '#8a1f3d')}</g>
    <ellipse cx="41" cy="39" rx="10" ry="6" fill="#ff5a5f"/>
    <path d="M33 41 Q41 46 50 40" stroke="#d93a4a" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    ${shine(30, 31, 6, 2, -12, .45)}`;
};

// ---------- Snowman: the empty snowman and its three face parts share one set of coordinates ----------
ART['boneco-vazio'] = () => `
  ${shadow(50, 91, 28)}
  <g stroke="#8a5a32" stroke-width="3" stroke-linecap="round" fill="none">
    <path d="M33 62 L13 48 M19.5 52.5 L16.5 44 M19.5 52.5 L10 54"/>
    <path d="M67 62 L87 48 M80.5 52.5 L83.5 44 M80.5 52.5 L90 54"/></g>
  <circle cx="50" cy="69" r="21" fill="#d6e3f3"/>
  <circle cx="49" cy="67.8" r="18.6" fill="#fff"/>
  <circle cx="50" cy="64" r="2.5" fill="#3b3355"/><circle cx="50" cy="75" r="2.5" fill="#3b3355"/>
  <circle cx="50" cy="36" r="17" fill="#d6e3f3"/>
  <circle cx="49.1" cy="34.9" r="15.3" fill="#fff"/>
  <g transform="rotate(-6 50 21)">
    <rect x="34" y="18" width="32" height="5.5" rx="2.75" fill="#3b3355"/>
    <rect x="38.5" y="5" width="23" height="15" rx="3" fill="#3b3355"/>
    <rect x="55.5" y="5" width="6" height="15" rx="2" fill="#2c2541"/>
    <rect x="38.5" y="13.5" width="23" height="4.5" fill="#ff5a5f"/>
    <rect x="41.5" y="7" width="3" height="5" rx="1.5" fill="#fff" opacity=".22"/></g>`;

ART['neve-olhos'] = () => `
  <circle cx="44" cy="31" r="3" fill="#3b3355"/><circle cx="56" cy="31" r="3" fill="#3b3355"/>
  <circle cx="45" cy="30" r="1.05" fill="#fff"/><circle cx="57" cy="30" r="1.05" fill="#fff"/>`;

ART['neve-nariz'] = () => `
  <path d="M50 35 Q58 37 66.5 39 Q58 40.4 50 41.4 Q48.2 38.2 50 35Z" fill="#ff8a3d"/>
  <path d="M49.2 38.6 Q58 39 66.5 39 Q58 40.4 50 41.4 Q49.2 40.2 49.2 38.6Z" fill="#e8641c"/>`;

ART['neve-boca'] = () => `
  <g fill="#3b3355"><circle cx="42.5" cy="43.2" r="1.5"/><circle cx="46" cy="45.7" r="1.5"/><circle cx="50" cy="46.6" r="1.5"/><circle cx="54" cy="45.7" r="1.5"/><circle cx="57.5" cy="43.2" r="1.5"/></g>`;

ART['boneco de neve'] = () => `
  ${ART['boneco-vazio']()}
  <path d="M33 48 Q50 54 67 48 Q69 52.5 67 57 Q50 63 33 57 Q31 52.5 33 48Z" fill="#ff5a5f"/>
  <path d="M40 50.3 V58.5 M50 51.2 V59.8 M60 50.3 V58.5" stroke="#ffd23f" stroke-width="3"/>
  <g transform="rotate(-8 60 56)">
    <rect x="55" y="55" width="11" height="24" rx="2" fill="#ff5a5f"/>
    <path d="M55 62h11v4h-11z M55 70h11v4h-11z" fill="#ffd23f"/>
    <rect x="62" y="55" width="4" height="24" fill="#8a1f3d" opacity=".2"/>
    <path d="M57 79 v4 M60.5 79 v4 M64 79 v4" stroke="#ff5a5f" stroke-width="2.2" stroke-linecap="round"/></g>
  <path d="M33 55 Q50 61 67 55 Q67 56 67 57 Q50 63 33 57Z" fill="#8a1f3d" opacity=".15"/>
  ${ART['neve-olhos']()}${ART['neve-nariz']()}${ART['neve-boca']()}`;
