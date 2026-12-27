// Palavrinhas illustrations: the free-play rooms (farm, kitchen, bath and street).
// Drawn like the rest of the set: flat, chunky and rounded, one darker shade and one soft highlight
// per part, a soft shadow under things that stand. Animals and vehicles face left; vehicles have no faces.

// A water drop, tip up, centred on (x, y) with half-height s.
const fpDrop = (x, y, s, fill = '#59b8ff') => {
  const w = s * .72;
  return `<path d="M${x} ${y - s} Q${x + w} ${y - s * .1} ${x + w} ${y + s * .38} Q${x + w} ${y + s} ${x} ${y + s} Q${x - w} ${y + s} ${x - w} ${y + s * .38} Q${x - w} ${y - s * .1} ${x} ${y - s}Z" fill="${fill}"/>` +
    `<ellipse cx="${x - w * .4}" cy="${y + s * .3}" rx="${(w * .22).toFixed(1)}" ry="${(s * .3).toFixed(1)}" fill="#fff" opacity=".5"/>`;
};
// A soap bubble, like 'fx-bolha'.
const fpBubble = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#bfe8ff" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#8fd3ff" stroke-width="${(r * .16).toFixed(1)}"/>` +
  shine(x - r * .35, y - r * .35, r * .3, r * .18, -40, .85);
// A chunky tractor tyre with tread bumps and a yellow hub.
const fpTyre = (x, y, r) => {
  const n = Math.round(r * .9), bumps = Array.from({ length: n }, (_, i) =>
    `<rect x="${(x - r * .16).toFixed(1)}" y="${(y - r - r * .1).toFixed(1)}" width="${(r * .32).toFixed(1)}" height="${(r * .3).toFixed(1)}" rx="${(r * .08).toFixed(1)}" transform="rotate(${(i * 360 / n).toFixed(1)} ${x} ${y})"/>`).join('');
  return `<g fill="#3b3355">${bumps}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#3b3355"/>` +
    `<circle cx="${x}" cy="${y}" r="${(r * .5).toFixed(1)}" fill="#ffc233"/><path d="M${x + r * .5} ${y} A${r * .5} ${r * .5} 0 0 1 ${x - r * .3} ${y + r * .4} Q${x + r * .3} ${y + r * .3} ${x + r * .42} ${y - r * .26}Z" fill="#f0a500"/>` +
    `<circle cx="${x}" cy="${y}" r="${(r * .18).toFixed(1)}" fill="#3b3355"/>`;
};

// ---------- Farm ----------
ART['milho'] = () => {
  // Kernels sit in columns on the cob, kept only where they fit inside its rounded outline.
  const hw = y => y < 30 ? 15 * Math.sqrt(Math.max(0, 1 - ((30 - y) / 22) ** 2)) : y > 60 ? 15 * Math.sqrt(Math.max(0, 1 - ((y - 60) / 20) ** 2)) : 15;
  const cols = [[39.4, '#ffe27a'], [46.5, '#ffd84d'], [53.6, '#ffd84d'], [60.7, '#ffc21a']];
  let kernels = '';
  for (let y = 15; y <= 74; y += 6.4) for (const [x, c] of cols) {
    if (Math.abs(x - 50) + 3.2 <= Math.min(hw(y - 2.6), hw(y + 2.6))) kernels += `<rect x="${(x - 3).toFixed(1)}" y="${(y - 2.8).toFixed(1)}" width="6" height="5.6" rx="2.6" fill="${c}"/>`;
  }
  return `
  ${shadow(50, 91, 26)}
  <g transform="translate(50 50) scale(.93) translate(-48 -53) rotate(24 50 54)">
    <rect x="45.5" y="84" width="9" height="11" rx="3.5" fill="#7fb546"/>
    <path d="M50 8 Q65 8 65 30 V60 Q65 78 50 80 Q35 78 35 60 V30 Q35 8 50 8Z" fill="#eaa000"/>
    ${kernels}
    ${shine(41, 26, 2.4, 7, 0, .5)}
    <path d="M49 90 Q27 84 25 62 Q24 48 31 38 Q35 60 52 72Z" fill="#3fa64a"/>
    <path d="M51 90 Q73 84 75 62 Q76 48 69 38 Q65 60 48 72Z" fill="#4fb85a"/>
    <path d="M50 92 Q38 86 39 70 Q40 58 45 50 Q50 66 58 74 Q60 86 50 92Z" fill="#5cc765"/>
    <path d="M31 46 Q32 66 46 80" stroke="#5cc765" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M45 58 Q46 72 52 84" stroke="#8be08f" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M69 46 Q68 66 56 80" stroke="#3fa64a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  </g>`;
};

ART['erva'] = () => `
  ${shadow(50, 91, 32)}
  <path d="M30 88 Q22 68 6 56 Q28 60 42 88Z" fill="#3fa64a"/>
  <path d="M70 88 Q78 66 95 54 Q74 60 58 88Z" fill="#3a9d4a"/>
  <path d="M34 88 Q30 52 20 26 Q42 48 50 88Z" fill="#4fb85a"/>
  <path d="M66 88 Q70 52 82 30 Q60 50 52 88Z" fill="#47b356"/>
  <path d="M42 88 Q42 46 52 10 Q60 50 60 88Z" fill="#5cc96b"/>
  <path d="M51 22 Q47 44 48 74" stroke="#8be08f" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  <path d="M25 36 Q34 52 38 72" stroke="#7fd38a" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M78 40 Q70 54 66 72" stroke="#5cc96b" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M16 91 Q18 80 32 80 Q42 74 50 79 Q58 74 68 80 Q82 80 84 91Z" fill="#47b356"/>
  <path d="M16 91 Q18 85 30 86 Q50 82 70 86 Q82 85 84 91Z" fill="#3a9d4a"/>`;

