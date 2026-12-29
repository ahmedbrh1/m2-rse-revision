/* Isometric drawing kit on a 2D canvas. Used by the module pages and by the video studio.
   Axes: x runs to the lower right, y to the lower left, z goes up. One unit = U pixels.
     const k = new ISO.Kit(ctx, 72, ISO.worlds.cloud);
     ISO.model.laptop(k, { screen: "web" });
   Colours can be written "#rrggbb" or as a name of the world: body, metal, dark, slab, gap, accent, second. */
window.ISO = (() => {
  "use strict";
  const C = Math.cos(Math.PI / 6), TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const out = t => 1 - Math.pow(1 - t, 3);
  const back = t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
  const random = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

  /* --- colour --- */
  const WHITE = [255, 255, 255], known = {};
  const rgb = c => Array.isArray(c) ? c : known[c] || (known[c] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)));
  const mix = (a, b, t) => { a = rgb(a); b = rgb(b); return [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t); };
  const css = (c, a = 1) => { c = rgb(c); return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; };
  const lum = c => { c = rgb(c); return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; };

  /* --- flat shapes --- */
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); };
  const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  const rect = (x, y, w, d, r = 0, n = 5) => {
    if (r < .012) return [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
    const p = [], arc = (cx, cy, a) => { for (let i = 0; i <= n; i++) { const t = a + i / n * Math.PI / 2; p.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]); } };
    arc(x + w - r, y + d - r, 0); arc(x + r, y + d - r, Math.PI / 2); arc(x + r, y + r, Math.PI); arc(x + w - r, y + r, Math.PI * 1.5);
    return p;
  };
  const ring = (x, y, r, n = 44, a = 0) => Array.from({ length: n }, (_, i) => [x + Math.cos(a + i / n * TAU) * r, y + Math.sin(a + i / n * TAU) * r]);
  const cog = (r, teeth, a) => {
    const p = [], s = TAU / teeth;
    for (let i = 0; i < teeth; i++) for (const [q, m] of [[0, .78], [.16, .78], [.26, 1], [.58, 1], [.68, .78]]) p.push([Math.cos(a + (i + q) * s) * r * m, Math.sin(a + (i + q) * s) * r * m]);
    return p;
  };
  const canvas = (w, h) => { const v = document.createElement("canvas"); v.width = Math.max(1, Math.ceil(w)); v.height = Math.max(1, Math.ceil(h)); return v; };
  const soft = {}, mats = {};

  class Kit {
    constructor(ctx, U = 72, world = worlds.plain) { this.c = ctx; this.U = U; this.w = world; this.accent = world.accent; this.o = [0, 0, 0]; this.a = 0; this.t = 0; this.grey = 0; }
    col(c) { return Array.isArray(c) ? c : rgb(this.w[c] || c); }
    css(c, a) { return css(this.col(c), a); }
    tone(n) { return this.w[n] || this.accent; }
    /* Three tones of one colour: top, left and right face. "grey" fades something that is switched off. */
    m(c) {
      const key = this.w.name + c + this.grey;
      if (mats[key]) return mats[key];
      let b = this.col(c); if (this.grey) { const v = 46 + lum(b) * 110; b = mix(b, [v, v, v + 10], this.grey); }
      const k = lum(b), S = this.w.shade, dim = f => b.map(v => v * f);
      return mats[key] = { t: mix(b, WHITE, k > .8 ? .7 : this.w.sheen || .2), l: mix(dim(.955), S, .06), r: mix(dim(k > .5 ? .78 : .66), S, .16), k };
    }
    turn(x, y) { if (!this.a) return [x, y]; const s = Math.sin(this.a), q = Math.cos(this.a); return [x * q - y * s, x * s + y * q]; }
    P(x, y, z = 0) { const p = this.turn(x, y), o = this.o, U = this.U; x = p[0] + o[0]; y = p[1] + o[1]; return [(x - y) * C * U, ((x + y) / 2 - z - o[2]) * U]; }
    V(v) { const p = this.turn(v[0], v[1]), U = this.U; return [(p[0] - p[1]) * C * U, ((p[0] + p[1]) / 2 - (v[2] || 0)) * U]; }
    /* draw something with another origin, turned by a */
    at(x, y, z, fn, a = 0) { const o = this.o, was = this.a, p = this.turn(x, y); this.o = [o[0] + p[0], o[1] + p[1], o[2] + z]; this.a = was + a; fn(this); this.o = o; this.a = was; }
    alpha(a, fn) { const c = this.c, was = c.globalAlpha; if (a <= .004) return; c.globalAlpha = was * Math.min(1, a); fn(); c.globalAlpha = was; }
    trace(ps, open) { const c = this.c; c.beginPath(); ps.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (!open) c.closePath(); }
    quad(ps, col, edge = true) { const c = this.c; this.trace(ps.map(p => this.P(...p))); c.fillStyle = col; c.fill(); if (edge) { c.strokeStyle = col; c.lineWidth = .8; c.stroke(); } }
    line(ps, col, w = 3, dash, shift = 0) { const c = this.c; this.trace(ps.map(p => this.P(...p)), 1); c.strokeStyle = col; c.lineWidth = w * this.U / 72; c.lineCap = c.lineJoin = "round"; c.setLineDash(dash || []); c.lineDashOffset = shift; c.stroke(); c.setLineDash([]); }
    /* glowing line on the floor */
    beam(ps, col, w = 4, a = 1) { col = this.col(col); for (const [q, b] of [[5.5, .13], [2.6, .3], [1, .95]]) this.line(ps, css(q === 1 ? mix(col, WHITE, .35) : col, b * a), w * q); }

    /* A solid with vertical sides. pts: outline on the floor. */
    prism(pts, z0, z1, col, o = {}) {
      const c = this.c, U = this.U, m = this.m(col), q = pts.map(p => this.turn(p[0], p[1])), n = q.length, sides = [], [ec, ea] = this.w.edge;
      let area = 0;
      for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
      const s = Math.sign(area), ox = this.o[0], oy = this.o[1], oz = this.o[2];
      const S = (p, z) => { const x = p[0] + ox, y = p[1] + oy; return [(x - y) * C * U, ((x + y) / 2 - z - oz) * U]; };
      for (let i = 0; i < n; i++) {
        const a = q[i], b = q[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
        if (len < 1e-5) continue;
        const nx = s * dy / len, ny = -s * dx / len;
        if (nx + ny > .004) sides.push([a, b, nx, ny, a[0] + a[1] + b[0] + b[1]]);
      }
      if (o.sort) sides.sort((a, b) => a[4] - b[4]);
      for (const [a, b, nx, ny] of sides) {
        let f = mix(m.r, m.l, nx < 0 ? 1 : ny < 0 ? 0 : ny / (nx + ny));
        if (nx < 0) f = mix(f, m.t, .3 * -nx);
        const A = S(a, z1), B = S(b, z1), D = S(b, z0), E = S(a, z0);
        let fill = css(f);
        if ((z1 - z0) * U > 14) { const g = c.createLinearGradient(0, Math.min(A[1], B[1]), 0, Math.max(D[1], E[1])); g.addColorStop(0, css(mix(f, WHITE, .06))); g.addColorStop(1, css(mix(f, this.w.shade, .22))); fill = g; }
        this.trace([A, B, D, E]); c.fillStyle = fill; c.fill(); c.strokeStyle = fill; c.lineWidth = .9; c.stroke();
      }
      const e = o.edge == null ? ea : o.edge, lw = U / 72;
      if (this.w.neon && e > .1) {                                                                   // glowing corner lines
        c.beginPath();
        sides.forEach(([a, b, nx, ny], i) => { const A = S(a, z0), B = S(b, z0); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); const p = sides[(i + 1) % sides.length]; if (p !== sides[i] && nx * p[2] + ny * p[3] < .75) for (const v of [a, b]) if (v === p[0] || v === p[1]) { const T = S(v, z1), F = S(v, z0); c.moveTo(T[0], T[1]); c.lineTo(F[0], F[1]); } });
        c.strokeStyle = this.css(ec, e * .55); c.lineWidth = 1.5 * lw; c.stroke();
      }
      if (o.open) return;
      const top = q.map(p => S(p, z1)); let y0 = 1e9, y1 = -1e9; for (const p of top) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
      const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, css(mix(m.t, WHITE, .22))); g.addColorStop(1, css(m.t));
      this.trace(top); c.fillStyle = o.top || g; c.fill();
      if (this.w.neon) { c.strokeStyle = this.css(ec, e); c.lineWidth = 2 * lw; c.lineJoin = "round"; c.stroke(); }
      else if (e > .02) { c.beginPath(); for (const [a, b] of sides) { const A = S(a, z1), B = S(b, z1); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); } c.strokeStyle = this.css(ec, e); c.lineWidth = 1.7 * lw; c.lineCap = "round"; c.stroke(); }
    }
    box(x, y, z, w, d, h, col, r = .08, o) { this.prism(rect(x, y, w, d, r * this.w.round), z, z + h, col, o); }
    tube(x, y, z, r, h, col, o) { this.prism(ring(x, y, r), z, z + h, col, o); }

    /* Flat drawing on a plane: 100 drawing units = 1 unit of the scene. */
    face(o, u, v, fn) { const c = this.c, p = this.P(...o), a = this.V(u), b = this.V(v); c.save(); c.transform(a[0] / 100, a[1] / 100, b[0] / 100, b[1] / 100, p[0], p[1]); fn(c); c.restore(); }
    seen(nx, ny) { const p = this.turn(nx, ny); return p[0] + p[1] > .01; }
    top(x, y, z, fn) { this.face([x, y, z], [1, 0, 0], [0, 1, 0], fn); }
    left(x, y, z, fn) { if (this.seen(0, 1)) this.face([x, y, z], [1, 0, 0], [0, 0, -1], fn); }      // face that looks to +y, origin at its upper left corner
    right(x, y, z, fn) { if (this.seen(1, 0)) this.face([x, y, z], [0, -1, 0], [0, 0, -1], fn); }    // face that looks to +x, origin at its upper left corner

    /* Soft shadow of an outline, kept as a small picture so that it is blurred only once. */
    shadow(pts, blur = .3, alpha = .3, dx = .3, dy = .1) {
      const U = this.U, key = [U, blur, this.a.toFixed(2), ...pts.slice(0, 8).flat().map(v => v.toFixed(2)), pts.length].join();
      let s = soft[key];
      if (!s) {
        const q = pts.map(p => { const r = this.turn(p[0], p[1]); return [(r[0] - r[1]) * C * U, (r[0] + r[1]) / 2 * U]; });
        const xs = q.map(p => p[0]), ys = q.map(p => p[1]), pad = blur * U * 2.4, x = Math.min(...xs) - pad, y = Math.min(...ys) - pad;
        const v = canvas(Math.max(...xs) + pad - x, Math.max(...ys) + pad - y), g = v.getContext("2d");
        g.shadowColor = "#04030f"; g.shadowBlur = blur * U * 1.6; g.shadowOffsetX = 9000; g.fillStyle = "#000";
        g.beginPath(); q.forEach((p, i) => i ? g.lineTo(p[0] - x - 9000, p[1] - y) : g.moveTo(p[0] - x - 9000, p[1] - y)); g.closePath(); g.fill();
        s = soft[key] = { v, x, y };
      }
      const c = this.c, o = this.o, X = o[0] + dx, Y = o[1] + dy;
      this.alpha(alpha * this.w.shadow, () => c.drawImage(s.v, (X - Y) * C * U + s.x, ((X + Y) / 2 - o[2]) * U + s.y));
    }
    glow(x, y, z, r, col, a = .5, flat = .58) { const c = this.c, p = this.P(x, y, z), R = r * this.U; col = this.col(col); const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, css(col, a)); g.addColorStop(.5, css(col, a * .35)); g.addColorStop(1, css(col, 0)); c.save(); c.translate(p[0], p[1]); c.scale(1, flat); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(-R, -R, R * 2, R * 2); c.restore(); }
    ball(x, y, z, r, col) { const c = this.c, p = this.P(x, y, z), R = r * this.U, m = this.m(col); const g = c.createRadialGradient(p[0] - R * .35, p[1] - R * .45, R * .1, p[0], p[1], R * 1.05); g.addColorStop(0, css(mix(m.t, WHITE, .45))); g.addColorStop(.55, css(m.l)); g.addColorStop(1, css(m.r)); dot(c, p[0], p[1], R, g); if (this.w.neon) { c.strokeStyle = this.css(...this.w.edge); c.lineWidth = 1.6; c.stroke(); } }
    /* circle or arc lying on the floor */
    arc(r, col, w = 2, a0 = 0, a1 = TAU, z = 0, dash) { const c = this.c, p = this.P(0, 0, z), R = r * this.U * 1.2247; c.save(); c.translate(p[0], p[1]); c.scale(1, .5774); c.beginPath(); c.arc(0, 0, R, a0, a1); c.restore(); c.strokeStyle = col; c.lineWidth = w * this.U / 72; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]); }

    /* Convex solid from faces [[p, p, p, ...], ...], corners in order seen from outside. Any tilt. */
    solid(faces, col) {
      const m = this.m(col);
      for (const f of faces) {
        const q = f.map(p => this.P(...p)); let a = 0;
        for (let i = 0; i < q.length; i++) { const p = q[i], r = q[(i + 1) % q.length]; a += p[0] * r[1] - r[0] * p[1]; }
        if (a <= 0) continue;                                                                          // looks away from us
        const [p0, p1, p2] = f, u = [0, 1, 2].map(i => p1[i] - p0[i]), v = [0, 1, 2].map(i => p2[i] - p0[i]);
        let nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const len = Math.hypot(...nn) || 1, t = this.turn(nn[0] / len, nn[1] / len), wz = (nn[2] / len) ** 2, wy = t[1] ** 2, wx = t[0] ** 2, w = wx + wy + wz;
        const fill = css([0, 1, 2].map(i => (m.t[i] * wz + m.l[i] * wy + m.r[i] * wx) / w)), c = this.c;
        this.trace(q); c.fillStyle = fill; c.fill(); c.strokeStyle = this.w.neon ? this.css(this.w.edge[0], this.w.edge[1] * .8) : fill; c.lineWidth = this.w.neon ? 1.6 : .8; c.stroke();
      }
    }
    /* Leaning plate with a screen: (x, y, z) is its lower left corner, it leans back by "lean". */
    lid(x, y, z, w, h, lean, col, draw, th = .07) {
      const a = [x, y, z], b = [x + w, y, z], d = [x + w, y - lean, z + h], e = [x, y - lean, z + h], B = p => [p[0], p[1] - th, p[2]];
      this.solid([[a, e, d, b], [B(b), B(d), B(e), B(a)], [e, B(e), B(d), d], [b, d, B(d), B(b)], [a, B(a), B(e), e]], col);
      if (this.seen(0, 1)) this.face(e, [1, 0, 0], [0, lean / h, -1], c => { c.save(); rr(c, 6, 6, w * 100 - 12, h * 100 - 12, 4); c.clip(); c.translate(6, 6); draw(c, w * 100 - 12, h * 100 - 12); c.restore(); });
      else this.face([d[0], d[1] - th, d[2]], [-1, 0, 0], [0, lean / h, -1], c => { c.globalAlpha *= .3; rr(c, w * 50 - 10, h * 50 - 10, 20, 20, 5); c.fillStyle = "#fff"; c.fill(); });
    }
    /* Light rising from the floor. */
    light(w, h, col, a = .5, taper = 1) {
      const s = w / 2, u = s * taper, c = this.c; c.save(); c.globalCompositeOperation = "lighter";
      for (const [p, q, f] of [[[-1, 1], [1, 1], 1], [[1, 1], [1, -1], .7]]) {
        const A = this.P(p[0] * s, p[1] * s, 0), B = this.P(q[0] * s, q[1] * s, 0), D = this.P(q[0] * u, q[1] * u, h), E = this.P(p[0] * u, p[1] * u, h), g = c.createLinearGradient(0, Math.max(A[1], B[1]), 0, Math.min(D[1], E[1]));
        g.addColorStop(0, this.css(col, a * f)); g.addColorStop(1, this.css(col, 0)); this.trace([A, B, D, E]); c.fillStyle = g; c.fill();
      }
      c.restore();
    }
    /* What an object stands on. on: 0 to 1, how active it is; tone: colour of its state. */
    platform(w = 3.1, tone = null, on = 0) { const col = tone || this.w.active || "accent"; if (on > .01) this.glow(0, 0, 0, w * 1.2, col, .5 * on); this.w.base(this, w, col, on, !!tone); }
  }

  /* --- icons, in a box of 100 x 100. f: filled, s: stroked, k: cut out, ks: cut out stroke --- */
  const I = {
    mail: { f: "M14 24h72a7 7 0 0 1 7 7v40a7 7 0 0 1-7 7H14a7 7 0 0 1-7-7V31a7 7 0 0 1 7-7z", ks: "M12 31l38 28 38-28" },
    lock: { s: "M31 48V34a19 19 0 0 1 38 0v14", f: "M22 45h56a6 6 0 0 1 6 6v35a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V51a6 6 0 0 1 6-6z", k: "M50 57a7 7 0 0 1 4 13v10h-8V70a7 7 0 0 1 4-13z" },
    unlock: { s: "M31 48V30a19 19 0 0 1 37-6", f: "M22 45h56a6 6 0 0 1 6 6v35a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V51a6 6 0 0 1 6-6z", k: "M50 57a7 7 0 0 1 4 13v10h-8V70a7 7 0 0 1 4-13z" },
    key: { f: "M30 28a22 22 0 1 0 20 31h6l7 7 7-7 7 7 7-7h6l6-9-6-9H50A22 22 0 0 0 30 28z", k: "M24 43a7 7 0 1 1 0 14 7 7 0 0 1 0-14z" },
    shield: { f: "M50 7l37 12v27c0 24-16 39-37 47-21-8-37-23-37-47V19z", ks: "M33 49l13 14 22-27" },
    guard: { f: "M50 7l37 12v27c0 24-16 39-37 47-21-8-37-23-37-47V19z", k: "M35 47h30v23H35z", ks: "M41 48v-7a9 9 0 0 1 18 0v7" },
    bug: { f: "M50 40c14 0 21 12 21 26S62 92 50 92 29 80 29 66s7-26 21-26zM50 18a13 13 0 0 1 12 17H38a13 13 0 0 1 12-17z", s: "M30 52L13 42M28 66H8M31 80L15 91M70 52l17-10M72 66h20M69 80l16 11M43 19l-8-11M57 19l8-11", ks: "M50 44v44", w: 6 },
    user: { f: "M50 12a18 18 0 1 1 0 36 18 18 0 0 1 0-36zM14 90c0-23 15-35 36-35s36 12 36 35z" },
    search: { s: "M43 17a26 26 0 1 1 0 52 26 26 0 0 1 0-52zM63 63l24 24", w: 10 },
    cloud: { f: "M29 80a22 22 0 0 1-3-44 28 28 0 0 1 53-5 24 24 0 0 1 1 49z" },
    wifi: { s: "M12 41a55 55 0 0 1 76 0M27 57a34 34 0 0 1 46 0", f: "M50 67a9 9 0 1 1 0 18 9 9 0 0 1 0-18z", w: 9 },
    clock: { s: "M50 13a37 37 0 1 1 0 74 37 37 0 0 1 0-74zM50 29v23l16 10", w: 8 },
    eye: { s: "M7 50c12-20 26-29 43-29s31 9 43 29c-12 20-26 29-43 29S19 70 7 50z", f: "M50 37a13 13 0 1 1 0 26 13 13 0 0 1 0-26z", w: 7 },
    cookie: { f: "M50 10a40 40 0 1 0 40 42c-9 2-14-3-14-10-9 1-15-5-13-13-8-1-13-8-13-19z", k: "M36 36a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM56 52a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM35 61a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" },
    file: { f: "M24 7h36l20 20v66H24z", ks: "M36 46h32M36 60h32M36 74h20", w: 6 },
    code: { s: "M33 29L13 50l20 21M67 29l20 21-20 21M57 21L43 79", w: 8 },
    data: { f: "M50 10c20 0 34 6 34 14v52c0 8-14 14-34 14S16 84 16 76V24c0-8 14-14 34-14z", ks: "M16 30c0 8 14 13 34 13s34-5 34-13M16 53c0 8 14 13 34 13s34-5 34-13", w: 5 },
    check: { s: "M17 53l23 24 43-52", w: 14 }, cross: { s: "M24 24l52 52M76 24L24 76", w: 14 },
    warn: { f: "M50 9l45 80H5z", k: "M44 36h12l-3 28h-6zM50 70a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" },
    play: { f: "M28 13l56 37-56 37z" }, music: { f: "M36 20l46-9v56a12 12 0 1 1-9-12V32l-28 6v40a12 12 0 1 1-9-12z" },
    camera: { f: "M12 28h17l7-11h28l7 11h17a5 5 0 0 1 5 5v45a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V33a5 5 0 0 1 5-5z", k: "M50 37a17 17 0 1 1 0 34 17 17 0 0 1 0-34z" },
    phone: { f: "M31 6h38a7 7 0 0 1 7 7v74a7 7 0 0 1-7 7H31a7 7 0 0 1-7-7V13a7 7 0 0 1 7-7z", k: "M32 17h36v57H32z" },
    call: { f: "M25 10l16 4 4 20-11 8c5 11 13 19 24 24l8-11 20 4 4 16c1 6-4 12-10 12C46 85 15 54 13 20c0-6 6-11 12-10z" },
    down: { s: "M50 11v46M29 40l21 21 21-21M16 73v14h68V73", w: 10 }, up: { s: "M50 61V15M29 34l21-21 21 21M16 73v14h68V73", w: 10 },
    loop: { s: "M82 44a34 34 0 0 0-62-12M18 56a34 34 0 0 0 62 12M20 13v20h20M80 87V67H60", w: 9 },
    chart: { f: "M10 56h18v32H10zM41 34h18v54H41zM72 12h18v76H72z" },
    quote: { f: "M10 74V50C10 32 20 20 38 16l5 11c-10 3-14 9-14 17h14v30zM54 74V50c0-18 10-30 28-34l5 11c-10 3-14 9-14 17h14v30z" },
    layers: { f: "M50 8l42 22-42 22L8 30z", s: "M10 50l40 21 40-21M10 69l40 21 40-21", w: 7 },
    route: { s: "M50 10v80M10 50h80M38 22l12-12 12 12M38 78l12 12 12-12M22 38L10 50l12 12M78 38l12 12-12 12", w: 7 },
    globe: { s: "M50 12a38 38 0 1 1 0 76 38 38 0 0 1 0-76zM12 50h76M50 12c-22 22-22 54 0 76M50 12c22 22 22 54 0 76", w: 6 },
    link: { s: "M42 58a17 17 0 0 0 24 0l14-14a17 17 0 0 0-24-24l-7 7M58 42a17 17 0 0 0-24 0L20 56a17 17 0 0 0 24 24l7-7", w: 9 },
    flame: { f: "M53 6c4 16 25 26 25 51a28 28 0 0 1-56 0c0-13 7-20 13-29 2 8 5 11 9 12 5-9 2-22 9-34z", k: "M51 52c3 9 11 11 11 21a12 12 0 0 1-24 0c0-9 9-11 13-21z" },
    book: { f: "M8 17c16-4 30-2 42 6 12-8 26-10 42-6v64c-16-4-30-2-42 6-12-8-26-10-42-6z", ks: "M50 25v56", w: 5 },
    pin: { f: "M50 6c19 0 31 13 31 31 0 21-31 57-31 57S19 58 19 37C19 19 31 6 50 6z", k: "M50 25a12 12 0 1 1 0 24 12 12 0 0 1 0-24z" },
    bell: { f: "M50 8c18 0 27 13 27 30 0 22 9 27 9 36H14c0-9 9-14 9-36C23 21 32 8 50 8zM38 80h24a12 12 0 0 1-24 0z" },
    cart: { s: "M6 16h13l12 46h44l11-33H24", f: "M37 72a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM69 72a9 9 0 1 1 0 18 9 9 0 0 1 0-18z", w: 8 },
    trash: { f: "M22 32h56l-6 60H28zM16 18h22l4-8h16l4 8h22v8H16z", ks: "M40 44v36M60 44v36", w: 5 },
    fork: { s: "M50 90V54M50 54C50 38 22 42 22 22M50 54c0-16 28-12 28-32", f: "M22 8a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM78 8a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM50 76a11 11 0 1 1 0 22 11 11 0 0 1 0-22z", w: 8 },
    bolt: { f: "M58 5L20 56h25l-6 39 41-54H54z" },
    robot: { f: "M20 34h60a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8z", k: "M34 50a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM66 50a7 7 0 1 1 0 14 7 7 0 0 1 0-14z", s: "M50 34V16M38 14h24", w: 7 },
    award: { f: "M50 5l9 7 11-2 5 10 11 4-1 12 7 9-7 9 1 12-11 4-5 10-11-2-9 7-9-7-11 2-5-10-11-4 1-12-7-9 7-9-1-12 11-4 5-10 11 2zM32 78l-8 19 13-3 8 6 6-15zM68 78l8 19-13-3-8 6-6-15z", ks: "M35 46l11 12 20-24", w: 8 },
    flag: { f: "M22 8h9v84h-9zM31 13c17-9 27 8 49 0v36c-22 8-32-9-49 0z" },
    target: { s: "M50 10a40 40 0 1 1 0 80 40 40 0 0 1 0-80zM50 29a21 21 0 1 1 0 42 21 21 0 0 1 0-42z", f: "M50 42a8 8 0 1 1 0 16 8 8 0 0 1 0-16z", w: 8 },
    idea: { f: "M50 7a31 31 0 0 1 18 56c-4 3-5 6-5 9H37c0-3-1-6-5-9A31 31 0 0 1 50 7zM37 76h26v7H37zM41 87h18l-4 7H45z", ks: "M41 40l9 9 9-9M50 49v20", w: 5 },
    people: { f: "M35 18a14 14 0 1 1 0 28 14 14 0 0 1 0-28zM69 23a11 11 0 1 1 0 22 11 11 0 0 1 0-22zM7 84c0-21 11-32 28-32s28 11 28 32zM68 84c0-13-3-22-9-29 3-2 6-3 10-3 15 0 25 10 25 32z" },
    store: { f: "M14 12h72l9 25c0 7-5 11-11 11s-11-4-11-10c0 6-5 10-11 10S50 44 50 38c0 6-6 10-12 10s-11-4-11-10c0 6-5 10-11 10S5 44 5 37zM13 54h74v36H13z", k: "M23 62h20v28H23zM53 62h25v14H53z" },
    calendar: { f: "M12 17h76a6 6 0 0 1 6 6v63a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V23a6 6 0 0 1 6-6zM25 6h11v18H25zM64 6h11v18H64z", ks: "M6 39h88M29 39v52M52 39v52M75 39v52M6 65h88", w: 5 },
    hat: { f: "M13 64a37 37 0 0 1 27-36v22h7V22h8v28h7V28a37 37 0 0 1 25 36zM5 69h90v11H5z" },
    list: { f: "M24 12h52a6 6 0 0 1 6 6v68a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6zM38 5h24v12H38z", ks: "M29 36l5 6 9-11M51 38h20M29 56l5 6 9-11M51 58h20M29 76l5 6 9-11M51 78h20", w: 5 }
  };
  const paths = {}, p2 = d => paths[d] || (paths[d] = new Path2D(d));
  const FONT = "Archivo, 'Segoe UI', sans-serif";
  /* icon(c, "mail", x, y, size, colour, background). A name that is not in the list is written as text. */
  const icon = (c, name, x, y, s, fg, bg = "#ffffff") => {
    c.save(); c.translate(x, y); c.scale(s / 100, s / 100); c.translate(-50, -50); c.lineCap = c.lineJoin = "round";
    if (name === "gear") { c.beginPath(); cog(44, 8, .1).forEach((q, i) => i ? c.lineTo(50 + q[0], 50 + q[1]) : c.moveTo(50 + q[0], 50 + q[1])); c.closePath(); c.fillStyle = fg; c.fill(); dot(c, 50, 50, 14, bg); }
    else if (I[name]) {
      const i = I[name];
      if (i.f) { c.fillStyle = fg; c.fill(p2(i.f)); }
      if (i.s) { c.strokeStyle = fg; c.lineWidth = i.w || 9; c.stroke(p2(i.s)); }
      if (i.k) { c.fillStyle = bg; c.fill(p2(i.k)); }
      if (i.ks) { c.strokeStyle = bg; c.lineWidth = i.w || 7; c.stroke(p2(i.ks)); }
    } else if (name) { const t = String(name), n = t.length; c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 expanded ${n < 2 ? 84 : n < 3 ? 60 : n < 4 ? 44 : n < 5 ? 34 : 160 / n}px ${FONT}`; c.fillText(t, 50, 54); }
    c.restore();
  };

  /* --- what a screen shows, drawn in a box of w x h. kind: web, app, code, term, login, chart, bug, off, icon:name --- */
  const screen = (c, w, h, kind, k, o = {}) => {
    const W = k.w, A = k.accent, bg = (a, b) => { const g = c.createLinearGradient(0, 0, w * .4, h); g.addColorStop(0, a); g.addColorStop(1, b || a); c.fillStyle = g; c.fillRect(0, 0, w, h); };
    const bars = (x, y, ws, gap, col, th = 6) => ws.forEach((v, i) => { c.fillStyle = Array.isArray(col) ? col[i % col.length] : col; rr(c, x, y + i * gap, v, th, th / 2); c.fill(); });
    const [lit, lit2, mark, soft1, soft2] = W.screen, [name, arg] = String(kind).split(":");
    if (k.grey > .5 || name === "off") return bg("#1c1d25", "#101117");
    if (name === "bug") {
      bg("#e0122e", "#8a0418"); c.fillStyle = "rgba(255,190,200,.3)";
      for (let i = 0; i < w / 9; i++) for (let j = 0; j < h / 9; j++) if ((i * 7 + j * 13 + i * j) % 5 < 2) c.fillRect(i * 9 + 2, ((j * 9 + k.t * (14 + i % 4 * 8)) % (h + 9)) - 6, 3.4, 5);
      icon(c, "bug", w / 2, h / 2, h * .66, "#ffffff", "#b00a22");
    } else if (name === "code") { bg("#1d1f2b", "#12131b"); bars(12, 12, [w * .34, w * .52, w * .44, w * .6, w * .3, w * .5, w * .22].slice(0, Math.floor((h - 14) / 14)), 14, [css(A), "#8fd6a0", "#e8e8ee", "#9cc4f5", "#e8e8ee", "#f2c65c"]); }
    else if (name === "term") { bg("#14151d"); c.fillStyle = css(W.second); c.font = "700 26px Consolas, monospace"; c.textAlign = "left"; c.fillText("$", 12, 34); if (Math.floor(k.t * 2) % 2) c.fillRect(34, 16, 13, 22); bars(12, 52, [w * .6, w * .42, w * .7].slice(0, Math.floor((h - 50) / 15)), 15, "rgba(232,232,238,.45)"); }
    else if (name === "login") { bg(lit, lit2); dot(c, w / 2, h * .23, h * .13, css(mark)); for (const y of [.43, .61]) { rr(c, w * .22, h * y, w * .56, h * .14, 4); c.fillStyle = soft1; c.fill(); } rr(c, w * .22, h * .8, w * .56, h * .14, 4); c.fillStyle = css(A); c.fill(); }
    else if (name === "chart") { bg(lit, lit2); [.35, .55, .42, .74, .62, .9].forEach((v, i) => { c.fillStyle = i === 5 ? css(A) : soft2; rr(c, w * (.1 + i * .14), h * (.92 - v * .78), w * .09, h * v * .78, 3); c.fill(); }); }
    else if (name === "app") { bg(lit, lit2); c.fillStyle = css(A); c.fillRect(0, 0, w, h * .14); bars(w * .1, h * .21, [w * .8, w * .56], h * .07, soft2, h * .035); rr(c, w * .1, h * .39, w * .8, h * .26, 5); c.fillStyle = soft1; c.fill(); rr(c, w * .1, h * .71, w * .36, h * .16, 5); c.fill(); rr(c, w * .54, h * .71, w * .36, h * .16, 5); c.fillStyle = css(A, .85); c.fill(); }
    else if (name === "icon") { bg(lit, lit2); icon(c, arg, w / 2, h / 2, Math.min(w, h) * .64, css(o.tone ? k.tone(o.tone) : mark), lit); }
    else if (name === "dark") { bg("#232532", "#12131b"); icon(c, arg, w / 2, h / 2, Math.min(w, h) * .64, css(o.tone ? k.tone(o.tone) : A), "#1b1d28"); }
    else { bg(lit, lit2); c.fillStyle = css(mark); c.fillRect(0, 0, w, h * .15); bars(w * .07, h * .26, [w * .5, w * .42, w * .46], h * .13, soft2, h * .06); rr(c, w * .64, h * .26, w * .29, h * .33, 4); c.fillStyle = soft1; c.fill(); bars(w * .07, h * .72, [w * .86, w * .7], h * .12, soft1, h * .055); }
  };

  /* --- objects. Each stands on z = 0 around its own origin. o: options, o.tone: good, bad, warn --- */
  const led = (k, i, o) => k.grey > .5 ? "#5d6070" : o.tone && k.w[o.tone] ? k.css(o.tone) : Math.sin(k.t * 4 + i * 2.4) > -.3 ? css(k.w.leds[i % k.w.leds.length]) : css(mix(k.w.leds[i % k.w.leds.length], "#000000", .6));
  const model = {
    laptop(k, o = {}) {
      const col = o.dark || k.w.darkGear ? "dark" : "body", w = 2.05, d = 1.32, x = -w / 2, y = -.42, D = col === "dark";
      k.shadow(rect(x, y - .1, w, d + .1, .1), .16, .5, .16, .06); k.box(x, y, 0, w, d, .1, col, .1);
      k.top(x, y, .1, c => {
        c.fillStyle = D ? "rgba(0,0,0,.45)" : "rgba(30,34,60,.3)"; rr(c, 13, 12, 179, 66, 5); c.fill();
        c.fillStyle = D ? "rgba(255,255,255,.2)" : "rgba(255,255,255,.75)"; for (let r = 0; r < 4; r++) for (let i = 0; i < 11; i++) c.fillRect(18 + i * 15.6, 17 + r * 15, 12, 11);
        c.fillStyle = D ? "rgba(0,0,0,.35)" : "rgba(30,34,60,.16)"; rr(c, 70, 86, 65, 34, 4); c.fill();
      });
      k.lid(x, y, .1, w, 1.34, .4, col, (c, W, H) => screen(c, W, H, o.screen || "web", k, o));
    },
    monitor(k, o = {}) {
      k.shadow(rect(-.6, -.35, 1.2, .8, .1), .2, .4, .2, .1); k.box(-.55, -.3, 0, 1.1, .7, .08, "body", .12); k.box(-.12, -.08, .08, .24, .14, .5, "metal", .04);
      k.lid(-1.15, .08, .5, 2.3, 1.45, .1, "dark", (c, W, H) => screen(c, W, H, o.screen || "chart", k, o), .1);
    },
    server(k, o = {}) {
      const n = o.units || 3, W = o.w || 1.55, H = .56, col = o.col || (o.dark ? "dark" : "body"), s = W / 2, D = lum(k.col(col)) < .5;
      k.shadow(rect(-s, -s, W, W, .12), .22, .5, .3, .1);
      for (let i = 0; i < n; i++) {
        const z = i * (H + .07);
        if (i) k.box(-s + .07, -s + .07, z - .07, W - .14, W - .14, .07, "gap", .06, { edge: .01 });
        k.box(-s, -s, z, W, W, H, o.hot === i ? "accent" : col, .12);
        k.left(-s, s, z + H, c => {
          c.fillStyle = D ? "rgba(255,255,255,.28)" : "rgba(20,24,50,.62)"; rr(c, 15, 14, 58, 8, 4); c.fill(); rr(c, 15, 30, 40, 8, 4); c.fill();
          dot(c, W * 100 - 22, 22, 6, led(k, i, o)); dot(c, W * 100 - 41, 22, 6, led(k, i + 1, o));
        });
        k.right(s, s, z + H, c => { c.strokeStyle = D ? "rgba(255,255,255,.16)" : "rgba(20,24,60,.32)"; c.lineWidth = 5; c.lineCap = "round"; for (let j = 0; j < Math.floor((W * 100 - 30) / 20); j++) { c.beginPath(); c.moveTo(24 + j * 20, 15); c.lineTo(24 + j * 20, H * 100 - 15); c.stroke(); } });
      }
    },
    rack(k, o = {}) { model.server(k, Object.assign({ units: 5, w: 1.6, dark: 1 }, o)); },
    /* the tall six-sided server in the middle of the Network Attacks scene */
    hub(k, o = {}) {
      const R = o.r || 1.25, n = o.units || 4, H = .95, a = Math.PI / 12, hot = o.hot || k.w.bad, pulse = .6 + .4 * Math.sin(k.t * 3), v = ring(0, 0, R, 6, a);
      k.shadow(ring(0, 0, R * 1.2), .5, .6, .4, .15);
      for (let i = 0; i < n; i++) {
        const z = i * (H + .12);
        if (i) { k.glow(0, 0, z - .06, R * 2.3, hot, .5 * pulse); k.prism(ring(0, 0, R * .985, 6, a), z - .12, z, mix(hot, "#ffffff", .3 * pulse), { edge: .01 }); }
        k.prism(v, z, z + H, o.col || "dark", { edge: .35 });
        for (let j = 0; j < 6; j++) {
          const p = v[j], q = v[(j + 1) % 6], u = [(q[0] - p[0]) / R, (q[1] - p[1]) / R];
          if (!k.seen((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)) continue;
          k.face([q[0], q[1], z + H], [-u[0], -u[1], 0], [0, 0, -1], c => { c.fillStyle = "rgba(4,4,12,.6)"; for (let y = 0; y < 8; y++) for (let x = 0; x < 11 - (y % 2); x++) { c.beginPath(); c.arc(R * 100 / 11 * (x + .5 + (y % 2) * .5), 12 + y * 10.2, 3.5, 0, TAU); c.fill(); } });
        }
      }
      const z = n * (H + .12) - .12, t = v.map(p => k.P(p[0], p[1], z)), c = k.c, g = c.createLinearGradient(t[0][0], t[0][1], t[3][0], t[3][1]);
      [.35, .75, .4, .85, .3].forEach((s, i) => g.addColorStop(i / 4, css(mix(k.col("metal"), s > .5 ? WHITE : "#000000", Math.abs(s - .5))))); k.trace(t); c.fillStyle = g; c.fill();
    },
    db(k, o = {}) {
      const n = o.units || 3; k.shadow(ring(0, 0, .85), .22, .5, .3, .1);
      for (let i = 0; i < n; i++) { const z = i * .56; if (i) k.tube(0, 0, z - .06, .78, .06, "gap", { edge: .01 }); k.tube(0, 0, z, .85, .5, o.hot === i ? "accent" : o.col || "body"); k.left(-.25, .81, z + .36, c => { dot(c, 0, 8, 6, led(k, i, o)); dot(c, 20, 10, 6, led(k, i + 1, o)); }); }
    },
    chip(k, o = {}) {
      const s = o.s || .92, n = 6, pin = "#d8b45a"; k.shadow(rect(-s - .2, -s - .2, s * 2 + .4, s * 2 + .4, .1), .2, .5, .25, .1);
      const pins = (side) => { for (let i = 0; i < n; i++) { const p = -s + .16 + i * (s * 2 - .46) / (n - 1), q = side ? s - .04 : -s - .2; k.box(q, p, .02, .24, .14, .08, pin, .02, { edge: .1 }); k.box(p, q, .02, .14, .24, .08, pin, .02, { edge: .1 }); } };
      pins(0); k.box(-s, -s, .05, s * 2, s * 2, .3, o.col || "dark", .1); pins(1);
      k.top(-s, -s, .35, c => { const w = s * 200; c.strokeStyle = o.tone ? k.css(o.tone) : k.css("accent", .8); c.lineWidth = 4; rr(c, 16, 16, w - 32, w - 32, 8); c.stroke(); icon(c, o.text || "CPU", w / 2, w / 2, w * .62, "#ffffff", k.css("dark")); });
    },
    ram(k, o = {}) {
      k.shadow(rect(-1.1, -.3, 2.2, .7, .1), .2, .5, .2, .1);
      for (const y of [-.42, .22]) { k.box(-1.1, y, 0, 2.2, .1, .78, o.col || "accent", .02); k.left(-1.1, y + .1, .78, c => { for (let i = 0; i < 6; i++) { c.fillStyle = "#1a1c26"; rr(c, 12 + i * 34, 12, 27, 38, 3); c.fill(); } c.fillStyle = "#e3c26a"; for (let i = 0; i < 26; i++) c.fillRect(8 + i * 8, 66, 5, 12); }); }
    },
    cells(k, o = {}) {
      const n = o.n || 4, s = 2.2 / n; k.shadow(rect(-1.15, -1.15, 2.3, 2.3, .1), .2, .5, .25, .1); k.box(-1.15, -1.15, 0, 2.3, 2.3, .14, "metal", .1);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const on = (o.on || []).includes(y * n + x); k.box(-1.1 + x * s + .05, -1.1 + y * s + .05, .14, s - .1, s - .1, on ? .5 : .2, on ? "accent" : "body", .05); }
    },
    phone(k, o = {}) { const s = o.s || 1; k.shadow(rect(-.62 * s, -.2, 1.24 * s, .4, .1), .2, .55, .2, .1); k.lid(-.62 * s, .12, .04, 1.24 * s, 2.3 * s, .22, "dark", (c, W, H) => screen(c, W, H, o.screen || "app", k, o), .13); },
    router(k, o = {}) {
      k.shadow(rect(-1.1, -.8, 2.2, 1.6, .15), .2, .5, .25, .1);
      if (o.antenna !== 0) for (const x of [-.75, .65]) { k.box(x, -.72, .3, .1, .1, 1.1, "metal", .04); k.ball(x + .05, -.67, 1.42, .09, "metal"); }
      k.box(-1.1, -.8, 0, 2.2, 1.6, .44, o.col || "body", .16); k.top(-1.1, -.8, .44, c => icon(c, o.icon || "route", 110, 80, 96, k.css(o.tone || "accent")));
      k.left(-1.1, .8, .44, c => { for (let i = 0; i < 5; i++) { c.fillStyle = "#1a1c26"; rr(c, 18 + i * 28, 16, 20, 14, 3); c.fill(); } dot(c, 180, 23, 6, led(k, 1, o)); dot(c, 199, 23, 6, led(k, 2, o)); });
    },
    firewall(k, o = {}) {
      const w = 2.4, d = .55, h = 1.7, x = -w / 2, y = -d / 2, n = 6, bh = h / n * 100, col = o.col || k.w.brick || "#d8523a";
      k.shadow(rect(x, y, w, d, .03), .22, .55, .3, .12); k.box(x, y, 0, w, d, h, col, .02);
      const bricks = (c, W) => { c.strokeStyle = k.w.neon ? k.css("accent", .7) : "rgba(255,255,255,.5)"; c.lineWidth = 3.2; for (let r = 0; r < n; r++) { if (r) { c.beginPath(); c.moveTo(0, r * bh); c.lineTo(W, r * bh); c.stroke(); } for (let i = r % 2 ? 30 : 60; i < W; i += 60) { c.beginPath(); c.moveTo(i, r * bh); c.lineTo(i, r * bh + bh); c.stroke(); } } };
      k.left(x, y + d, h, c => bricks(c, w * 100)); k.right(x + w, y + d, h, c => bricks(c, d * 100));
      if (o.icon !== 0) k.at(0, y + d + .02, .42, () => model.sign(k, { icon: o.icon || "flame", s: 1, tone: o.tone }));
    },
    /* disc with an icon, standing up */
    sign(k, o = {}) { const s = (o.s || 1) * 50, bg = o.col || (k.w.neon ? "#06231b" : "#ffffff"), fg = k.css(o.fg || o.tone || "accent"); k.face([-s / 100, 0, s / 50], [1, 0, 0], [0, 0, -1], c => { dot(c, s, s, s, bg); c.strokeStyle = fg; c.lineWidth = 5; c.stroke(); icon(c, o.icon, s, s, s * 1.15, fg, bg); }); },
    ap(k, o = {}) {
      k.shadow(ring(0, 0, .85), .2, .5, .25, .1); k.tube(0, 0, 0, .85, .22, "body"); k.tube(0, 0, .22, .5, .14, o.tone || "accent");
      for (const x of [-.55, .5]) { k.box(x, -.05, .2, .1, .1, 1.05, "metal", .04); k.ball(x + .05, 0, 1.28, .09, "metal"); }
      if (o.waves !== 0 && !k.grey) model.waves(k, { z: 1.3, col: o.tone || "accent" });
    },
    waves(k, o = {}) { const c = k.c, p = k.P(0, 0, o.z || 1), U = k.U; for (let i = 0; i < 3; i++) { const q = (k.t * .55 + i / 3) % 1, R = U * (.35 + q * 1.5); c.strokeStyle = k.css(o.col || "accent", .85 * (1 - q)); c.lineWidth = U / 18; c.lineCap = "round"; c.beginPath(); c.arc(p[0], p[1], R, -Math.PI / 2 - .75, -Math.PI / 2 + .75); c.stroke(); } },
    cam(k, o = {}) {
      k.shadow(ring(0, 0, .6), .2, .5, .25, .1); k.tube(0, 0, 0, .6, .14, "metal"); k.tube(0, 0, .14, .16, .5, "metal"); k.ball(0, 0, 1.15, .62, o.col || "body");
      const c = k.c, p = k.P(.12, .5, 1.14), U = k.U; c.save(); c.translate(p[0], p[1]); c.scale(.92, 1); dot(c, 0, 0, U * .32, "#15161d"); dot(c, 0, 0, U * .2, k.css(o.tone || "second")); dot(c, -U * .07, -U * .08, U * .06, "rgba(255,255,255,.85)"); c.restore();
    },
    plc(k, o = {}) {
      k.shadow(rect(-1.05, -.45, 2.1, .9, .05), .2, .5, .25, .1);
      for (let i = 0; i < 3; i++) { k.box(-1.05 + i * .7, -.45, 0, .66, .9, 1.35, i ? "body" : "metal", .05); k.left(-1.05 + i * .7, .45, 1.35, c => { for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) dot(c, 20 + q * 26, 22 + r * 14, 4.6, led(k, i * 3 + r + q * 2, o)); c.fillStyle = "rgba(10,12,30,.6)"; for (let q = 0; q < 5; q++) c.fillRect(8 + q * 10.5, 100, 7, 24); }); }
    },
    tank(k, o = {}) {
      const L = clamp(o.level == null ? .55 : o.level); k.shadow(ring(0, 0, .8), .22, .5, .3, .1); k.tube(0, 0, 0, .8, 1.75, "body");
      k.left(-.2, .8, 1.5, c => { rr(c, 0, 0, 38, 120, 8); c.fillStyle = "#15161f"; c.fill(); rr(c, 5, 5 + 110 * (1 - L), 28, 110 * L, 5); c.fillStyle = k.css(o.tone || "second"); c.fill(); });
      k.box(.55, -.12, .3, .8, .24, .24, "metal", .1); k.tube(1.25, 0, 0, .16, .75, "metal");
    },
    gear(k, o = {}) { k.shadow(ring(0, 0, .95), .2, .5, .25, .1); k.prism(cog(1.05, 9, k.t * (o.speed == null ? .7 : o.speed)), 0, .42, o.col || o.tone || "accent", { sort: 1 }); k.tube(0, 0, .42, .42, .1, "body"); if (o.icon) k.top(-.42, -.42, .52, c => icon(c, o.icon, 42, 42, 54, k.css("dark"), k.css("body"))); },
    doc(k, o = {}) {
      k.shadow(rect(-.75, -.95, 1.5, 1.9, .05), .18, .5, .2, .1); for (let i = 0; i < 3; i++) k.box(-.75 + (i % 2) * .05, -.95 - (i % 2) * .04, i * .07, 1.5, 1.9, .06, o.col || "body", .04);
      k.top(-.75, -.95, .2, c => { const ink = lum(k.col(o.col || "body")) < .5 ? "rgba(255,255,255,.4)" : "rgba(20,24,60,.3)"; if (o.icon) icon(c, o.icon, 75, 62, 78, k.css(o.tone || "accent"), k.css(o.col || "body")); else { c.fillStyle = k.css("accent"); rr(c, 18, 18, 86, 14, 4); c.fill(); } c.fillStyle = ink; for (let i = 0; i < (o.icon ? 4 : 8); i++) { rr(c, 18, (o.icon ? 118 : 48) + i * 16, i % 4 === 3 ? 66 : 114, 7, 3); c.fill(); } });
    },
    container(k, o = {}) {
      const col = o.col || o.tone || "accent"; k.shadow(rect(-1.15, -.6, 2.3, 1.2, .03), .22, .55, .3, .1); k.box(-1.15, -.6, 0, 2.3, 1.2, 1.1, col, .03);
      k.left(-1.15, .6, 1.1, c => { c.strokeStyle = "rgba(0,0,0,.18)"; c.lineWidth = 6; for (let i = 0; i < 11; i++) { c.beginPath(); c.moveTo(16 + i * 20, 10); c.lineTo(16 + i * 20, 100); c.stroke(); } if (o.icon) { rr(c, 72, 24, 86, 60, 6); c.fillStyle = "#ffffff"; c.fill(); icon(c, o.icon, 115, 54, 54, k.css("dark")); } });
      k.right(1.15, .6, 1.1, c => { c.strokeStyle = "rgba(0,0,0,.24)"; c.lineWidth = 4; c.strokeRect(9, 9, 48, 92); c.strokeRect(63, 9, 48, 92); });
    },
    crate(k, o = {}) { const s = o.s || .75, col = o.col || o.tone || "metal"; k.shadow(rect(-s, -s, s * 2, s * 2, .06), .2, .5, .25, .1); k.box(-s, -s, 0, s * 2, s * 2, s * 1.7, col, .06); if (o.icon) { k.left(-s, s, s * 1.7, c => icon(c, o.icon, s * 100, s * 85, s * 100, "#ffffff", k.css(col))); } k.top(-s, -s, s * 1.7, c => { c.fillStyle = "rgba(255,255,255,.3)"; c.fillRect(s * 80, 0, s * 40, s * 200); }); },
    /* glass tube filled with tokens */
    bucket(k, o = {}) {
      const max = o.max || 8, n = o.n == null ? max : o.n, R = .72, h = .2, H = max * h + .25, c = k.c; k.shadow(ring(0, 0, R + .1), .22, .5, .25, .1); k.tube(0, 0, 0, R + .1, .1, "metal");
      for (let i = 0; i < Math.ceil(n); i++) { const f = Math.min(1, n - i); k.alpha(f, () => k.tube(0, 0, .1 + i * h + (1 - f) * .8, R - .1, h * .82, o.col || "#ffc53d")); }
      const a = k.P(0, 0, .1), b = k.P(0, 0, H), rx = R * k.U * 1.2247, ry = rx * .577; c.beginPath(); c.ellipse(a[0], a[1], rx, ry, 0, 0, Math.PI); c.lineTo(b[0] - rx, b[1]); c.ellipse(b[0], b[1], rx, ry, 0, Math.PI, 0, true); c.closePath(); const g = c.createLinearGradient(a[0] - rx, 0, a[0] + rx, 0); g.addColorStop(0, "rgba(255,255,255,.34)"); g.addColorStop(.25, "rgba(255,255,255,.06)"); g.addColorStop(1, "rgba(200,215,255,.2)"); c.fillStyle = g; c.fill(); c.strokeStyle = "rgba(225,232,255,.75)"; c.lineWidth = k.U / 40; c.stroke(); c.beginPath(); c.ellipse(b[0], b[1], rx, ry, 0, 0, TAU); c.stroke();
    },
    /* conveyor along x. o.items: colours or parcels, the first one is next to leave */
    belt(k, o = {}) {
      const L = o.len || 5, s = L / 2, w = o.w || 1.15; k.shadow(rect(-s, -w / 2, L, w, .2), .24, .5, .3, .1); k.box(-s, -w / 2, 0, L, w, .26, "body", .25); k.box(-s + .1, -w / 2 + .1, .26, L - .2, w - .2, .04, "gap", .2, { edge: .01 });
      k.top(-s, -w / 2, .3, c => { c.strokeStyle = "rgba(255,255,255,.2)"; c.lineWidth = 5; c.save(); rr(c, 14, 14, L * 100 - 28, w * 100 - 28, 20); c.clip(); for (let x = (k.t * 30 * (o.speed == null ? 1 : o.speed)) % 40 - 40; x < L * 100; x += 40) { c.beginPath(); c.moveTo(x, 20); c.lineTo(x + 14, w * 50); c.lineTo(x, w * 100 - 20); c.stroke(); } c.restore(); });
      (o.items || []).map((it, i) => [it, i]).reverse().forEach(([it, i]) => { const x = s - .55 - i * (o.gap || .78); if (x > -s + .2) k.at(x, 0, .3, () => model.parcel(k, typeof it === "string" ? { col: it } : it)); });
    },
    parcel(k, o = {}) { const s = o.s || .29, col = o.col || o.tone || "accent"; k.shadow(rect(-s, -s, s * 2, s * 2, .06), .1, .5, .1, .04); k.box(-s, -s, 0, s * 2, s * 2, s * 1.55, col, .07); k.top(-s, -s, s * 1.55, c => icon(c, o.icon || "mail", s * 100, s * 100, s * 128, k.w.neon ? "#02150e" : "#ffffff", k.css(col))); },
    /* thick cloud standing up, like a cut-out */
    cloud(k, o = {}) {
      const c = k.c, U = k.U, s = (o.s || 1) * U * .027, z = (o.z == null ? .75 : o.z) + .06 * Math.sin(k.t * 1.3), col = k.m(o.col || o.tone || "accent"), d = p2("M29 80a22 22 0 0 1-3-44 28 28 0 0 1 53-5 24 24 0 0 1 1 49z"), n = 16;
      k.shadow(ring(0, 0, 1.05), .4, .4, .1, .1);
      for (let i = 0; i <= n; i++) { const p = k.P(-1.35 * (o.s || 1), .28 - .6 * (i / n) * -1 - .3, z + 2.5 * (o.s || 1)); c.save(); const u = k.V([1, 0, 0]), l = Math.hypot(...u); c.transform(u[0] / l * s, u[1] / l * s, 0, s, p[0], p[1]); const f = i === n; if (f) { const g = c.createLinearGradient(0, 20, 0, 82); g.addColorStop(0, css(mix(col.t, WHITE, .15))); g.addColorStop(1, css(mix(col.l, col.r, .4))); c.fillStyle = g; } else c.fillStyle = css(mix(col.r, "#000000", .12)); c.fill(d); if (f) { c.strokeStyle = k.css(k.w.edge[0], Math.max(.4, k.w.edge[1])); c.lineWidth = 1.4; c.stroke(d); if (o.icon) icon(c, o.icon, 52, 58, 32, o.fg || "#ffffff", css(col.l)); } c.restore(); }
    },
    /* slab with a disc and a painted icon */
    badge(k, o = {}) { const col = o.col || o.tone || "accent", h = .5, N = k.w.neon; k.shadow(rect(-1.1, -1.1, 2.2, 2.2, .35), .24, .5, .3, .1); k.box(-1.1, -1.1, 0, 2.2, 2.2, h, N ? "dark" : col, .35); k.tube(0, 0, h, .84, .07, N ? "dark" : "#f6f7fb"); k.top(-.84, -.84, h + .07, c => icon(c, o.icon || "gear", 84, 84, 104, N ? k.css(col) : css(mix(k.col(col), "#080a20", .3)), N ? k.css("dark") : "#fcfcfe")); },
    /* icon cut out of a thick plate, standing up */
    plate(k, o = {}) {
      const s = o.s || 1.8, d = .3, col = k.m(o.col || o.tone || "accent"), n = 14, z = (o.z == null ? .12 : o.z) + (o.float ? .1 * Math.sin(k.t * 1.8) : 0); k.shadow(rect(-s * .4, -d / 2, s * .8, d, .1), .2, .5, .25, .1);
      for (let i = 0; i <= n; i++) k.face([-s / 2, -d / 2 + d * i / n, s + z], [1, 0, 0], [0, 0, -1], c => icon(c, o.icon || "shield", s * 50, s * 50, s * 100, css(i === n ? mix(col.l, WHITE, .12) : mix(col.r, "#000000", .15)), i === n ? o.bg || (k.w.neon ? "#04140f" : "#ffffff") : css(mix(col.r, "#000000", .15))));
    },
    /* slabs on top of each other, with a name on each: o.items = [[text, colour, lift], ...] from the bottom up */
    layers(k, o = {}) {
      const w = o.w || 4.2, d = o.d || 2.6, h = o.h || .62, gap = o.gap == null ? .1 : o.gap; k.shadow(rect(-w / 2, -d / 2, w, d, .12), .3, .5, .35, .12);
      (o.items || []).forEach(([text, col, lift], i) => { col = col || "body"; const z = i * (h + gap) + (lift || 0), light = lum(k.col(col)) > .55 && !k.grey; k.box(-w / 2, -d / 2, z, w, d, h, col, .14); k.left(-w / 2, d / 2, z + h, c => { c.fillStyle = light ? "#10121f" : "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; let f = h * 58; do c.font = `700 expanded ${f}px ${FONT}`; while (c.measureText(text).width > w * 100 - 36 && --f > 10); c.fillText(text, w * 50, h * 54); }); });
    },
    person(k, o = {}) {
      const c = k.c, p = k.P(0, 0, 0), s = k.U / 72 * (o.s || 1), base = k.col(o.col || "accent"), top = css(base), dark = css(mix(base, k.w.shade, .4)), skin = o.skin || "#c98f64", hair = o.hair || "#1d171c";
      k.shadow(ring(0, 0, .3), .16, .55, .14, .06); c.save(); c.translate(p[0], p[1]); c.scale(s, s); const b = Math.sin(k.t * 2 + (o.seed || 0)) * 1.2;
      const limb = (d, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.stroke(p2(d)); }, L1 = k.w.neon ? "#1a3a33" : "#3b3e5c", L2 = k.w.neon ? "#122b25" : "#2c2f49";
      limb("M-8 -62L-9 -6", 14, L1); limb("M8 -62L9 -4", 14, L2); limb("M-9 -4h-5", 9, "#101118"); limb("M9 -2h-5", 9, "#101118");
      c.translate(0, b); if (o.pose !== "type") limb("M19 -112L27 -84 24 -64", 10, dark);
      c.fillStyle = top; c.beginPath(); c.moveTo(-20, -112); c.quadraticCurveTo(0, -126, 20, -112); c.lineTo(17, -58); c.quadraticCurveTo(0, -52, -17, -58); c.closePath(); c.fill();
      c.fillStyle = dark; c.beginPath(); c.moveTo(6, -120); c.quadraticCurveTo(16, -118, 20, -112); c.lineTo(17, -58); c.quadraticCurveTo(12, -55, 6, -54); c.closePath(); c.fill();
      if (o.pose === "type") { limb("M-18 -110L-26 -88 -34 -78", 10, top); limb("M18 -110L12 -88 -10 -76", 10, dark); dot(c, -36, -77, 5.5, skin); dot(c, -12, -75, 5.5, skin); }
      else if (o.pose === "hold") { limb("M-18 -110L-24 -88 -10 -80", 10, top); c.fillStyle = "#15161d"; rr(c, -14, -98, 12, 21, 2.5); c.fill(); c.fillStyle = "#dfe9ff"; c.fillRect(-12, -96, 8, 16); dot(c, -8, -79, 5.5, skin); }
      else limb("M-19 -112L-26 -84 -23 -64", 10, top);
      c.fillStyle = skin; c.fillRect(-5, -130, 10, 14); dot(c, 0, -139, 15, skin);
      c.fillStyle = hair; c.beginPath(); if (o.long) { c.moveTo(-14, -112); c.quadraticCurveTo(-24, -164, 0, -159); c.quadraticCurveTo(24, -162, 17, -110); c.quadraticCurveTo(10, -126, 11, -146); c.quadraticCurveTo(-4, -146, -11, -140); c.quadraticCurveTo(-13, -124, -14, -112); } else { c.arc(1, -142, 15.5, Math.PI * .98, Math.PI * .22); c.quadraticCurveTo(12, -146, 6, -147); c.quadraticCurveTo(-6, -146, -14, -141); } c.closePath(); c.fill();
      if (o.helmet) { c.fillStyle = k.css(o.helmet); c.beginPath(); c.arc(0, -145, 17, Math.PI, 0); c.closePath(); c.fill(); rr(c, -23, -148, 42, 6, 3); c.fill(); c.fillStyle = "rgba(255,255,255,.45)"; rr(c, -4, -163, 7, 16, 3); c.fill(); } c.restore();
    },
    mini(k, o = {}) { const w = 1.3, col = k.w.darkGear ? "dark" : "metal"; k.box(-w / 2, -.2, 0, w, .75, .05, col, .06); k.lid(-w / 2, -.2, .05, w, .82, .24, col, (c, W, H) => screen(c, W, H, o.screen || "web", k, o), .05); },
    /* a person behind a small desk with a laptop */
    desk(k, o = {}) { k.at(.1, -.8, 0, () => model.person(k, Object.assign({ pose: "type" }, o))); k.shadow(rect(-1.1, -.35, 2.2, 1.2, .1), .2, .5, .25, .1); for (const [x, y] of [[-1, -.3], [.92, -.3], [-1, .75], [.92, .75]]) k.box(x, y, 0, .1, .1, .7, "metal", .02); k.box(-1.15, -.4, .7, 2.3, 1.3, .1, "body", .12); k.at(0, .12, .8, () => model.mini(k, o)); },
    bulb(k, o = {}) {                                                                                // vacuum tube
      const c = k.c, U = k.U; k.shadow(ring(0, 0, .6), .2, .5, .25, .1); for (const [x, y] of [[-.3, 0], [0, .3], [.3, 0], [0, -.3]]) k.tube(x, y, 0, .05, .3, "metal"); k.tube(0, 0, .28, .52, .34, "dark");
      const a = k.P(0, 0, .62), b = k.P(0, 0, 1.9), r = U * .58; k.glow(0, 0, 1.15, 1.1, "#ff9a3d", .55 + .15 * Math.sin(k.t * 5), 1); c.strokeStyle = "#ffcf8a"; c.lineWidth = U / 24; c.lineCap = "round"; c.beginPath(); c.moveTo(a[0] - r * .35, a[1] - 4); c.lineTo(a[0] - r * .35, b[1] + r * .7); c.lineTo(a[0] - r * .1, a[1] - r * .5); c.lineTo(a[0] + r * .12, b[1] + r * .7); c.lineTo(a[0] + r * .36, a[1] - 4); c.stroke();
      c.beginPath(); c.moveTo(a[0] - r, a[1]); c.lineTo(a[0] - r, b[1] + r * .5); c.bezierCurveTo(a[0] - r, b[1] - r * .5, a[0] + r, b[1] - r * .5, a[0] + r, b[1] + r * .5); c.lineTo(a[0] + r, a[1]); c.ellipse(a[0], a[1], r, r * .577, 0, 0, Math.PI); c.closePath(); const g = c.createLinearGradient(a[0] - r, 0, a[0] + r, 0); g.addColorStop(0, "rgba(255,255,255,.42)"); g.addColorStop(.3, "rgba(255,255,255,.08)"); g.addColorStop(1, "rgba(255,240,210,.24)"); c.fillStyle = g; c.fill(); c.strokeStyle = "rgba(255,245,225,.75)"; c.lineWidth = U / 40; c.stroke();
    },
    transistor(k, o = {}) { k.shadow(rect(-.6, -.3, 1.2, .6, .1), .2, .5, .25, .1); for (const x of [-.42, -.05, .32]) k.box(x, -.05, 0, .1, .1, .75, "metal", .02); const pts = [[-.62, .3], [.62, .3]]; for (let i = 0; i <= 12; i++) { const a = -i / 12 * Math.PI; pts.push([Math.cos(a) * .62, Math.sin(a) * .62 + .02]); } k.prism(pts, .75, 1.75, "dark"); k.left(-.62, .3, 1.75, c => { c.fillStyle = "rgba(255,255,255,.75)"; c.textAlign = "center"; c.font = `700 25px ${FONT}`; c.fillText("2N", 62, 46); c.fillText("3904", 62, 74); }); },
    house(k, o = {}) {
      const w = o.wide || 2.2, d = 1.9, h = 1.15, x = -w / 2, y = -d / 2, r = .95, wall = o.col || "body"; k.shadow(rect(x, y, w, d, .03), .25, .5, .35, .1); k.box(x, y, 0, w, d, h, wall, .02);
      k.left(x, y + d, h, c => { for (const X of [22, w * 100 - 62]) { rr(c, X, 26, 40, 38, 4); c.fillStyle = "#ffd978"; c.fill(); } rr(c, w * 50 - 19, 44, 38, 71, 4); c.fillStyle = k.css("dark"); c.fill(); }); k.right(x + w, y + d, h, c => { rr(c, 60, 26, 68, 38, 4); c.fillStyle = "#ffd978"; c.fill(); });
      const e = .16, A = [x - e, y - e, h], B = [x + w + e, y - e, h], D = [x + w + e, y + d + e, h], E = [x - e, y + d + e, h], P = [x - e, 0, h + r], Q = [x + w + e, 0, h + r]; k.solid([[E, P, Q, D], [B, Q, P, A], [A, P, E]], o.roof || "accent"); k.solid([[D, Q, B]], wall);
    },
    factory(k, o = {}) { k.shadow(rect(-1.1, -.8, 2.2, 1.6, .05), .25, .5, .35, .1); for (let i = 0; i < 2; i++) k.tube(-.75 + i * .5, -.45, .9, .15, 1.15 - i * .2, "metal"); k.box(-1.1, -.8, 0, 2.2, 1.6, .95, "body", .04); for (let i = 0; i < 3; i++) { const x = -1.1 + i * .73; k.quad([[x, .8, .95], [x + .73, .8, .95], [x, .8, 1.45]], css(k.m("body").l)); k.quad([[x, .8, 1.45], [x + .73, .8, .95], [x + .73, -.1, .95], [x, -.1, 1.45]], css(k.m("accent").t)); } k.left(-1.1, .8, .95, c => { for (let i = 0; i < 5; i++) { rr(c, 16 + i * 40, 26, 26, 24, 3); c.fillStyle = i % 2 ? "#ffd978" : "rgba(20,24,60,.6)"; c.fill(); } }); }
  };

  const fit = (c, s, w, f, min = 9, weight = "700 expanded") => { do c.font = `${weight} ${f}px ${FONT}`; while (c.measureText(s).width > w && --f > min); return f; };
  Object.assign(model, {
    /* standing sheet of paper. o: title, tone or band (colour of the title), icon, lines, mark: [line, colour] underlined lines */
    page(k, o = {}) {
      const w = o.wide || 1.7, h = o.high || 2.2, paper = o.paper || "#fffdf6"; k.shadow(rect(-w / 2, -.2, w, .45, .06), .24, .5, .25, .1);
      k.lid(-w / 2, .1, .02, w, h, .14, "body", (c, W, H) => {
        c.fillStyle = paper; c.fillRect(0, 0, W, H); let y = 24; const col = k.css(o.tone || o.band || "accent");
        if (o.title) { c.fillStyle = col; c.fillRect(0, 0, W, 40); c.fillStyle = lum(k.col(o.tone || o.band || "accent")) > .62 ? "#1b1c26" : "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.title, W - 14, 25); c.fillText(o.title, W / 2, 22); y = 58; }
        if (o.icon) { icon(c, o.icon, W / 2, (y + H) / 2 - 4, Math.min(W * .72, H - y - 16), col, paper); return; }
        const n = o.lines || Math.floor((H - y - 6) / 17); for (let i = 0; i < n; i++) { c.fillStyle = "rgba(38,44,78,.34)"; rr(c, 14, y + i * 17, (i % 4 === 3 ? .52 : i % 4 === 1 ? .94 : 1) * (W - 28), 7, 3); c.fill(); }
        for (const [i, q] of o.mark || []) { c.fillStyle = k.css(q || "accent"); rr(c, 14, y + i * 17 - 1, (W - 28) * .8, 9, 3); c.fill(); }
      }, .08);
    },
    /* closed book, lying. o: col, high, icon or title */
    book(k, o = {}) {
      const col = o.col || o.tone || "accent", h = o.high || .42; k.shadow(rect(-.85, -.62, 1.7, 1.25, .04), .2, .5, .22, .1); k.box(-.85, -.62, 0, 1.7, 1.25, .06, col, .04); k.box(-.8, -.6, .06, 1.62, 1.17, h - .12, "#f8f1e0", .02); k.box(-.85, .56, 0, 1.7, .07, h, col, .02); k.box(-.85, -.62, h - .06, 1.7, 1.25, .06, col, .04);
      k.right(.82, .57, h - .06, c => { c.strokeStyle = "rgba(90,70,40,.25)"; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(2, i * (h - .12) * 25); c.lineTo(115, i * (h - .12) * 25); c.stroke(); } });
      k.top(-.85, -.62, h, c => { c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 3; c.strokeRect(10, 10, 150, 105); if (o.icon) icon(c, o.icon, 85, 62, 74, "#ffffff", k.css(col)); else if (o.title) { c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.title, 128, 30); c.fillText(o.title, 85, 63); } });
      if (o.spine) k.left(-.85, .63, h, c => { c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.spine, 150, h * 62); c.fillText(o.spine, 85, h * 54); });
    },
    books(k, o = {}) { const cols = o.cols || ["accent", "second", "good", "warn"], n = o.units || 3; for (let i = 0; i < n; i++) k.at((i % 2) * .08, (i % 3) * -.05, i * .44, () => model.book(k, { col: cols[i % cols.length], spine: (o.spines || [])[i], icon: i === n - 1 ? o.icon : null, title: i === n - 1 ? o.title : null }), ((i * 7) % 5 - 2) * .05); },
    /* bookcase. o.hot: the book that is pulled out, 0 to 26 */
    shelf(k, o = {}) {
      const w = 2.5, d = .8, h = 2.5, wood = o.col || "metal"; k.shadow(rect(-w / 2, -d / 2, w, d, .04), .28, .55, .35, .12); k.box(-w / 2, -d / 2, 0, w, d, h, wood, .04);
      k.left(-w / 2, d / 2, h, c => { const cols = ["accent", "second", "good", "warn", "dark", "brick"], r = random(7); for (let s = 0; s < 3; s++) { const y = 12 + s * 79; c.fillStyle = "rgba(20,16,10,.55)"; c.fillRect(10, y, w * 100 - 20, 68); let x = 14; for (let i = 0; i < 9; i++) { const bw = 17 + r() * 9, bh = 44 + r() * 18, q = s * 9 + i, on = o.hot === q; c.fillStyle = on ? "#fff3b0" : k.css(cols[Math.floor(r() * 6)]); rr(c, x, y + 68 - bh - (on ? 6 : 0), bw, bh + (on ? 6 : 0), 2); c.fill(); c.fillStyle = "rgba(255,255,255,.5)"; c.fillRect(x + 4, y + 68 - bh * .8, bw - 8, 4); x += bw + 1; } } });
    },
    /* arch over a belt that runs along x. o.text on its front */
    gate(k, o = {}) {
      const col = o.col || o.tone || "accent", H = 1.5; k.shadow(rect(-.3, -1.15, .6, 2.3, .05), .2, .5, .25, .1); k.box(-.25, -1.15, 0, .5, .34, H, col, .05); k.box(-.25, -1.15, H, .5, 2.3, .5, col, .05); k.box(-.25, .81, 0, .5, .34, H, col, .05);
      k.right(.25, 1.15, H + .5, c => { c.fillStyle = lum(k.col(col)) > .6 ? "#1b1c26" : "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.text || "", 212, 34); c.fillText(o.text || "", 115, 27); });
      k.left(-.25, 1.15, H + .5, c => { if (o.icon) icon(c, o.icon, 25, 26, 38, "#ffffff", k.css(col)); });
    },
    /* balance. o.tilt: -1 (left side down) to 1; o.a, o.b: text on the two pans; o.na, o.nb: how many weights */
    scale(k, o = {}) {
      const q = -clamp(o.tilt || 0, -1, 1) * .5, H = 1.95; k.shadow(ring(0, 0, .7), .25, .5, .25, .1); k.tube(0, 0, 0, .7, .14, "dark"); k.box(-.09, -.09, .14, .18, .18, H - .14, "metal", .03);
      const pan = (x, z, text, col, n) => { k.line([[x, 0, H + z], [x - .55, 0, H + z - 1]], k.css("metal"), 2.5); k.line([[x, 0, H + z], [x + .55, 0, H + z - 1]], k.css("metal"), 2.5); k.at(x, 0, H + z - 1.08, () => { k.tube(0, 0, 0, .68, .08, "metal"); n = Math.round(n == null ? 1 : n); for (let i = 0; i < n; i++) k.box(-.42, -.3, .08 + i * .27, .84, .6, .25, col, .05); if (text && n) k.left(-.42, .3, .08 + n * .27, c => { c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, text, 78, 20, 7); c.fillText(text, 42, 14); }); }); };
      pan(-1.35, -q, o.a, o.ca || "accent", o.na); k.solid([[[-1.4, .06, H - q + .05], [1.4, .06, H + q + .05], [1.4, .06, H + q - .07], [-1.4, .06, H - q - .07]].reverse(), [[-1.4, -.06, H - q + .05], [1.4, -.06, H + q + .05], [1.4, .06, H + q + .05], [-1.4, .06, H - q + .05]]], "dark"); pan(1.35, q, o.b, o.cb || "second", o.nb); k.ball(0, 0, H + .02, .13, "accent");
    },
    /* wide on top, narrow below */
    funnel(k, o = {}) {
      const col = o.col || o.tone || "accent", n = 14, c = k.c; k.shadow(ring(0, 0, .75), .25, .5, .25, .1); for (const a of [.6, 2.7, 4.8]) k.box(Math.cos(a) * .62 - .05, Math.sin(a) * .62 - .05, 0, .1, .1, 1.05, "metal", .02); k.tube(0, 0, .12, .2, .5, col);
      for (let i = 0; i <= n; i++) k.tube(0, 0, .6 + i * .075, .22 + i * .062, .08, col, { edge: .02 }); const p = k.P(0, 0, .6 + (n + 1) * .075), R = (.22 + n * .062) * k.U * 1.2247; c.beginPath(); c.ellipse(p[0], p[1], R * .86, R * .86 * .577, 0, 0, TAU); c.fillStyle = k.css("dark", .55); c.fill();
    },
    pencil(k, o = {}) { const col = o.col || o.tone || "accent"; k.shadow(rect(-1.5, -.12, 3, .26, .05), .14, .5, .15, .06); k.box(-1.5, -.13, 0, .34, .26, .26, "#f0a6a0", .05); k.box(-1.16, -.13, 0, .16, .26, .26, "metal", .02); k.box(-1, -.13, 0, 1.9, .26, .26, col, .03); k.solid([[[.9, -.13, .26], [1.4, 0, .1], [.9, .13, .26]], [[.9, .13, .26], [1.4, 0, .1], [.9, .13, 0]], [[.9, -.13, .26], [.9, .13, .26], [1.4, 0, .1]]], "#f3d9ac"); k.solid([[[1.24, -.045, .16], [1.4, 0, .1], [1.24, .045, .16]], [[1.24, .045, .16], [1.4, 0, .1], [1.24, .045, .05]]], "#22232c"); }
  });

  /* --- plans, building sites and markets --- */
  /* A plane that looks straight at us: nothing is distorted, 100 drawing units = 1 unit. (0, 0) is the middle of its lower side. */
  const Q = .57735;
  const facing = (k, z, back, fn) => k.face([-back, -back, z], [Q, -Q, 0], [0, 0, -1], fn);
  /* writing that lies on the floor but reads from left to right */
  const floorText = (k, s, r, z, size, col, max = 400) => k.face([r * Math.SQRT1_2, r * Math.SQRT1_2, z], [Q, -Q, 0], [1, 1, 0], c => { c.scale(1, .82); c.fillStyle = col; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, s, max, size); c.fillText(s, 0, 0); });
  /* two rails and a zigzag between them */
  const lattice = (k, A, B, n, col, w) => { k.line([A(0), A(1)], col, w); k.line([B(0), B(1)], col, w); k.line(Array.from({ length: n + 1 }, (_, i) => (i % 2 ? B : A)(i / n)), col, w * .6); };
  Object.assign(model, {
    /* tower crane. o: high, len (arm), turn (angle), reach 0 to 1, drop (cable), load (colour), text */
    crane(k, o = {}) {
      const H = o.high || 4.6, L = o.len || 3.4, q = .16, base = k.col(o.col || "warn"), col = css(base), dark = css(mix(base, k.w.shade, .42)), z0 = .3, turn = o.turn || 0, drop = o.drop == null ? 1.5 : o.drop;
      const arm = () => k.at(0, 0, H, () => {
        k.box(-1.3, -.2, -.36, .42, .4, .44, "dark", .03); lattice(k, t => [-1.3 + (L + 1.3) * t, -.09, 0], t => [-1.3 + (L + 1.3) * t, .09, 0], 26, dark, 2.4); lattice(k, t => [-1.1 + (L + .9) * t, 0, .34], t => [-1.1 + (L + .9) * t, .09, 0], 24, col, 2.8);
        k.box(-.17, -.17, -.05, .34, .34, .14, "metal", .03); k.box(.02, .1, -.5, .32, .32, .42, o.cab || "body", .04); for (const x of [-1.1, L * .72]) k.line([[0, 0, 1], [x, 0, .34]], dark, 2); k.line([[0, 0, .1], [0, 0, 1]], col, 4);
        const x = .7 + (L - .95) * (o.reach == null ? .8 : o.reach); k.box(x - .13, -.12, -.1, .26, .24, .1, "dark", .02); k.line([[x, 0, -.1], [x, 0, -drop]], dark, 2);
        if (o.load) { k.line([[x, 0, -drop], [x - .36, 0, -drop - .25]], dark, 1.6); k.line([[x, 0, -drop], [x + .36, 0, -drop - .25]], dark, 1.6); k.box(x - .5, -.36, -drop - .72, 1, .72, .47, o.load, .05); if (o.text) k.left(x - .5, .36, -drop - .25, c => { c.fillStyle = lum(k.col(o.load)) > .56 ? "#101820" : "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.text, 86, 26); c.fillText(o.text, 50, 25); }); } else k.ball(x, 0, -drop - .06, .08, "dark");
      }, turn);
      k.shadow(rect(-.55, -.55, 1.1, 1.1, .05), .25, .55, .3, .1); k.box(-.5, -.5, 0, 1, 1, z0, "metal", .04); const far = Math.cos(turn) + Math.sin(turn) < -.2; if (far) arm();
      lattice(k, t => [-q, q, z0 + (H - z0) * t], t => [q, q, z0 + (H - z0) * t], Math.round(H * 3), col, 3.2); lattice(k, t => [q, q, z0 + (H - z0) * t], t => [q, -q, z0 + (H - z0) * t], Math.round(H * 3), dark, 3.2); if (!far) arm();
    },
    /* a building that grows. o.n: floors, o.k: how many are ready (can be 2.5), the others are only a frame */
    site(k, o = {}) {
      const w = o.wide || 1.9, d = o.deep || w, h = .66, n = o.n || 4, v = o.k == null ? n : o.k, x = -w / 2, y = -d / 2, up = Math.ceil(v), glass = o.glass || (k.w.light ? "#8fc3cf" : "#ffe3a0");
      k.shadow(rect(x, y, w, d, .04), .28, .55, .4, .14); k.box(x - .12, y - .12, 0, w + .24, d + .24, .12, "metal", .04);
      const pane = (c, W) => { const m = Math.max(2, Math.round(W / 58)); for (let i = 0; i < m; i++) { const p = 14 + i * (W - 20) / m; c.fillStyle = glass; rr(c, p, 14, (W - 20) / m - 10, 32, 3); c.fill(); c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(p + 4, 18, 5, 24); } };
      for (let i = 0; i < up; i++) { const f = clamp(v - i), z = .12 + i * h; k.alpha(f * 1.5, () => k.at(0, 0, z + (1 - f) * .7, () => { k.box(x, y, 0, w, d, h - .1, o.tone || o.col || "body", .03); k.left(x, y + d, h - .1, c => pane(c, w * 100)); k.right(x + w, y + d, h - .1, c => pane(c, d * 100)); k.box(x - .06, y - .06, h - .1, w + .12, d + .12, .1, "metal", .03); })); }
      if (o.frame !== 0) for (let i = Math.max(up, 0); i < n; i++) { const z = .12 + i * h, P = [[x, y], [x + w, y], [x + w, y + d], [x, y + d]], a = k.css("ink", .34); for (const p of P) k.line([[p[0], p[1], z], [p[0], p[1], z + h]], a, 2, [6, 6]); k.line([...P, P[0]].map(p => [p[0], p[1], z + h]), a, 2, [6, 6]); }
      if (o.flag && v >= n) k.at(0, 0, .12 + n * h, () => model.flag(k, { s: .7, tone: "good", icon: "check" }));
    },
    /* o.icon on the cloth. A flag marks a date: a milestone */
    flag(k, o = {}) {
      const s = o.s || 1, H = 2.1 * s; k.shadow(ring(0, 0, .3), .14, .5, .15, .06); k.tube(0, 0, 0, .26 * s, .1, "metal"); k.line([[0, 0, .1], [0, 0, H]], k.css("metal"), 5 * s);
      const col = o.col || o.tone || "accent"; k.face([0, 0, H], [Q, -Q, 0], [0, 0, -1], c => { const w = 120 * s, h = 76 * s, a = 5 * s * Math.sin(k.t * 2.6), g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, css(k.m(col).l)); g.addColorStop(.5, css(k.m(col).t)); g.addColorStop(1, css(k.m(col).r)); c.beginPath(); c.moveTo(2, 0); c.bezierCurveTo(w * .35, -9 * s + a, w * .65, 9 * s - a, w, 0); c.lineTo(w, h); c.bezierCurveTo(w * .65, h + 9 * s - a, w * .35, h - 9 * s + a, 2, h); c.closePath(); c.fillStyle = g; c.fill(); if (o.icon) icon(c, o.icon, w * .5, h * .5, h * .72, lum(k.col(col)) > .6 ? "#14201c" : "#ffffff", css(k.m(col).t)); });
    },
    /* one stage of a PERT network, like in the course: its number above, the earliest date on the left, the latest on the right */
    node(k, o = {}) {
      const R = 92, n = 7, ringCol = k.css(o.tone || "second"); k.shadow(ring(0, 0, .55), .2, .5, .2, .1); k.box(-.34, -.34, 0, .68, .68, .14, "metal", .06);
      for (let i = 0; i <= n; i++) facing(k, .1, (1 - i / n) * .13, c => { const y = -R; dot(c, 0, y, R, i === n ? "#f6fbfa" : k.css(mix(k.col("metal"), k.w.shade, .35))); if (i < n) return; c.strokeStyle = ringCol; c.lineWidth = 9; c.beginPath(); c.arc(0, y, R - 5, 0, TAU); c.stroke(); c.strokeStyle = "#20393d"; c.lineWidth = 4; c.beginPath(); c.moveTo(-R + 10, y); c.lineTo(R - 10, y); c.moveTo(0, y); c.lineTo(0, -10); c.stroke(); c.textAlign = "center"; c.textBaseline = "middle"; const put = (s, X, Y, f, q) => { c.fillStyle = q; c.font = `700 expanded ${f}px ${FONT}`; c.fillText(s == null ? "" : s, X, Y); }; put(o.id, 0, y - 38, 58, "#20393d"); put(o.a, -37, y + 38, 50, "#0a62b5"); put(o.b, 37, y + 38, 50, "#c42a1c"); });
    },
    /* bars on a plate. o.v: values, o.names, o.show: written on the bars, o.k: growth 0 to 1, o.line: second series (0 to 100), o.q: how much of it is drawn */
    columns(k, o = {}) {
      const v = o.v || [3, 2, 1], n = v.length, max = o.max || Math.max(...v), s = o.step || 1.12, w = n * s + .3, x = -w / 2, H = o.high || 2.6, g = o.k == null ? 1 : o.k; k.shadow(rect(x, -.75, w, 1.5, .05), .28, .5, .35, .12); k.box(x, -.75, 0, w, 1.75, .16, "dark", .06);
      v.forEach((q, i) => { const X = x + .15 + i * s, h = Math.max(.02, H * q / max * clamp(g * n - i * .5)), col = (o.cols || [])[i] || "second"; k.box(X + .1, -.55, .16, s - .2, 1, h, col, .04); if ((o.show || [])[i] && g > .6) k.top(X + .1, -.55, .16 + h, c => { c.fillStyle = lum(k.col(col)) > .56 ? "#101820" : "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.show[i], (s - .2) * 100 - 8, 32); c.fillText(o.show[i], (s - .2) * 50, 52); }); if ((o.names || [])[i]) k.top(X, .52, .16, c => { c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.names[i], s * 100 - 8, 26); c.fillText(o.names[i], s * 50, 22); }); });
      if (o.line && o.q > 0) { const p = o.line.map((q, i) => [x + .15 + (i + .5) * s, .1, .3 + H * 1.06 * q / 100]), m = 1 + (n - 1) * clamp(o.q), a = p.slice(0, Math.floor(m)); if (a.length < n) { const u = m - a.length, b = p[a.length - 1], e = p[a.length]; if (e && u > 0) a.push(b.map((z, i) => lerp(z, e[i], u))); } k.line(a, k.css("ink"), 5); for (const e of a) k.ball(...e, .11, "accent"); }
    },
    /* a large panel with a curve. o.kind: control, bell, scatter, hist, triangle. o.k: how much is drawn */
    wall(k, o = {}) {
      const w = o.wide || 4.4, h = o.high || 2.6, g = o.k == null ? 1 : o.k, A = k.css("accent"), pen = (c, col, l) => { c.strokeStyle = col; c.lineWidth = l; c.lineCap = c.lineJoin = "round"; };
      k.shadow(rect(-w / 2, -.25, w, .6, .06), .28, .5, .35, .12); for (const x of [-w * .36, w * .36]) k.box(x - .06, -.02, 0, .12, .12, .5, "metal", .02);
      k.lid(-w / 2, .12, .32, w, h, .16, "dark", (c, W, H) => {
        c.fillStyle = "#f5f9f8"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(30,60,70,.12)"; c.lineWidth = 2; for (let x = 0; x < W; x += 30) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
        if (o.kind === "bell") {
          const X = z => W * .5 + z * W * .125, Y = z => H * .86 - Math.exp(-z * z / 2) * H * .68, end = o.z == null ? -4 : o.z; c.beginPath(); c.moveTo(X(-3.8), H * .86); for (let z = -3.8; z <= Math.min(end, 3.8); z += .05) c.lineTo(X(z), Y(z)); c.lineTo(X(Math.max(-3.8, Math.min(end, 3.8))), H * .86); c.closePath(); c.fillStyle = k.css("good", .55); c.fill();
          pen(c, "#1d3a40", 6); c.beginPath(); for (let z = -3.8, i = 0; z <= -3.8 + 7.6 * g; z += .05, i++) c[i ? "lineTo" : "moveTo"](X(z), Y(z)); c.stroke(); pen(c, "#1d3a40", 4); c.beginPath(); c.moveTo(16, H * .86); c.lineTo(W - 16, H * .86); c.moveTo(X(0), H * .86); c.lineTo(X(0), H * .14); c.stroke(); if (end > -3.9) { pen(c, k.css("bad"), 6); c.beginPath(); c.moveTo(X(Math.min(end, 3.7)), H * .9); c.lineTo(X(Math.min(end, 3.7)), H * .3); c.stroke(); }
        } else if (o.kind === "control") {
          const Y = v => H * .5 - v * H * .28, v = o.v || [.2, -.3, .4, -.1, .5, -.5, .1, .3]; pen(c, k.css("bad"), 5); c.setLineDash([16, 12]); for (const q of [1, -1]) { c.beginPath(); c.moveTo(20, Y(q)); c.lineTo(W - 20, Y(q)); c.stroke(); } c.setLineDash([]); pen(c, k.css("good"), 5); c.beginPath(); c.moveTo(20, Y(0)); c.lineTo(W - 20, Y(0)); c.stroke();
          const n = Math.ceil(v.length * g), X = i => 36 + i * (W - 72) / (v.length - 1); pen(c, "#1d3a40", 5); c.beginPath(); for (let i = 0; i < n; i++) c[i ? "lineTo" : "moveTo"](X(i), Y(v[i])); c.stroke(); for (let i = 0; i < n; i++) { const out = Math.abs(v[i]) > 1; dot(c, X(i), Y(v[i]), out ? 15 : 9, out ? k.css("bad") : "#1d3a40"); if (out) { pen(c, k.css("bad"), 4); c.beginPath(); c.arc(X(i), Y(v[i]), 25, 0, TAU); c.stroke(); } }
        } else if (o.kind === "scatter") { const r = random(4), n = Math.floor(26 * g); for (let i = 0; i < n; i++) { const x = r(), y = x * .72 + (r() - .5) * .26 + .12; dot(c, 34 + x * (W - 68), H - 26 - y * (H - 60), 9, A); } if (g > .95) { pen(c, "#1d3a40", 5); c.beginPath(); c.moveTo(34, H - 26 - .12 * (H - 60)); c.lineTo(W - 34, H - 26 - .84 * (H - 60)); c.stroke(); } }
        else if (o.kind === "hist") { const v = o.v || [1, 3, 6, 9, 7, 4, 2], m = Math.max(...v); v.forEach((q, i) => { const s = (W - 60) / v.length, y = (H - 50) * q / m * g; c.fillStyle = A; c.fillRect(30 + i * s + 3, H - 20 - y, s - 6, y); }); pen(c, "#1d3a40", 4); c.beginPath(); c.moveTo(24, H - 20); c.lineTo(W - 24, H - 20); c.stroke(); }
      }, .1);
    },
    /* market stall with a striped roof */
    stall(k, o = {}) {
      const w = 2.2, d = 1.1, x = -w / 2, y = -d / 2, col = o.col || o.tone || "accent", n = 7, s = (w + .3) / n; k.shadow(rect(x - .1, y - .1, w + .2, d + .3, .05), .28, .5, .35, .12); for (const X of [x, x + w - .09]) k.box(X, y, 0, .09, .09, 2.3, "metal", .02);
      k.box(x, y + .15, 0, w, d - .15, .78, o.wood || "#c99a62", .03); k.box(x - .06, y + .1, .78, w + .12, d - .02, .08, "body", .03); const g = o.goods || ["#e5533d", "#f4a021", "#6fae2e"];
      g.forEach((q, i) => { const X = x + .14 + i * (w - .2) / g.length, W = (w - .2) / g.length - .1; k.box(X, y + .24, .86, W, .62, .13, "#a87a45", .02); for (let a = 0; a < 6; a++) k.ball(X + .13 + (a % 3) * (W - .26) / 2, y + .4 + (a > 2 ? .3 : 0), 1.06, .13, q); });
      for (const X of [x, x + w - .09]) k.box(X, y + d - .09, .86, .09, .09, 1.06, "metal", .02); const lit = k.m(col), pale = k.m("#fffdf4"), T = 2.42, B = 1.92, y0 = y - .12, y1 = y + d + .28; for (let i = 0; i < n; i++) { const X = x - .15 + i * s, m = i % 2 ? pale : lit; k.quad([[X, y0, T], [X + s, y0, T], [X + s, y1, B], [X, y1, B]], css(m.t)); k.quad([[X, y1, B], [X + s, y1, B], [X + s, y1, B - .2], [X, y1, B - .2]], css(m.l)); }
      if (o.text) k.at(0, y1 + .01, 0, () => k.left(-.75, 0, 2.62, c => { rr(c, 0, 0, 150, 44, 6); c.fillStyle = k.css("dark"); c.fill(); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.text, 136, 28); c.fillText(o.text, 75, 23); }));
    },
    shop(k, o = {}) {
      const w = o.wide || 2.7, d = 2, h = o.high || 2, x = -w / 2, y = -d / 2, col = o.col || o.tone || "accent", W = w * 100, ink = lum(k.col(col)) > .6 ? "#1b3325" : "#ffffff"; k.shadow(rect(x, y, w, d, .04), .3, .55, .4, .14); k.box(x, y, 0, w, d, h, o.wall || "body", .03); k.box(x - .07, y - .07, h, w + .14, d + .14, .14, "metal", .03);
      k.left(x, y + d, h, c => { c.fillStyle = k.css(col); rr(c, 10, 8, W - 20, 46, 5); c.fill(); c.fillStyle = ink; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, o.text || "Shop", W - 40, 34); c.fillText(o.text || "Shop", W / 2, 32); c.fillStyle = o.open === 0 ? "#6b7568" : "#ffe7a3"; rr(c, 16, 92, W * .5, 76, 4); c.fill(); c.strokeStyle = k.css("dark"); c.lineWidth = 5; c.stroke(); c.fillStyle = k.css("dark"); rr(c, W * .66, 88, W * .24, h * 100 - 88, 4); c.fill(); c.fillStyle = o.open === 0 ? "#6b7568" : "#ffe7a3"; rr(c, W * .66 + 9, 98, W * .24 - 18, 56, 3); c.fill(); });
      k.right(x + w, y + d, h, c => { for (const X of [26, 116]) { c.fillStyle = o.open === 0 ? "#6b7568" : "#ffe7a3"; rr(c, X, 60, 58, 60, 4); c.fill(); c.strokeStyle = k.css("dark"); c.lineWidth = 4; c.stroke(); } });
      const n = 8, s = w / n, a = k.m(col), b = k.m("#fffdf4"), T = h - .56, B = h - .92, y0 = y + d, y1 = y0 + .62; for (let i = 0; i < n; i++) { const X = x + i * s, m = i % 2 ? b : a; k.quad([[X, y0, T], [X + s, y0, T], [X + s, y1, B], [X, y1, B]], css(m.t)); k.quad([[X, y1, B], [X + s, y1, B], [X + s, y1, B - .15], [X, y1, B - .15]], css(m.l)); }
    },
    /* the golden circle: three discs, the smallest on top. o.items from the outside to the inside, o.on: the one that is lit */
    rings(k, o = {}) {
      const R = [2.25, 1.55, .85], it = o.items || [["What", "metal"], ["How", "second"], ["Why", "accent"]]; k.shadow(ring(0, 0, 2.25), .35, .5, .35, .12);
      it.forEach(([s, col], i) => { const on = o.on === i, z = i * .34, c1 = on ? o.lit || "accent" : col; if (on) k.glow(0, 0, z, R[i] * 1.5, c1, .5); k.tube(0, 0, z, R[i], .34, c1); });
      it.forEach(([s, col], i) => { const c1 = o.on === i ? o.lit || "accent" : col; floorText(k, s, i === 2 ? 0 : (R[i] + R[i + 1]) / 2, i * .34 + .345, i === 2 ? 48 : 40, lum(k.col(c1)) > .5 ? "#14261b" : "#ffffff", i === 2 ? 150 : 210); });
    },
    /* round target on two legs. o.hit: 0 (the arrow is far) to 1 (in the middle) */
    aim(k, o = {}) {
      const R = 108; k.shadow(rect(-.7, -.7, 1.4, 1.4, .3), .22, .5, .25, .1); k.line([[-.5, .5, .02], [-.12, .12, 1.4]], k.css("metal"), 7); k.line([[.5, -.5, .02], [.12, -.12, 1.4]], k.css("metal"), 7);
      const n = 7; for (let i = 0; i <= n; i++) facing(k, .32, (1 - i / n) * .14, c => { if (i < n) return dot(c, 0, -R, R, k.css(mix(k.col("metal"), k.w.shade, .4))); [1, .8, .6, .4, .2].forEach((q, j) => dot(c, 0, -R, R * q, j % 2 ? "#fffdf6" : k.css(o.tone || "second"))); });
      if (o.hit != null) { const p = k.P(0, 0, 1.4), far = (1 - clamp(o.hit)) * 3.4 * k.U, c = k.c, U = k.U / 72; c.save(); c.translate(p[0] + far, p[1] + far * .42); c.rotate(.4); c.strokeStyle = k.css("dark"); c.lineWidth = 7 * U; c.lineCap = "round"; c.beginPath(); c.moveTo(0, 0); c.lineTo(92 * U, 0); c.stroke(); c.fillStyle = k.css("accent"); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(66 * U, 0); c.lineTo(84 * U, s * 15 * U); c.lineTo(108 * U, s * 15 * U); c.lineTo(94 * U, 0); c.closePath(); c.fill(); } c.restore(); }
    },
    coins(k, o = {}) { const n = o.n == null ? 12 : Math.round(o.n), P = [[-.45, -.35], [.5, -.4], [.05, .45]]; k.shadow(ring(0, 0, .9), .22, .45, .2, .1); P.forEach((p, j) => { const m = Math.max(0, Math.min(8, Math.ceil((n - j) / 3))); for (let i = 0; i < m; i++) k.tube(p[0] + ((i * 5 + j) % 3 - 1) * .02, p[1], i * .13, .42, .11, "#f2c337", { edge: .5 }); if (m) k.at(p[0], p[1], m * .13, () => k.arc(.27, "rgba(120,80,0,.45)", 3)); }); },
    /* people standing together. o.n: how many */
    crowd(k, o = {}) { const P = [[0, 0], [-.75, .35], [.7, -.3], [-.35, -.75], [.45, .6], [-1.3, -.35], [1.3, .3], [.15, -1.35], [-.15, 1.25], [1, -1.05], [-1.05, 1.05]], cols = o.cols || ["accent", "second", "good", "warn", "#5b7fd6", "#b0589a"], skin = ["#c98f64", "#e2b48c", "#a86f48"], hair = ["#1d171c", "#4b2e1c", "#2b2320"]; P.slice(0, Math.round(o.n || 5)).map((p, i) => [p, i]).sort((a, b) => a[0][0] + a[0][1] - b[0][0] - b[0][1]).forEach(([p, i]) => k.at(p[0], p[1], 0, () => model.person(k, { col: cols[i % cols.length], skin: skin[i % 3], hair: hair[(i + 1) % 3], long: i % 2, seed: i * 1.7, pose: i % 4 === 2 ? "hold" : "" }))); },
    tree(k, o = {}) { const s = o.s || 1; k.shadow(ring(0, 0, .6 * s), .3, .5, .35, .15); k.tube(0, 0, 0, .1 * s, .8 * s, "#8a6238"); k.ball(-.2 * s, .05, 1.15 * s, .5 * s, o.col || "#5f9a3a"); k.ball(.25 * s, -.05, 1.3 * s, .48 * s, o.col || "#6dab43"); k.ball(0, 0, 1.65 * s, .46 * s, o.col || "#7cbb4d"); },
    cone(k, o = {}) { k.box(-.28, -.28, 0, .56, .56, .07, "dark", .04); for (let i = 0; i < 9; i++) k.tube(0, 0, .07 + i * .075, .22 - i * .022, .08, i === 3 || i === 4 || i === 7 ? "#ffffff" : o.col || "accent", { edge: .02 }); },
    bricks(k, o = {}) { const n = o.n || 4, col = o.col || "brick"; k.shadow(rect(-.8, -.5, 1.6, 1, .03), .2, .5, .25, .1); k.box(-.85, -.55, 0, 1.7, 1.1, .1, "#a87a45", .02); for (let i = 0; i < n; i++) { const a = i % 2 ? .02 : 0; k.box(-.8 + a, -.5, .1 + i * .24, 1.56, 1, .23, col, .02); k.left(-.8 + a, .5, .33 + i * .24, c => { c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = 3; for (let x = i % 2 ? 26 : 52; x < 156; x += 52) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 23); c.stroke(); } }); k.right(.76 + a, .5, .33 + i * .24, c => { c.strokeStyle = "rgba(255,255,255,.3)"; c.lineWidth = 3; c.beginPath(); c.moveTo(50, 0); c.lineTo(50, 23); c.stroke(); }); } }
  });

  /* Adds a soft glow around everything bright. */
  const small = {};
  const bloom = (c, w, h, amount = .3) => {
    if (!amount) return;
    const s = 6, key = w + "x" + h, v = small[key] || (small[key] = canvas(w / s, h / s)), g = v.getContext("2d");
    g.globalCompositeOperation = "copy"; g.filter = "brightness(.86) contrast(2.1) blur(2.4px)"; g.drawImage(c.canvas, 0, 0, w, h, 0, 0, v.width, v.height);
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "lighter"; c.globalAlpha = amount; c.imageSmoothingQuality = "high"; c.drawImage(v, 0, 0, w, h); c.restore();
  };

  const worlds = {};
  return { facing, floorText, fit, C, TAU, FONT, Kit, model, icon, screen, worlds, bloom, canvas, random, rect, ring, cog, rr, dot, mix, css, rgb, lum, clamp, lerp, ease, out, back, icons: Object.keys(I) };
})();
