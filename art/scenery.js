// Palavrinhas illustrations: scenery, and the places on Pipo's map.
// Decorations stand on the world backgrounds; the places are small vignettes for the round map icons,
// mostly built from the decorations themselves so the map and the worlds look alike.
{
  // A drawing from the registry, moved to (x, y) and scaled by s.
  const put = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ART[id]()}</g>`;
  // A rounded patch of ground for a vignette: a darker rim underneath, the lighter top over it.
  const patch = (cx, cy, rx, ry, top, rim) => `<ellipse cx="${cx}" cy="${cy + 2.5}" rx="${rx}" ry="${ry}" fill="${rim}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${top}"/>`;
  const grassPatch = (cy = 80, rx = 46, ry = 12) => patch(50, cy, rx, ry, '#8fd873', '#5fbf55');
  const f1 = n => +n.toFixed(1);

  // ---------- Trees ----------
  // One tier of a pine: a rounded triangle with a soft, sagging hem.
  const tier = (cx, top, bot, hw, fill) => `<path d="M${cx - 3} ${top + 2} Q${cx} ${top - 1} ${cx + 3} ${top + 2} L${cx + hw - 1} ${bot - 3} Q${cx + hw + 1} ${bot + 1} ${cx + hw - 4} ${bot + 1} Q${cx} ${bot + 4} ${cx - hw + 4} ${bot + 1} Q${cx - hw - 1} ${bot + 1} ${cx - hw + 1} ${bot - 3}Z" fill="${fill}"/>`;
  const tierShade = (cx, top, bot, hw, fill) => `<path d="M${cx + 3} ${top + 2} L${cx + hw - 1} ${bot - 3} Q${cx + hw + 1} ${bot + 1} ${cx + hw - 4} ${bot + 1} Q${cx + hw / 2 - 2} ${bot + 2.5} ${cx} ${bot + 2.5} Q${cx + hw * .5} ${(top + bot) / 2 + 4} ${cx + 3} ${top + 2}Z" fill="${fill}"/>`;
  // Snow lying on a tier, from y=a (tucked under the tier above) down to a scalloped edge at y=b.
  const snowBand = (cx, top, bot, hw, a, b) => {
    const w = y => 3.6 + (hw - 4) * Math.max(0, y - top - 2) / (bot - top - 5), x0 = cx + w(b), x1 = cx - w(b), n = 4, step = (x0 - x1) / n;
    let d = `M${f1(cx - w(a))} ${a} L${f1(cx + w(a))} ${a} L${f1(x0)} ${b}`;
    for (let i = 1; i <= n; i++) d += ` Q${f1(x0 - step * (i - .5))} ${b + 6} ${f1(x0 - step * i)} ${b}`;
    return `<path d="${d}Z" fill="#fff"/>`;
  };
  const TIERS = [[44, 80, 34, '#47b356', '#3a9d4a'], [26, 62, 27, '#4fbf5e', '#3fa94f'], [8, 44, 20, '#5cc96b', '#47b356']];
  const pine = snowy => {
    let s = `${shadow(50, 91, 26)}
      <rect x="45" y="74" width="10" height="17" rx="2" fill="#9a6337"/><rect x="50" y="74" width="5" height="17" fill="#7e4f2a"/>`;
    TIERS.forEach(([top, bot, hw, c, dark], i) => {
      if (i) s += tier(50, top + 4, bot + 3.5, hw * .68, TIERS[i - 1][4]);
      s += tier(50, top, bot, hw, c) + tierShade(50, top, bot, hw, dark);
      if (snowy && i < 2) { const b2 = TIERS[i + 1][1]; s += snowBand(50, top, bot, hw, b2 - 6, b2 + 7); }
      if (snowy && i === 2) s += snowBand(50, top, bot, hw, top + .5, top + 13);
    });
    s += shine(42, 24, 3.5, 7, 30, .35);
    if (!snowy) s += `<circle cx="38" cy="40" r="2.4" fill="#8be08f"/><circle cx="32" cy="62" r="2.4" fill="#8be08f"/><circle cx="62" cy="72" r="2.2" fill="#2f9443"/>`;
    return s;
  };
  ART['pinheiro'] = () => pine(false);
  ART['pinheiro-neve'] = () => pine(true);

  ART['arbusto'] = () => `
    ${shadow(50, 91, 44)}
    <path d="M14 91 Q5 91 5 81 Q5 70 14 66 A15 15 0 0 1 30 46 A20 20 0 0 1 64 40 A17 17 0 0 1 86 60 Q95 66 95 79 Q95 91 85 91Z" fill="#4fbf5e"/>
    <circle cx="47" cy="53" r="18" fill="#5cc96b"/><circle cx="21" cy="70" r="10" fill="#5cc96b"/>
    <path d="M86 60 Q95 66 95 79 Q95 91 85 91 H14 Q6 91 5 83 Q40 89 66 80 Q84 74 86 60Z" fill="#3fa94f"/>
    ${shine(40, 45, 8, 4.5, -25, .35)}
    <circle cx="28" cy="61" r="2.4" fill="#8be08f"/><circle cx="64" cy="47" r="2.4" fill="#8be08f"/><circle cx="76" cy="71" r="2.2" fill="#2f9443"/><circle cx="52" cy="79" r="2" fill="#2f9443"/>`;

  // ---------- Flowers ----------
  const stem = (top, w = 4) => `<path d="M50 90 Q52 ${(top + 90) / 2} 50 ${top}" stroke="#47b356" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  const leaves = (y, k = 1) => `<path d="M50 ${y + 22 * k} Q${50 - 20 * k} ${y + 18 * k} ${50 - 22 * k} ${y} Q${50 - 6 * k} ${y + 4 * k} 50 ${y + 16 * k}Z" fill="#5cc96b"/>
    <path d="M51 ${y + 20 * k} Q${51 + 20 * k} ${y + 16 * k} ${51 + 22 * k} ${y - 2 * k} Q${51 + 6 * k} ${y + 2 * k} 51 ${y + 14 * k}Z" fill="#3fa94f"/>`;
  const ring = (n, el) => Array.from({ length: n }, (_, i) => el(i * 360 / n)).join('');

  ART['tulipa'] = () => `
    ${shadow(50, 91, 16)}${stem(46)}${leaves(58)}
    <path d="M33 22 Q38 30 43 32 Q46 22 50 14 Q54 22 57 32 Q62 30 67 22 Q72 42 63 50 Q50 58 37 50 Q28 42 33 22Z" fill="#ff4f5e"/>
    <path d="M67 22 Q72 42 63 50 Q56 55 49 55 Q61 47 61 34 Q64 29 67 22Z" fill="#e23649"/>
    <path d="M50 22 Q59 34 55 51 Q50 54 45 51 Q41 34 50 22Z" fill="#ff7480"/>
    ${shine(40, 36, 2.6, 6, 15, .5)}`;

  ART['margarida'] = () => `
    ${shadow(50, 91, 16)}${stem(40)}${leaves(60)}
    <g fill="#dde6f7">${ring(9, a => `<ellipse cx="50" cy="20" rx="5.6" ry="11.5" transform="rotate(${a + 20} 50 34)"/>`)}</g>
    <g fill="#fff">${ring(9, a => `<ellipse cx="50" cy="21" rx="5.2" ry="11" transform="rotate(${a} 50 34)"/>`)}</g>
    <circle cx="50" cy="34" r="9" fill="#ffc93c"/>
    <path d="M59 34 A9 9 0 0 1 44 41 Q55 40 57 28 Q59 31 59 34Z" fill="#f2a81d"/>
    ${shine(47, 31, 3, 2, -30, .6)}`;

  ART['girassol'] = () => `
    ${shadow(50, 91, 18)}${stem(36, 5)}${leaves(56, 1.15)}
    <g fill="#ffb81f">${ring(12, a => `<path d="M50 24 Q44 16 50 7 Q56 16 50 24Z" transform="rotate(${a + 15} 50 34)"/>`)}</g>
    <g fill="#ffd84d">${ring(12, a => `<path d="M50 24 Q44.5 17 50 9 Q55.5 17 50 24Z" transform="rotate(${a} 50 34)"/>`)}</g>
    <circle cx="50" cy="34" r="13" fill="#8a5530"/>
    <path d="M63 34 A13 13 0 0 1 41 43.5 Q58 44 60 26 Q63 30 63 34Z" fill="#6b3f22"/>
    <g fill="#b07a48"><circle cx="45" cy="30" r="1.6"/><circle cx="51" cy="28" r="1.6"/><circle cx="55" cy="33" r="1.6"/><circle cx="47" cy="36" r="1.6"/><circle cx="52" cy="39" r="1.4"/></g>`;

  ART['flor-rosa'] = () => {
    const pts = Array.from({ length: 5 }, (_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [f1(50 + 12 * Math.cos(a)), f1(34 + 12 * Math.sin(a))]; });
    return `
    ${shadow(50, 91, 16)}${stem(40)}${leaves(60)}
    <g fill="#ec5f93">${pts.map(([x, y]) => `<circle cx="${x + 1.4}" cy="${y + 1.8}" r="11"/>`).join('')}</g>
    <g fill="#ff8fb8">${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join('')}</g>
    <circle cx="50" cy="34" r="7.5" fill="#ffd84d"/><path d="M57.5 34 A7.5 7.5 0 0 1 45 39.5 Q54 39 55 29 Q57.5 31 57.5 34Z" fill="#ffc21a"/>
    ${shine(38, 22, 4, 2.4, -30, .5)}`;
  };

  ART['cogumelo'] = () => `
    ${shadow(50, 91, 26)}
    <path d="M38 60 Q35 78 34 86 Q34 91 40 91 H60 Q66 91 66 86 Q65 78 62 60Z" fill="#fff4e2"/>
    <path d="M55 60 H62 Q65 78 66 86 Q66 91 60 91 H55 Q60 80 55 60Z" fill="#efdcc2"/>
    <ellipse cx="50" cy="62" rx="34" ry="5.5" fill="#efcfae"/>
    <path d="M10 58 Q10 20 50 18 Q90 20 90 58 Q90 64 82 64 H18 Q10 64 10 58Z" fill="#ff4f5e"/>
    <path d="M80 29 Q90 39 90 58 Q90 64 82 64 H18 Q12 64 10.5 60 Q50 64 70 50 Q80 42 80 29Z" fill="#e23649"/>
    <g fill="#fff"><ellipse cx="30" cy="40" rx="6.5" ry="5.5"/><ellipse cx="55" cy="29" rx="7" ry="5"/><ellipse cx="73" cy="44" rx="6" ry="5"/><ellipse cx="47" cy="51" rx="5.5" ry="4"/><ellipse cx="18" cy="54" rx="3.5" ry="3"/></g>
    ${shine(38, 26, 6, 3.4, -25, .45)}`;

  ART['pedra'] = () => `
    ${shadow(50, 91, 40)}
    <path d="M12 88 Q6 66 20 52 Q34 36 56 38 Q78 40 88 60 Q96 80 88 88 Q86 90 82 90 H18 Q13 90 12 88Z" fill="#b9b1d0"/>
    <path d="M88 60 Q96 80 88 88 Q86 90 82 90 H18 Q13 90 12 88 Q52 90 72 78 Q86 70 88 60Z" fill="#9c93b8"/>
    <path d="M66 90 Q64 80 74 77 Q88 75 92 84 Q94 90 88 90Z" fill="#c9c2dc"/>
    <path d="M92 84 Q94 90 88 90 H66 Q80 88 92 84Z" fill="#a89fc2"/>
    ${shine(30, 56, 9, 4.5, -35, .5)}
    <g fill="#a49bbf"><circle cx="58" cy="54" r="2.2"/><circle cx="44" cy="68" r="1.8"/><circle cx="68" cy="64" r="1.5"/></g>`;

  // ---------- Water ----------
  // A cattail: a brown velvet head on a stem, tilted by `rot`.
  const cattail = (x, y, rot) => `<g transform="rotate(${rot} ${x} ${y})">
    <path d="M${x} ${y - 10} V${y - 16}" stroke="#7e4f2a" stroke-width="2" stroke-linecap="round"/>
    <rect x="${x - 4.5}" y="${y - 11}" width="9" height="22" rx="4.5" fill="#7e4f2a"/><rect x="${x - 4.5}" y="${y - 11}" width="7" height="21" rx="3.5" fill="#9a6337"/>
    <rect x="${x - 3}" y="${y - 8}" width="2" height="7" rx="1" fill="#fff" opacity=".35"/></g>`;
  ART['juncos'] = () => `
    ${shadow(50, 91, 26)}
    <path d="M46 90 Q36 60 12 42 Q40 56 53 90Z M54 90 Q66 58 90 46 Q70 62 61 90Z" fill="#3fa94f"/>
    <path d="M40 90 Q38 60 34 34 M51 90 Q52 50 52 24 M61 90 Q63 66 69 42" stroke="#47b356" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${cattail(34, 30, -8)}${cattail(52, 20, 0)}${cattail(69, 38, 10)}
    <path d="M44 90 Q38 70 22 58 Q42 66 51 90Z M57 90 Q60 70 78 60 Q63 72 63 90Z M48 90 Q43 64 42 44 Q50 64 54 90Z" fill="#5cc96b"/>`;

  ART['nenúfar'] = () => {
    const petal = (a, c) => `<path d="M0 0 Q-7 -9 0 -19 Q7 -9 0 0Z" fill="${c}" transform="translate(38 60) rotate(${a})"/>`;
    return `
    ${shadow(50, 88, 40)}
    <path d="M50 66 L74.1 48 A42 22 0 1 1 60.9 44.8Z" fill="#3fa94f"/>
    <path d="M50 62 L74.1 44 A42 22 0 1 1 60.9 40.8Z" fill="#5cc96b"/>
    <path d="M50 62 L83 62 M50 62 L75 73 M50 62 L44 79 M50 62 L21 71 M50 62 L18 56 M50 62 L36 46" stroke="#8be08f" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
    ${shine(70, 58, 8, 3, -10, .35)}
    ${petal(-62, '#ec5f93')}${petal(62, '#ec5f93')}${petal(-30, '#ff8fb8')}${petal(30, '#ff8fb8')}${petal(0, '#ffb3cf')}
    <ellipse cx="38" cy="58" rx="3.6" ry="2.6" fill="#ffd84d"/>`;
  };

  ART['concha'] = () => {
    const bx = 50, by = 86, rx = 43, ry = 58, n = 7, a0 = -Math.PI * .8, a1 = -Math.PI * .2;
    const at = (a, k = 1) => `${f1(bx + rx * k * Math.cos(a))} ${f1(by + ry * k * Math.sin(a))}`;
    const ang = i => a0 + (a1 - a0) * i / n;
    const edge = (from, to) => { let d = ''; for (let i = from; i < to; i++) d += ` Q${at((ang(i) + ang(i + 1)) / 2, 1.12)} ${at(ang(i + 1))}`; return d; };
    return `
    ${shadow(50, 91, 28)}
    <path d="M${bx} ${by} L${at(ang(0))}${edge(0, n)}Z" fill="#ffa58f"/>
    <path d="M${bx} ${by} L${at(ang(n - 2))}${edge(n - 2, n)}Z" fill="#f3806d"/>
    <path d="${Array.from({ length: n - 1 }, (_, i) => `M${bx} ${by - 4} L${at(ang(i + 1), .92)}`).join(' ')}" stroke="#e86e5c" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    <path d="M50 76 L38 79 Q35 80 36 83 L37.5 87.5 Q38.5 90 41.5 89.5 L50 88 L58.5 89.5 Q61.5 90 62.5 87.5 L64 83 Q65 80 62 79Z" fill="#f3806d"/>
    <path d="M50 79 L40 81.5 M50 79 L60 81.5" stroke="#ffa58f" stroke-width="1.6" stroke-linecap="round"/>
    ${shine(34, 42, 7, 4, -40, .5)}`;
  };

  ART['onda'] = () => `
    ${shadow(50, 91, 40)}
    <path d="M6 90 V64 Q6 24 42 16 Q70 12 84 32 Q90 46 78 52 Q64 56 60 46 Q58 38 66 36 Q56 28 46 36 Q36 46 42 64 Q52 80 94 76 V90Z" fill="#59b8ff"/>
    <path d="M6 76 Q30 86 50 76 Q70 86 94 80 V90 H6Z" fill="#3d9be8"/>
    <path d="M12 56 Q14 28 42 20 Q66 16 80 32 Q70 26 60 28 Q52 26 44 30 Q40 26 34 32 Q28 30 26 38 Q20 36 18 46 Q14 46 12 56Z" fill="#fff"/>
    <path d="M78 34 Q86 44 78 50 Q68 54 64 46 Q70 50 76 46 Q80 42 78 34Z" fill="#fff"/>
    <circle cx="88" cy="30" r="3" fill="#fff"/><circle cx="92" cy="40" r="2" fill="#fff"/>
    <path d="M18 70 Q24 66 30 70 M56 84 Q62 80 68 84" stroke="#8fd0ff" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;

  // ---------- Outdoors ----------
  ART['casinha'] = () => `
    ${shadow(50, 91, 38)}
    <rect x="64" y="22" width="10" height="22" fill="#b9654a"/><rect x="69" y="22" width="5" height="22" fill="#9a4f3a"/>
    <rect x="62" y="18" width="14" height="6" rx="2" fill="#8f4a36"/>
    <rect x="20" y="50" width="60" height="41" fill="#fff3df"/><rect x="66" y="50" width="14" height="41" fill="#f2dcc0"/>
    <path d="M10 54 L46 20 Q50 16 54 20 L90 54 Q92 58 87 58 H13 Q8 58 10 54Z" fill="#ff4f5e"/>
    <path d="M11 53 H89 L90 54 Q92 58 87 58 H13 Q8 58 10 54Z" fill="#e23649"/>
    ${shine(36, 36, 9, 3, -42, .35)}
    <circle cx="50" cy="38" r="5.5" fill="#bfe8ff"/>
    <path d="M31 91 V73 Q31 65 39.5 65 Q48 65 48 73 V91Z" fill="#c98a4b"/><path d="M40 65.2 Q48 65 48 73 V91 H42 V73 Q42 67 40 65.2Z" fill="#b07440"/>
    <circle cx="44.5" cy="79" r="1.6" fill="#ffc93c"/>
    <rect x="56" y="64" width="17" height="15" rx="3" fill="#bfe8ff"/>
    <path d="M64.5 64 V79 M56 71.5 H73" stroke="#fff" stroke-width="2.2"/>
    <path d="M58.5 76 L61 66.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`;

  const picket = x => `<path d="M${x} 89 V40 Q${x} 37 ${x + 2.5} 34 L${x + 4.5} 31.5 Q${x + 6} 30 ${x + 7.5} 31.5 L${x + 9.5} 34 Q${x + 12} 37 ${x + 12} 40 V89 Q${x + 12} 91 ${x + 10} 91 H${x + 2} Q${x} 91 ${x} 89Z" fill="#fff"/>
    <path d="M${x + 8.5} 33 L${x + 9.5} 34 Q${x + 12} 37 ${x + 12} 40 V89 Q${x + 12} 91 ${x + 10} 91 H${x + 8.5}Z" fill="#dfe5f2"/>`;
  ART['cerca'] = () => `
    ${shadow(50, 91, 46)}
    <rect x="3" y="46" width="94" height="7" rx="3.5" fill="#e6ebf5"/><rect x="3" y="70" width="94" height="7" rx="3.5" fill="#e6ebf5"/>
    <rect x="3" y="50" width="94" height="3" rx="1.5" fill="#cdd6e8"/><rect x="3" y="74" width="94" height="3" rx="1.5" fill="#cdd6e8"/>
    ${[6, 25, 44, 63, 82].map(picket).join('')}
    ${shine(10, 44, 1.6, 5, 0, .9)}`;

  ART['escorrega'] = () => `
    ${shadow(52, 91, 42)}
    <path d="M17 90 L22 28 M35 90 L38 28" stroke="#3d8fe0" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M19 78 H35.5 M20 66 H36.5 M21 54 H37 M22 42 H37.5" stroke="#4aa8ff" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M20 28 V14 Q20 9 25 9 H34 Q39 9 39 14 V28" stroke="#ffc93c" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <path d="M68 58 V90" stroke="#3d8fe0" stroke-width="4" stroke-linecap="round"/>
    <path d="M36 24 H44 Q60 24 70 50 Q80 76 96 78 V86 Q92 88 86 88 Q72 86 64 62 Q56 38 42 34 H36Z" fill="#ff4f5e"/>
    <path d="M42 30 H44 Q58 30 67 54 Q76 78 96 80 V86 Q92 88 86 88 Q72 86 64 62 Q56 38 42 34Z" fill="#e23649"/>
    <path d="M44 27.5 Q57 28 64 44" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".55"/>
    <rect x="15" y="24" width="28" height="7" rx="3" fill="#4aa8ff"/><rect x="15" y="28" width="28" height="3" rx="1.5" fill="#3d8fe0"/>`;

  ART['semáforo'] = () => `
    ${shadow(50, 91, 16)}
    <rect x="46" y="64" width="8" height="26" fill="#5a4f7a"/><rect x="50" y="64" width="4" height="26" fill="#4a3f6b"/>
    <path d="M40 91 Q40 85 50 85 Q60 85 60 91Z" fill="#4a3f6b"/>
    <rect x="31" y="6" width="38" height="62" rx="12" fill="#3b3355"/><rect x="31" y="6" width="33" height="61" rx="12" fill="#4a3f6b"/>
    <circle cx="48" cy="21" r="8" fill="#7a3d58"/><circle cx="48" cy="38" r="8" fill="#7a6044"/>
    <circle cx="48" cy="55" r="14" fill="#6dff9a" opacity=".3"/><circle cx="48" cy="55" r="8.5" fill="#3ee07a"/>
    <path d="M56.5 55 A8.5 8.5 0 0 1 42 61 Q53 60 54.5 49.5 Q56.5 52 56.5 55Z" fill="#22c262"/>
    ${shine(45, 51.5, 3, 2, -30, .8)}
    ${shine(37, 15, 2.4, 5, 15, .25)}`;

  ART['prédio'] = () => {
    const win = (x, y, c = '#bfe8ff') => `<rect x="${x}" y="${y}" width="11" height="11" rx="2.5" fill="${c}"/><rect x="${x + 2}" y="${y + 2}" width="2.4" height="5" rx="1.2" fill="#fff" opacity=".7"/>`;
    return `
    ${shadow(50, 91, 36)}
    <rect x="20" y="14" width="60" height="77" rx="4" fill="#f5b942"/><rect x="20" y="14" width="52" height="77" rx="4" fill="#ffd36b"/>
    <rect x="16" y="9" width="68" height="8" rx="3" fill="#e0795a"/><rect x="16" y="13" width="68" height="4" rx="2" fill="#c4603f"/>
    ${win(27, 24)}${win(44.5, 24, '#ffe58a')}${win(62, 24)}${win(27, 42)}${win(44.5, 42)}${win(62, 42, '#ffe58a')}${win(27, 60)}${win(62, 60)}
    <rect x="25" y="70.5" width="15" height="3" rx="1.5" fill="#ff7f9c"/><rect x="60" y="70.5" width="15" height="3" rx="1.5" fill="#ff7f9c"/>
    <path d="M43 91 V68 Q43 62 50 62 Q57 62 57 68 V91Z" fill="#4aa8ff"/><path d="M50.5 62 Q57 62 57 68 V91 H52 V68 Q52 63.5 50.5 62Z" fill="#3d8fe0"/>
    <circle cx="54" cy="78" r="1.3" fill="#ffc93c"/>`;
  };

  ART['carril'] = () => `
    <path d="M4 91 Q4 80 14 78 H86 Q96 80 96 91Z" fill="#c2a988"/><path d="M4 91 Q4 82 14 80 H86 Q94 81.5 94.5 86 Q60 84 4 91Z" fill="#d8c3a5"/>
    <g fill="#b39675"><circle cx="20" cy="86" r="1.8"/><circle cx="40" cy="88" r="1.6"/><circle cx="62" cy="86.5" r="1.8"/><circle cx="82" cy="88" r="1.5"/></g>
    ${[7, 26, 45, 64, 83].map(x => `<rect x="${x}" y="62" width="10" height="18" rx="2" fill="#7e4f2a"/><rect x="${x}" y="62" width="7" height="18" rx="2" fill="#9a6337"/>`).join('')}
    <rect x="2" y="54" width="96" height="11" rx="3" fill="#8f87ad"/><rect x="2" y="54" width="96" height="7" rx="3" fill="#b9b1d0"/>
    <rect x="5" y="55.6" width="90" height="1.8" rx=".9" fill="#fff" opacity=".6"/>
    ${[12, 31, 50, 69, 88].map(x => `<circle cx="${x}" cy="67" r="1.4" fill="#5a4f7a"/>`).join('')}`;

  ART['floco'] = () => {
    const arm = 'M50 50 V13 M50 25 L41.5 17.5 M50 25 L58.5 17.5 M50 36 L42 29.5 M50 36 L58 29.5';
    const flake = (c, dx, dy) => `<g stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="translate(${dx} ${dy})">
      ${ring(6, a => `<path d="${arm}" transform="rotate(${a} 50 50)"/>`)}</g>`;
    return `${flake('#a9d4ff', 1.5, 2)}${flake('#fff', 0, 0)}<circle cx="50" cy="50" r="7" fill="#fff"/><circle cx="51" cy="51" r="3.4" fill="#dff1ff"/>`;
  };

  ART['bandeirinhas'] = () => {
    const P0 = [2, 10], P1 = [50, 34], P2 = [98, 10], C = ['#ff4f5e', '#ffc93c', '#4aa8ff', '#5cc96b', '#ff8fb8', '#ff9a3c', '#9b7bff'];
    const D = ['#e23649', '#f2a81d', '#3d8fe0', '#3fa94f', '#ec5f93', '#ec7d1f', '#7f5fe8'];
    const pt = t => [0, 1].map(k => (1 - t) ** 2 * P0[k] + 2 * t * (1 - t) * P1[k] + t * t * P2[k]);
    const flags = C.map((c, i) => {
      const t = .09 + i * .82 / 6, [x, y] = pt(t), dx = 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]), dy = 2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]);
      const rot = Math.atan2(dy, dx) * 180 / Math.PI;
      return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})"><path d="M-6.5 0 H6.5 Q7 0 6.4 1.4 L1 16 Q0 18 -1 16 L-6.4 1.4 Q-7 0 -6.5 0Z" fill="${c}"/>
        <path d="M0 0 H6.5 Q7 0 6.4 1.4 L1 16 Q0 18 -0.2 17.4Z" fill="${D[i]}"/></g>`;
    }).join('');
    return `<path d="M2 10 Q50 34 98 10" stroke="#9a6337" stroke-width="1.8" stroke-linecap="round" fill="none"/>${flags}
      <circle cx="2.5" cy="10" r="2" fill="#7e4f2a"/><circle cx="97.5" cy="10" r="2" fill="#7e4f2a"/>`;
  };

  // ---------- Indoors ----------
  ART['porta'] = () => `
    <rect x="16" y="3" width="68" height="95" rx="5" fill="#7e4f2a"/><rect x="16" y="3" width="64" height="95" rx="5" fill="#9a6337"/>
    <rect x="24" y="11" width="52" height="87" rx="3" fill="#b9773f"/><rect x="24" y="11" width="46" height="87" rx="3" fill="#d39a5a"/>
    <rect x="31" y="19" width="32" height="28" rx="3" fill="#c0864a"/><rect x="31" y="55" width="32" height="34" rx="3" fill="#c0864a"/>
    <rect x="33" y="21" width="28" height="3" rx="1.5" fill="#e3b178"/><rect x="33" y="57" width="28" height="3" rx="1.5" fill="#e3b178"/>
    <circle cx="66" cy="54" r="3.6" fill="#f2a81d"/><circle cx="65.4" cy="53.4" r="3" fill="#ffc93c"/><circle cx="64.4" cy="52.4" r="1" fill="#fff" opacity=".8"/>
    ${shine(28, 18, 2, 6, 0, .35)}
    <rect x="12" y="95" width="76" height="4" rx="2" fill="#7e4f2a"/>`;

  ART['sofá'] = () => `
    ${shadow(50, 91, 42)}
    <rect x="18" y="81" width="6" height="9" rx="2" fill="#7e4f2a"/><rect x="76" y="81" width="6" height="9" rx="2" fill="#7e4f2a"/>
    <rect x="14" y="30" width="72" height="38" rx="13" fill="#ff7d6b"/>
    <rect x="12" y="58" width="76" height="18" rx="7" fill="#ff7d6b"/><rect x="12" y="68" width="76" height="15" rx="7" fill="#e85f4d"/>
    <rect x="5" y="44" width="18" height="39" rx="9" fill="#ff9180"/><rect x="77" y="44" width="18" height="39" rx="9" fill="#e85f4d"/>
    <path d="M50 34 V60" stroke="#e85f4d" stroke-width="2" stroke-linecap="round"/>
    <rect x="24" y="38" width="20" height="18" rx="5" fill="#ffd84d" transform="rotate(-12 34 47)"/>
    <path d="M44 41 L46 54 Q46 57 43 57.5 L36 59 Q42 52 44 41Z" fill="#ffc21a" transform="rotate(-12 34 47)"/>
    ${shine(28, 38, 7, 3, -10, .35)}${shine(9, 54, 2, 6, 0, .4)}`;

  ART['planta'] = () => {
    const leaf = (a, len, c) => `<path d="M0 0 Q-${len * .3} -${len * .45} 0 -${len} Q${len * .3} -${len * .45} 0 0Z" fill="${c}" transform="translate(50 62) rotate(${a})"/>`;
    return `
    ${shadow(50, 91, 22)}
    ${leaf(-64, 36, '#3fa94f')}${leaf(64, 36, '#3fa94f')}${leaf(-34, 44, '#47b356')}${leaf(34, 44, '#47b356')}${leaf(0, 50, '#5cc96b')}
    <path d="M50 58 V20" stroke="#47b356" stroke-width="1.8" stroke-linecap="round"/>
    ${shine(46, 30, 2, 6, 10, .4)}
    <path d="M33 64 H67 L63 87 Q62 91 58 91 H42 Q38 91 37 87Z" fill="#e0795a"/>
    <path d="M56 64 H67 L63 87 Q62 91 58 91 H53 Q58 80 56 64Z" fill="#c4603f"/>
    <rect x="29" y="58" width="42" height="9" rx="3" fill="#ec8c6c"/><rect x="29" y="63" width="42" height="4" rx="2" fill="#d9704f"/>
    ${shine(38, 74, 2, 6, 10, .35)}`;
  };

  ART['candeeiro'] = () => `
    <circle cx="50" cy="30" r="28" fill="#ffe58a" opacity=".35"/>
    <path d="M28 45 L16 88 H84 L72 45Z" fill="#fff0a8" opacity=".3"/>
    ${shadow(50, 91, 18)}
    <rect x="48" y="40" width="4" height="48" rx="2" fill="#7e4f2a"/>
    <path d="M36 91 Q36 84 50 84 Q64 84 64 91Z" fill="#9a6337"/><path d="M50 84 Q64 84 64 91 H54 Q56 86 50 84Z" fill="#7e4f2a"/>
    <path d="M60 43 V53" stroke="#c98a4b" stroke-width="1.4" stroke-linecap="round"/><circle cx="60" cy="54.5" r="2" fill="#ffc93c"/>
    <ellipse cx="50" cy="43" rx="23" ry="3.6" fill="#fff6cf"/>
    <path d="M34 10 Q34 8 37 8 H63 Q66 8 66 10 L76 40 Q77 43 73 43 H27 Q23 43 24 40Z" fill="#ffcf5c"/>
    <path d="M57 8 H63 Q66 8 66 10 L76 40 Q77 43 73 43 H64Z" fill="#f5b02e"/>
    ${shine(37, 22, 2.4, 9, 18, .45)}`;

  ART['quadro'] = () => `
    <path d="M30 20 L50 8 L70 20" stroke="#7e4f2a" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="50" cy="8" r="2.4" fill="#7e4f2a"/>
    <rect x="15" y="21" width="74" height="64" rx="5" fill="#2d1b69" opacity=".1"/>
    <rect x="12" y="18" width="76" height="64" rx="5" fill="#b97a40"/><rect x="12" y="18" width="72" height="60" rx="5" fill="#d99a52"/>
    <rect x="20" y="26" width="60" height="48" rx="2" fill="#bfe8ff"/>
    <circle cx="66" cy="38" r="6" fill="#ffd84d"/>
    <ellipse cx="36" cy="38" rx="7" ry="3.4" fill="#fff"/>
    <path d="M20 62 Q36 46 54 58 Q66 50 80 56 V74 H20Z" fill="#5cc96b"/>
    <path d="M20 68 Q46 60 80 70 V74 H20Z" fill="#47b356"/>
    ${shine(18, 30, 1.6, 6, 0, .5)}`;

  ART['banheira'] = () => `
    ${shadow(50, 91, 40)}
    <path d="M17 46 V34 Q17 28 23 28 H26" stroke="#b3abcc" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="24" y="26" width="7" height="5" rx="2" fill="#9c93b8"/>
    <g fill="#d6ecff"><circle cx="34" cy="42" r="10"/><circle cx="54" cy="37" r="13"/><circle cx="72" cy="42" r="10"/></g>
    <g fill="#fff"><circle cx="26" cy="45" r="8"/><circle cx="43" cy="40" r="10"/><circle cx="62" cy="40" r="10"/><circle cx="80" cy="45" r="7"/></g>
    ${shine(40, 36, 3, 2, -30, .9)}
    <path d="M18 80 Q16 88 20 90 H28 Q28 86 31 82Z M82 80 Q84 88 80 90 H72 Q72 86 69 82Z" fill="#ffc93c"/>
    <path d="M12 52 H88 V58 Q88 80 66 82 H34 Q12 80 12 58Z" fill="#ff9ec0"/>
    <path d="M88 58 Q88 80 66 82 H34 Q20 81 15 72 Q50 78 72 70 Q86 64 88 54Z" fill="#f07aa5"/>
    ${shine(22, 62, 3, 7, 0, .4)}
    <rect x="6" y="47" width="88" height="8" rx="4" fill="#fff"/><rect x="6" y="51.5" width="88" height="3.5" rx="1.75" fill="#e4ebf8"/>
    <g fill="none" stroke="#9fd6ff" stroke-width="1.6"><circle cx="86" cy="28" r="3.4"/><circle cx="76" cy="20" r="2.4"/><circle cx="90" cy="16" r="1.8"/></g>`;

  ART['prateleira'] = () => {
    const jar = (x, y, w, h, c, dark, lid) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${dark}"/><rect x="${x}" y="${y}" width="${w - 5}" height="${h}" rx="7" fill="${c}"/>
      <rect x="${x + 2}" y="${y - 6}" width="${w - 4}" height="7" rx="2.5" fill="${lid}"/>
      <rect x="${x + 5}" y="${y + h * .42}" width="${w - 10}" height="${h * .3}" rx="2" fill="#fff3df"/>${shine(x + 5, y + 6, 1.6, 4, 0, .55)}`;
    return `
    <rect x="8" y="75" width="84" height="5" rx="2.5" fill="#2d1b69" opacity=".08"/>
    <path d="M16 74 H28 Q22 77 19 87 Q16 88 16 85Z M84 74 H72 Q78 77 81 87 Q84 88 84 85Z" fill="#7e4f2a"/>
    ${jar(12, 44, 24, 25, '#ff4f5e', '#e23649', '#ffc93c')}${jar(40, 32, 22, 37, '#ffb627', '#f09a12', '#ff4f5e')}${jar(66, 48, 24, 21, '#5cc96b', '#3fa94f', '#9a6337')}
    <rect x="6" y="68" width="88" height="8" rx="2.5" fill="#9a6337"/><rect x="6" y="72" width="88" height="4" rx="2" fill="#7e4f2a"/>`;
  };

  // ---------- Places on the map ----------
  ART['ponte'] = () => {
    const deck = t => [8 * (1 - t) ** 2 + 100 * t * (1 - t) + 92 * t * t, 66 - 88 * t * (1 - t)];
    const posts = [.12, .31, .5, .69, .88].map(t => { const [x, y] = deck(t); return `M${f1(x)} ${f1(y)} V${f1(y - 9)}`; }).join(' ');
    return `
    ${patch(50, 74, 46, 16, '#59b8ff', '#3d9be8')}
    <path d="M16 82 q4 -2.4 8 0 M72 84 q4 -2.4 8 0 M44 86 q4 -2.4 8 0" stroke="#bfe6ff" stroke-width="2" stroke-linecap="round" fill="none"/>
    <ellipse cx="9" cy="68" rx="12" ry="8" fill="#5cc96b"/><ellipse cx="91" cy="68" rx="12" ry="8" fill="#47b356"/>
    <path d="${posts}" stroke="#9a6337" stroke-width="3" stroke-linecap="round"/>
    <path d="M18.1 47.7 Q50 22.3 81.9 47.7" stroke="#9a6337" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M8 66 Q50 22 92 66 V75 H72 Q72 52 50 52 Q28 52 28 75 H8Z" fill="#eba868"/>
    <path d="M23 75 Q23 47 50 47 Q77 47 77 75 H72 Q72 52 50 52 Q28 52 28 75Z" fill="#c98a4b"/>
    <path d="M8 66 Q50 22 92 66 Q50 29 8 66Z" fill="#f8cf98"/>`;
  };

  ART['lago'] = () => `
    ${grassPatch(72, 47, 20)}
    ${put('juncos', -8, 18, .52)}
    <ellipse cx="56" cy="72" rx="34" ry="13" fill="#3d9be8"/><ellipse cx="56" cy="74" rx="33" ry="11" fill="#59b8ff"/>
    <path d="M34 78 q4 -2.4 8 0 M70 80 q4 -2.4 8 0" stroke="#bfe6ff" stroke-width="2" stroke-linecap="round" fill="none"/>
    ${put('nenúfar', 44, 51, .36)}`;

  ART['loja'] = () => {
    const stripes = Array.from({ length: 7 }, (_, i) => { const w = 80 / 7, x = 10 + i * w;
      return `<path d="M${f1(x)} 34 H${f1(x + w)} V44 A${f1(w / 2)} ${f1(w / 2)} 0 0 1 ${f1(x)} 44Z" fill="${i % 2 ? '#fff' : '#ff4f5e'}"/>`; }).join('');
    return `
    ${shadow(50, 91, 42)}
    <rect x="16" y="26" width="68" height="65" rx="4" fill="#f5c451"/><rect x="16" y="26" width="62" height="65" rx="4" fill="#ffe08a"/>
    <rect x="28" y="12" width="44" height="14" rx="5" fill="#3d8fe0"/><rect x="28" y="12" width="44" height="11" rx="5" fill="#4aa8ff"/>
    <circle cx="50" cy="18.5" r="4" fill="#ff4f5e"/><path d="M50 14.5 Q51 12 53 11.5" stroke="#47b356" stroke-width="1.6" stroke-linecap="round"/>
    ${stripes}<rect x="8" y="31" width="84" height="5" rx="2.5" fill="#e23649"/>
    <rect x="21" y="56" width="32" height="26" rx="3" fill="#bfe8ff"/>
    <rect x="21" y="76" width="32" height="6" rx="2" fill="#c98a4b"/>
    <circle cx="28" cy="73" r="4" fill="#ff4f5e"/><circle cx="37" cy="73" r="4" fill="#ff9a3c"/><circle cx="46" cy="73" r="4" fill="#5cc96b"/>
    <path d="M25 66 L29 59" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
    <rect x="59" y="56" width="20" height="35" rx="3" fill="#4aa8ff"/><rect x="62" y="60" width="14" height="10" rx="2" fill="#bfe8ff"/>
    <circle cx="74" cy="76" r="1.6" fill="#ffc93c"/>`;
  };

  ART['parque'] = () => `
    ${grassPatch(80, 46, 12)}
    ${put('árvore', -6, 24, .62)}
    ${put('escorrega', 36, 34, .58)}`;

  ART['flores'] = () => `
    ${grassPatch(80, 45, 12)}
    ${put('girassol', 20, 18, .6)}
    ${put('tulipa', -2, 30, .56)}
    ${put('margarida', 46, 31, .56)}
    ${put('flor-rosa', 13, 40, .5)}
    ${put('tulipa', 39, 42, .48)}`;

  ART['mar'] = () => {
    // Waves fill a round bowl: each band's top is scalloped, its sides follow the bowl.
    const bowl = y => { const t = 1 - Math.sqrt(1 - (y - 50) / 42), x = 94 * (1 - t) ** 2 + 188 * t * (1 - t) + 50 * t * t; return [x, (1 - t) * 94 + t * 50]; };
    const band = (y, c, n, amp) => {
      const [x, cx] = bowl(y), x0 = 100 - x, step = (x - x0) / n;
      let d = `M${f1(x0)} ${y}`;
      for (let i = 1; i <= n; i++) d += ` Q${f1(x0 + step * (i - .5))} ${y - amp} ${f1(x0 + step * i)} ${y}`;
      return `<path d="${d} Q${f1(cx)} 92 50 92 Q${f1(100 - cx)} 92 ${f1(x0)} ${y}Z" fill="${c}"/>`;
    };
    return `
    <g fill="#ffc93c">${ring(10, a => `<path d="M66 18 L70 27 H62Z" transform="rotate(${a} 66 44)"/>`)}</g>
    <circle cx="66" cy="44" r="17" fill="#ffd84d"/><path d="M83 44 A17 17 0 0 1 56 58 Q75 56 79 34 Q83 39 83 44Z" fill="#ffc21a"/>
    ${shine(60, 36, 5, 3, -30, .5)}
    ${band(52, '#8fd0ff', 5, 7)}${band(64, '#59b8ff', 5, 7)}${band(76, '#3d9be8', 4, 7)}
    <path d="M20 60 q4 -2.4 8 0 M50 72 q4 -2.4 8 0 M34 84 q4 -2.4 8 0 M66 84 q4 -2.4 8 0" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M20 28 q3 -3 6 0 q3 -3 6 0 M34 18 q2.4 -2.4 4.8 0 q2.4 -2.4 4.8 0" stroke="#5a4f7a" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;
  };

  ART['floresta'] = () => `
    ${grassPatch(80, 46, 12)}
    ${put('pinheiro', -3, 18, .6)}${put('pinheiro', 43, 18, .6)}
    ${put('pinheiro', 14, 20, .72)}`;

  ART['jardim'] = () => `
    ${grassPatch(80, 46, 12)}
    ${put('cerca', 8, 6, .84)}
    ${put('tulipa', 2, 38, .54)}${put('flor-rosa', 23, 40, .52)}${put('margarida', 44, 38, .54)}`;

  ART['casa'] = () => `
    ${grassPatch(80, 46, 12)}
    <g fill="#e2deef"><circle cx="68" cy="22" r="4.6"/><circle cx="73" cy="13" r="6"/><circle cx="82" cy="6" r="5"/></g>
    <g fill="#f4f2fa"><circle cx="67" cy="21" r="3"/><circle cx="72" cy="12" r="4"/></g>
    ${put('casinha', 8, 8, .84)}`;

  ART['gelo'] = () => {
    const skate = (dx, dy, c, dark) => `<g transform="translate(${dx} ${dy})">
      <path d="M22 66 H66 Q72 66 71 60" stroke="#b3abcc" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <path d="M28 56 V66 M58 56 V66" stroke="#9c93b8" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 18 Q24 14 28 14 H40 Q44 14 44 18 V36 Q44 41 50 42 L58 43 Q66 44 66 51 V57 H24Z" fill="${c}"/>
      <path d="M24 51 H66 V57 H24Z" fill="${dark}"/><path d="M38 14 H40 Q44 14 44 18 V36 Q44 41 50 42 L58 43 Q50 46 44 44 Q38 40 38 30Z" fill="${dark}" opacity=".6"/>
      <rect x="22" y="12" width="24" height="6" rx="3" fill="#fff"/>
      <path d="M36 23 H42 M36 29 H42 M37 35 H43" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      ${shine(29, 26, 2, 6, 0, .45)}</g>`;
    return `
    ${patch(50, 76, 46, 15, '#cdebff', '#9fd0f2')}
    <path d="M18 76 L28 72 M64 82 L76 78 M40 86 L46 84" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    ${skate(18, 4, '#ff7f9c', '#e85f84')}${skate(0, 12, '#ff8fb8', '#ec5f93')}`;
  };

  ART['cozinha'] = () => `
    ${shadow(50, 91, 38)}
    <path d="M38 20 Q35 15 38 10 Q41 6 38 2 M50 16 Q47 12 50 8 Q53 5 50 2 M62 20 Q59 15 62 10 Q64 7 62 4" stroke="#c9c3d9" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <rect x="20" y="46" width="60" height="44" rx="5" fill="#6cc8ad"/><rect x="20" y="46" width="54" height="44" rx="5" fill="#8fe0c8"/>
    <rect x="16" y="44" width="68" height="7" rx="3" fill="#5ab89c"/>
    <circle cx="30" cy="56.5" r="2.6" fill="#ff4f5e"/><circle cx="40" cy="56.5" r="2.6" fill="#ffc93c"/><circle cx="60" cy="56.5" r="2.6" fill="#ffc93c"/><circle cx="70" cy="56.5" r="2.6" fill="#ff4f5e"/>
    <rect x="27" y="62" width="46" height="23" rx="3" fill="#5a4f7a"/><rect x="31" y="66" width="38" height="15" rx="2" fill="#ffb347"/>
    <rect x="30" y="61" width="40" height="3" rx="1.5" fill="#fff" opacity=".8"/>
    <path d="M34 70 L38 66.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
    <rect x="24" y="88" width="8" height="3" rx="1.5" fill="#4a3f6b"/><rect x="68" y="88" width="8" height="3" rx="1.5" fill="#4a3f6b"/>
    <rect x="24" y="30" width="6" height="5" rx="2.5" fill="#e23649"/><rect x="70" y="30" width="6" height="5" rx="2.5" fill="#e23649"/>
    <path d="M28 26 H72 V38 Q72 44 66 44 H34 Q28 44 28 38Z" fill="#ff4f5e"/><path d="M60 26 H72 V38 Q72 44 66 44 H58 Q62 38 60 26Z" fill="#e23649"/>
    <rect x="26" y="22" width="48" height="6" rx="3" fill="#ff7480"/><rect x="46" y="17" width="8" height="5" rx="2.5" fill="#e23649"/>
    ${shine(34, 33, 2, 4, 0, .5)}`;

  ART['festa'] = () => {
    const balloon = (x, y, c, dark) => `<path d="M${x} ${y + 17} Q${x - 4} ${y + 28} ${x + 1} ${y + 40}" stroke="#9c93b8" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      <path d="M${x - 2.5} ${y + 18.5} L${x} ${y + 15} L${x + 2.5} ${y + 18.5}Z" fill="${dark}"/>
      <ellipse cx="${x}" cy="${y}" rx="12" ry="15" fill="${c}"/><path d="M${x + 12} ${y} A12 15 0 0 1 ${x - 6} ${y + 13} Q${x + 8} ${y + 10} ${x + 9} ${y - 9} Q${x + 12} ${y - 5} ${x + 12} ${y}Z" fill="${dark}"/>
      ${shine(x - 5, y - 6, 2.6, 5, 20, .55)}`;
    return `
    ${put('bandeirinhas', 4, 4, .92)}
    ${balloon(20, 46, '#ff4f5e', '#e23649')}${balloon(80, 44, '#4aa8ff', '#3d8fe0')}
    ${shadow(50, 91, 18)}
    <path d="M36 88 L50 50 L64 88 Q50 92 36 88Z" fill="#ffc93c"/>
    <path d="M50 50 L64 88 Q57 90 52 90Z" fill="#f2a81d"/>
    <path d="M45.9 62 Q50 64 54.1 62 L56.8 70 Q50 73 43.2 70Z M40.4 78 Q50 81.5 59.6 78 L61.3 83 Q50 87 38.7 83Z" fill="#ff8fb8"/>
    <circle cx="50" cy="49" r="5.5" fill="#ff4f5e"/>${shine(48.4, 47.4, 1.6, 1.1, -30, .7)}
    <g fill="#9b7bff"><circle cx="34" cy="32" r="1.8"/><circle cx="66" cy="70" r="1.8"/></g><g fill="#5cc96b"><circle cx="68" cy="30" r="1.8"/><circle cx="30" cy="72" r="1.8"/></g>`;
  };

  ART['rua'] = () => `
    ${patch(50, 70, 47, 20, '#efe2cf', '#d6c2a6')}
    ${put('prédio', 2, 6, .52)}
    ${put('semáforo', 46, 2, .58)}
    <rect x="4" y="63" width="92" height="25" rx="10" fill="#5d5680"/><rect x="4" y="61" width="92" height="24" rx="10" fill="#7a7099"/>
    ${[24, 33.5, 43, 52.5, 62, 71.5].map(x => `<rect x="${x}" y="64" width="5.5" height="18" rx="1.6" fill="#fff"/>`).join('')}
    <path d="M9 73 H16 M84 73 H91" stroke="#ffd84d" stroke-width="2" stroke-linecap="round"/>`;

  ART['estação'] = () => `
    ${shadow(50, 91, 44)}
    <rect x="6" y="72" width="88" height="19" rx="3" fill="#d4ad7e"/><rect x="6" y="72" width="88" height="13" rx="3" fill="#e8c9a0"/>
    <rect x="6" y="72" width="88" height="3.4" fill="#ffd84d"/>
    <rect x="20" y="42" width="60" height="30" fill="#fff3df"/><rect x="68" y="42" width="12" height="30" fill="#f2dcc0"/>
    <path d="M42 72 V58 Q42 51 50 51 Q58 51 58 58 V72Z" fill="#9a6337"/>
    <rect x="26" y="52" width="11" height="10" rx="2" fill="#bfe8ff"/><rect x="63" y="52" width="11" height="10" rx="2" fill="#bfe8ff"/>
    <path d="M14 42 V72 M86 42 V72" stroke="#4a3f6b" stroke-width="3" stroke-linecap="round"/>
    <path d="M6 44 L18 30 H82 L94 44 Q95 47 92 47 H8 Q5 47 6 44Z" fill="#ff4f5e"/>
    <path d="M5.4 43 H94.6 Q95 47 92 47 H8 Q5 47 5.4 43Z" fill="#e23649"/>
    ${shine(24, 36, 7, 2, -12, .4)}
    <rect x="47" y="24" width="6" height="8" fill="#4a3f6b"/>
    <circle cx="50" cy="16" r="11" fill="#ffc93c"/><circle cx="50" cy="16" r="8" fill="#fff"/>
    <path d="M50 16 V10.5 M50 16 H54" stroke="#4a3f6b" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="16" r="1.4" fill="#4a3f6b"/>`;

  ART['sala'] = () => `
    ${patch(46, 82, 44, 10, '#ff9eb5', '#f07aa0')}
    ${put('candeeiro', 54, 8, .56)}
    ${put('sofá', 0, 28, .66)}`;

  ART['quarto'] = () => `
    <rect x="30" y="8" width="40" height="34" rx="4" fill="#b97a40"/><rect x="30" y="8" width="37" height="31" rx="4" fill="#d99a52"/>
    <rect x="34" y="12" width="32" height="26" rx="2" fill="#bfe8ff"/>
    <ellipse cx="45" cy="21" rx="6" ry="3" fill="#fff"/><circle cx="59" cy="18" r="3.4" fill="#ffd84d"/>
    <path d="M50 12 V38 M34 25 H66" stroke="#d99a52" stroke-width="2.4"/>
    ${patch(50, 86, 42, 7, '#c3b2f2', '#a48fe0')}
    <rect x="10" y="44" width="14" height="44" rx="7" fill="#9a6337"/><rect x="10" y="44" width="10" height="44" rx="5" fill="#b97a40"/>
    <rect x="80" y="62" width="10" height="26" rx="5" fill="#9a6337"/>
    <rect x="16" y="60" width="72" height="14" rx="4" fill="#fff3df"/>
    <ellipse cx="30" cy="58" rx="11" ry="6" fill="#fff"/><path d="M41 58 A11 6 0 0 1 24 62.5 Q36 62 38 54 Q41 55 41 58Z" fill="#e4ebf8"/>
    <path d="M38 56 Q38 52 44 52 H82 Q88 52 88 58 V72 Q88 78 82 78 H40 Q38 78 38 74Z" fill="#4aa8ff"/>
    <path d="M38 70 H88 V72 Q88 78 82 78 H40 Q38 78 38 74Z" fill="#3d8fe0"/>
    <g fill="#ffd84d"><circle cx="52" cy="60" r="2"/><circle cx="66" cy="64" r="2"/><circle cx="78" cy="59" r="2"/></g>
    ${shine(48, 55, 6, 1.6, 0, .4)}`;

  ART['casa de banho'] = () => `
    <g fill="#d6ecff">${[16, 30, 44, 58, 72].map(x => [14, 28].map(y => `<rect x="${x}" y="${y}" width="12" height="12" rx="2.5"/>`).join('')).join('')}</g>
    ${patch(50, 88, 36, 6, '#9fd6ff', '#7fc0f0')}
    ${put('banheira', 4, 6, .92)}`;

  ART['janela'] = () => {
    const star = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .48 : r; d += `${i ? 'L' : 'M'}${f1(cx + k * Math.cos(a))} ${f1(cy + k * Math.sin(a))}`; } return `<path d="${d}Z" fill="#ffd84d"/>`; };
    return `
    <rect x="17" y="13" width="66" height="68" rx="6" fill="#b97a40"/><rect x="17" y="13" width="62" height="65" rx="6" fill="#d99a52"/>
    <rect x="23" y="19" width="54" height="56" rx="3" fill="#3b4aa8"/>
    <path d="M77 46 V72 Q77 75 74 75 H40 Q66 70 77 46Z" fill="#303d92"/>
    <circle cx="61" cy="32" r="9" fill="#ffe066"/><circle cx="65.5" cy="28.5" r="7.6" fill="#3b4aa8"/>
    ${star(37, 30, 4.2)}${star(44, 58, 3.4)}${star(64, 56, 3)}<circle cx="52" cy="42" r="1.5" fill="#fff"/><circle cx="34" cy="46" r="1.2" fill="#fff"/>
    <path d="M50 19 V75 M23 47 H77" stroke="#d99a52" stroke-width="3"/>
    <rect x="12" y="76" width="76" height="8" rx="3" fill="#e0a35c"/><rect x="12" y="80" width="76" height="4" rx="2" fill="#c98a4b"/>
    <path d="M12 10 H34 Q32 28 24 40 Q30 56 27 80 H12Z" fill="#ff7fa8"/><path d="M12 10 H18 V80 H12Z" fill="#e8638f"/>
    <path d="M88 10 H66 Q68 28 76 40 Q70 56 73 80 H88Z" fill="#ff7fa8"/><path d="M88 10 H80 Q80 50 81 80 H88Z" fill="#e8638f"/>
    <rect x="18" y="38" width="9" height="4" rx="2" fill="#ffc93c"/><rect x="73" y="38" width="9" height="4" rx="2" fill="#ffc93c"/>
    <path d="M8 9 H92" stroke="#9a6337" stroke-width="3" stroke-linecap="round"/><circle cx="8" cy="9" r="3" fill="#7e4f2a"/><circle cx="92" cy="9" r="3" fill="#7e4f2a"/>`;
  };
}