ART['pintainho'] = () => `<g transform="translate(-3 0)">
  ${shadow(52, 91, 27)}
  <path d="M60 79 V88 M55 90.5 L60 87.5 L65 90.5" stroke="#f08c1a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M76 56 Q86 46 92 52 Q96 50 95 57 Q94 66 82 68Z" fill="#ffc21a"/>
  <ellipse cx="56" cy="64" rx="28" ry="22" fill="#ffd84d"/>
  <path d="M83.6 69 A28 22 0 0 1 30.4 73.5 Q58 88 83.6 69Z" fill="#ffc21a"/>
  <path d="M44 79 V88 M39 90.5 L44 87.5 L49 90.5" stroke="#ffa630" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M54 62 Q62 52 74 56 Q80 60 76 68 Q66 76 56 70 Q52 66 54 62Z" fill="#ffc93c"/>
  <path d="M56 70 Q66 76 76 68 Q72 74 64 75 Q58 74 56 70Z" fill="#f5b400"/>
  ${shine(58, 50, 7, 2.6, -10, .5)}
  <path d="M30 22 Q27 12 33 13 Q35 6 40 12 Q44 9 44 15 Q42 19 38 22Z" fill="#ffd84d"/>
  <circle cx="36" cy="41" r="20" fill="#ffd84d"/>
  <path d="M55.7 35.9 A20 20 0 0 1 30.8 60.3 Q50 57 55.7 35.9Z" fill="#ffc21a"/>
  <path d="M30.5 47 Q36 45.6 41.5 47 L37 54 Q36 55.6 35 54Z" fill="#ff9a3c"/>
  <path d="M30.5 47 Q36 45.6 41.5 47 L40.6 48.4 Q36 47.4 31.4 48.4Z" fill="#ffb15e"/>
  ${eyes(28.5, 43.5, 39, 3.6)}
  ${cheek(22, 48, 2.8)}${cheek(50, 48, 2.8)}
  ${shine(27, 29, 4.6, 2.6, -30, .55)}</g>`;

ART['pintainho-ovo'] = () => `
  ${shadow(50, 91, 30)}
  ${pplSparkle(15, 30, 4.4)}${pplSparkle(86, 22, 3.4)}${pplSparkle(84, 46, 2.6)}
  <ellipse cx="29" cy="58" rx="8" ry="4.6" transform="rotate(-30 29 58)" fill="#ffc21a"/>
  <ellipse cx="71" cy="58" rx="8" ry="4.6" transform="rotate(30 71 58)" fill="#f5b400"/>
  <circle cx="50" cy="46" r="20" fill="#ffd84d"/>
  <path d="M69.7 42.5 A20 20 0 0 1 44 65.1 Q64 62 69.7 42.5Z" fill="#ffc21a"/>
  ${eyes(43, 57, 44, 3.6)}
  ${cheek(37, 52, 2.8)}${cheek(63, 52, 2.8)}
  <path d="M44.5 50 Q50 48.6 55.5 50 L51 57 Q50 58.6 49 57Z" fill="#ff9a3c"/>
  <path d="M44.5 50 Q50 48.6 55.5 50 L54.6 51.4 Q50 50.4 45.4 51.4Z" fill="#ffb15e"/>
  <g transform="rotate(-16 50 26)">
    <path d="M33 30 Q33 12 50 11 Q67 12 67 30 L61.5 26 L56 32 L50 26 L44 32 L38.5 26Z" fill="#fffaf3"/>
    <path d="M58 13.5 Q67 18 67 30 L61.5 26 L59 28.6 Q62 20 58 13.5Z" fill="#efe6da"/>
    ${shine(42, 18, 4, 2.2, -30, .9)}
  </g>
  <path d="M18 62 L25.5 56 L32 63 L39.5 55 L46 62.5 L53.5 55 L60 63 L67.5 55.5 L74.5 62 L82 56 Q86 72 80 81 Q72 91 50 91 Q28 91 20 81 Q14 72 18 62Z" fill="#fffaf3"/>
  <path d="M84.2 64 Q86 74 80 81 Q72 91 50 91 Q34 91 25 85 Q52 88 68 80 Q80 74 82 62Z" fill="#efe6da"/>
  <path d="M30 72 L35 76 L33 81 M68 70 L64 75 L67 79" stroke="#e3d7c6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  ${shine(26, 70, 2.6, 5, 10, .9)}`;

ART['rato'] = () => `<g transform="translate(50 91) scale(.95) translate(-50 -91)">
  ${shadow(54, 91, 33)}
  <path d="M82 78 Q97 78 95 63 Q93 52 84 55 Q80 58 84 61" stroke="#ff8fa3" stroke-width="3" stroke-linecap="round" fill="none"/>
  <ellipse cx="72" cy="88" rx="7" ry="3.4" fill="#e9798f"/>
  <ellipse cx="60" cy="70" rx="27" ry="19" fill="#b3adc4"/>
  <path d="M86.4 73.6 A27 19 0 0 1 35 77 Q64 90 86.4 73.6Z" fill="#9b94ae"/>
  <ellipse cx="44" cy="76" rx="10" ry="9" fill="#dcd8e6"/>
  ${shine(64, 56, 9, 3, -8, .45)}
  <ellipse cx="44" cy="88" rx="7" ry="3.4" fill="#ff9fb2"/>
  <circle cx="13" cy="30" r="12" fill="#b3adc4"/><circle cx="14" cy="31" r="7.4" fill="#ffb3c1"/>
  <circle cx="47" cy="30" r="12" fill="#9b94ae"/><circle cx="46" cy="31" r="7.4" fill="#ff9fb2"/>
  <circle cx="30" cy="50" r="18" fill="#b3adc4"/>
  <path d="M47.4 45.3 A18 18 0 0 1 25.3 67.4 Q43 64 47.4 45.3Z" fill="#9b94ae"/>
  <ellipse cx="30" cy="58.5" rx="8.6" ry="6" fill="#dcd8e6"/>
  <ellipse cx="30" cy="55.2" rx="3.2" ry="2.5" fill="#ff7f9c"/>
  <path d="M26.5 59.5 Q28.5 61.8 30 59.5 Q31.5 61.8 33.5 59.5" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M20 56 L8 53 M20 59 L8 61 M40 56 L52 53 M40 59 L52 61" stroke="#8a8399" stroke-width="1.2" stroke-linecap="round"/>
  ${eyes(23, 37, 47, 3.6)}
  ${cheek(17, 54, 2.6)}${cheek(43, 54, 2.6)}
  ${shine(23, 39, 4, 2.2, -30, .5)}</g>`;

