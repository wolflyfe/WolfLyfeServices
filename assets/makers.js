/* WolfLyfe free printable makers. Same seed = same page. Runs in the browser and in Node. */
(function (root) {
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var f = function (n) { return (Math.round(n * 10) / 10).toString(); };
  // one shape pointing up from (0,-r) to (0,-r-h), w = widest allowed
  var SH = {
    petal: function (r, h, w) { return '<path d="M0 ' + f(-r) + 'C' + f(-w * .75) + ' ' + f(-r - h * .35) + ' ' + f(-w * .5) + ' ' + f(-r - h * .85) + ' 0 ' + f(-r - h) + 'C' + f(w * .5) + ' ' + f(-r - h * .85) + ' ' + f(w * .75) + ' ' + f(-r - h * .35) + ' 0 ' + f(-r) + 'Z"/>'; },
    round: function (r, h, w) { return '<path d="M' + f(-w * .3) + ' ' + f(-r) + 'C' + f(-w * .62) + ' ' + f(-r - h * .7) + ' ' + f(-w * .4) + ' ' + f(-r - h) + ' 0 ' + f(-r - h) + 'S' + f(w * .62) + ' ' + f(-r - h * .7) + ' ' + f(w * .3) + ' ' + f(-r) + 'Z"/>'; },
    leaf: function (r, h, w) { return SH.petal(r, h, w * .9) + '<path fill="none" d="M0 ' + f(-r - h * .12) + 'V' + f(-r - h * .78) + '"/>'; },
    twin: function (r, h, w) { return SH.petal(r, h, w) + SH.petal(r + h * .16, h * .58, w * .52); },
    twinround: function (r, h, w) { return SH.round(r, h, w) + SH.round(r, h * .62, w * .52); },
    spike: function (r, h, w) { return '<path d="M' + f(-w * .46) + ' ' + f(-r) + 'L0 ' + f(-r - h) + 'L' + f(w * .46) + ' ' + f(-r) + 'Z"/>'; },
    heart: function (r, h, w) { var k = Math.min(w * .5, h * .55), t = -r - h * .95; return '<path d="M0 ' + f(-r - h * .05) + 'C' + f(-k * 1.5) + ' ' + f(-r - h * .55) + ' ' + f(-k * .8) + ' ' + f(t - h * .02) + ' 0 ' + f(t + h * .28) + 'C' + f(k * .8) + ' ' + f(t - h * .02) + ' ' + f(k * 1.5) + ' ' + f(-r - h * .55) + ' 0 ' + f(-r - h * .05) + 'Z"/>'; },
    drop: function (r, h, w) { var c = Math.min(w * .42, h * .32); return '<path d="M0 ' + f(-r) + 'L' + f(-c * .96) + ' ' + f(-r - h + c * 1.3) + 'A' + f(c) + ' ' + f(c) + ' 0 1 1 ' + f(c * .96) + ' ' + f(-r - h + c * 1.3) + 'Z"/><circle cx="0" cy="' + f(-r - h + c) + '" r="' + f(c * .42) + '"/>'; },
    bead: function (r, h, w) { var c = Math.min(h, w) * .44; return '<circle cx="0" cy="' + f(-r - h / 2) + '" r="' + f(c) + '"/>'; },
    ringbead: function (r, h, w) { var c = Math.min(h, w) * .45; return '<circle cx="0" cy="' + f(-r - h / 2) + '" r="' + f(c) + '"/><circle cx="0" cy="' + f(-r - h / 2) + '" r="' + f(c * .5) + '"/>'; },
    diamond: function (r, h, w) { var m = -r - h / 2; return '<path d="M0 ' + f(-r - h * .04) + 'L' + f(-w * .4) + ' ' + f(m) + 'L0 ' + f(-r - h * .96) + 'L' + f(w * .4) + ' ' + f(m) + 'Z"/>'; },
    arch: function (r, h, w) { var o = '', k; for (k = 1; k > .3; k -= .33) o += '<path d="M' + f(-w * .47 * k) + ' ' + f(-r) + 'V' + f(-r - h * .45 * k) + 'A' + f(w * .47 * k) + ' ' + f(h * .5 * k) + ' 0 0 1 ' + f(w * .47 * k) + ' ' + f(-r - h * .45 * k) + 'V' + f(-r) + 'Z"/>'; return o; },
    lotus: function (r, h, w) { return SH.petal(r, h, w) + '<path d="M' + f(-w * .5) + ' ' + f(-r) + 'Q' + f(-w * .46) + ' ' + f(-r - h * .5) + ' 0 ' + f(-r - h * .62) + 'Q' + f(w * .46) + ' ' + f(-r - h * .5) + ' ' + f(w * .5) + ' ' + f(-r) + 'Q0 ' + f(-r - h * .3) + ' ' + f(-w * .5) + ' ' + f(-r) + 'Z"/>'; },
    moon: function (r, h, w) { var c = Math.min(w * .44, h * .42), y = -r - h * .5; return '<path d="M' + f(-c) + ' ' + f(y) + 'A' + f(c) + ' ' + f(c) + ' 0 1 0 ' + f(c) + ' ' + f(y) + 'A' + f(c * 1.12) + ' ' + f(c * .8) + ' 0 0 1 ' + f(-c) + ' ' + f(y) + 'Z"/><circle cx="0" cy="' + f(y - c * .55) + '" r="' + f(c * .32) + '"/>'; },
    tulip: function (r, h, w) { return '<path d="M0 ' + f(-r) + 'C' + f(-w * .7) + ' ' + f(-r - h * .2) + ' ' + f(-w * .5) + ' ' + f(-r - h * .7) + ' ' + f(-w * .42) + ' ' + f(-r - h) + 'L' + f(-w * .16) + ' ' + f(-r - h * .72) + 'L0 ' + f(-r - h) + 'L' + f(w * .16) + ' ' + f(-r - h * .72) + 'L' + f(w * .42) + ' ' + f(-r - h) + 'C' + f(w * .5) + ' ' + f(-r - h * .7) + ' ' + f(w * .7) + ' ' + f(-r - h * .2) + ' 0 ' + f(-r) + 'Z"/>'; }
  };
  var BIG = ['petal', 'round', 'leaf', 'twin', 'twinround', 'heart', 'drop', 'tulip', 'arch', 'lotus', 'moon'], SMALL = ['bead', 'ringbead', 'diamond', 'spike'], EDGE = ['petal', 'round', 'twinround', 'arch', 'lotus', 'leaf'];
  // level 1 easy .. 3 detailed. Returns inner SVG centred on 0,0 with radius 1000
  function mandala(seed, level) {
    var R = rng(seed * 7919 + level * 101), pick = function (a) { return a[Math.floor(R() * a.length)]; };
    var sym = pick(level === 1 ? [6, 8] : level === 2 ? [8, 10, 12] : [10, 12, 14, 16]), sw = [9, 6.5, 4.6][level - 1], rings = [4, 6, 8][level - 1];
    var hs = [], tot = 0, i, prevSmall = true; for (i = 0; i < rings; i++) { var small = i < rings - 1 && !prevSmall && R() < .72; prevSmall = small; var x = small ? .42 + R() * .22 : .95 + R() * .85; hs.push([x, small]); tot += x; }
    var core = 150, scale = (990 - core) / tot, r = core, L = [], used = {};
    for (i = 0; i < rings; i++) {
      var h = hs[i][0] * scale, sm = hs[i][1], set = i === rings - 1 ? EDGE : sm ? SMALL : BIG, kind, tries = 0; do { kind = pick(set); } while (used[kind] && ++tries < 12); used[kind] = 1;
      var want = 2 * Math.PI * (r + h * .4) / (h * (sm ? 1.05 : .62 + R() * .3)), n = sym * Math.max(1, Math.round(want / sym));
      var w = 2 * Math.PI * (r + (sm ? h * .5 : h * .28)) / n * (sm ? .96 : .98); if (!sm) w = Math.min(w, h * 1.25);
      L.push({ r: r, h: h, n: n, w: w, kind: kind, off: (i % 2) ? .5 : 0, small: sm, edge: i === rings - 1 }); r += h;
    }
    var s = '<g fill="#fff" stroke="#000" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round">';
    for (i = L.length - 1; i >= 0; i--) {
      var q = L[i], a = 360 / q.n, j;
      if (!q.edge) s += '<circle r="' + f(q.r + q.h) + '"/>';
      if (!q.small && (level > 1 || q.edge)) { for (j = 0; j < q.n; j++) s += '<g transform="rotate(' + f((j + q.off + .5) * a) + ')">' + SH[q.edge ? 'round' : 'petal'](q.r, q.h * .8, q.w * .85) + '</g>'; }
      for (j = 0; j < q.n; j++) s += '<g transform="rotate(' + f((j + q.off) * a) + ')">' + SH[q.kind](q.r, q.h * .97, q.w) + '</g>';
    }
    s += '<circle r="' + core + '"/>';
    var c = sym > 10 ? sym / 2 : sym, k; for (k = 0; k < c; k++) s += '<g transform="rotate(' + f(k * 360 / c) + ')">' + SH.petal(38, 100, 2 * Math.PI * 66 / c) + '</g>';
    return s + '<circle r="38"/></g>';
  }
  // maze: depth-first carve, one path between any two cells. Returns {w,h,open:[bits], path}
  function maze(seed, w, h) {
    var R = rng(seed * 104729 + w * 31 + h), D = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]], o = new Array(w * h).fill(0), seen = new Array(w * h).fill(false), st = [0], from = {}; seen[0] = true;
    while (st.length) { var c = st[st.length - 1], x = c % w, y = Math.floor(c / w), opt = D.filter(function (d) { var X = x + d[0], Y = y + d[1]; return X >= 0 && Y >= 0 && X < w && Y < h && !seen[Y * w + X]; });
      if (!opt.length) { st.pop(); continue; } var d = opt[Math.floor(R() * opt.length)], n = (y + d[1]) * w + x + d[0]; o[c] |= d[2]; o[n] |= d[3]; seen[n] = true; from[n] = c; st.push(n); }
    var p = [w * h - 1]; while (p[0] !== 0) p.unshift(from[p[0]]); return { w: w, h: h, open: o, path: p };
  }
  function mazeSVG(m, W, solved) {
    var c = W / m.w, H = c * m.h, s = '', x, y, t = Math.max(W < 330 ? .8 : 3, c * (W < 330 ? .13 : .09)), b;
    for (y = 0; y < m.h; y++) for (x = 0; x < m.w; x++) { b = m.open[y * m.w + x];
      if (!(b & 1) && !(x === 0 && y === 0)) s += 'M' + f(x * c) + ' ' + f(y * c) + 'h' + f(c); if (!(b & 8)) s += 'M' + f(x * c) + ' ' + f(y * c) + 'v' + f(c);
      if (y === m.h - 1 && x !== m.w - 1) s += 'M' + f(x * c) + ' ' + f(H) + 'h' + f(c); if (x === m.w - 1) s += 'M' + f(W) + ' ' + f(y * c) + 'v' + f(c); }
    var out = '<path d="' + s + '" fill="none" stroke="#000" stroke-width="' + f(t) + '" stroke-linecap="round"/>';
    if (solved) out += '<path d="M' + f(c / 2) + ' 0L' + m.path.map(function (i) { return f((i % m.w + .5) * c) + ' ' + f((Math.floor(i / m.w) + .5) * c); }).join('L') + 'V' + f(H) + '" fill="none" stroke="#C41E3A" stroke-width="' + f(c * .22) + '" stroke-linejoin="round" stroke-linecap="round"/>';
    return { svg: out, H: H };
  }
  // a mandala of hearts inside a big heart outline. Same units as mandala (radius 1000)
  function heart(seed, level) {
    var sw = [10, 7.5, 5.4][level - 1], b = 'M0 -520C-150 -900 -640 -960 -860 -650C-1080 -310 -820 90 -520 390C-330 580 -120 760 0 920C120 760 330 580 520 390C820 90 1080 -310 860 -650C640 -960 150 -900 0 -520Z', id = 'h' + seed + level;
    var bb = function (k, c) { return '<path fill="' + (c || '#fff') + '" transform="translate(0 ' + f(-60 * (1 - k)) + ') scale(' + k + ')" stroke-width="' + f(sw * 1.5 / k) + '" d="' + b + '"/>'; };
    var R = rng(seed * 31 + 7), n = [26, 34, 44][level - 1], out = '', i, th;
    // hearts riding the outline: sample the bezier outline
    var seg = [[0, -520, -150, -900, -640, -960, -860, -650], [-860, -650, -1080, -310, -820, 90, -520, 390], [-520, 390, -330, 580, -120, 760, 0, 920]], pts = [], len = 0, prev = null;
    seg.forEach(function (q) { for (var t = 0; t <= 1.0001; t += .01) { var u = 1 - t, x = u * u * u * q[0] + 3 * u * u * t * q[2] + 3 * u * t * t * q[4] + t * t * t * q[6], y = u * u * u * q[1] + 3 * u * u * t * q[3] + 3 * u * t * t * q[5] + t * t * t * q[7]; if (prev) len += Math.hypot(x - prev[0], y - prev[1]); prev = [x, y]; pts.push([x, y, len]); } });
    for (i = 1; i < n / 2; i++) { th = len * i / (n / 2); var p = pts.filter(function (z) { return z[2] >= th; })[0]; [1, -1].forEach(function (m) { out += '<g transform="translate(' + f(p[0] * m * .915) + ' ' + f((p[1] + 60) * .915 - 60 + 5) + ')">' + (i % 2 ? SH.heart(-52, 104 * 26 / n * 1.25, 110 * 26 / n * 1.25) : '<circle r="' + f(30 * 26 / n * 1.2) + '"/>') + '</g>'; }); }
    return '<g fill="#fff" stroke="#000" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"><defs><clipPath id="' + id + '"><path transform="translate(0 -9) scale(.83)" d="' + b + '"/></clipPath></defs>' + bb(1) + out + bb(.83) + '</g><g clip-path="url(#' + id + ')"><g transform="translate(0 -130) scale(.98)">' + mandala(seed, level) + '</g></g><g fill="none" stroke="#000">' + bb(.83, 'none') + '</g>';
  }
  function corners(W, H, sw) {
    var o = '<g fill="#fff" stroke="#000" stroke-width="' + sw + '" stroke-linejoin="round">', P = [[0, 0, 135], [W, 0, 225], [W, H, 315], [0, H, 45]];
    P.forEach(function (p) { o += '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')">'; [-36, 36, -18, 18, 0].forEach(function (a, k) { o += '<g transform="rotate(' + a + ')">' + SH.lotus(40, k > 3 ? 330 : k > 1 ? 280 : 220, 120) + '</g>'; }); o += '</g>'; }); return o + '</g>'; }
  var api = { corners: corners, heart: heart, mandala: mandala, maze: maze, mazeSVG: mazeSVG }; if (typeof module !== 'undefined') module.exports = api; else root.Makers = api;
})(this);
