// Palavrinhas illustrations: vehicles.
// Side views facing left (the front on the left), with the same chunky wheels as 'carro'; no faces.

// A wheel like the car's: dark tyre, light hub, dark centre.
const vehWheel = (x, y, r = 11) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#3b3355"/><circle cx="${x}" cy="${y}" r="${(r * .45).toFixed(1)}" fill="#c9c3d9"/><circle cx="${x}" cy="${y}" r="${(r * .18).toFixed(1)}" fill="#3b3355"/>`;
// A filled ring (a tyre you can see through), drawn as one even-odd shape.
const vehRing = (x, y, r1, r2, fill) =>
  `<path fill-rule="evenodd" fill="${fill}" d="M${x - r1} ${y} A${r1} ${r1} 0 1 0 ${x + r1} ${y} A${r1} ${r1} 0 1 0 ${x - r1} ${y}Z M${x - r2} ${y} A${r2} ${r2} 0 1 0 ${x + r2} ${y} A${r2} ${r2} 0 1 0 ${x - r2} ${y}Z"/>`;

ART['autocarro'] = () => `
  ${shadow(50, 91, 43)}
  <rect x="54" y="19" width="22" height="7" rx="2.5" fill="#f0a500"/>
  <path d="M8 76 V36 Q8 24 20 24 H86 Q92 24 92 30 V76 Q92 80 88 80 H12 Q8 80 8 76Z" fill="#ffc233"/>
  <path d="M8 66 H92 V76 Q92 80 88 80 H12 Q8 80 8 76Z" fill="#f0a500"/>
  <rect x="8" y="58" width="84" height="4" fill="#ff5a5f"/>
  ${shine(56, 27.5, 26, 1.6, 0, .5)}
  <path d="M8 36 Q8 29 15 29 H21 V52 H8Z" fill="#bfe8ff"/>
  <path d="M8 36 Q8 29 15 29 H16 L9 46 H8Z" fill="#fff" opacity=".6"/>
  <rect x="24" y="28" width="14" height="49" rx="2" fill="#f0a500"/>
  <rect x="25.6" y="30" width="10.8" height="45" rx="1.5" fill="#bfe8ff"/>
  <rect x="30.4" y="30" width="1.2" height="45" fill="#f0a500"/>
  <rect x="42" y="30" width="10" height="20" rx="3" fill="#bfe8ff"/>
  <rect x="54.5" y="30" width="10" height="20" rx="3" fill="#bfe8ff"/>
  <rect x="67" y="30" width="10" height="20" rx="3" fill="#bfe8ff"/>
  <rect x="79.5" y="30" width="9" height="20" rx="3" fill="#bfe8ff"/>
  <path d="M42 41 L49 30 H52 L42 45Z" fill="#fff" opacity=".55"/>
  <rect x="6" y="66" width="6" height="5" rx="2" fill="#ffe066"/>
  <rect x="89" y="66" width="4" height="6" rx="1.5" fill="#ff5a5f"/>
  ${vehWheel(25, 80, 10.5)}${vehWheel(73, 80, 10.5)}`;

ART['comboio'] = () => `
  ${shadow(50, 91, 42)}<g transform="matrix(.93 0 0 .93 3.5 6.2)">
  <circle cx="23" cy="18" r="5.5" fill="#fff"/><circle cx="31.5" cy="13" r="7" fill="#fff"/><circle cx="41" cy="11.5" r="5" fill="#fff"/>
  <path d="M26 18.5 Q32 22 38 16 Q44 16 46 11.5 Q46 17 41 17.5 Q34 23 26 18.5Z" fill="#dfeefe"/>
  <path d="M16 24 H28 L26 30 V42 H18 V30Z" fill="#3b3355"/>
  <rect x="11" y="40" width="34" height="26" rx="7" fill="#ff5a5f"/>
  <path d="M11 56 H45 V59 Q45 66 38 66 H18 Q11 66 11 59Z" fill="#e23649"/>
  <rect x="7" y="42" width="6" height="22" rx="3" fill="#ffc233"/>
  <ellipse cx="34" cy="40" rx="5" ry="4" fill="#ffc233"/>
  <rect x="40" y="26" width="20" height="40" rx="3" fill="#ff5a5f"/>
  <rect x="53" y="26" width="7" height="40" fill="#e23649"/>
  <rect x="37" y="21" width="26" height="7" rx="3" fill="#4d9de0"/>
  <rect x="44" y="32" width="11" height="12" rx="3" fill="#bfe8ff"/>
  ${shine(20, 45, 6, 2, -8, .5)}
  <path d="M4 82 L10 66 H16 V82Z" fill="#ffc233"/>
  <rect x="8" y="64" width="54" height="9" rx="3" fill="#4d9de0"/>
  <rect x="60" y="70" width="8" height="3" fill="#3b3355"/>
  <rect x="66" y="38" width="30" height="6" rx="3" fill="#4d9de0"/>
  <rect x="67" y="42" width="28" height="30" rx="4" fill="#5cc765"/>
  <path d="M67 64 H95 V68 Q95 72 91 72 H71 Q67 72 67 68Z" fill="#3fa64a"/>
  <rect x="70" y="47" width="9.5" height="11" rx="3" fill="#bfe8ff"/><rect x="82.5" y="47" width="9.5" height="11" rx="3" fill="#bfe8ff"/>
  ${vehWheel(22, 79, 9)}${vehWheel(48, 79, 9)}${vehWheel(74, 80, 7.5)}${vehWheel(89, 80, 7.5)}</g>`;