ART['trator'] = () => `
  ${shadow(50, 91, 43)}
  <rect x="25" y="30" width="5" height="24" rx="2" fill="#8a8399"/>
  <rect x="23.5" y="27" width="8" height="5" rx="2" fill="#3b3355"/>
  <circle cx="22" cy="20" r="4" fill="#efeaf6"/><circle cx="16" cy="13" r="3" fill="#efeaf6"/>
  <rect x="47" y="18" width="4.5" height="34" rx="2" fill="#e23649"/>
  <rect x="80" y="18" width="4.5" height="36" rx="2" fill="#c42a3f"/>
  <path d="M50 22 H82 V50 H50Z" fill="#bfe8ff"/>
  <path d="M50 22 H58 L50 34Z" fill="#fff" opacity=".6"/>
  <rect x="43" y="14" width="46" height="8" rx="3.5" fill="#ff5a5f"/>
  <rect x="43" y="18" width="46" height="4" rx="2" fill="#e23649"/>
  <path d="M8 60 Q8 52 16 52 H58 V76 H14 Q8 76 8 70Z" fill="#ff5a5f"/>
  <path d="M8 68 H58 V76 H14 Q8 76 8 70Z" fill="#e23649"/>
  <rect x="7" y="56" width="5" height="12" rx="2" fill="#3b3355"/>
  <rect x="7" y="54" width="5" height="4" rx="2" fill="#ffe066"/>
  <path d="M16 58 H44" stroke="#c42a3f" stroke-width="2" stroke-linecap="round"/>
  <path d="M16 63 H40" stroke="#c42a3f" stroke-width="2" stroke-linecap="round"/>
  ${shine(22, 55, 7, 1.8, 0, .5)}
  <path d="M44 74 Q44 46 68 46 Q92 46 92 74 H85 Q85 53 68 53 Q51 53 51 74Z" fill="#e23649"/>
  ${fpTyre(68, 70, 19)}
  ${fpTyre(22, 79, 10)}`;

ART['ovo'] = () => `
  ${shadow(50, 91, 25)}
  <path d="M50 10 Q69 10 76 42 Q81 66 73 80 Q65 90 50 90 Q35 90 27 80 Q19 66 24 42 Q31 10 50 10Z" fill="#f9e3c2"/>
  <path d="M76 42 Q81 66 73 80 Q65 90 50 90 Q36 90 28 82 Q46 86 60 80 Q76 70 74 36 Q75.4 39 76 42Z" fill="#ecc795"/>
  ${shine(37, 34, 5, 11, 22, .7)}
  <ellipse cx="34" cy="53" rx="2" ry="3" fill="#fff" opacity=".6"/>`;

ART['osso'] = () => {
  const bone = `<circle cx="20" cy="52" r="11.5"/><circle cx="20" cy="72" r="11.5"/><circle cx="80" cy="52" r="11.5"/><circle cx="80" cy="72" r="11.5"/><rect x="18" y="53" width="64" height="18" rx="4"/>`;
  return `
  ${shadow(50, 88, 38)}
  <g transform="rotate(-10 50 62)">
    <g fill="#e5cc9f" transform="translate(0 3)">${bone}</g>
    <g fill="#fcefd8">${bone}</g>
    <path d="M24 58 H76" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    ${shine(15, 47, 3.6, 2.2, -30, .9)}${shine(75, 47, 3.6, 2.2, -30, .9)}
  </g>`;
};

// ---------- Kitchen ----------
ART['laranja'] = () => `
  ${shadow(50, 91, 28)}
  <circle cx="50" cy="57" r="32" fill="#ffa133"/>
  <path d="M82 57 A32 32 0 0 1 28 80.3 Q64 86 76 40 Q82 48 82 57Z" fill="#f5861a"/>
  <g fill="#f58f22"><circle cx="40" cy="70" r="1.4"/><circle cx="58" cy="44" r="1.4"/><circle cx="64" cy="64" r="1.4"/><circle cx="50" cy="78" r="1.4"/><circle cx="30" cy="56" r="1.2"/></g>
  ${shine(36, 42, 6, 10, 30, .5)}
  <path d="M44 26 Q50 22 56 26 Q53 30 50 29 Q47 30 44 26Z" fill="#3fa64a"/>
  <rect x="48.4" y="20" width="3.2" height="8" rx="1.6" fill="#7a4a2a"/>
  <path d="M51 22 Q60 8 76 12 Q70 26 51 24Z" fill="#5cc765"/>
  <path d="M53 22.5 Q62 16 72 14" stroke="#3fa64a" stroke-width="1.6" stroke-linecap="round" fill="none"/>`;

ART['morango'] = () => {
  const seeds = [[34, 40], [50, 38], [66, 40], [28, 54], [42, 52], [58, 52], [72, 54], [36, 66], [50, 66], [64, 66], [43, 78], [57, 78]];
  return `
  ${shadow(50, 91, 24)}
  <path d="M50 90 Q20 80 16 50 Q14 30 32 28 Q42 27 50 31 Q58 27 68 28 Q86 30 84 50 Q80 80 50 90Z" fill="#ff4f5e"/>
  <path d="M84 50 Q80 80 50 90 Q44 88 38 84 Q68 78 74 50 Q76 38 70 28.4 Q86 32 84 50Z" fill="#e23649"/>
  ${seeds.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.7" ry="2.5" fill="#ffe066"/>`).join('')}
  ${shine(28, 46, 4, 8, 20, .45)}
  <path d="M50 34 L36 36 Q30 34 30 28 Q36 26 42 29 Q36 22 40 18 Q46 20 48 26 Q49 18 52 16 Q56 20 54 27 Q58 20 64 20 Q66 26 60 30 Q66 28 70 30 Q70 36 64 36Z" fill="#5cc765"/>
  <path d="M50 34 L64 36 Q70 36 70 30 Q66 28 60 30 Q62 34 50 34Z" fill="#3fa64a"/>
  <path d="M50 26 Q49 16 55 9" stroke="#3fa64a" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;
};

