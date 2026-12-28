/* The Site Office pictures, drawn with the same parts as Site Talk:
   man() is a worker posed by hands, feet, hip and shoulder; the rest are site objects.
   Picture size: 400 x 300, ground line at y = 248. */
const SCENES = (() => {
  const C = {
    ink:'#1b2530', vest:'#ff6410', vest2:'#e04f00', band:'#fff2a8', hat:'#ffc400', hat2:'#e6a700', white:'#fff',
    pant:'#24456f', pant2:'#1a3454', shirt:'#4a86c5', shirt2:'#3a6fa8', boot:'#2b2320',
    sand:'#e9c489', sand2:'#d3a662', soil:'#a9713c', soil2:'#875428', soil3:'#c58d53',
    con:'#c3c8ca', con2:'#a4abaf', con3:'#868f94', steel:'#5d6a73', steel2:'#46525a',
    wood:'#c98f4b', wood2:'#a87132', red:'#d62718', blue:'#0a5fb4', water:'#2f9fe0', water2:'#8fd3f5', yel:'#ffc400', grn:'#13803c'
  };
  const SK = ['#a0673f', '#7c4b2c', '#bd8053'];
  const r = n => Math.round(n * 10) / 10;
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const L = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const R = (x, y, w, h, f, rx = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const O = (x, y, a, f, b = a, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
  const G = (t, s) => `<g transform="${t}">${s}</g>`;

  function ik(a, b, l1, l2, dir) {
    let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, m = l1 + l2 - .5;
    if (d > m) { b = [a[0] + dx / d * m, a[1] + dy / d * m]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = m; }
    const t = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - t * t));
    return [[a[0] + dx / d * t - dy / d * h * dir, a[1] + dy / d * t + dx / d * h * dir], b];
  }
  const limb = (a, j, b, w, c) => L(`M${r(a[0])} ${r(a[1])}L${r(j[0])} ${r(j[1])}L${r(b[0])} ${r(b[1])}`, c, w);

  function boot(p, a, c) {
    return G(`translate(${r(p[0])} ${r(p[1])}) rotate(${a})`, P('M-7 -13H6V-6Q15 -6 17 0Q17 2 15 2H-7Z', c));
  }
  function head(o) {
    const sk = SK[o.sk || 0], h = o.hat || C.hat, h2 = o.hat === '#fff' ? '#d9dee1' : (o.hat ? o.hat : C.hat2);
    let s = R(-6, 8, 12, 14, sk, 5);
    s += P('M-14 -4Q-15 12 -4 15Q9 18 13 8L17 4L13 -1V-6H-14Z', sk);
    s += O(-3, 3, 3.4, 'rgba(0,0,0,.16)', 4.4);
    if (o.face === 'x') s += L('M5 -1l5 4m0 -4l-5 4', C.ink, 2);
    else s += O(8, 1, 1.9, C.ink, 2.3);
    if (o.face === 'o') s += O(10, 9.5, 2.6, '#5a1f14', 3.2) + L('M5 -4l6 -1.5', C.ink, 1.8);
    else if (o.face === 'smile') s += L('M5 9Q9 13 13 8', '#5a1f14', 2);
    else if (o.face === 'sad') s += L('M6 12Q9 8 13 10', '#5a1f14', 2);
    else s += L('M7 10H12.5', '#5a1f14', 1.9);
    if (o.tash) s += L('M6 6.4Q11 5 14.5 7.4', C.ink, 3);
    if (o.mask) s += P('M2 4L15 3Q20 9 14 14L4 14Z', '#fff') + L('M2 6L-10 1', '#fff', 1.6) + O(11, 9, 2.2, '#b9c4ca');
    if (o.goggle) s += R(2, -4.5, 13, 8, C.water2, 3, `stroke="${C.ink}" stroke-width="1.6"`);
    if (o.bare) return s + P('M-15 0Q-17 -17 0 -17Q14 -17 14 -5Q2 -9 -8 -6Q-9 0 -11 3Z', C.ink);
    s += L('M-9 -3Q-6 14 3 15.5', C.ink, 1.3, 'opacity=".55"');
    s += P('M-18 -3Q-19 -24 1 -24Q18 -24 19 -5Q27 -4 27 -.5Q27 1 24 1H-17Q-19 0 -18 -3Z', h);
    s += P('M-18 -3Q-19 -24 1 -24Q-9 -20 -9 -3Z', h2, 'opacity=".55"') + L('M1 -23Q8 -20 8 -7', '#fff', 3, 'opacity=".55"');
    return s;
  }
  function man(o) {
    const d = Object.assign({ x: 200, y: 248, s: 1.12, hip: [0, -74], sh: [1, -121], hd: null, ha: 0, lf: [11, -2], rf: [-10, -2], lh: [17, -70], rh: [-9, -69],
      kd: -1, ed: 1, rd: null, la: 0, ra: 0, sk: 0 }, o);
    const sk = SK[d.sk], vest = d.vest || C.vest, dull = d.plain, glove = d.glove || sk;
    const [hx, hy] = d.hip, [sx, sy] = d.sh, a = Math.atan2(sx - hx, -(sy - hy));
    const nx = Math.cos(a), ny = Math.sin(a);
    const at = (t, u) => [hx + (sx - hx) * t + nx * u, hy + (sy - hy) * t + ny * u];
    const leg = (f, off, c, ba) => { const h = [hx + off, hy], j = ik(h, f, 37, 37, d.kd); return limb(h, j[0], [j[1][0] - 1, j[1][1] - 13], 17, c) + boot(j[1], ba, C.boot); };
    const arm = (h, off, c, dir) => { const s0 = at(.93, off), j = ik(s0, h, 28, 28, dir), m = [(j[0][0] + j[1][0]) / 2, (j[0][1] + j[1][1]) / 2];
      return limb(s0, j[0], m, 13, c) + limb(m, m, j[1], 10.5, sk) + (d.palm && off < 0 ? G(`translate(${r(j[1][0])} ${r(j[1][1])}) rotate(${d.palm === true ? 0 : d.palm})`, L('M-5 -4L-7 -13M-1 -5L-1.5 -16M3.5 -5L4 -15M7.5 -3L9 -11M-6 2L-12 -3', glove, 4.4) + O(0, 0, 8.5, glove, 8)) : O(r(j[1][0]), r(j[1][1]), 7.2, glove)); };
    let s = d.noshadow ? '' : O(r((d.lf[0] + d.rf[0]) / 2 + 2), 1, 30, 'rgba(60,35,5,.2)', 5);
    const rd = d.rd == null ? d.ed : d.rd;
    if (d.back) s += d.back;
    s += arm(d.rh, 6, C.shirt2, rd);
    s += leg(d.rf, -2, C.pant2, d.ra) + leg(d.lf, 2, C.pant, d.la);
    const q = (t, u) => at(t, u).map(r).join(' ');
    s += L(`M${q(0, -4)}L${q(0, 5)}`, C.pant, 19);
    s += P(`M${q(.02, -15)}L${q(.9, -17)}Q${q(1.08, -14)} ${q(1.08, 0)}Q${q(1.08, 14)} ${q(.9, 15)}L${q(.02, 14)}Z`, dull ? '#6f7f8a' : vest);
    s += P(`M${q(.02, -15)}L${q(.9, -17)}Q${q(1.08, -14)} ${q(1.06, -5)}L${q(.02, -5)}Z`, 'rgba(0,0,0,.13)');
    if (!dull) s += L(`M${q(.2, -14)}L${q(.2, 13)}`, C.band, 5.5) + L(`M${q(.44, -15)}L${q(.44, 13)}`, C.band, 5.5) + L(`M${q(.44, 2)}L${q(1, 1)}`, C.band, 5.5);
    if (d.harness) s += L(`M${q(.98, -8)}L${q(.1, 12)}M${q(.98, 10)}L${q(.1, -12)}M${q(.05, -14)}L${q(.05, 13)}`, C.ink, 4);
    const hd = d.hd || [sx + (sx - hx) * .16 + 3, sy - 24];
    s += G(`translate(${r(hd[0])} ${r(hd[1])}) rotate(${d.ha})`, head(d));
    if (d.hold) s += d.hold;
    s += arm(d.lh, -3, C.shirt, d.ed);
    if (d.front) s += d.front;
    return G(`translate(${d.x} ${d.y}) scale(${d.flip ? -d.s : d.s} ${d.s})${d.rot ? ` rotate(${d.rot})` : ''}`, s);
  }

  /* ground and sky */
  const sky = () => '<rect width="400" height="300" fill="url(#sky)"/>';
  const DEF = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ea"/><stop offset=".8" stop-color="#fbeccb"/></linearGradient>
<linearGradient id="hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset=".8" stop-color="#ffe7b0"/></linearGradient>
<linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f5"/><stop offset="1" stop-color="#2f9fe0"/></linearGradient></defs>`;
  const town = (x = 0) => G(`translate(${x} 0)`, `<g opacity=".5">` + R(20, 128, 74, 122, '#dcc9a5') + R(26, 134, 62, 9, '#cbb588') + [0, 1, 2, 3].map(i => R(26, 152 + i * 22, 62, 12, '#cbb588')).join('') +
    R(300, 150, 60, 100, '#dcc9a5') + [0, 1, 2].map(i => R(306, 160 + i * 24, 20, 13, '#cbb588') + R(334, 160 + i * 24, 20, 13, '#cbb588')).join('') + `</g>`);
  const land = (y = 248) => R(0, y, 400, 300 - y, C.sand) + R(0, y, 400, 5, C.sand2, 0, 'opacity=".55"') + O(70, y + 28, 26, C.sand2, 4, 'opacity=".5"') + O(320, y + 36, 34, C.sand2, 4, 'opacity=".5"');
  const out = (s, o = {}) => (o.hot ? R(0, 0, 400, 300, 'url(#hot)') : sky()) + (o.notown ? '' : town(o.tx)) + (o.noland ? '' : land()) + s;
  const room = (s, f = '#dfe3e2') => R(0, 0, 400, 300, f) + R(0, 248, 400, 52, C.con2) + R(0, 248, 400, 5, C.con3) + s;
  const plain = (s, f = '#fbe6bd') => R(0, 0, 400, 300, f) + s;

  /* objects */
  const sun = (x, y, a = 34) => G(`translate(${x} ${y})`, [...Array(12)].map((_, i) => `<path d="M0 ${-a - 9}L6 ${-a - 24}L-6 ${-a - 24}Z" fill="#ff8a00" transform="rotate(${i * 30}) translate(0 ${-(a * 2 + 33)}) scale(1 -1)"/>`).join('') + O(0, 0, a, '#ff8a00') + O(0, 0, a - 7, '#ffb52e'));
  const bub = (x, y, w, h, s, tip = -1, f = '#fff') => R(x, y, w, h, f, 16) + P(`M${x + (tip < 0 ? 18 : w - 42)} ${y + h - 3}h24l${tip < 0 ? -20 : 20} 20z`, f) + s;
  const tri = (x, y, a = 20) => G(`translate(${x} ${y}) scale(${a / 20})`, L('M0 -18L20 16H-20Z', C.ink, 7) + P('M0 -18L20 16H-20Z', C.yel) + L('M0 -7V4', C.ink, 5) + O(0, 11, 2.8, C.ink));
  const tick = (x, y, a = 14, c = C.grn) => L(`M${x - a} ${y}l${a * .75} ${a * .75}l${a * 1.3} ${-a * 1.5}`, c, a * .55);
  const cross = (x, y, a = 12, c = C.red) => L(`M${x - a} ${y - a}L${x + a} ${y + a}M${x + a} ${y - a}L${x - a} ${y + a}`, c, a * .6);
  const arrow = (x1, y1, x2, y2, c = C.ink, w = 8) => { const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2; const bx = x2 - Math.cos(a) * h, by = y2 - Math.sin(a) * h;
    return L(`M${x1} ${y1}L${r(bx)} ${r(by)}`, c, w, 'stroke-linecap="butt"') + P(`M${x2} ${y2}L${r(bx - Math.sin(a) * h * .85)} ${r(by + Math.cos(a) * h * .85)}L${r(bx + Math.sin(a) * h * .85)} ${r(by - Math.cos(a) * h * .85)}Z`, c); };
  const qm = (x, y, a = 1, c = C.grn) => G(`translate(${x} ${y}) scale(${a})`, L('M-9 -9Q-9 -20 1 -20Q12 -20 12 -10Q12 -3 4 0Q1 2 1 7', c, 7) + O(1, 18, 4.4, c));
  const ask = (x, y, s = '', tip = -1) => bub(x, y, s ? 112 : 58, 58, s + qm(x + (s ? 88 : 29), y + 30), tip);
  const ladder = (x1, y1, x2, y2, n, o = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), px = -Math.sin(a) * (o.w || 13), py = Math.cos(a) * (o.w || 13), c = o.c || '#e2a02d'; let s = '';
    for (let i = 1; i <= n; i++) { const t = i / (n + 1), x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; if (o.miss === i) { s += L(`M${r(x + px)} ${r(y + py)}L${r(x + px * .3)} ${r(y + py * .3 + 7)}M${r(x - px)} ${r(y - py)}L${r(x - px * .45)} ${r(y - py * .45 + 5)}`, C.red, 6); continue; }
      s += L(`M${r(x + px)} ${r(y + py)}L${r(x - px)} ${r(y - py)}`, o.top && i > n - 3 ? C.red : '#b97a17', 6); }
    return s + L(`M${r(x1 + px)} ${r(y1 + py)}L${r(x2 + px)} ${r(y2 + py)}M${r(x1 - px)} ${r(y1 - py)}L${r(x2 - px)} ${r(y2 - py)}`, c, 7); };
  const side = (x1, y1, x2, y2, n, o = {}) => { /* ladder seen from the side */ let s = L(`M${x1} ${y1}L${x2} ${y2}`, '#e2a02d', 9); for (let i = 1; i <= n; i++) { const t = i / (n + 1), x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; s += O(r(x), r(y), 4.2, o.top && i > n - 3 ? C.red : '#8a560a'); } return s; };
  const brick = (x, y, w, h) => { let s = R(x, y, w, h, '#c9744a'); for (let j = 0; j * 14 < h; j++) { s += L(`M${x} ${y + j * 14}h${w}`, '#e6b391', 2); for (let i = 0; i * 28 < w; i++) { const u = x + i * 28 + (j % 2 ? 14 : 0); if (u > x && u < x + w) s += L(`M${u} ${y + j * 14}v${Math.min(14, h - j * 14)}`, '#e6b391', 2); } } return s; };
  const barrier = (x, y, w, n = 5) => { let s = L(`M${x + 12} ${y - 48}V${y}M${x + w - 12} ${y - 48}V${y}M${x + 2} ${y}h20M${x + w - 22} ${y}h20`, C.steel2, 6) + `<clipPath id="b${x}${y}${w}"><rect x="${x}" y="${y - 58}" width="${w}" height="19" rx="3"/><rect x="${x}" y="${y - 32}" width="${w}" height="12" rx="3"/></clipPath><g clip-path="url(#b${x}${y}${w})">` + R(x, y - 60, w, 60, '#fff');
    for (let i = -1; i < w / 24 + 1; i++) s += P(`M${x + i * 24} ${y - 18}l20 -42h12l-20 42z`, C.red); return s + '</g>'; };
  const cone = (x, y, a = 1) => G(`translate(${x} ${y}) scale(${a})`, P('M-5 -34H5L13 -4H-13Z', C.vest) + P('M-8 -22H8L10 -14H-10Z', '#fff') + R(-17, -5, 34, 6, C.vest2, 2));
  const pit = (x1, x2, d, o = {}) => /* cross-section of the ground with a pit */ R(0, 160, 400, 140, C.soil) + R(0, 160, 400, 8, C.sand2) + P('M0 205Q90 195 200 207T400 200V300H0Z', C.soil2, 'opacity=".55"') +
      [[30, 190], [62, 232], [350, 186], [372, 236], [24, 270], [334, 268]].map(p => O(p[0], p[1], 7, C.soil3, 4)).join('') +
      (o.hole || P(`M${x1} 158L${x1 + 3} ${d}H${x2 - 3}L${x2} 158Z`, '#5c3a1c')) + (o.hole ? '' : P(`M${x1} 158L${x1 + 3} ${d}h14L${x1 + 14} 158Z`, 'rgba(0,0,0,.2)'));
  const sheets = (x1, x2, d) => R(x1 - 2, 140, 11, d - 140, C.steel) + R(x2 - 9, 140, 11, d - 140, C.steel) + [178, 222].map(y => R(x1 + 9, y, x2 - x1 - 18, 9, C.yel, 2) + R(x1 + 7, y - 5, 7, 19, C.steel2) + R(x2 - 14, y - 5, 7, 19, C.steel2)).join('');
  const truck = (x, y, s = 1, o = {}) => G(`translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})`, O(78, 2, 100, 'rgba(60,35,5,.22)', 6) +
      P('M-14 -112H92L84 -44H-2Z', C.steel) + P('M-14 -112H92L90 -96H-12Z', C.steel2) + [10, 34, 58].map(i => L(`M${i} -92l2 44`, C.steel2, 4)).join('') + (o.empty ? '' : P('M-6 -112Q14 -134 38 -126Q62 -138 84 -112Z', C.sand2)) +
      R(-8, -44, 176, 14, C.steel2, 3) + P('M100 -114H142Q152 -114 156 -102L166 -70V-32H100Z', o.c || '#e8a900') + P('M118 -104H140Q146 -104 149 -96L156 -74H118Z', '#cdeaf5') + (o.driver ? G('translate(130 -84) scale(.62)', head({ sk: 1, face: o.driver })) + P('M118 -76H156V-70H118Z', o.c || '#e8a900') : '') +
      R(158, -48, 10, 9, '#fff3b0', 2) + R(-14, -52, 8, 12, o.rev ? '#ff3a28' : '#a32116', 2) + [18, 56, 134].map(i => O(i, -18, 20, '#22282c') + O(i, -18, 9, '#c9d0d3')).join(''));
  const digger = (x, y, s = 1) => G(`translate(${x} ${y}) scale(${s})`, O(30, 1, 62, 'rgba(60,35,5,.22)', 5) + R(-20, -22, 98, 22, '#2a3034', 11) + [-6, 14, 34, 54].map(i => O(i + 5, -11, 6.5, '#8a959b')).join('') +
      P('M-22 -64H52V-26H-22Z', C.yel) + P('M10 -104H48L56 -64H10Z', C.yel) + P('M17 -97H43L49 -68H17Z', '#cdeaf5') + L('M52 -50L104 -104L136 -56', C.yel, 13) + P('M124 -60L150 -56L142 -30Q126 -26 118 -44Z', C.steel2));
  const hook = (x, y, w = 96, f) => L(`M${x} 0V${y - 52}`, C.ink, 4) + R(x - 9, y - 60, 18, 14, C.yel, 3) + L(`M${x} ${y - 46}L${x - w / 2 + 6} ${y}M${x} ${y - 46}L${x + w / 2 - 6} ${y}`, C.ink, 3) + (f || (R(x - w / 2, y, w, 34, C.con) + R(x - w / 2, y + 24, w, 10, C.con2) + [.2, .5, .8].map(i => O(x - w / 2 + w * i, y + 14, 6, C.con3)).join('')));
  const bag = (x, y, s = 1, a = 0) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, P('M-30 -30Q-34 -38 -24 -38Q0 -43 24 -38Q34 -38 30 -30Q34 -14 30 -2Q0 3 -30 -2Q-34 -14 -30 -30Z', '#d8cdb4') + R(-20, -28, 40, 17, C.blue, 2) + L('M-12 -20H12', '#fff', 4));
  const box = (x, y, w = 48, h = 38) => R(x, y, w, h, C.wood, 3) + R(x, y, w, 8, C.wood2, 3) + L(`M${x + 6} ${y + 14}L${x + w - 6} ${y + h - 6}`, C.wood2, 4);
  const bottle = (x, y, s = 1, a = 0) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, P('M-8 -20Q-8 -28 -4 -31V-38H4V-31Q8 -28 8 -20V0Q8 4 0 4T-8 0Z', C.water) + R(-5, -43, 10, 7, '#fff', 2) + R(-8, -18, 16, 10, '#fff', 0, 'opacity=".75"'));
  const drop = (x, y, s = 1, c = C.water) => G(`translate(${x} ${y}) scale(${s})`, P('M0 -11Q8 0 6 6Q3 11 0 11T-6 6Q-8 0 0 -11Z', c));
  const bolt = (x, y, s = 1, a = 0) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, P('M6 -24L-14 4H-2L-8 24L14 -6H2Z', C.yel, `stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"`));
  const phone = (x, y, s, inside) => G(`translate(${x} ${y}) scale(${s})`, R(-42, -78, 84, 156, C.ink, 13) + R(-36, -68, 72, 132, '#fff', 5) + inside);
  const cracked = (x, y, w, h) => R(x, y, w, h, C.con) + R(x + w - 12, y, 12, h, C.con2) + L(`M${x + w * .5} ${y + 6}l-9 24l13 14l-12 26l10 16l-7 22`, C.ink, 5) + L(`M${x + w * .5 + 4} ${y + 44}l14 8M${x + w * .5 - 8} ${y + 70}l-11 9`, C.ink, 3.5);
  const plug = (x, y, a = 0, s = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, R(-9, -40, 6, 20, C.steel, 2) + R(5, -40, 6, 20, C.steel, 2) + P('M-20 -22H22V-4Q22 14 8 18H-6Q-20 14 -20 -4Z', C.blue) + R(-5, 14, 12, 14, '#073f79', 3));
  const mag = (x, y, a) => L(`M${x + a * .7} ${y + a * .7}L${x + a * 1.6} ${y + a * 1.6}`, C.ink, 13) + O(x, y, a, 'rgba(255,255,255,.38)', a, `stroke="${C.ink}" stroke-width="8"`);
  const trough = (x, y) => R(x, y - 118, 12, 118, C.steel) + L(`M${x + 6} ${y - 112}h34v14`, C.steel, 8) + R(x + 24, y - 104, 32, 7, C.red, 3) + P(`M${x + 14} ${y - 52}h70l-8 30h-54z`, '#fff') + R(x + 10, y - 57, 78, 9, '#dbe4e8', 4) + R(x + 42, y - 24, 12, 24, C.con3) + L(`M${x + 40} ${y - 92}V${y - 50}`, C.water, 7);
  const sprays = (x, y) => [[0, 0], [12, -9], [10, 9], [24, -3], [26, 12], [36, -14]].map(p => drop(x + p[0], y + p[1], .5)).join('');

  /* ---- The Site Office: twelve scenes from six true stories, and the office itself ---- */
  const wallp = (f = '#e9dcc6') => R(0, 0, 400, 300, f) + R(0, 248, 400, 52, '#b98d5a') + [0, 80, 160, 240, 320].map(x => L(`M${x} 250l-26 50`, '#a67b49', 2)).join('') + R(0, 242, 400, 8, '#fff', 0, 'opacity=".8"');
  const paper = (x, y, w, h, a, s = '') => G(`translate(${x} ${y}) rotate(${a})`, R(3, 4, w, h, 'rgba(40,25,5,.18)', 2) + R(0, 0, w, h, '#fff', 2) + s);
  const lines = (n, w, c = '#b9c4cc') => [...Array(n)].map((_, i) => R(8, 12 + i * 9, i % 3 === 2 ? w * .55 : w - 16, 4, c, 2)).join('');
  const mug = (x, y, c = C.red) => R(x, y - 14, 13, 14, c, 2) + L(`M${x + 13} ${y - 11}q7 0 6 5q-1 4 -6 3`, c, 2.6) + L(`M${x + 4} ${y - 19}q3 -4 0 -8M${x + 9} ${y - 19}q3 -4 0 -8`, '#fff', 2, 'opacity=".8"');
  const house = (x, y, o = {}) => G(`translate(${x} ${y}) rotate(${o.a || 0})`, R(0, -150, 150, 150, '#f1e3c8') + R(-8, -158, 166, 12, '#d6bf97') + R(0, -80, 150, 6, '#d6bf97') + [[18, -132], [100, -132], [100, -58]].map(p => R(p[0], p[1], 32, 34, '#7fb6cc', 2) + R(p[0] + 14.500, p[1], 3, 34, '#fff')).join('') + R(20, -56, 32, 56, '#8a5a34', 2) + O(46, -28, 2.400, C.yel) +
    (o.ok ? '' : L('M66 -146l10 26l-9 20l14 24l-8 24l12 30l-4 20', C.ink, 4) + L('M76 -120l16 6M81 -76l18 8M66 -100l-14 8', C.ink, 2.600)));
  const table = (x, y, w) => R(x, y, w, 9, C.wood, 3) + L(`M${x + 14} ${y + 8}V248M${x + w - 14} ${y + 8}V248`, C.wood2, 8);
  const sit = o => man(Object.assign({ y: 248, hip: [0, -44], sh: [-3, -92], lf: [36, -2], rf: [28, -2], lh: [34, -62], rh: [28, -60], noshadow: 1 }, o));
  const chair = (x, f = 1) => G(`translate(${x} 248) scale(${f} 1)`, L('M-14 0V-40H16V0M-14 -40V-88', C.steel2, 6));
  const S = {
    villa: [
      () => out(house(220, 248) + man({ x: 70, hat: '#fff', lh: [40, -118], rh: [-14, -72], face: '' }) + man({ x: 150, bare: 1, plain: 1, sk: 1, flip: 0, face: 'sad', lh: [22, -142], rh: [-12, -72], ed: 1 }), { notown: 1 }),
      () => out(P('M0 206Q100 200 200 208T400 206V300H0Z', C.sand) + P('M196 212Q260 204 400 210V300H190Q214 256 196 212Z', '#7a5a3a') + P('M214 222Q280 214 384 222Q392 262 340 276Q250 284 214 222Z', '#4f7f98', 'opacity=".75"') + [[236, 246], [276, 236], [318, 258], [356, 240]].map(p => drop(p[0], p[1], .9)).join('') + house(226, 208, { a: 3 }).replace('scale', 'scale') + L('M300 212V288', '#fff', 5, 'stroke-dasharray="7 7"') + arrow(210, 226, 210, 262, C.red, 9) +
        man({ x: 60, y: 212, s: .82, hat: '#fff', lh: [48, -88], rh: [-14, -72] }) + man({ x: 112, y: 214, s: .8, bare: 1, plain: 1, sk: 1, lh: [16, -72] }) + man({ x: 152, y: 214, s: .8, sk: 2, tash: 1, lh: [20, -74], face: 'o' }), { notown: 1, noland: 1 })
    ],
    roof: [
      () => wallp('#efe4d2') + R(0, 0, 400, 34, '#d9ccb6') + L('M150 0l14 12l-10 10l22 12M176 34l26 -8l20 10M150 22l-26 12', C.ink, 4) + P('M150 34Q196 58 250 34Z', '#a9b9b4', 'opacity=".8"') + [[188, 70], [206, 112], [192, 156], [210, 196]].map(p => drop(p[0], p[1], 1)).join('') + P('M176 214h52l-7 34h-38z', C.blue) + O(202, 214, 26, C.water2, 5) + R(286, 96, 90, 116, '#fff', 3) + R(294, 104, 74, 100, '#e0a54b', 2) + man({ x: 104, face: 'o', ha: -22, lh: [36, -104], rh: [-14, -72], front: L('M36 -104L58 -140', C.wood2, 5) + R(46, -152, 30, 12, '#5aa0a8', 4) }),
      () => wallp('#efe4d2') + R(0, 0, 400, 34, '#d9ccb6') + L('M150 0l14 12l-10 10l22 12', C.ink, 3) + R(96, 34, 220, 12, C.wood, 2) + [120, 172, 240, 292].map(x => L(`M${x} 50V244`, C.steel, 9) + R(x - 7, 132, 14, 16, C.red, 2) + R(x - 13, 240, 26, 7, C.steel2, 2) + R(x - 13, 46, 26, 6, C.steel2, 2)).join('') + man({ x: 54, sk: 1, lh: [28, -84], rh: [-12, -72] }) + man({ x: 356, flip: 1, hat: '#fff', tash: 1, sk: 2, lh: [30, -88], rh: [34, -80], hold: G('translate(18 -112) rotate(-6)', R(0, 0, 44, 32, '#fff', 2) + R(4, 4, 36, 24, '#cfe0f2') + L('M8 24L22 10L36 24', C.blue, 2.500)) }) + bub(176, 72, 52, 50, L('M192 88l20 20M212 88l-20 20', C.red, 0) + G('translate(202 97)', O(0, 0, 15, C.red) + R(-9, -3, 18, 6, '#fff', 1)), 1)
    ],
    pit: [
      () => out(pit(152, 336, 276) + man({ x: 236, y: 276, s: .92, sk: 1, lh: [30, -60], rh: [22, -56], sh: [10, -114], ha: 12, front: L('M24 -86L40 -22', C.wood2, 5) }) + L('M168 176l18 14l-8 16l16 12M320 180l-14 16l8 14', C.ink, 3.500) + man({ x: 70, y: 162, s: .86, sk: 2, face: 'sad', lh: [18, -92], rh: [-12, -72], front: L('M-2 -118L20 -88', '#fff', 5) + P('M2 -100L28 -96L26 -82L4 -86Z', '#fff') }) + tri(120, 118, 18), { noland: 1 }),
      () => wallp('#dfe8e6') + R(40, 34, 96, 74, C.blue, 3) + R(48, 42, 80, 58, '#bfe4ee') + P('M48 100V84Q86 70 128 86V100Z', C.sand) + chair(84) + chair(320, -1) + sit({ x: 84, sk: 1, bare: 1, face: 'o', lh: [40, -92], rh: [30, -70] }) + sit({ x: 320, flip: 1, sk: 2, bare: 1, tash: 1, face: 'smile' }) + man({ x: 198, y: 246, sk: 0, bare: 1, face: 'smile', s: 1.02, lh: [22, -90], rh: [-16, -76], front: mug(18, -86, C.vest) }) + table(110, 188, 182) + mug(140, 188) + mug(250, 188, C.blue) + mug(196, 188, C.grn) + bub(120, 42, 60, 44, [134, 150, 166].map(x => O(x, 64, 5, C.ink)).join(''), -1)
    ],
    glass: [
      () => out(R(214, 40, 186, 208, '#efe1c6') + R(254, 78, 84, 104, '#6b5a45') + R(254, 78, 84, 104, 'none', 0, `stroke="${C.con3}" stroke-width="7"`) + G('translate(128 74)', R(0, 0, 92, 136, C.water2, 2, 'opacity=".72"') + R(0, 0, 92, 136, 'none', 2, `stroke="${C.steel}" stroke-width="5"`) + L('M18 40L44 14M18 66L64 20', '#fff', 5)) + man({ x: 100, face: 'o', lh: [32, -80], rh: [30, -52], sh: [4, -120] }) + arrow(236, 26, 334, 26, C.red, 0) + L('M254 60H338', C.red, 5) + L('M128 60H220', C.red, 5) + cross(238, 60, 0) + tri(366, 60, 18), { notown: 1 }),
      () => out(R(200, 40, 200, 208, '#efe1c6') + R(270, 74, 92, 104, C.water2) + L('M286 118L322 82M290 146L346 90', '#fff', 6) + R(270, 74, 92, 104, 'none', 0, `stroke="${C.steel}" stroke-width="7"`) + tick(382, 56, 0) + man({ x: 80, hat: '#fff', face: 'smile', lh: [56, -86], rh: [-18, -74], sh: [4, -121] }) + man({ x: 198, flip: 1, sk: 1, vest: '#5c8f3c', face: 'smile', tash: 1, lh: [56, -86], rh: [-18, -74], sh: [4, -121] }) + bub(26, 10, 62, 52, tick(54, 36, 13), -1), { notown: 1 })
    ],
    report: [
      () => wallp('#e4e0ee') + chair(76) + chair(328, -1) + sit({ x: 76, bare: 1, plain: 1, face: 'o', lh: [52, -76], rh: [40, -70] }) + sit({ x: 328, flip: 1, bare: 1, plain: 1, sk: 1, tash: 1, face: 'sad', lh: [50, -76], rh: [38, -70] }) + table(104, 188, 194) + paper(150, 40, 102, 134, -3, R(8, 10, 50, 9, C.ink, 2) + G('translate(0 18)', lines(11, 102)) + O(66, 60, 20, 'none', 10, `stroke="${C.red}" stroke-width="4"`) + O(36, 100, 24, 'none', 10, `stroke="${C.red}" stroke-width="4"`) + R(68, 8, 26, 16, '#6a4fd0', 4) + `<text x="81" y="20.500" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="12" fill="#fff">AI</text>`),
      () => wallp('#e4e0ee') + R(28, 28, 170, 118, '#fff', 4, `stroke="${C.con3}" stroke-width="5"`) + [50, 80, 110].map((y, i) => tick(54, y + 4, 8) + R(76, y - 3, [98, 74, 88][i], 8, C.steel, 3)).join('') + chair(330, -1) + sit({ x: 330, flip: 1, sk: 1, lh: [50, -76], rh: [38, -70], bare: 1 }) + man({ x: 232, y: 247, bare: 1, flip: 1, lh: [42, -110], rh: [-14, -72], face: 'smile' }) + table(262, 0, 0).replace(/.*/, '') + paper(66, 170, 78, 62, -5, lines(5, 78) + R(52, 6, 20, 13, '#6a4fd0', 3)) + mag(118, 196, 17) + man({ x: 34, sk: 2, bare: 1, lh: [40, -76], rh: [28, -70], y: 247 })
    ],
    damp: [
      () => wallp('#ead9c2') + R(170, 40, 210, 202, '#8a5f39', 2) + [212, 254, 296, 338].map(x => L(`M${x} 42V240`, '#75502f', 3)).join('') + P('M262 118Q300 92 342 122Q372 168 340 214Q296 232 262 206Q236 160 262 118Z', '#3f3324', 'opacity=".62"') + P('M280 142Q304 126 328 146Q344 172 324 196Q298 206 280 188Q266 164 280 142Z', '#2c4350', 'opacity=".55"') + drop(300, 170, 1.300) + drop(322, 198, .8) + man({ x: 108, sk: 1, face: 'o', lh: [42, -118], rh: [38, -112], ed: 1, front: R(36, -136, 12, 24, C.ink, 3) + L('M52 -126l14 -4M52 -118h15', '#fff', 3) }),
      () => wallp('#ead9c2') + R(150, 40, 116, 202, '#cbb79a') + L('M166 200H214V96H258', C.steel, 11) + O(214, 148, 15, 'none', 15, `stroke="${C.grn}" stroke-width="6"`) + R(205, 139, 18, 18, C.steel2, 3) + R(266, 40, 114, 202, '#8a5f39', 2) + [304, 342].map(x => L(`M${x} 42V240`, '#75502f', 3)).join('') + G('rotate(8 120 246)', R(104, 96, 20, 150, '#8a5f39', 2)) + man({ x: 60, sk: 1, face: 'smile', lh: [40, -100], rh: [-14, -72] }) + G('translate(330 128)', R(-38, -66, 76, 132, C.ink, 11) + R(-32, -58, 64, 112, '#e9f3ee', 4) + R(-26, -50, 40, 30, '#8a5f39', 4) + O(-4, -35, 8, '#2c4350') + R(-10, -12, 36, 15, '#c9f2d3', 6) + tick(6, -4, 4) + R(-26, 10, 34, 15, '#fff', 6) + R(-8, 32, 34, 15, '#c9f2d3', 6))
    ]
  };
  /* the office: a container on site, seen from inside */
  const office = () => R(0, 0, 640, 300, '#d8a868') + [...Array(17)].map((_, i) => R(i * 40, 0, 2, 236, '#c2914f')).join('') + R(0, 232, 640, 68, '#5b4632') + R(0, 226, 640, 8, '#8b6a42') +
    R(36, 34, 176, 108, '#fff', 4) + `<clipPath id="w"><rect x="44" y="42" width="160" height="92"/></clipPath><g clip-path="url(#w)">` + R(44, 42, 160, 92, 'url(#sky)') + R(44, 112, 160, 30, C.sand) + R(60, 78, 34, 40, C.con) + [0, 1, 2].map(i => R(64, 83 + i * 12, 26, 6, C.con3)).join('') + L('M140 124V58M108 62H196M140 54L118 62M140 54L176 62', C.yel, 4) + L('M184 62V84', C.ink, 2) + R(176, 84, 16, 9, C.con3) + `</g>` + R(122, 42, 4, 92, '#fff') +
    R(250, 28, 150, 104, '#2a5f9e', 2) + L('M266 112V60H330V112ZM330 78H380V112H330M284 112V90H300V112M266 60L298 42L330 60', '#d9e8f8', 2.400) + L('M266 122H380M262 118v8M330 118v8M384 118v8', '#d9e8f8', 1.600) + [[254, 32], [396, 32], [254, 128], [396, 128]].map(p => O(p[0], p[1], 3.400, C.red)).join('') +
    R(438, 40, 60, 8, C.wood2) + G('translate(468 40) scale(.9)', hel0()) + R(520, 26, 84, 110, C.steel, 3) + [0, 1, 2].map(i => R(526, 33 + i * 34, 72, 28, '#7c8a93', 2) + R(553, 44 + i * 34, 18, 5, C.ink, 2)).join('') +
    chairBig() + man({ x: 322, y: 262, s: 1.1, bare: 1, hip: [0, -46], sh: [2, -96], lf: [34, -2], rf: [26, -2], lh: [52, -74], rh: [40, -70], face: 'smile', noshadow: 1 }) +
    R(352, 178, 220, 11, C.wood, 3) + L('M368 188V272M556 188V272', C.wood2, 10) + paper(396, 152, 74, 24, 3, lines(1, 74)) + paper(388, 160, 80, 20, -2, '') + mug(540, 178, C.vest) + G('translate(492 178)', R(-24, -40, 52, 36, C.ink, 4) + R(-20, -36, 44, 28, '#bfe4ee', 2) + R(-30, -5, 62, 5, C.steel2, 2)) +
    R(60, 196, 120, 44, '#a9b4ba', 3) + R(60, 196, 120, 9, '#8d9aa3', 3) + G('translate(98 196) scale(.8)', hel0('#fff'));
  function chairBig() { return L('M304 272L334 252L364 272M334 252V218', C.ink, 7) + R(306, 208, 56, 10, C.ink, 4) + R(296, 148, 13, 64, C.ink, 6); }
  function hel0(c) { return P('M-22 0Q-23 -27 1 -27Q22 -27 23 -3Q32 -2 32 2Q32 4 28 4H-21Q-23 3 -22 0Z', c || C.hat) + L('M2 -26Q11 -22 11 -5', '#fff', 3.400, 'opacity=".7"'); }
  let nr = 0;
  const wrap = (s, w) => { const k = ++nr; return `<svg viewBox="0 0 ${w} 300" aria-hidden="true" focusable="false">${(DEF + `<clipPath id="box"><rect width="${w}" height="300"/></clipPath><g clip-path="url(#box)">` + s + '</g>').replace(/id="(\w+)"/g, `id="$1_${k}"`).replace(/url\(#(\w+)\)/g, `url(#$1_${k})`)}</svg>`; };
  return { svg: (id, i) => wrap(S[id][i](), 400), office: () => wrap(office(), 640) };
})();
