/* Site Talk pictures. Every picture is drawn here from the same few parts:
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

  const S = {};
  /* 1 see it, say it */
  S.speak = [
    () => out(cracked(268, 60, 62, 188) + R(200, 40, 200, 26, C.con2) + tri(232, 96, 24) + man({ x: 124, face: 'o', sh: [-6, -120], lh: [42, -134], palm: 14, ed: -1, rh: [-20, -72], rd: 1, lf: [16, -2], rf: [-16, -2] })),
    () => out(cracked(330, 70, 60, 178) + tri(300, 84, 20) + barrier(244, 248, 78) + man({ x: 196, flip: 1, face: 'o', sk: 1, sh: [4, -120], lh: [46, -132], palm: 12, rh: [50, -96], rf: [-15, -2], lf: [15, -2], ed: -1, rd: -1 }) + man({ x: 98, sk: 2, sh: [-5, -120], lh: [12, -72], rh: [-20, -74], face: 'o' }) + man({ x: 38, sh: [-5, -120], tash: 1, lh: [20, -72] })),
    () => out(cracked(338, 78, 54, 170) + man({ x: 232, flip: 1, sk: 1, face: 'o', lh: [30, -92], rh: [-54, -112], rd: 1 }) + man({ x: 118, hat: '#fff', tash: 1, lh: [24, -78], rh: [10, -74], ha: 4 }) + bub(146, 12, 74, 56, tri(183, 41, 19), 1)),
    () => plain(P('M0 300V218Q110 176 250 214L400 196V300Z', C.sand) + G('rotate(-6 150 150)', phone(150, 152, 1.62, R(-36, -68, 72, 92, '#bfe4ee') + R(-36, 4, 72, 20, C.sand) + G('translate(-16 -58) scale(.62)', cracked(0, 0, 58, 112)) + tri(19, -44, 12) + R(-30, 32, 46, 22, '#c9f2d3', 7) + O(27, 43, 10, C.grn) + L('M23 43h7m-3 -4l4 4l-4 4', '#fff', 2.6)) + P('M74 300Q66 236 88 208Q92 190 80 172Q84 160 98 170Q110 186 106 212L128 300Z', SK[0]) + P('M204 262Q230 250 226 226Q232 214 238 226Q244 262 214 300H170Z', SK[0])) +
      arrow(238, 126, 290, 104, C.grn, 11) + [[334, 62, 0, C.hat], [352, 128, 1, '#fff'], [334, 194, 2, C.hat]].map(p => O(p[0], p[1], 31, '#fff') + G(`translate(${p[0] - 3} ${p[1] + 4}) scale(1.02)`, head({ sk: p[2], hat: p[3], face: 'smile' }))).join(''), '#bfe4ee'),
    () => out(man({ x: 144, hat: '#fff', tash: 1, face: 'smile', lh: [56, -86], rh: [-18, -74], sh: [4, -121] }) + man({ x: 262, flip: 1, sk: 1, face: 'smile', lh: [56, -86], rh: [-18, -74], sh: [4, -121] }) + bub(66, 8, 76, 58, tick(100, 38, 15), -1)),
    () => out(cracked(352, 90, 48, 158) + man({ x: 78, sk: 1, flip: 1, ha: -4, lh: [34, -108], rh: [-10, -72] }) + man({ x: 200, sk: 0, ha: -12, lh: [10, -126], rh: [-14, -72], face: 'o', ed: 1 }) + man({ x: 300, sk: 2, lh: [46, -116], rh: [-16, -74], tash: 1 }) + ask(232, 8))
  ];
  /* 2 heat */
  S.heat = [
    () => out(sun(66, 62) + man({ x: 176, ha: -16, hd: [0, -145], lh: [21, -139], rh: [-14, -70], ed: 1, front: bottle(25, -141, .8, -112) }) + G('translate(304 128)', O(0, 0, 58, '#fff') + O(0, 0, 58, 'none', 58, `stroke="${C.ink}" stroke-width="8"`) + P('M0 0V-48A48 48 0 0 1 41.6 24Z', C.water, 'opacity=".28"') + P('M0 0L48 0A48 48 0 0 1 41.6 24Z', C.water) + [...Array(12)].map((_, i) => `<path d="M0 -50V-42" stroke="${C.ink}" stroke-width="${i % 3 ? 3 : 6}" transform="rotate(${i * 30})"/>`).join('') + L('M0 0V-36', C.ink, 6) + O(0, 0, 6, C.ink)) + drop(238, 92, 1.5), { hot: 1 }),
    () => out(sun(336, 48, 28) + P('M36 248L56 108H290L312 248Z', 'rgba(40,30,60,.26)') + L('M58 248V96M288 248V96', C.steel2, 8) + P('M30 102L60 66H288L320 102Q305 116 291 102Q276 116 262 102Q247 116 233 102Q218 116 204 102Q189 116 175 102Q160 116 146 102Q131 116 117 102Q102 116 88 102Q73 116 59 102Q45 116 30 102Z', C.blue) + P('M60 66H288L296 76H52Z', '#3c86cf') + R(82, 206, 188, 10, C.wood) + L('M98 216V248M252 216V248', C.wood2, 9) +
      man({ x: 132, y: 248, hip: [0, -40], sh: [-4, -87], lf: [34, -2], rf: [26, -2], lh: [30, -84], rh: [22, -46], face: 'smile', ed: 1, front: bottle(32, -80, .7, 0), noshadow: 1 }) + man({ x: 206, y: 248, sk: 1, bare: 1, hip: [0, -40], sh: [-6, -86], lf: [34, -2], rf: [26, -2], lh: [30, -46], rh: [22, -46], noshadow: 1, face: 'smile' }), { hot: 1 }),
    () => out(sun(58, 56, 28) + [0, 1, 2, 3, 4, 5, 6].map(i => R(150 + i * 33, 226 - i * 22, 26, 22 + i * 22, i > 4 ? C.grn : C.vest, 3)).join('') + man({ x: 86, sk: 2, lh: [26, -78], rh: [-14, -72], front: G('translate(28 -80)', L('M0 -20V60', C.wood2, 6) + P('M-10 56H10L7 82Q0 90 -7 82Z', C.steel)) }) + arrow(168, 178, 296, 78, C.ink, 9), { hot: 1 }),
    () => out(sun(330, 56) + man({ x: 186, sk: 0, face: 'sad', ha: 14, hip: [-4, -70], sh: [8, -114], hd: [18, -136], lh: [28, -146], rh: [18, -72], ed: -1, lf: [16, -2], rf: [-14, -2] }) + [[160, 58], [238, 48], [200, 30]].map((p, i) => G(`translate(${p[0]} ${p[1]}) rotate(${i * 20})`, P('M0 -13L4 -4L13 -4L6 3L9 12L0 7L-9 12L-6 3L-13 -4L-4 -4Z', '#fff'))).join('') + L('M150 82Q196 52 252 78', '#fff', 5, 'stroke-dasharray="2 13"') + drop(240, 104, .8) + drop(250, 128, .7) + drop(164, 112, .7), { hot: 1 }),
    () => out(G('translate(82 238) rotate(90) scale(1.08)', man({ x: 0, y: 0, face: 'x', bare: 1, noshadow: 1, lf: [6, -2], rf: [-8, -2], lh: [-14, -82], ed: 1, rh: [-18, -76], s: 1 })) + man({ x: 104, y: 250, sk: 1, face: 'o', hip: [-6, -46], sh: [18, -88], lf: [18, -2], rf: [-34, -4], ra: 35, lh: [66, -92], rh: [44, -70], ed: 1, front: bottle(70, -90, .85, 128) }) + [[210, 176], [203, 192], [216, 200], [208, 212]].map(p => drop(p[0], p[1], .8)).join('') +
      man({ x: 352, sk: 2, flip: 1, face: 'o', lh: [15, -138], rh: [-16, -74], ed: 1, front: R(10, -154, 9, 22, C.ink, 2) }) + bub(170, 6, 148, 78, '', 1, '#bfe4ee') + G('translate(238 46) scale(.92)', R(-52, -24, 84, 48, '#fff', 8) + P('M32 -14H52L64 4V24H32Z', '#fff') + P('M38 -8H50L57 4H38Z', '#bfe4ee') + R(-52, 8, 116, 7, C.red) + R(-24, -16, 22, 22, C.grn, 3) + L('M-13 -12V2M-20 -5H-6', '#fff', 5) + O(-30, 25, 10, C.ink) + O(38, 25, 10, C.ink) + R(2, -32, 16, 8, C.blue, 3)), { hot: 1, notown: 1 }),
    () => out(sun(48, 50, 26) + P('M196 248L210 120H372L392 248Z', 'rgba(40,30,60,.24)') + L('M212 248V112M370 248V112', C.steel2, 7) + P('M186 118L214 82H370L396 118Z', C.blue) + R(250, 156, 70, 66, C.water, 9) + R(250, 156, 70, 14, '#fff', 6) + drop(285, 194, 1.5, '#fff') + R(246, 222, 78, 26, C.wood2) + R(276, 210, 18, 8, C.steel2, 2) + man({ x: 128, lh: [48, -112], rh: [-14, -72], face: 'smile' }) + ask(164, 6), { hot: 1 })
  ];
  /* 3 pit */
  const pitHole = 'M118 158L128 262H282L300 206Q282 190 296 158Z';
  S.pit = [
    () => out(pit(0, 0, 0, { hole: P(pitHole, '#5c3a1c') }) + P('M296 156Q268 176 262 206Q250 218 246 262H304L330 156Z', C.soil) + P('M296 156Q276 172 270 200L288 196Z', C.soil3) + [[250, 192, 12], [236, 216, 9], [258, 222, 14], [240, 240, 12], [226, 190, 7], [262, 246, 15]].map(p => O(p[0], p[1], p[2], C.soil3, p[2] * .8)).join('') + man({ x: 176, y: 262, s: .92, sk: 1, face: 'o', sh: [-8, -118], lh: [34, -138], rh: [30, -106], ed: -1, lf: [16, -2], rf: [-16, -2] }) + arrow(330, 98, 286, 136, C.red, 11), { noland: 1 }),
    () => out(pit(150, 330, 274) + man({ x: 118, y: 162, s: .98, face: '', sh: [6, -118], hip: [4, -72], lf: [48, 20], rf: [-8, -2], la: 22, lh: [34, -88], rh: [-22, -84], noshadow: 1 }) + L('M166 176l18 14l-8 16l16 12', C.ink, 3.5) + L('M316 180l-14 16l8 14', C.ink, 3.5) + bub(206, 26, 116, 92, L('M232 46V104M296 46V104', C.steel, 10) + L('M238 62H290M238 86H290', C.yel, 9) + cross(264, 74, 26), -1), { noland: 1 }),
    () => out(pit(130, 312, 276) + sheets(130, 312, 276) + side(228, 274, 262, 92, 10) + man({ x: 218, y: 226, s: .92, noshadow: 1, sh: [8, -116], hip: [-3, -70], lf: [17, -30], rf: [8, 0], lh: [38, -132], rh: [28, -98], ha: -8, la: -8, ra: -8 }) + R(312, 146, 88, 14, C.wood) + arrow(338, 96, 338, 40, C.grn, 10), { noland: 1 }),
    () => out(pit(14, 122, 272) + sheets(14, 122, 272) + digger(300, 160, .7) + P('M206 160Q238 106 276 160Z', C.soil) + L('M126 58V134M210 58V134', C.ink, 4, 'stroke-dasharray="2 9"') + arrow(162, 84, 204, 84, C.grn, 10) + arrow(174, 84, 132, 84, C.grn, 10), { noland: 1, tx: 60 }),
    () => out(pit(110, 300, 278) + P('M112 252H298L297 278H113Z', 'url(#wat)') + sheets(110, 300, 278) + side(226, 276, 258, 96, 10) + man({ x: 214, y: 208, s: .92, noshadow: 1, sk: 2, face: 'o', sh: [10, -114], lf: [18, -30], rf: [6, 0], lh: [40, -132], rh: [30, -98] }) + L('M322 164l12 18l-10 14l16 20l-8 18', C.ink, 5) + [[136, 206], [146, 226], [134, 238]].map(p => O(p[0], p[1], 7, C.soil3, 5)).join('') + tri(352, 112, 22) + arrow(196, 122, 196, 58, C.grn, 11), { noland: 1 }),
    () => out(pit(196, 352, 276) + sheets(196, 352, 276) + side(262, 274, 292, 104, 10) + man({ x: 100, y: 162, s: .88, sk: 1, lh: [50, -92], rh: [-14, -72], face: 'smile' }) + ask(132, 4) + arrow(318, 142, 318, 80, C.grn, 9), { noland: 1 })
  ];
  /* 4 height */
  const scaf = (x, y, w, o = {}) => /* working platform at y */ L(`M${x} 300V${y - 74}M${x + w} 300V${y - 74}`, C.steel, 8) + L(`M${x} ${y + 60}H${x + w}M${x} 300L${x + w} ${y + 14}`, C.steel, 5) + R(x - 14, y, w + 28, 11, C.wood, 2) + R(x - 14, y + 7, w + 28, 5, C.wood2) +
      (o.norail ? '' : L(`M${x} ${y - 66}H${x + w}M${x} ${y - 36}H${x + w}`, C.yel, 8)) + (o.notoe ? '' : R(x - 4, y - 14, w + 8, 14, C.yel, 1));
  S.height = [
    () => out(brick(0, 40, 96, 260) + scafBack(118, 186, 252) + man({ x: 172, y: 186, s: .98, flip: 1, noshadow: 1, lh: [42, -110], rh: [32, -84], sh: [3, -120], face: '', front: P('M36 -122l18 6l-12 9z', C.steel) }) + scaf(118, 186, 252), { noland: 1 }),
    () => out(scafBack(70, 186, 262) + L('M70 150H332', C.yel, 8) + man({ x: 206, y: 186, s: .98, sk: 1, noshadow: 1, sh: [8, -118], lh: [52, -104], rh: [40, -94], lf: [16, -2], rf: [-14, -2] }) + G('rotate(24 250 86)', R(186, 80, 132, 9, C.yel, 4)) + scaf(70, 186, 262, { norail: 1 }) + L('M70 150H332', C.yel, 8) + P('M348 120q18 10 14 34', 'none') + L('M352 112q20 20 14 52', C.red, 7) + P('M352 158h28l-12 22z', C.red), { noland: 1 }),
    () => out(R(0, 188, 280, 112, C.con) + R(0, 188, 280, 12, C.con2) + R(0, 34, 230, 15, C.steel2) + L('M30 49V188', C.steel, 12) + L('M206 49v8', C.ink, 7) + O(206, 66, 9, 'none', 11, `stroke="${C.ink}" stroke-width="5"`) + man({ x: 142, y: 188, noshadow: 1, harness: 1, sk: 0, s: 1, lh: [54, -110], rh: [-14, -74], ed: 1, ha: -10, front: L('M12 -92Q34 -66 58 -96L63 -112', C.red, 5) + R(57, -122, 11, 17, C.red, 4) }) + O(206, 68, 27, 'none', 27, `stroke="${C.grn}" stroke-width="6"`), { noland: 1, tx: 40 }),
    () => out(P('M0 176L400 140V166L0 202Z', C.steel2) + [...Array(21)].map((_, i) => L(`M${i * 20} ${r(174 - i * 1.8)}v22`, '#8d9aa3', 9)).join('') + P('M178 156l22 8l10 -11l18 12l14 -14l6 30l-22 6l-12 -5l-20 8l-18 -10z', '#5a4a3a') + [[176, 220, 20], [236, 232, -14], [206, 256, 34]].map(p => G(`translate(${p[0]} ${p[1]}) rotate(${p[2]})`, R(-13, -4, 26, 8, '#8d9aa3', 1))).join('') + man({ x: 206, y: 196, s: .98, noshadow: 1, face: 'o', sh: [4, -116], hip: [-2, -70], lf: [6, 24], rf: [-38, -34], lh: [48, -138], rh: [-42, -136], ed: -1, rd: 1, la: 24 }) + R(0, 292, 400, 8, C.sand2) + arrow(300, 206, 300, 264, C.red, 11), { noland: 1 }),
    () => room(P('M196 252H346L372 286H172Z', '#2a2f33') + P('M196 252H346L340 262H203Z', '#15181b') + G('rotate(26 344 252)', R(180, 240, 166, 12, C.wood, 2) + R(180, 248, 166, 5, C.wood2)) + G('translate(280 200) rotate(26)', tri(0, 0, 17)) + man({ x: 116, y: 262, sk: 2, sh: [18, -108], hip: [-2, -68], lh: [56, -72], rh: [48, -66], lf: [18, -2], rf: [-16, -2], ha: 12 }) + arrow(222, 118, 222, 64, C.red, 0)),
    () => out(R(0, 196, 262, 104, C.con) + R(0, 196, 262, 12, C.con2) + P('M262 196V300H276V206Z', C.con3) + man({ x: 104, y: 196, s: .94, noshadow: 1, lh: [50, -100], rh: [-14, -72], sk: 1 }) + ask(134, 0) + arrow(228, 128, 256, 178, C.red, 10) + L('M262 196h-22', C.red, 7), { noland: 1, tx: 60 })
  ];
  function scafBack(x, y, w) { return L(`M${x + 14} ${y}V${y - 74}M${x + w - 14} ${y}V${y - 74}`, '#8d9aa3', 5); }
  /* 5 ladder */
  S.ladder = [
    () => out(ladder(296, 252, 244, 36, 8, { miss: 5, w: 22 }) + O(270, 144, 36, 'none', 36, `stroke="${C.red}" stroke-width="7"`) + man({ x: 128, lh: [52, -104], rh: [-12, -74], sk: 1, face: '', sh: [6, -120] }) + cross(346, 72, 17)),
    () => out(R(300, 0, 100, 250, '#c9744a') + brick(300, 0, 100, 250) + side(242, 246, 297, 22, 11) + L('M242 266H300', C.ink, 5) + L('M242 258v16M300 258v16', C.ink, 5) + R(257, 250, 28, 32, C.sand, 4) + G('translate(271 278)', T('1')) + L('M190 246V22', C.ink, 5) + L('M182 246h16M182 22h16', C.ink, 5) + R(176, 106, 30, 44, '#fbeccb', 6) + G('translate(191 140)', T('4')) + man({ x: 96, lh: [30, -104], rh: [-14, -72], face: 'smile' }) + tick(70, 38, 17)),
    () => out(brick(300, 0, 100, 250) + side(214, 248, 298, 10, 12) + man({ x: 216, y: 220, s: 1.05, noshadow: 1, sh: [16, -112], hip: [2, -68], lf: [26, -38], rf: [10, 0], lh: [58, -132], rh: [44, -92], ha: -10, la: -10, ra: -10, sk: 0 }) + [[277, 82], [243, 178], [226, 218]].map(p => O(p[0], p[1], 17, 'none', 17, `stroke="${C.grn}" stroke-width="7"`)).join('') + O(262, 122, 1, 'none') + [0, 1, 2].map(i => O(48 + i * 40, 60, 16, C.grn)).join('') + [0, 1, 2].map(i => tick(47 + i * 40, 61, 7, '#fff')).join('')),
    () => out(R(0, 0, 400, 250, '#e7ddcb') + R(284, 40, 74, 84, '#bfe4ee', 3) + R(284, 40, 74, 84, 'none', 3, `stroke="${C.con3}" stroke-width="7"`) + land() + G('rotate(-6 120 248)', ladder(120, 250, 120, 14, 9, { w: 21 })) + man({ x: 116, y: 200, s: 1.02, noshadow: 1, sk: 2, face: 'o', hip: [18, -70], sh: [58, -104], hd: [82, -122], lf: [14, -1], rf: [-2, -1], lh: [120, -120], rh: [10, -112], ha: 20, ed: 1, rd: -1 }) + L('M150 26q46 -14 88 6', C.red, 7) + P('M228 20l26 18l-28 8z', C.red), { notown: 1, noland: 1 }),
    () => out(brick(296, 118, 104, 132) + side(226, 248, 296, 112, 9, { top: 1 }) + man({ x: 274, y: 152, s: .84, noshadow: 1, sk: 1, face: 'o', lf: [10, -2], rf: [0, 4], sh: [2, -118], lh: [34, -128], rh: [-30, -120], rd: -1 }) + L('M214 110q-34 16 -30 58', C.red, 8) + P('M170 162h28l-14 24z', C.red)),
    () => out(ladder(304, 250, 304, 24, 9, { w: 24 }) + man({ x: 150, sk: 2, lh: [52, -112], rh: [-14, -74], face: 'smile' }) + ask(182, 4))
  ];
  function T(t) { return `<text text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="34" fill="${C.ink}">${t}</text>`; }
  /* 6 crane */
  const zone = (x, w) => P(`M${x} 250H${x + w}L${x + w + 26} 284H${x - 26}Z`, C.red, 'opacity=".3"');
  S.crane = [
    () => out(zone(140, 124) + hook(202, 50, 136) + man({ x: 200, s: .9, face: '', ha: 0, lf: [22, -2], rf: [-20, -4], ra: 12, lh: [24, -80], rh: [-26, -78] }) + arrow(300, 92, 300, 164, C.red, 12)),
    () => out(zone(296, 84) + hook(332, 54, 108) + barrier(186, 254, 92) + man({ x: 104, sk: 1, face: 'smile', lh: [16, -72] })),
    () => out(G('translate(300 0)', L('M66 250V-10', C.yel, 15) + L('M66 40L52 60L80 80L52 100L80 120L52 140L80 160', C.hat2, 4) + R(20, 64, 52, 50, '#e8a900', 5) + R(26, 70, 32, 26, '#cdeaf5', 3) + G('translate(42 92) scale(.6)', G('scale(-1 1)', head({ sk: 1 }))) + P('M20 96H72V114H20Z', '#e8a900')) + man({ x: 150, vest: '#d3ee00', hat: '#fff', sk: 0, lh: [50, -114], rh: [-48, -116], ed: -1, rd: 1, glove: C.ink }) + L('M226 92Q262 82 300 88', C.ink, 6, 'stroke-dasharray="1 13"') + O(150, 268, 60, 'none', 11, `stroke="${C.blue}" stroke-width="6"`)),
    () => out(zone(262, 110) + hook(316, 52, 108) + man({ x: 116, sk: 1, face: 'o', lh: [30, -170], rh: [-24, -170], palm: 6, ed: 1, rd: -1, lf: [14, -2], rf: [-14, -2] }) + G('translate(214 60)', P('M-13 -32H13L32 -13V13L13 32H-13L-32 13V-13Z', C.red) + G('scale(.92) translate(1 3)', P('M-11 -2V-14Q-11 -18 -8 -18T-5 -14V-20Q-5 -24 -2 -24T1 -20V-22Q1 -25 4 -25T7 -21V-15Q7 -18 10 -18T13 -14V4Q13 19 1 19Q-6 19 -10 13L-19 1Q-20 -3 -16 -4Z', '#fff')))),
    () => plain(R(0, 214, 400, 86, C.sand) + G('translate(96 152) scale(2.8)', hel(1)) + G('translate(290 152) scale(2.8)', hel(0)) + arrow(180, 130, 222, 130, C.grn, 11) + cross(98, 234, 16) + tick(288, 236, 17) + P('M88 18l20 0l4 34h-28z', C.con3) + L('M66 64l-14 -10M130 62l14 -12M98 74v-8', C.red, 6), '#bfe4ee'),
    () => out(hook(330, 46, 88) + man({ x: 132, sk: 0, lh: [50, -110], rh: [-14, -72], ha: -8 }) + ask(166, 6))
  ];
  function hel(c) { return P('M-22 6Q-23 -21 1 -21Q22 -21 23 3Q32 4 32 8Q32 10 28 10H-21Q-23 9 -22 6Z', C.hat) + P('M-22 6Q-23 -21 1 -21Q-11 -17 -11 10H-21Q-23 9 -22 6Z', C.hat2, 'opacity=".6"') + L('M2 -20Q11 -16 11 1', '#fff', 3.4, 'opacity=".7"') + (c ? L('M0 -21L4 -12L-2 -7L5 0L1 6', C.ink, 2.2) + L('M4 -12L10 -10', C.ink, 1.6) : ''); }
  /* 7 trucks */
  S.truck = [
    () => out(P('M0 252H400V300H0Z', '#7b8287') + L('M8 276H400', '#fff', 4, 'stroke-dasharray="22 18"') + truck(196, 262, .92, {}) + P('M0 214H176L150 300H0Z', '#f2ead8') + G('translate(60 282) rotate(4)', foot(0) + foot(34) + foot(68)) + [148, 158, 168].map((x, i) => cone(166 - i * 9, 226 + i * 32, .9)).join('') + man({ x: 78, y: 250, sk: 1, face: 'smile', lf: [20, -2], rf: [-20, -5], ra: 14, lh: [22, -82], rh: [-24, -80] }), { tx: -10 }),
    () => out(P('M52 250H146L124 292H20Z', C.ink, 'opacity=".34"') + P('M300 250H400V292H316Z', C.ink, 'opacity=".34"') + truck(138, 252, 1.02, { driver: 'n' }) + man({ x: 78, sk: 2, face: 'o', y: 256 }) + G('translate(318 78)', P('M-32 0Q0 -30 32 0Q0 30 -32 0Z', '#fff', `stroke="${C.ink}" stroke-width="5"`) + O(0, 0, 11, C.ink) + L('M-30 24L30 -24', C.red, 9))),
    () => out(truck(168, 252, 1.04, { rev: 1, driver: 'n' }) + man({ x: 88, sk: 0, flip: 1, lf: [20, -2], rf: [-20, -5], ra: 14, lh: [22, -82], rh: [-24, -80] }) + arrow(236, 96, 150, 96, C.red, 14) + L('M150 190q-12 10 0 22M140 184q-18 16 0 34', C.red, 5)),
    () => out(truck(196, 252, 1.02, { flip: 0, driver: 'smile' }).replace('translate(196 252) scale(1.02 1.02)', 'translate(384 252) scale(-1.02 1.02)') + man({ x: 86, sk: 1, face: 'smile', lh: [48, -132], palm: 16, rh: [-14, -72], ed: 1 }) + L('M130 72H226', C.grn, 6, 'stroke-dasharray="1 13"') + G('translate(178 40)', P('M-22 0Q0 -21 22 0Q0 21 -22 0Z', '#fff', `stroke="${C.ink}" stroke-width="4"`) + O(0, 0, 8, C.ink))),
    () => out(R(0, 0, 400, 300, '#27384a') + R(0, 248, 400, 52, '#1c2a38') + P('M400 60L64 20V280L400 210Z', '#ffe9a0', 'opacity=".2"') + man({ x: 128, plain: 1, sk: 1, hat: '#5f6b74', s: 1.1 }).replace(/<g /, '<g opacity=".34" ') + G('translate(262 150)', [...Array(14)].map((_, i) => `<path d="M0 -84V-108" stroke="#ffe066" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 25.7})"/>`).join('')) + man({ x: 258, face: 'smile', vest: '#ff7a1f', lh: [18, -72] }), { notown: 1, noland: 1 }),
    () => out(P('M0 252H400V300H0Z', '#7b8287') + P('M0 226H206L176 300H0Z', '#f2ead8') + G('translate(30 286) rotate(4)', foot(0) + foot(34) + foot(68)) + truck(248, 262, .74) + man({ x: 116, y: 252, lh: [48, -96], rh: [-14, -72] }) + ask(150, 4))
  ];
  function foot(x) { return G(`translate(${x} ${(x / 34) % 2 ? -10 : 0})`, O(0, 0, 10, C.blue, 5) + O(-14, 0, 4.4, C.blue, 4)); }
  /* 8 electricity */
  S.power = [
    () => plain(R(0, 226, 400, 74, C.sand) + L('M400 268Q300 296 244 250Q196 204 176 178', C.blue, 14) + plug(162, 128, -40, 1.9) + mag(172, 132, 72) + tick(330, 76, 24), '#bfe4ee'),
    () => plain(R(0, 226, 400, 74, C.sand) + L('M-10 170Q80 120 150 156', C.blue, 18) + L('M250 146Q320 110 410 166', C.blue, 18) + L('M150 156Q176 176 198 150', '#e58a1f', 6) + L('M150 154Q180 140 204 160', C.grn, 6) + L('M150 150Q178 158 200 140', '#8a4b1a', 6) + G('rotate(-8 226 150)', R(196, 130, 26, 40, '#22282c', 3) + R(218, 128, 26, 44, '#333b41', 3) + R(240, 131, 18, 38, '#22282c', 3)) + bolt(170, 92, 1.3, -10) + bolt(214, 204, 1, 20) + G('translate(318 226)', O(0, 0, 34, '#22282c') + O(0, 0, 17, C.sand) + P('M30 -14L56 -26L60 -8L33 6Z', '#22282c')), '#fbd7c9'),
    () => out(P('M10 268Q40 252 110 256Q190 254 206 272Q170 292 100 290Q20 290 10 268Z', 'url(#wat)') + drop(70, 226, 1.2) + drop(112, 208, 1) + L('M238 250V84M372 250V84', C.steel2, 8) + L('M232 88q14 -4 14 12M366 88q14 -4 14 12', C.ink, 6) + L('M178 72Q208 86 244 100Q306 134 376 100Q396 92 410 96', C.blue, 9) + R(256, 206, 100, 10, C.wood) + L('M268 216V248M344 216V248', C.wood2, 8) + G('translate(300 188)', P('M-34 -16H16Q26 -16 26 -4V4H-34Z', C.vest) + R(-58, -10, 26, 8, C.steel, 2) + P('M4 4H22L18 18H8Z', C.ink)) + arrow(170, 172, 226, 172, C.grn, 11)),
    () => out(L('M344 250V26M306 50H384M314 82H376', C.wood2, 11) + [312, 344, 376].map(x => O(x, 43, 6, '#fff')).join('') + L('M0 26Q170 66 312 42M0 8Q180 46 344 40', C.ink, 4) + L('M106 208L186 66', C.steel, 9) + bolt(196, 60, 1.35, 12) + man({ x: 110, sk: 1, face: 'o', lh: [32, -96], rh: [14, -70], sh: [-3, -121] }) + L('M250 84V214', C.red, 5, 'stroke-dasharray="2 12"') + P('M239 92h22l-11 -20zM239 212h22l-11 20z', C.red)),
    () => out(G('translate(190 240) rotate(-90)', man({ x: 0, y: 0, face: 'x', sk: 2, noshadow: 1, lf: [6, -2], rf: [-8, -2], lh: [40, -78], rh: [-14, -76], s: 1.05 })) + L('M0 216Q60 176 112 188', C.blue, 9) + bolt(112, 170, 1, 0) + R(316, 92, 64, 88, C.steel, 5) + R(324, 100, 48, 72, '#dfe6e9', 3) + R(338, 116, 20, 40, C.ink, 4) + R(342, 134, 12, 28, C.red, 3) + man({ x: 268, sk: 0, face: 'o', lh: [62, -104], rh: [-14, -72] }) + arrow(392, 104, 392, 168, C.grn, 0) + G('translate(176 96)', O(0, 0, 32, 'none', 32, `stroke="${C.red}" stroke-width="8"`) + P('M-9 12V-6Q-9 -10 -6 -10T-3 -6V-12Q-3 -16 0 -16T3 -12V-8Q3 -12 6 -12T9 -8V6Q9 16 0 16T-9 12Z', SK[0]) + L('M-22 -22L22 22', C.red, 8))),
    () => out(R(244, 70, 110, 160, C.steel, 7) + R(254, 80, 90, 140, '#e8eef0', 4) + bolt(299, 112, .95) + R(280, 142, 38, 66, C.ink, 7) + R(287, 150, 24, 30, C.red, 5) + L('M299 230V250', C.steel2, 14) + man({ x: 140, sk: 1, lh: [50, -100], rh: [-14, -72] }) + ask(174, 4))
  ];
  /* 9 lifting */
  S.lift = [
    () => out(G('translate(232 248)', L('M-52 -112L-28 -8H46', C.red, 9) + O(-14, -9, 13, '#22282c') + O(-14, -9, 5, '#c9d0d3') + O(34, -9, 13, '#22282c') + O(34, -9, 5, '#c9d0d3')) + bag(242, 228, 1.08) + bag(240, 186, 1.08) + bag(243, 144, 1.08) + man({ x: 122, sh: [8, -119], lh: [54, -98], rh: [48, -92], lf: [18, -2], rf: [-20, -5], ra: 14, face: 'smile' }) + arrow(300, 96, 356, 96, C.grn, 11)),
    () => out(box(212, 194, 62, 54) + man({ x: 172, sk: 1, lf: [26, -2], rf: [-24, -2], lh: [22, -76], rh: [-12, -74], ha: 10 }) + L('M140 270V284M206 270V284M140 277H206', C.grn, 6) + arrow(330, 148, 290, 190, C.grn, 0)),
    () => out(box(214, 198, 58, 50) + man({ x: 172, hip: [-22, -42], sh: [8, -82], lf: [22, -2], rf: [-14, -2], lh: [48, -34], rh: [84, -26], kd: -1, ed: 1, hd: [21, -103], sk: 0 }) + L('M118 150Q92 176 112 214', C.grn, 7) + P('M100 206l24 4l-10 18z', C.grn)),
    () => out(man({ x: 190, sk: 2, lh: [42, -80], rh: [46, -72], sh: [-2, -120], lf: [14, -2], rf: [-14, -2], face: 'smile', hold: G('translate(14 -106)', box(0, 0, 44, 42)) }) + arrow(302, 154, 258, 154, C.grn, 11) + arrow(96, 154, 152, 154, C.grn, 0)),
    () => out(man({ x: 178, sk: 1, face: 'sad', hip: [0, -72], sh: [-6, -116], lf: [14, -2], rf: [-12, -2], flip: 1, hold: '', lh: [42, -76], rh: [44, -68], front: '' , hd: [-6, -140] }) + box(82, 126, 52, 46) + L('M232 122Q258 154 226 186', C.red, 8) + P('M236 190l-24 4l12 -22z', C.red) + bolt(208, 150, .9, 14) + G('translate(178 270)', O(0, 0, 44, 'none', 9, `stroke="${C.red}" stroke-width="5" stroke-dasharray="4 9"`))),
    () => out(bag(268, 246, 1.35) + man({ x: 140, sk: 0, lh: [44, -74], rh: [-14, -72], ha: 10 }) + ask(174, 6))
  ];
  /* 10 cement */
  const hand = (x, y, s, a, f = SK[0]) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, P('M-22 60V8L-40 -14Q-46 -24 -38 -28T-24 -22L-18 -14V-52Q-18 -60 -11 -60T-4 -52V-22V-62Q-4 -70 3 -70T10 -62V-22V-56Q10 -64 17 -64T24 -56V-18V-42Q24 -49 30 -49T36 -42V16Q36 32 24 42V60Z', f));
  S.cement = [
    () => plain(R(0, 236, 400, 64, C.sand) + G('translate(300 246)', P('M-50 -76H50L38 0H-38Z', C.steel) + O(0, -76, 50, C.con3, 13) + O(0, -78, 42, C.con, 9)) + hand(140, 170, 1.75, 8) + G('translate(140 170) rotate(8) scale(1.75)', P('M-22 34Q-6 24 8 34T36 24V16Q36 32 24 42V60H-22Z', C.con2) + P('M-18 -34Q-14 -30 -4 -36V-52Q-4 -60 -11 -60T-18 -52Z', C.con2) + O(14, 2, 12, '#d9402c', 9) + O(-4, 14, 7, '#d9402c', 5) + O(14, 1, 6, '#ff9d86', 4)) + L('M196 96q10 -12 0 -24t0 -24M224 104q10 -12 0 -24t0 -24', C.red, 6), '#fbd7c9'),
    () => plain(R(0, 250, 400, 50, C.con2) + L('M120 -10V178', C.pant, 78, 'stroke-linecap="butt"') + G('translate(120 250)', P('M-34 -78H34V-32Q74 -30 82 -4V6H-34Z', '#e0b400') + R(-36, -2, 120, 9, C.ink, 3)) + P('M76 160H164L170 200H70Z', C.pant2) + arrow(200, 146, 200, 196, C.grn, 10) + G('translate(300 122) rotate(4)', hand(0, 20, 1.42, 0, '#0b7a4b') + P('M-34 98H54V126H-34Z', '#096340') ) + R(262, 236, 70, 64, C.shirt, 0) + tick(356, 52, 17), '#bfe4ee'),
    () => plain(R(0, 0, 400, 300, '#e4eef0') + L('M400 60H250Q222 60 222 84V96', C.steel, 22, 'stroke-linecap="butt"') + R(292, 26, 34, 14, C.red, 5) + R(302, 36, 14, 18, C.steel2) + R(209, 92, 26, 12, C.steel2, 3) + R(212, 102, 20, 150, 'url(#wat)', 8) + G('translate(150 190) rotate(74)', hand(0, 0, 1.45, 0)) + O(196, 176, 13, C.con2, 9) + O(170, 198, 8, C.con2, 6) + [[176, 150], [250, 160], [262, 190], [186, 226], [246, 224], [150, 232]].map(p => drop(p[0], p[1], .9)).join('') + P('M80 252H340L318 300H102Z', '#fff') + R(72, 246, 276, 12, '#cfd9dd', 6)),
    () => out(R(180, 214, 220, 34, C.con) + R(180, 238, 220, 10, C.con2) + [[214, 176, 40], [250, 150, 46], [204, 134, 34], [168, 154, 28], [280, 186, 34], [150, 112, 22]].map(p => O(p[0], p[1], p[2], '#e6dfd0', p[2] * .8, 'opacity=".9"')).join('') + man({ x: 112, sh: [14, -112], hip: [-4, -70], lh: [66, -52], rh: [56, -50], lf: [22, -2], rf: [-18, -2], face: 'sad', front: saw(70, -44) }) + G('translate(326 88)', O(0, 0, 58, '#fff') + L('M0 -36V-6M0 -6L-10 6M0 -6L10 6', C.ink, 6) + P('M-8 -18Q-34 -14 -36 18Q-36 34 -22 32Q-8 28 -8 14Z', '#e58a86') + P('M8 -18Q34 -14 36 18Q36 34 22 32Q8 28 8 14Z', '#e58a86') + [[-24, 6], [-18, 20], [-28, 20], [22, 4], [18, 18], [29, 20]].map(p => O(p[0], p[1], 4, C.ink)).join(''))),
    () => out(R(200, 214, 200, 34, C.con) + R(200, 238, 200, 10, C.con2) + L('M-6 268Q90 296 160 270Q206 250 204 208', C.water, 7) + man({ x: 130, sh: [14, -112], hip: [-4, -70], lh: [66, -52], rh: [56, -50], lf: [22, -2], rf: [-18, -2], mask: 1, goggle: 1, glove: '#0b7a4b', front: saw(70, -44) }) + sprays(250, 186) + sprays(256, 206) + G('translate(312 84)', O(0, 0, 54, '#fff') + P('M-30 -12Q0 -26 30 -12Q34 16 14 28Q0 34 -14 28Q-34 16 -30 -12Z', '#dfe6e9', `stroke="${C.ink}" stroke-width="4"`) + O(0, 8, 9, C.con3) + L('M-30 -8L-46 -18M30 -8L46 -18', C.ink, 4)) + tick(352, 44, 0)),
    () => out(trough(262, 248) + man({ x: 150, sk: 1, lh: [50, -86], rh: [-14, -72] }) + ask(184, 4))
  ];
  function saw(x, y) { return G(`translate(${x} ${y})`, O(20, 12, 21, '#aeb8bd') + O(20, 12, 6, C.ink) + P('M-14 -10H16Q26 -6 24 8L-6 12Z', C.vest) + L('M-12 -8Q-4 -22 10 -10', C.ink, 6)); }

  /* the crew on the first and the last screen */
  const FF = { bn:"'Baloo Bn'", hi:"'Baloo Hi'", ur:'Nastaliq', en:'Baloo' };
  const crew = say => out([[56, 1, 0], [152, 0, 1, '#fff'], [248, 2, 0], [344, 1, 1]].map((p, i) => man({ x: p[0], s: .9, sk: p[1], tash: p[2], hat: p[3], face: 'smile', flip: i > 1 ? 1 : 0, lh: i === 2 && !say ? [30, -168] : i % 2 ? [18, -72] : [20, -84], rh: i === 2 && !say ? [-22, -168] : [-10, -70], palm: i === 2 && !say ? 4 : 0, rd: i === 2 && !say ? -1 : null })).join('') +
    (say ? say.map((w, i) => { const x = 17 + i * 96, y = i % 2 ? 58 : 18; return R(x, y, 78, 36, '#fff', 12) + P(`M${x + 30} ${y + 34}h18l-9 14z`, '#fff') + `<text x="${x + 39}" y="${y + (w[0] === 'ur' ? 22 : 25)}" text-anchor="middle" font-family="${FF[w[0]]}" font-weight="700" font-size="${w[0] === 'ur' ? 16 : 20}" fill="${C.ink}">${w[1]}</text>`; }).join('') : ''));
  let nr = 0;
  const wrap = s => { const k = ++nr; return `<svg viewBox="0 0 400 300" aria-hidden="true" focusable="false">${(DEF + '<clipPath id="box"><rect width="400" height="300"/></clipPath><g clip-path="url(#box)">' + s + '</g>').replace(/id="(\w+)"/g, `id="$1_${k}"`).replace(/url\(#(\w+)\)/g, `url(#$1_${k})`)}</svg>`; };
  return { ids: Object.keys(S), n: id => S[id].length, svg: (id, i) => wrap(S[id][i]()), crew: say => wrap(crew(say)) };
})();