ART['queijo'] = () => `
  ${shadow(50, 91, 42)}
  <path d="M10 54 L74 25 Q78 23 81 26 L92 50 Q93 54 89 54Z" fill="#ffe680"/>
  <path d="M74 25 Q78 23 81 26 L92 50 Q93 54 89 54 H82 L77 26Z" fill="#ffd84d"/>
  <path d="M10 54 H89 Q92 54 92 57 V84 Q92 88 88 88 H14 Q10 88 10 84Z" fill="#ffd23f"/>
  <path d="M74 54 H89 Q92 54 92 57 V84 Q92 88 88 88 H74Z" fill="#f5b400"/>
  <g fill="#e8a800">
    <ellipse cx="30" cy="70" rx="7" ry="6"/><ellipse cx="54" cy="64" rx="5" ry="4.4"/><ellipse cx="60" cy="79" rx="6" ry="5"/>
    <ellipse cx="82" cy="70" rx="4" ry="5"/><path d="M40 88 A6 5 0 0 1 52 88Z"/><path d="M10 59 A5 5 0 0 1 10 69Z"/></g>
  <g fill="#f5c400"><ellipse cx="54" cy="44" rx="5" ry="2.6"/><ellipse cx="72" cy="40" rx="3.6" ry="2"/><ellipse cx="36" cy="49" rx="3.4" ry="1.8"/></g>
  ${shine(22, 60, 7, 1.8, 0, .55)}`;