ART['bicicleta'] = () => `
  ${shadow(50, 91, 42)}
  ${vehRing(23, 72, 16, 12.2, '#3b3355')}${vehRing(77, 72, 16, 12.2, '#3b3355')}
  <path d="M23 60 V84 M12.6 66 L33.4 78 M12.6 78 L33.4 66 M77 60 V84 M66.6 66 L87.4 78 M66.6 78 L87.4 66" stroke="#c9c3d9" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M51 73 L77 72 L58 45" stroke="#e23649" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M51 73 L60 40 M51 73 L32 47 L58 50" stroke="#ff5a5f" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M34 39 L32 48 L23 72" stroke="#ff5a5f" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M37 49.5 L54 50.4" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
  <path d="M34 39 L35 31 L44 30" stroke="#8a8399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <rect x="41" y="27" width="9" height="5.6" rx="2.8" fill="#4d9de0"/>
  <path d="M51 38 Q50 34 56 34 H66 Q70 34 69 38 Q68 41 62 41 H55 Q51 41 51 38Z" fill="#4d9de0"/>
  <path d="M69 38 Q68 41 62 41 H55 Q60 39 69 37Z" fill="#3a82c4"/>
  <circle cx="51" cy="73" r="5.5" fill="#ffc233"/>
  <path d="M51 73 L46 81" stroke="#8a8399" stroke-width="2.6" stroke-linecap="round"/>
  <rect x="41" y="80" width="9" height="3.4" rx="1.7" fill="#3b3355"/>
  <circle cx="23" cy="72" r="3" fill="#c9c3d9"/><circle cx="77" cy="72" r="3" fill="#c9c3d9"/>`;

ART['barco'] = () => `
  <rect x="50" y="10" width="3.4" height="56" rx="1.7" fill="#9a6337"/>
  <path d="M53.4 11 L64 15 L53.4 19Z" fill="#ff5a5f"/>
  <path d="M55 16 Q76 34 86 62 H55Z" fill="#fff"/>
  <path d="M86 62 H70 Q76 46 66 28 Q80 44 86 62Z" fill="#e6e9f4"/>
  <path d="M55 42 Q72 40 79.5 44 L83 52 Q70 49 55 51Z" fill="#ff5a5f"/>
  <path d="M48.5 20 V62 H24 Q38 46 48.5 20Z" fill="#fff"/>
  <path d="M48.5 50 V62 H34 Q42 56 48.5 50Z" fill="#e6e9f4"/>
  <path d="M6 61 H94 L87 78 Q85 82 79 82 H24 Q14 81 10 72Z" fill="#ff5a5f"/>
  <path d="M8 66 H92 L90 72 H11Z" fill="#fff"/>
  <path d="M10 72 Q14 81 24 82 H79 Q85 82 87 78 L89 74 Q60 80 10 72Z" fill="#e23649"/>
  ${shine(20, 64, 7, 1.6, 0, .5)}
  <path d="M4 86 Q15 79 27 85 Q39 91 51 85 Q63 79 75 85 Q87 91 96 85 V90 Q96 96 90 96 H10 Q4 96 4 90Z" fill="#5bb8f0"/>
  <path d="M4 91 Q30 96 52 92 Q76 88 96 91 V90 Q96 96 90 96 H10 Q4 96 4 90Z" fill="#3a9ad8"/>
  <path d="M14 84.5 Q20 82.5 25 84" stroke="#bfe8ff" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  <path d="M62 84 Q67 82 72 83.5" stroke="#bfe8ff" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;

ART['avião'] = () => `<g transform="rotate(9 50 50)">
  <path d="M52 41 L64 22 Q66 19 70 19 H72 Q74 20 72.5 23 L63 43Z" fill="#3a82c4"/>
  <path d="M74 37 L80 14 Q81 11 85 11 H88 Q91 12 90 15 L86 37Z" fill="#ff5a5f"/>
  <path d="M84 37 L86 18 Q88 12 85 11 H88 Q91 12 90 15 L86 37Z" fill="#e23649"/>
  <path d="M8 50 Q8 37 24 37 H74 L90 34 Q94 34 94 38 L90 52 Q88 61 78 61 H24 Q8 61 8 50Z" fill="#fff"/>
  <path d="M9 54 Q12 61 24 61 H78 Q88 61 90 52 L91 50 Q80 55 24 55 Q14 55 9 54Z" fill="#dfe6f5"/>
  <rect x="24" y="39.5" width="50" height="2" rx="1" fill="#fff"/>
  <path d="M10 46 Q12 41 19 40 V48 H10Z" fill="#5aa9f0"/>
  <circle cx="29" cy="46" r="3" fill="#5aa9f0"/><circle cx="38" cy="46" r="3" fill="#5aa9f0"/><circle cx="47" cy="46" r="3" fill="#5aa9f0"/>
  <circle cx="56" cy="46" r="3" fill="#5aa9f0"/><circle cx="65" cy="46" r="3" fill="#5aa9f0"/><circle cx="74" cy="46" r="3" fill="#5aa9f0"/>
  <rect x="8" y="50.6" width="84" height="2.6" fill="#ff5a5f"/>
  <path d="M74 52 L92 54 Q95 55 93 58 L80 58Z" fill="#3a82c4"/>
  <path d="M38 54 L62 78 Q64 81 60 81 H55 Q52 81 50 78 L30 56Z" fill="#4d9de0"/>
  <path d="M50 78 Q52 81 55 81 H60 Q64 81 62 78 L58 74 Q56 78 50 78Z" fill="#3a82c4"/>
  <rect x="38" y="60" width="13" height="7" rx="3.5" fill="#dfe6f5"/>
  ${shine(20, 41, 6, 2, -10, .8)}</g>`;