ART['fx-delicioso'] = () => `
  <circle cx="50" cy="50" r="40" fill="#ffd84d"/>
  <path d="M90 50 A40 40 0 0 1 28 83.4 Q70 82 82 26 Q90 37 90 50Z" fill="#ffc21a"/>
  ${shine(34, 28, 9, 5, -35, .5)}
  <path d="M28 44 Q34.5 35 41 44 M59 44 Q65.5 35 72 44" stroke="${INK}" stroke-width="3.6" stroke-linecap="round" fill="none"/>
  ${cheek(26, 56, 5)}${cheek(74, 56, 5)}
  <path d="M33 58 Q50 76 67 58" stroke="${INK}" stroke-width="3.6" stroke-linecap="round" fill="none"/>
  <path d="M55 66.4 Q57 80 65 79 Q72 77 68 64 Q62 66 55 66.4Z" fill="#ff6f86"/>
  <path d="M61 68 Q63 74 64.6 75" stroke="#e8506b" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;

// ---------- Bath ----------
ART['chuveiro'] = () => `<g transform="translate(-4 0)">
  <path d="M92 6 V12 Q92 16 88 16 H62 Q52 16 52 26 V30" stroke="#b4b0c6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M92 6 V10 Q92 13 88 13 H62 Q50 13 49.5 26" stroke="#dcd9e6" stroke-width="2" stroke-linecap="round" fill="none"/>
  <rect x="86" y="2" width="12" height="7" rx="3" fill="#a7a1bd"/>
  <path d="M44 26 H60 Q62 26 63 28 L72 42 H32 L41 28 Q42 26 44 26Z" fill="#c9c3d9"/>
  <path d="M56 26 H60 Q62 26 63 28 L72 42 H62Z" fill="#a7a1bd"/>
  <path d="M44 28 H48 L40 41 H36Z" fill="#fff" opacity=".55"/>
  <ellipse cx="52" cy="43" rx="22" ry="5" fill="#8b86a8"/>
  <g fill="#3b3355" opacity=".55"><circle cx="40" cy="43" r="1.2"/><circle cx="46" cy="44" r="1.2"/><circle cx="52" cy="44.4" r="1.2"/><circle cx="58" cy="44" r="1.2"/><circle cx="64" cy="43" r="1.2"/></g>
  ${fpDrop(36, 56, 5)}${fpDrop(52, 58, 5.4)}${fpDrop(68, 56, 5)}
  ${fpDrop(26, 74, 5)}${fpDrop(44, 76, 5.4)}${fpDrop(60, 76, 5.4)}${fpDrop(78, 74, 5)}
  ${fpDrop(34, 92, 4.4)}${fpDrop(52, 93, 4.6)}${fpDrop(70, 92, 4.4)}</g>`;

ART['sabonete'] = () => `
  ${shadow(50, 91, 40)}
  <rect x="10" y="54" width="80" height="34" rx="15" fill="#f07aa8"/>
  <rect x="10" y="48" width="80" height="28" rx="14" fill="#ff9ec4"/>
  <ellipse cx="50" cy="62" rx="22" ry="7" fill="#ffb3d1"/>
  <ellipse cx="50" cy="63" rx="17" ry="4.4" fill="#ff9ec4"/>
  ${shine(24, 54, 7, 2, -6, .6)}
  <circle cx="24" cy="48" r="5" fill="#fff"/><circle cx="31" cy="46" r="6" fill="#fff"/><circle cx="38" cy="49" r="4" fill="#fff"/>
  <path d="M19 49 Q24 54 32 52 Q38 53 42 49 Q38 55 30 55 Q22 55 19 49Z" fill="#e6e9f4"/>
  ${fpBubble(36, 28, 9)}${fpBubble(60, 20, 12)}${fpBubble(78, 38, 7)}${fpBubble(84, 14, 4.6)}`;

ART['esponja'] = () => {
  const pores = [[22, 62, 3.2, 2.6], [34, 74, 2.4, 2], [30, 56, 1.8, 1.5], [46, 66, 3.6, 3], [58, 76, 2.6, 2.2], [62, 58, 2.2, 1.8], [72, 68, 3.2, 2.6], [20, 78, 2, 1.7], [44, 80, 1.8, 1.5], [82, 78, 1.8, 1.5]];
  return `
  ${shadow(50, 91, 40)}
  <path d="M16 46 Q16 32 28 32 Q50 37 74 32 Q86 32 86 46Z" fill="#ffe680"/>
  <path d="M10 56 Q10 44 22 44 Q50 50 78 44 Q90 44 90 56 V78 Q90 89 78 89 Q50 84 22 89 Q10 89 10 78Z" fill="#ffd23f"/>
  <path d="M78 44 Q90 44 90 56 V78 Q90 89 78 89 Q72 88.4 66 87.6 Q76 84 76 72 V46Z" fill="#f5b400"/>
  ${pores.map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#eaa800"/>`).join('')}
  <g fill="#f5c842"><ellipse cx="34" cy="40" rx="2.6" ry="1.4"/><ellipse cx="66" cy="39" rx="2.2" ry="1.2"/></g>
  ${shine(20, 54, 2.4, 6, 10, .5)}
  <circle cx="42" cy="34" r="7" fill="#fff"/><circle cx="52" cy="30" r="8" fill="#fff"/><circle cx="62" cy="35" r="5.4" fill="#fff"/><circle cx="34" cy="38" r="4.4" fill="#fff"/>
  <path d="M30 40 Q42 44 52 40 Q60 42 67 37 Q64 44 52 44 Q38 46 30 40Z" fill="#e6e9f4"/>
  ${fpBubble(70, 18, 6)}${fpBubble(26, 18, 4.4)}${fpBubble(82, 30, 3.6)}`;
};

ART['pato-borracha'] = () => `
  ${shadow(52, 91, 37)}
  <path d="M18 68 Q18 89 48 89 H68 Q90 88 93 66 Q94 52 88 40 Q84 52 72 55 Q58 58 46 56 Q20 54 18 68Z" fill="#ffd23f"/>
  <path d="M93 66 Q90 88 68 89 H48 Q26 89 20 78 Q44 86 66 82 Q86 78 90 52 Q94 58 93 66Z" fill="#f5b400"/>
  <path d="M50 66 Q58 56 72 60 Q80 66 72 74 Q60 78 50 66Z" fill="#ffc21a"/>
  <path d="M50 66 Q60 78 72 74 Q66 80 58 78 Q52 74 50 66Z" fill="#eaa500"/>
  ${shine(62, 62, 6, 2.2, -14, .55)}
  <circle cx="40" cy="38" r="21" fill="#ffd23f"/>
  <path d="M60.6 34 A21 21 0 0 1 34 58.2 Q56 54 60.6 34Z" fill="#f5b400"/>
  <path d="M24 42 Q12 38 6 43 Q5 48 12 49 L25 50Z" fill="#ff9a3c"/>
  <path d="M25 49 L12 49 Q6 51 9 55 Q16 58 27 54Z" fill="#f07a1a"/>
  ${eye(33, 33, 4.4)}
  ${cheek(39, 45, 3.4)}
  ${shine(44, 24, 6, 3.4, -30, .6)}${shine(28, 68, 4, 2, -20, .5)}`;

// ---------- Street ----------
ART['mota'] = () => `
  ${shadow(50, 91, 43)}
  ${vehWheel(22, 76, 13)}${vehWheel(78, 76, 13)}
  <path d="M58 70 L78 76" stroke="#5a5370" stroke-width="5" stroke-linecap="round"/>
  <path d="M61 72 A17 17 0 0 1 95 72 H89.6 A11.6 11.6 0 0 0 66.4 72Z" fill="#8749e0"/>
  <rect x="40" y="58" width="24" height="18" rx="5" fill="#8a8399"/>
  <path d="M45 62 V72 M51 62 V72 M57 62 V72" stroke="#c9c3d9" stroke-width="2.6" stroke-linecap="round"/>
  <g transform="rotate(-6 70 80)"><rect x="48" y="77" width="42" height="6.4" rx="3.2" fill="#c9c3d9"/><rect x="84" y="77" width="6" height="6.4" rx="2" fill="#8a8399"/></g>
  <path d="M22 76 L34 41" stroke="#8a8399" stroke-width="6" stroke-linecap="round"/>
  <path d="M22.5 73 L33 43" stroke="#c9c3d9" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M5.5 72 A16.5 16.5 0 0 1 38.5 72 H33 A11 11 0 0 0 11 72Z" fill="#a368f5"/>
  <path d="M34 41 L40 31" stroke="#8a8399" stroke-width="3.6" stroke-linecap="round"/>
  <rect x="36" y="27" width="11" height="6" rx="3" fill="#3b3355"/>
  <path d="M36 56 Q36 43 50 42 H60 Q67 42 68 50 L69 52 H86 Q92 52 92 57 Q92 62 86 62 H40 Q36 62 36 56Z" fill="#a368f5"/>
  <path d="M36 56 Q37 62 41 62 H86 Q92 62 92 57 Q89 59 85 59 H42 Q38 59 36 56Z" fill="#8749e0"/>
  <path d="M58 47 Q58 41 64 41 H82 Q88 41 88 47 V52 H60Z" fill="#3b3355"/>
  ${shine(46, 47, 6, 2.2, -10, .5)}
  <path d="M26 42 Q27 34 36 33 L38 42Z" fill="#bfe8ff"/>
  <path d="M27 41 Q28 36 32 34.6 L30 41Z" fill="#fff" opacity=".6"/>
  <circle cx="30" cy="47" r="6.4" fill="#8749e0"/><circle cx="29" cy="47" r="4.2" fill="#ffe066"/>
  ${shine(27.6, 45.4, 1.4, 1, -30, .8)}
  <rect x="90" y="54" width="4.4" height="4.4" rx="1.6" fill="#ff5a5f"/>`;

ART['camião'] = () => `<g transform="translate(1.5 0)">
  ${shadow(50, 91, 44)}
  <rect x="36" y="18" width="58" height="54" rx="5" fill="#ff9f43"/>
  <path d="M36 62 H94 V67 Q94 72 89 72 H41 Q36 72 36 67Z" fill="#f07f1f"/>
  <rect x="42" y="26" width="46" height="28" rx="5" fill="#ffb366"/>
  ${shine(60, 22, 20, 1.6, 0, .55)}
  <rect x="6" y="70" width="88" height="8" rx="3" fill="#3b3355"/>
  <path d="M5 72 V50 Q5 42 12 40 L18 28 Q20 24 25 24 H34 Q37 24 37 27 V72Z" fill="#5cc765"/>
  <path d="M5 64 H37 V72 H5Z" fill="#3fa64a"/>
  <path d="M11 49 L19 32 Q20 30 23 30 H31 V49Z" fill="#bfe8ff"/>
  <path d="M19 32 Q20 30 23 30 H24 L14 46 H12.4Z" fill="#fff" opacity=".55"/>
  <rect x="24" y="54" width="7" height="2.6" rx="1.3" fill="#3fa64a"/>
  <rect x="2" y="68" width="10" height="6" rx="2.5" fill="#c9c3d9"/>
  <rect x="3" y="58" width="5" height="5" rx="2" fill="#ffe066"/>
  <rect x="91" y="62" width="4" height="6" rx="1.5" fill="#ff5a5f"/>
  ${vehWheel(21, 79, 10.5)}${vehWheel(62, 79, 10.5)}${vehWheel(82, 79, 10.5)}</g>`;

ART['helicóptero'] = () => `<g transform="translate(-2 0)">
  ${shadow(48, 91, 38)}
  <path d="M14 86 H70 Q74 86 76 82" stroke="#8a8399" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M26 74 L24 86 M56 74 L58 86" stroke="#8a8399" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M60 44 L90 38 Q93 38 93 41 V45 Q93 48 90 48 L58 62Z" fill="#f2b705"/>
  <path d="M85 40 L88 24 Q89 20 92 21 Q95 22 95 26 L94 44Z" fill="#ffd23f"/>
  <path d="M84 26 L97 26" stroke="#3b3355" stroke-width="3" stroke-linecap="round"/>
  <path d="M90.5 19.5 L90.5 32.5" stroke="#3b3355" stroke-width="3" stroke-linecap="round"/>
  <circle cx="90.5" cy="26" r="2.6" fill="#8a8399"/>
  <rect x="38" y="18" width="7" height="14" rx="2" fill="#8a8399"/>
  <path d="M10 56 Q10 32 36 30 H50 Q70 30 72 52 Q73 74 50 76 H28 Q10 76 10 56Z" fill="#ffd23f"/>
  <path d="M11 62 Q16 76 28 76 H50 Q73 74 72 52 Q68 68 50 68 H28 Q16 68 11 62Z" fill="#f2b705"/>
  <path d="M12 54 Q12 36 32 34 H38 V56 H12Z" fill="#bfe8ff"/>
  <path d="M14 50 Q16 38 28 35 H30 L16 54 H13.6Z" fill="#fff" opacity=".55"/>
  <rect x="44" y="38" width="16" height="14" rx="4" fill="#bfe8ff"/>
  <path d="M44 44 L50 38 H53 L44 47Z" fill="#fff" opacity=".55"/>
  ${shine(56, 34, 6, 1.6, 0, .5)}
  <rect x="6" y="14" width="76" height="5" rx="2.5" fill="#3b3355"/>
  <rect x="35.5" y="12" width="12" height="9" rx="4" fill="#8a8399"/></g>`;

ART['ambulância'] = () => `
  ${shadow(50, 91, 44)}
  <rect x="50" y="9" width="14" height="8" rx="3.5" fill="#4d9de0"/>
  <rect x="50" y="13" width="14" height="4" rx="2" fill="#3a82c4"/>
  <rect x="53" y="10.5" width="4" height="2.4" rx="1.2" fill="#bfe8ff"/>
  <path d="M8 74 V56 Q8 50 11 48 L20 34 Q23 30 28 30 H36 V20 Q36 16 40 16 H88 Q92 16 92 20 V74 Q92 80 86 80 H14 Q8 80 8 74Z" fill="#fff"/>
  <path d="M8 66 H92 V74 Q92 80 86 80 H14 Q8 80 8 74Z" fill="#dfe6f5"/>
  <path d="M78 16 H88 Q92 16 92 20 V74 Q92 80 86 80 H78Z" fill="#eef1f9" opacity=".8"/>
  <rect x="8" y="57" width="84" height="6" fill="#ff5a5f"/>
  <path d="M12 50 L21 36 Q22.6 34 25.4 34 H34 V50Z" fill="#bfe8ff"/>
  <path d="M21 36 Q22.6 34 25.4 34 H26 L16 48 H13.4Z" fill="#fff" opacity=".6"/>
  <rect x="36" y="16" width="3" height="64" fill="#e6e9f4"/>
  <rect x="57" y="27" width="16" height="5" rx="1.5" fill="#ff5a5f"/><rect x="62.5" y="21.5" width="5" height="16" rx="1.5" fill="#ff5a5f"/>
  <rect x="42" y="22" width="9" height="16" rx="3" fill="#bfe8ff"/>
  <rect x="78" y="22" width="9" height="16" rx="3" fill="#bfe8ff"/>
  <rect x="5" y="64" width="6" height="5" rx="2" fill="#ffe066"/>
  <rect x="89" y="66" width="4" height="6" rx="1.5" fill="#ff5a5f"/>
  ${vehWheel(26, 80, 10.5)}${vehWheel(74, 80, 10.5)}`;

ART['bombeiros'] = () => `<g transform="translate(1.5 0)">
  ${shadow(50, 91, 45)}
  <rect x="20" y="20" width="9" height="6" rx="3" fill="#4d9de0"/>
  <rect x="34" y="38" width="60" height="36" rx="4" fill="#ff5a5f"/>
  <path d="M5 74 V50 Q5 44 9 42 L15 30 Q17 26 22 26 H34 Q37 26 37 29 V74Z" fill="#ff5a5f"/>
  <path d="M5 66 H94 V72 Q94 76 90 76 H9 Q5 76 5 72Z" fill="#e23649"/>
  <rect x="5" y="58" width="89" height="4" fill="#fff"/>
  <path d="M10 50 L17 33 Q18 31 21 31 H31 V50Z" fill="#bfe8ff"/>
  <path d="M17 33 Q18 31 21 31 H22 L12.6 48 H11Z" fill="#fff" opacity=".6"/>
  <rect x="41" y="42" width="15" height="14" rx="3" fill="#e23649"/><rect x="59" y="42" width="15" height="14" rx="3" fill="#e23649"/><rect x="77" y="42" width="13" height="14" rx="3" fill="#e23649"/>
  <rect x="46" y="48" width="5" height="2" rx="1" fill="#ffc233"/><rect x="64" y="48" width="5" height="2" rx="1" fill="#ffc233"/><rect x="81" y="48" width="5" height="2" rx="1" fill="#ffc233"/>
  <g transform="rotate(-5 40 34)">
    <rect x="38" y="30" width="56" height="3.6" rx="1.8" fill="#e6e9f4"/>
    <rect x="38" y="20" width="56" height="3.6" rx="1.8" fill="#fff"/>
    <path d="M44 22 V32 M51 22 V32 M58 22 V32 M65 22 V32 M72 22 V32 M79 22 V32 M86 22 V32" stroke="#e6e9f4" stroke-width="2.6"/>
  </g>
  <rect x="38" y="32" width="8" height="7" rx="2" fill="#8a8399"/>
  <rect x="2" y="68" width="10" height="6" rx="2.5" fill="#c9c3d9"/>
  <rect x="3" y="60" width="5" height="5" rx="2" fill="#ffe066"/>
  ${vehWheel(21, 79, 10.5)}${vehWheel(62, 79, 10.5)}${vehWheel(82, 79, 10.5)}</g>`;

ART['jipe'] = () => `
  ${shadow(50, 91, 42)}
  <rect x="36" y="18" width="46" height="4" rx="2" fill="#3b3355"/>
  <rect x="42" y="21" width="3" height="5" fill="#3b3355"/><rect x="72" y="21" width="3" height="5" fill="#3b3355"/>
  <path d="M8 72 V56 Q8 49 15 48 L27 46 L33 30 Q35 25 40 25 H80 Q86 25 87 31 L88 47 Q91 49 91 55 V72 Q91 78 85 78 H14 Q8 78 8 72Z" fill="#4d9de0"/>
  <path d="M8 64 H91 V72 Q91 78 85 78 H14 Q8 78 8 72Z" fill="#3a82c4"/>
  <path d="M31 45 L36.5 31.5 Q37.6 29 40.5 29 H55 V45Z" fill="#bfe8ff"/>
  <path d="M59 29 H79 Q83 29 83 33 V45 H59Z" fill="#bfe8ff"/>
  <path d="M36.5 31.5 Q37.6 29 40.5 29 H42 L34 44 H31.4Z" fill="#fff" opacity=".6"/>
  <rect x="55" y="28" width="4" height="36" fill="#4d9de0"/>
  <rect x="62" y="50" width="8" height="2.6" rx="1.3" fill="#3a82c4"/>
  ${shine(22, 53, 7, 2.2, -8, .45)}
  <circle cx="13" cy="56" r="3.6" fill="#ffe066"/>
  <rect x="4" y="66" width="11" height="6" rx="2.5" fill="#c9c3d9"/>
  <circle cx="89.5" cy="54" r="8.6" fill="#3b3355"/><circle cx="89.5" cy="54" r="4" fill="#c9c3d9"/><circle cx="89.5" cy="54" r="1.6" fill="#3b3355"/>
  ${vehWheel(27, 78, 12.5)}${vehWheel(71, 78, 12.5)}`;

// Matches 'comboio': same scale, colours and wheel line, so the carriages run behind the locomotive.
ART['carruagem'] = () => `
  ${shadow(50, 91, 42)}<g transform="matrix(.93 0 0 .93 3.5 6.2)">
  <rect x="-2" y="69" width="12" height="3.4" fill="#3b3355"/><rect x="90" y="69" width="12" height="3.4" fill="#3b3355"/>
  <rect x="10" y="30" width="80" height="38" rx="5" fill="#ff5a5f"/>
  <path d="M10 58 H90 V63 Q90 68 85 68 H15 Q10 68 10 63Z" fill="#e23649"/>
  <path d="M6 32 Q8 22 20 22 H80 Q92 22 94 32Z" fill="#4d9de0"/>
  <path d="M6 32 H94 Q93.6 34 91 34 H9 Q6.4 34 6 32Z" fill="#3a82c4"/>
  ${[16, 35, 54, 73].map(x => `<rect x="${x}" y="38" width="12" height="13" rx="3" fill="#bfe8ff"/><path d="M${x} 46 L${x + 6} 38 H${x + 9} L${x} 49.6Z" fill="#fff" opacity=".55"/>`).join('')}
  <rect x="10" y="54" width="80" height="3.4" fill="#ffc233"/>
  ${shine(22, 26, 8, 1.6, 0, .45)}
  <rect x="8" y="64" width="84" height="9" rx="3" fill="#4d9de0"/>
  ${vehWheel(21, 80, 7.5)}${vehWheel(37, 80, 7.5)}${vehWheel(63, 80, 7.5)}${vehWheel(79, 80, 7.5)}</g>`;

// Blue, like emergency lights in Portugal.
ART['fx-sirene'] = () => `
  <g stroke="#ffd23f" stroke-width="6" stroke-linecap="round">
    <path d="M50 6 V15"/><path d="M19 17 L25.5 23.5"/><path d="M81 17 L74.5 23.5"/><path d="M6 44 H15"/><path d="M94 44 H85"/></g>
  <path d="M26 72 V54 Q26 28 50 28 Q74 28 74 54 V72Z" fill="#3d8bff"/>
  <path d="M62 30.4 Q74 36 74 54 V72 H62 Q66 52 62 30.4Z" fill="#2563d9"/>
  <ellipse cx="42" cy="50" rx="7" ry="13" fill="#b8d6ff" opacity=".75"/>
  ${shine(40, 42, 3, 6, 10, .8)}
  <rect x="16" y="70" width="68" height="18" rx="6" fill="#5a5370"/>
  <path d="M16 80 H84 V82 Q84 88 78 88 H22 Q16 88 16 82Z" fill="#3b3355"/>`;

// A toddler walking, drawn like the child in art/people.js (brown hair, teal top), facing left.
ART['criança'] = () => `
  ${shadow(50, 92, 24)}<g transform="translate(0 1.5)">
  <g transform="rotate(-24 60 54)"><rect x="56" y="52" width="9" height="19" rx="4.5" fill="#27a898"/><circle cx="60.5" cy="72" r="4.6" fill="#e5a57e"/></g>
  <g transform="rotate(-18 55 70)"><rect x="51" y="68" width="9" height="19" rx="4.5" fill="#3a82c4"/><path d="M50 86 Q50 82 55 82 H58 Q63 82 63 87 V89 H50Z" fill="#e23649"/></g>
  <g transform="rotate(16 45 70)"><rect x="41" y="68" width="9.4" height="19" rx="4.7" fill="#4d9de0"/><path d="M34 87 Q34 82 39 82 H45 Q50 82 50 87 V89 H34Z" fill="#ff5a5f"/></g>
  <path d="M36 70 Q35 56 42 51 H58 Q65 56 64 70 Q64 75 59 75 H41 Q36 75 36 70Z" fill="#3cc6b4"/>
  <path d="M58 51 Q65 56 64 70 Q64 75 59 75 H55 Q60 70 57 52Z" fill="#27a898"/>
  <path d="M41 51 Q50 57 58 51 L59 53 Q50 60 40 53Z" fill="#27a898"/>
  <g transform="rotate(34 41 54)"><rect x="37" y="52" width="9" height="18" rx="4.5" fill="#3cc6b4"/><circle cx="41.5" cy="71" r="4.6" fill="#f0bf98"/></g>
  <ellipse cx="48" cy="31" rx="20" ry="21" fill="#f0bf98"/>
  <ellipse cx="66" cy="34" rx="4" ry="5.4" fill="#e5a57e"/>
  <path d="M28.5 30 Q27 9 48 9 Q70 9 68 34 Q66 26 62 23 Q60 28 54 26 Q48 30 42 25 Q36 28 30 24 Q29 27 28.5 30Z" fill="#b5784a"/>
  <path d="M62 23 Q66 26 68 34 Q70 20 61 13 Q65 19 62 23Z" fill="#9a6237"/>
  <path d="M43 11 Q43 2 53 3 Q47 6 49 11Z" fill="#b5784a"/>
  <path d="M34 15 Q40 11.6 47 12" stroke="#d39a68" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  ${eyes(38, 53, 33, 3.4)}
  ${cheek(32, 41, 3.2)}${cheek(58, 41, 3.2)}
  ${smile(44.5, 42, 4.6, 2)}</g>`;

// A grandma walking with her little bag, drawn like 'avó' in art/people.js, facing left.
ART['senhora'] = () => `
  ${shadow(50, 92, 26)}<g transform="translate(0 1.5)">
  <g transform="rotate(-20 60 50)"><rect x="56" y="48" width="9" height="22" rx="4.5" fill="#7f52b8"/><circle cx="60.5" cy="71" r="4.4" fill="#e8b08a"/></g>
  <g transform="rotate(-10 55 76)"><rect x="51.5" y="74" width="7" height="13" rx="3.5" fill="#e8b08a"/><path d="M50 87 Q50 84 54 84 H57 Q62 84 62 88 V90 H50Z" fill="#6b3f2a"/></g>
  <g transform="rotate(10 45 76)"><rect x="41.5" y="74" width="7" height="13" rx="3.5" fill="#f3cba8"/><path d="M36 88 Q36 84 41 84 H45 Q49 84 49 87 V90 H36Z" fill="#7a4a2a"/></g>
  <path d="M33 78 Q34 56 40 47 Q50 44 60 47 Q67 58 68 78 Q60 82 50 82 Q40 82 33 78Z" fill="#9b6bd1"/>
  <path d="M60 47 Q67 58 68 78 Q63 80.6 56 81.4 Q62 66 57 46.4Z" fill="#7f52b8"/>
  <path d="M40.5 47 Q50 44 59.5 47 L50 60Z" fill="#fff4e0"/>
  <circle cx="46" cy="64" r="1.8" fill="#ffd166"/><circle cx="45.4" cy="71" r="1.8" fill="#ffd166"/>
  ${shine(39, 60, 2.4, 6, 10, .35)}
  <path d="M22 70 Q22 64 28 64 H38 Q44 64 44 70 V79 Q44 83 40 83 H26 Q22 83 22 79Z" fill="#ff7a8a"/>
  <path d="M22 70 Q22 64 28 64 H38 Q44 64 44 70 V72 Q33 76 22 72Z" fill="#e8596b"/>
  <circle cx="33" cy="73" r="2" fill="#ffd166"/>
  ${shine(26, 77, 1.6, 3, 10, .5)}
  <path d="M26 65 Q27 57 33.5 57 Q40 57 41 65" stroke="#e8596b" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  <g transform="rotate(42 42 50)"><rect x="37.5" y="48" width="9" height="14" rx="4.5" fill="#9b6bd1"/><circle cx="42" cy="62" r="4.4" fill="#f3cba8"/></g>
  <circle cx="57" cy="10" r="8" fill="#ebe6f3"/>
  <path d="M64 13 Q61 18 55 18 Q61 14 62 7 Q65 9 64 13Z" fill="#d4cce3"/>
  <ellipse cx="48" cy="29" rx="17" ry="18" fill="#f3cba8"/>
  <ellipse cx="64" cy="32" rx="3.4" ry="4.6" fill="#e8b08a"/>
  <path d="M31 31 Q29 11 48 11 Q67 11 65.6 33 Q64 24 59 21 Q53 18 47 22 Q41 18 35 21 Q31 25 31 31Z" fill="#ebe6f3"/>
  <path d="M59 16 Q66 22 65.6 33 Q64 25 59.6 21.5 Q61 19 59 16Z" fill="#d4cce3"/>
  ${shine(42, 14, 3.4, 2, -30, .8)}
  <circle cx="40" cy="31" r="5.4" fill="#fff" opacity=".35"/><circle cx="54" cy="31" r="5.4" fill="#fff" opacity=".35"/>
  ${eyes(40, 54, 31, 2.8)}
  <path d="M34.6 31 A5.4 5.4 0 1 0 45.4 31 A5.4 5.4 0 1 0 34.6 31Z M48.6 31 A5.4 5.4 0 1 0 59.4 31 A5.4 5.4 0 1 0 48.6 31Z M45.4 30 Q47 28.6 48.6 30" stroke="#a0522d" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  ${cheek(34, 39, 3)}${cheek(59, 39, 3)}
  ${smile(46.5, 40, 4.4, 2)}</g>`;
