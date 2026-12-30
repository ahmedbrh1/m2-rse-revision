/* One visual world per module: its colours, what objects stand on, and its background.
   paint(k, W, H): the still background, drawn once around the origin.  live(k): what moves in it. */
{
  const { rect, ring, css, mix, rr, dot, icon, random, TAU, C } = ISO, W = ISO.worlds;
  const fill = (k, w, h, g) => { k.c.fillStyle = g; k.c.fillRect(-w / 2, -h / 2, w, h); };
  const radial = (k, w, y, stops) => { const g = k.c.createRadialGradient(0, y, 10, 0, y, w * .62); stops.forEach(([p, c]) => g.addColorStop(p, c)); return g; };
  const vignette = (k, w, h, col, a) => { const g = k.c.createRadialGradient(0, 0, h * .42, 0, 0, w * .64); g.addColorStop(0, css(col, 0)); g.addColorStop(1, css(col, a)); fill(k, w, h, g); };
  const grid = (k, col, a, step, from, to) => { for (let i = from; i <= to; i += step) { k.line([[i, from], [i, to]], css(col, a), 1.6); k.line([[from, i], [to, i]], css(col, a), 1.6); } };
  const circuit = (k, r, n, col, a, reach = 12) => {                                                  // lines along the axes, with round nodes
    for (let i = 0; i < n; i++) {
      let x = Math.round(r() * reach * 2 - reach), y = Math.round(r() * reach * 2 - reach); const p = [[x, y]]; let d = r() < .5;
      for (let j = 0; j < 3; j++) { const l = Math.round(1 + r() * 4) * (r() < .5 ? -1 : 1); if (d) x += l; else y += l; d = !d; p.push([x, y]); }
      k.line(p, css(col, a), 2); for (const [q, s] of [[p[0], 1], [p[3], .7]]) k.at(q[0], q[1], 0, () => { k.arc(.2 * s, css(col, a * 1.8), 2); k.arc(.07, css(col, a * 2.4), 4); });
    }
  };

  /* ---------- Network Attacks: a dark violet server room ---------- */
  const cabinet = (c, w, h, r, leds) => {
    let g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2c2160"); g.addColorStop(1, "#5a4b96"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = "rgba(190,175,255,.4)"; c.lineWidth = 3; c.strokeRect(1.5, 1.5, w - 3, h - 3);
    c.fillStyle = "#130c2e"; c.fillRect(14, 14, w - 28, h - 78); c.fillStyle = "#a99fd4"; c.fillRect(6, h - 54, w - 12, 46); c.fillStyle = "rgba(20,10,60,.35)"; for (let i = 0; i < 9; i++) c.fillRect(22 + i * (w - 44) / 9, h - 42, 5, 24);
    for (let i = 0; i < 9; i++) {
      const y = 22 + i * (h - 92) / 9, H = (h - 92) / 9 - 8, q = r();
      c.fillStyle = q < .62 ? "#30256a" : "#1d1547"; c.fillRect(22, y, w - 44, H);
      if (q < .62) {
        for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) if (r() < .72) { c.fillStyle = r() < .55 ? "#ff4fa6" : "#38e1ff"; const X = 32 + a * 13, Y = y + 9 + b * (H - 14) / 3; c.fillRect(X, Y, 8, 6); if (r() < .12) leds.push([X + 4, Y + 3]); }
        const bw = (w - 150) * (.4 + r() * .6); c.fillStyle = r() < .6 ? "rgba(56,225,255,.85)" : "rgba(150,130,255,.85)"; c.fillRect(112, y + H * .24, bw, 7); c.fillStyle = "rgba(160,150,230,.5)"; c.fillRect(112, y + H * .6, bw * .7, 5);
      } else { c.fillStyle = "rgba(160,150,230,.25)"; for (let a = 0; a < 3; a++) c.fillRect(32, y + 9 + a * (H - 12) / 3, w - 66, 3); }
    }
  };
  W.attacks = {
    name: "attacks", top: .26, active: "#38e1ff", accent: "#ff3d84", second: "#38e1ff", good: "#2ee59d", bad: "#ff2a45", warn: "#ffb02e", probe: "#38e1ff",
    body: "#bdb3dd", metal: "#8f83bb", dark: "#30285c", slab: "#71689c", gap: "#150f30", brick: "#c2386f",
    edge: ["#f3eeff", .55], neon: 0, round: 1, shade: [34, 16, 96], sheen: .3, shadow: 1, bloom: .26, darkGear: 1, leds: ["#38e1ff", "#ff4fa6", "#8f8bff"],
    screen: ["#b4f3ff", "#3aa9ea", "#ffffff", "rgba(255,255,255,.4)", "rgba(255,255,255,.8)"], ink: "#ffffff", dim: "#c9bff0", card: "#1a123c", line: "#8b7be0", sky: "#120a2c",
    base(k, w, col, on, toned) { const r = w * .53; k.shadow(ring(0, 0, r), .34, .6, .3, .12); k.arc(r + .3, on > .02 || toned ? k.css(col, .4 + .6 * on) : k.css("line", .55), 2 + 3.5 * on); k.tube(0, 0, 0, r, .26, "slab"); k.arc(r - .13, "rgba(255,255,255,.16)", 2, 0, TAU, .26); },
    paint(k, w, h) {
      const c = k.c, r = random(11), a = 9, H = 6.2, n = 12; this.points = [];
      fill(k, w, h, radial(k, w, k.U, [[0, "#58478f"], [.42, "#372b6c"], [1, "#150d33"]]));
      grid(k, "#b7a4f5", .17, 2, -a, 27); for (let i = 0; i < 34; i++) { const x = -a + 2 * Math.floor(r() * 12), y = -a + 2 * Math.floor(r() * 12); k.quad([[x, y, 0], [x + 2, y, 0], [x + 2, y + 2, 0], [x, y + 2, 0]], css("#cdbcff", .025 + r() * .05), false); }
      for (let i = 0; i < n; i++) { const p = -a + i * 2.5, s = []; k.face([p, -a, H], [1, 0, 0], [0, 0, -1], c => cabinet(c, 246, H * 100, r, s)); s.forEach(q => this.points.push([k.P(p + q[0] / 100, -a, H - q[1] / 100), r()])); const t = []; k.face([-a, p + 2.5, H], [0, -1, 0], [0, 0, -1], c => cabinet(c, 246, H * 100, r, t)); t.forEach(q => this.points.push([k.P(-a, p + 2.5 - q[0] / 100, H - q[1] / 100), r()])); }
      k.quad([[-a, -a, H], [27, -a, H], [27, -a, H + 9], [-a, -a, H + 9]], "#150d34", false); k.quad([[-a, -a, H], [-a, 27, H], [-a, 27, H + 9], [-a, -a, H + 9]], "#1a113d", false);
      const g = c.createLinearGradient(0, -h / 2, 0, h * .12); g.addColorStop(0, "rgba(14,7,40,.5)"); g.addColorStop(.7, "rgba(14,7,40,.08)"); g.addColorStop(1, "rgba(14,7,40,0)"); fill(k, w, h, g);
      k.glow(1.5, 1.5, 0, 10, "#ffb3dc", .13); vignette(k, w, h, "#0a0420", .62);
    },
    live(k) { const c = k.c; for (const [p, f] of this.points) { const a = .5 + .5 * Math.sin(k.t * (2 + f * 4) + f * 40); if (a > .55) { c.fillStyle = f < .5 ? `rgba(120,240,255,${a * .8})` : `rgba(255,130,200,${a * .8})`; c.fillRect(p[0] - 3, p[1] - 2, 6, 5); } } }
  };

  /* ---------- Mobile application development and security: a green neon fortress ---------- */
  W.mobile = {
    name: "mobile", top: .2, accent: "#1dff9a", second: "#17e6cf", good: "#1dff9a", bad: "#ff4d5e", warn: "#ffd23f", probe: "#7dfcff",
    body: "#0f5241", metal: "#1a7564", dark: "#07281f", slab: "#0a3428", gap: "#021009", brick: "#0d4636",
    edge: ["#35ffa8", .9], neon: 1, round: .28, shade: [0, 22, 17], sheen: .08, shadow: .8, bloom: .42, darkGear: 1, leds: ["#1dff9a", "#17e6cf", "#c4ffe2"],
    screen: ["#0a3a2d", "#04190f", "#1dff9a", "rgba(29,255,154,.2)", "rgba(110,255,190,.6)"], ink: "#f0fff8", dim: "#93e0c1", card: "#03170f", line: "#1dff9a", sky: "#010705",
    base(k, w, col, on) { const h = w / 2; k.arc(h * 1.36, k.css(col, .3 + .6 * on), 2 + 2 * on); k.arc(h * 1.52, k.css(col, .22 + .4 * on), 3, k.t * .4, k.t * .4 + 1.3); k.arc(h * 1.52, k.css(col, .22 + .4 * on), 3, k.t * .4 + Math.PI, k.t * .4 + Math.PI + 1.3); k.box(-h, -h, 0, w, w, .2, "slab", .3); k.top(-h, -h, .2, c => { c.strokeStyle = k.css(col, .28); c.lineWidth = 3; c.strokeRect(20, 20, w * 100 - 40, w * 100 - 40); }); },
    paint(k, w, h) {
      const c = k.c, r = random(5); fill(k, w, h, radial(k, w, k.U * .6, [[0, "#0b6a50"], [.34, "#05332700".slice(0, 7)], [.7, "#021510"], [1, "#010605"]]));
      for (let i = 0; i < 110; i++) { const x = (r() - .5) * w, y = (r() - .62) * h, l = 60 + r() * 260, g = c.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, "rgba(29,255,154,0)"); g.addColorStop(1, `rgba(29,255,154,${.06 + r() * .16})`); c.strokeStyle = g; c.lineWidth = 2; c.setLineDash([3, 7]); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + l); c.stroke(); } c.setLineDash([]);
      circuit(k, r, 26, "#1dff9a", .12, 15);
      [2.6, 5.2, 7.9, 11].forEach((q, i) => { k.arc(q, css("#1dff9a", .34 - i * .06), 2.2); k.arc(q + .22, css("#17e6cf", .22 - i * .04), 5, 0, TAU, 0, [2, 12]); });
      k.alpha(.62, () => { for (let i = 0; i < 46; i++) { const t = Math.PI * .72 + i / 45 * Math.PI * 1.06, x = Math.cos(t) * 9.4, y = Math.sin(t) * 9.4; k.at(x, y, 0, () => { k.box(-.36, -.36, 0, .72, .72, i % 9 === 4 ? 2.1 : 1.15, "dark", 0, { edge: .55 }); if (i % 2 === 0) k.box(-.36, -.36, i % 9 === 4 ? 2.1 : 1.15, .72, .72, .28, "dark", 0, { edge: .6 }); }); } });
      vignette(k, w, h, "#000403", .86);
    },
    live(k) { const c = k.c, r = random(9); for (const [q, s, l] of [[5.2, .16, 1.1], [5.2, -.1, .5], [7.9, .1, 1.6], [11, -.07, 1.2]]) k.arc(q, k.css("accent", .7), 3, k.t * s, k.t * s + l); for (let i = 0; i < 26; i++) { const x = (r() - .5) * 2300, y = ((r() * 1000 + k.t * (60 + r() * 90)) % 1000) - 640; c.fillStyle = `rgba(120,255,200,${.5 * (1 - Math.abs(y + 140) / 500)})`; c.fillRect(x, y, 2.5, 12); } }
  };

  /* ---------- Quality of Service: dark slate, white hologram icons, coloured ticks ---------- */
  W.qos = {
    name: "qos", top: .16, accent: "#ff8f26", second: "#4bb3ff", good: "#43e07a", bad: "#ff5a5a", warn: "#ffd23f", probe: "#4bb3ff",
    body: "#bccbda", metal: "#8299b0", dark: "#26394f", slab: "#3a5269", gap: "#0e1824", brick: "#8a4a3a",
    edge: ["#ffffff", .7], neon: 0, round: 1, shade: [14, 30, 56], sheen: .34, shadow: .95, bloom: .2, darkGear: 1, leds: ["#43e07a", "#4bb3ff", "#ff9d2e"],
    screen: ["#1b3247", "#0c1823", "#ffffff", "rgba(255,255,255,.2)", "rgba(255,255,255,.65)"], ink: "#ffffff", dim: "#a9c1d6", card: "#0f1c29", line: "#9fc0de", sky: "#0a1118",
    base(k, w, col, on, toned) { const r = w * .52, q = on > .02 || toned; k.shadow(ring(0, 0, r), .3, .5, .26, .1); k.arc(r + .2, q ? k.css(col, .5 + .5 * on) : "rgba(255,255,255,.4)", 2 + 2.5 * on); k.arc(r + .38, "rgba(255,255,255,.3)", 7, 0, TAU, 0, [2, 13]); k.arc(r + .38, q ? k.css(col, .95) : "rgba(255,255,255,.55)", 3, k.t * .5, k.t * .5 + .9); k.tube(0, 0, 0, r, .16, "slab"); },
    paint(k, w, h) {
      const c = k.c, r = random(3), g = c.createLinearGradient(-w * .4, -h * .5, w * .35, h * .5); g.addColorStop(0, "#3d5872"); g.addColorStop(.42, "#1f3142"); g.addColorStop(1, "#0a1118"); fill(k, w, h, g);
      grid(k, "#ffffff", .045, 2, -14, 20);
      [4, 7.4, 7.7, 11.4].forEach((q, i) => k.arc(q, `rgba(255,255,255,${[.1, .08, .16, .07][i]})`, [2, 2, 9, 2][i], 0, TAU, 0, i === 2 ? [2, 22] : null));
      const sheet = (x, y, s, cols) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = "rgba(255,255,255,.17)"; c.lineWidth = 2.5; rr(c, 0, 0, 150, 190, 8); c.stroke(); rr(c, 50, -10, 50, 18, 5); c.stroke(); cols.forEach((q, i) => { c.strokeStyle = css(q, .5); c.lineWidth = 5; c.beginPath(); c.moveTo(18, 42 + i * 36); c.lineTo(26, 51 + i * 36); c.lineTo(41, 31 + i * 36); c.stroke(); c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 5; c.beginPath(); c.moveTo(58, 42 + i * 36); c.lineTo(128 - (i % 2) * 22, 42 + i * 36); c.stroke(); }); c.restore(); };
      sheet(-w * .47, -h * .3, 1.15, ["#43e07a", "#4bb3ff", "#ff9d2e", "#43e07a"]); sheet(-w * .37, h * .16, .85, ["#43e07a", "#43e07a", "#4bb3ff"]); sheet(w * .36, h * .2, 1, ["#4bb3ff", "#ff9d2e", "#43e07a"]); sheet(w * .43, -h * .42, .8, ["#43e07a", "#4bb3ff"]);
      for (let i = 0; i < 70; i++) dot(c, (r() - .5) * w, (r() - .5) * h, 1 + r() * 2, `rgba(255,255,255,${.06 + r() * .16})`); vignette(k, w, h, "#04080d", .75);
    },
    live(k) { k.arc(7.4, "rgba(255,255,255,.4)", 3, k.t * .12, k.t * .12 + .7); k.arc(4, k.css("accent", .5), 3, -k.t * .16, -k.t * .16 + .5); k.arc(11.4, k.css("second", .4), 3, k.t * .07, k.t * .07 + .5); }
  };

  /* ---------- Cloud and virtualization: deep blue, cyan servers, light beams ---------- */
  W.cloud = {
    name: "cloud", top: .24, accent: "#19d8ff", second: "#8c7bff", good: "#3df0a8", bad: "#ff5470", warn: "#ffc93d", probe: "#8be9ff",
    body: "#1aa6ea", metal: "#1a80d0", dark: "#233a9e", slab: "#125fae", gap: "#07203c", brick: "#2a49c4",
    edge: ["#d2f8ff", .8], neon: 0, round: .7, shade: [6, 22, 92], sheen: .36, shadow: .95, bloom: .24, darkGear: 1, leds: ["#ffffff", "#b5f4ff", "#7df9ff"],
    screen: ["#0d4678", "#072743", "#19d8ff", "rgba(125,230,255,.24)", "rgba(210,248,255,.75)"], ink: "#ffffff", dim: "#a6def2", card: "#05243b", line: "#2fd5ff", sky: "#041a2c",
    base(k, w, col, on) { const h = w / 2; for (let i = 0; i < 3; i++) { const q = (k.t * .3 + i / 3) % 1; k.arc(h * (1.12 + q * .7), k.css(col, (.32 + .5 * on) * (1 - q)), 2.4); } k.shadow(rect(-h, -h, w, w, .3), .34, .5, .3, .12); k.box(-h, -h, 0, w, w, .24, "slab", .42); k.top(-h, -h, .24, c => { rr(c, 14, 14, w * 100 - 28, w * 100 - 28, 26); c.strokeStyle = "rgba(255,255,255,.3)"; c.lineWidth = 2.5; c.stroke(); }); },
    paint(k, w, h) {
      const c = k.c, r = random(21), g = c.createLinearGradient(-w * .45, -h * .5, w * .4, h * .5); g.addColorStop(0, "#0e6a8f"); g.addColorStop(.4, "#073a59"); g.addColorStop(1, "#041a2c"); fill(k, w, h, g);
      c.fillStyle = "rgba(2,14,36,.4)"; c.beginPath(); c.moveTo(w * .16, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h / 2); c.lineTo(-w * .1, h / 2); c.closePath(); c.fill();
      const q = c.createRadialGradient(-w * .22, -h * .2, 10, -w * .22, -h * .2, w * .34); q.addColorStop(0, "rgba(25,216,255,.3)"); q.addColorStop(1, "rgba(25,216,255,0)"); fill(k, w, h, q);
      circuit(k, r, 34, "#8fe9ff", .15, 14); [3.4, 6.4, 9.8].forEach((v, i) => k.arc(v, css("#19d8ff", .16 - i * .035), 2)); vignette(k, w, h, "#010a14", .7);
    },
    live(k) { const c = k.c, r = random(4); for (let i = 0; i < 46; i++) { const x = (r() - .5) * 2300, s = 24 + r() * 50, p = (r() * 1200 + k.t * s) % 1200, a = Math.min(1, p / 200, (1200 - p) / 300) * (.25 + r() * .5); dot(c, x, 600 - p, 1.6 + r() * 2.6, `rgba(140,240,255,${a})`); } }
  };

  /* ---------- Parallel architecture: gold and copper on a dark circuit board ---------- */
  const bus = (k, r, n, a) => {                                                                       // bundles of parallel tracks
    const all = []; for (let i = 0; i < n; i++) {
      let x = Math.round(r() * 26 - 13), y = Math.round(r() * 26 - 13); const l1 = 3 + Math.round(r() * 5), l2 = 2 + Math.round(r() * 6), s1 = r() < .5 ? 1 : -1, s2 = r() < .5 ? 1 : -1, m = 2 + Math.floor(r() * 4), along = r() < .5;
      for (let j = 0; j < m; j++) { const o = j * .26, p = along ? [[x, y + o], [x + s1 * (l1 + (s1 * s2 > 0 ? -o : o)), y + o], [x + s1 * (l1 + (s1 * s2 > 0 ? -o : o)), y + o + s2 * l2]] : [[x + o, y], [x + o, y + s1 * (l1 + (s1 * s2 > 0 ? -o : o))], [x + o + s2 * l2, y + s1 * (l1 + (s1 * s2 > 0 ? -o : o))]]; k.line(p, css("#ffb938", a), 2); k.at(p[2][0], p[2][1], 0, () => k.arc(.07, css("#ffd98a", a * 2), 3)); all.push(p); }
    } return all;
  };
  W.parallel = {
    name: "parallel", top: .26, accent: "#ffc23c", second: "#35e0c8", good: "#5fe08a", bad: "#ff4f4f", warn: "#ff8a3d", probe: "#35e0c8",
    body: "#cfbb98", metal: "#c08a45", dark: "#33281b", slab: "#5b4427", gap: "#140d06", brick: "#a34a2a",
    edge: ["#ffe2a6", .6], neon: 0, round: .6, shade: [48, 18, 6], sheen: .3, shadow: 1, bloom: .24, darkGear: 1, leds: ["#ffb938", "#35e0c8", "#ff8a3d"],
    screen: ["#3a2b17", "#1c140a", "#ffb938", "rgba(255,200,110,.2)", "rgba(255,226,170,.65)"], ink: "#fffaf0", dim: "#e2c899", card: "#1c140a", line: "#d59a3f", sky: "#0f0904",
    base(k, w, col, on) { const h = w / 2; k.shadow(rect(-h, -h, w, w, .1), .34, .6, .3, .12); const n = 9, pins = s => { for (let i = 0; i < n; i++) { const p = -h + .18 + i * (w - .52) / (n - 1), q = s ? h - .05 : -h - .26; k.box(q, p, 0, .31, .16, .08, "#e0b155", 0, { edge: .15 }); k.box(p, q, 0, .16, .31, .08, "#e0b155", 0, { edge: .15 }); } }; pins(0); k.box(-h, -h, .02, w, w, .24, "slab", .12); pins(1); k.top(-h, -h, .26, c => { c.strokeStyle = k.css(col, .45 + .55 * on); c.lineWidth = 3 + 3 * on; c.strokeRect(15, 15, w * 100 - 30, w * 100 - 30); }); },
    paint(k, w, h) { const r = random(17); fill(k, w, h, radial(k, w, k.U * .5, [[0, "#5a3f1c"], [.42, "#2a1d0d"], [1, "#0d0804"]])); this.tracks = bus(k, r, 52, .2); k.alpha(.55, () => { for (const [x, y, s] of [[-9, -4, 1.6], [-4, -9.5, 1.3], [-12, 3, 1.2], [4, -12, 1.5], [12, -7, 1.1], [-7, 11, 1.3], [11, 6, 1]]) k.at(x, y, 0, () => { k.box(-s, -s, 0, s * 2, s * 2, .34, "dark", .05, { edge: .3 }); }); }); vignette(k, w, h, "#060301", .8); },
    live(k) { this.tracks.forEach((p, i) => { if (i % 3) return; const q = (k.t * .22 + i * .137) % 1.6; if (q > 1) return; const at = u => { const a = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]), b = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]), d = u * (a + b); return d < a ? [ISO.lerp(p[0][0], p[1][0], d / a), ISO.lerp(p[0][1], p[1][1], d / a)] : [ISO.lerp(p[1][0], p[2][0], (d - a) / b), ISO.lerp(p[1][1], p[2][1], (d - a) / b)]; }; const P = at(q), T = at(Math.max(0, q - .1)); k.line([T, P], css("#ffe3a3", .85 * Math.sin(q * Math.PI)), 3.5); }); }
  };

  /* ---------- Scientific Writing: a writer's desk, paper and ink, a red pen. This world is light ---------- */
  W.writing = {
    name: "writing", top: .2, accent: "#e0322f", second: "#2f4fa3", good: "#17864f", bad: "#d11f2f", warn: "#c97a00", probe: "#2f4fa3", light: 1,
    body: "#fbf7ec", metal: "#c9bda3", dark: "#2b3458", slab: "#fffdf6", gap: "#6b5f4a", brick: "#a8553c",
    edge: ["#ffffff", .9], neon: 0, round: .3, shade: [104, 78, 44], sheen: .22, shadow: .62, bloom: 0, darkGear: 1, leds: ["#e0322f", "#2f4fa3", "#17864f"],
    screen: ["#fffdf6", "#f0e9d8", "#e0322f", "#e3dac4", "#cdbf9f"], ink: "#1d2440", dim: "#5b5344", card: "#1d2440", line: "#7f86a8", sky: "#efe5d0", title: "#1d2440", cardInk: "#ffffff", cardDim: "#c9cfe6", bar: "rgba(29,36,64,.18)",
    base(k, w, col, on, toned) { const h = w / 2; k.shadow(rect(-h, -h, w, w, .05), .3, .5, .28, .12); for (let i = 0; i < 3; i++) k.box(-h + (i % 2) * .06, -h + (i % 2) * .05, i * .065, w, w, .055, "slab", .04); k.top(-h, -h, .19, c => { const W = w * 100; c.strokeStyle = "rgba(47,79,163,.22)"; c.lineWidth = 2; for (let y = 34; y < W - 10; y += 26) { c.beginPath(); c.moveTo(8, y); c.lineTo(W - 8, y); c.stroke(); } c.strokeStyle = "rgba(224,50,47,.5)"; c.lineWidth = 3; c.beginPath(); c.moveTo(34, 4); c.lineTo(34, W - 4); c.stroke(); }); if (on > .02 || toned) { const a = .35 + .65 * Math.max(on, toned ? .4 : 0); k.arc(h * 1.34, k.css(col, a), 5, .2, .2 + Math.PI * 1.96); k.arc(h * 1.4, k.css(col, a * .7), 3, .5, Math.PI * 2.1); } },
    paint(k, w, h) {
      const c = k.c, r = random(8); fill(k, w, h, radial(k, w, 0, [[0, "#fbf4e4"], [.5, "#efe3ca"], [1, "#d9c7a3"]]));
      for (let i = -15; i < 22; i += .9) k.line([[-22, i], [26, i]], "rgba(47,79,163,.13)", 1.6); k.line([[-9.4, -20], [-9.4, 24]], "rgba(224,50,47,.35)", 3); k.line([[-9.15, -20], [-9.15, 24]], "rgba(224,50,47,.2)", 2);
      const words = [["Aa", -13, 4, 3], ["[1]", 10, -9, 2.6], ["¶", -5, -11, 3.2], ["“ ”", 12, 5, 3], ["&", -12, -6, 3], ["?", 4, 12, 2.6], [";", -4, 12, 3]]; for (const [s, x, y, z] of words) k.face([x, y, 0], [1, 0, 0], [0, 1, 0], c => { c.fillStyle = "rgba(29,36,64,.055)"; c.font = `700 expanded ${z * 100}px ${ISO.FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, 0, 0); });
      k.at(9.5, 9.2, 0, () => { k.arc(1, "rgba(120,72,30,.2)", 9); k.arc(.96, "rgba(120,72,30,.14)", 4, .4, 4.2); }); k.at(-10.5, 9, 0, () => ISO.model.pencil(k, { col: "second" }), .5); k.at(11.6, -4.6, 0, () => ISO.model.pencil(k, {}), -.9);
      for (let i = 0; i < 40; i++) dot(c, (r() - .5) * w, (r() - .5) * h, 1 + r() * 2.4, `rgba(90,64,30,${.05 + r() * .1})`); vignette(k, w, h, "#7a5a28", .34);
    },
    live(k) { for (const [x, y, l, s] of [[-7.4, 6.12, 5, 0], [3.2, -7.38, 4.4, 2.4], [5.6, 7.02, 3.6, 4.6]]) { const q = ((k.t + s) % 7) / 7, a = q < .35 ? q / .35 : 1, f = q > .75 ? 1 - (q - .75) / .25 : 1; k.line(Array.from({ length: 14 }, (_, i) => [x + l * a * i / 13, y + .06 * Math.sin(i * 1.9)]), `rgba(224,50,47,${.42 * f})`, 3.4); } }
  };

  /* ---------- Advanced Project Management: a building site that stands on its own blueprint ---------- */
  const hazard = (c, w, h, a, b) => { c.fillStyle = b; c.fillRect(0, 0, w, h); c.fillStyle = a; c.beginPath(); for (let x = -h; x < w; x += 26) { c.moveTo(Math.max(0, x), h); c.lineTo(Math.min(w, x + 13), h); c.lineTo(Math.min(w, x + 13 + h), 0); c.lineTo(Math.min(w, x + h), 0); } c.fill(); };
  const plan = (k, x, y, w, d, a) => {                                                                // outline of a flat, with walls, doors and a dimension line
    const col = css("#dffaff", a), L = (p, l = 2) => k.line(p, col, l); for (const o of [0, .16]) L([[x + o, y + o], [x + w - o, y + o], [x + w - o, y + d - o], [x + o, y + d - o], [x + o, y + o]], o ? 1.5 : 3); L([[x + w * .42, y], [x + w * .42, y + d * .55]], 3); L([[x + w * .42, y + d * .55], [x + w * .75, y + d * .55]], 3); k.at(x + w * .42, y + d, 0, () => k.arc(.8, col, 2, Math.PI, Math.PI * 1.5));
    L([[x, y + d + .7], [x + w, y + d + .7]]); for (const q of [x, x + w]) L([[q - .14, y + d + .84], [q + .14, y + d + .56]], 3); L([[x + w + .7, y], [x + w + .7, y + d]]); for (const q of [y, y + d]) L([[x + w + .56, q + .14], [x + w + .84, q - .14]], 3);
  };
  W.projects = {
    name: "projects", top: .22, active: "#ffcf3f", accent: "#ff6a4d", second: "#6fdcff", good: "#4fe08b", bad: "#ff3358", warn: "#ffcf3f", probe: "#6fdcff",
    body: "#e2eceb", metal: "#8fb0b2", dark: "#17414a", slab: "#3f7981", gap: "#06191c", brick: "#c8583f",
    edge: ["#ffffff", .6], neon: 0, round: .4, shade: [6, 48, 60], sheen: .3, shadow: 1, bloom: .14, darkGear: 1, leds: ["#4fe08b", "#ffcf3f", "#6fdcff"],
    screen: ["#12525d", "#08303a", "#ffcf3f", "rgba(255,255,255,.2)", "rgba(255,255,255,.7)"], ink: "#ffffff", dim: "#b9dcdd", card: "#07282f", line: "#84cbd0", sky: "#052129",
    base(k, w, col, on, toned) { const h = w / 2, q = on > .02 || toned, a = q ? k.css(col) : "#7fa9ac", b = q ? "#15262a" : "#2c5a61"; k.shadow(rect(-h, -h, w, w, .05), .32, .6, .32, .12); k.box(-h, -h, 0, w, w, .22, "slab", .05); k.left(-h, h, .22, c => hazard(c, w * 100, 17, a, b)); k.right(h, h, .22, c => hazard(c, w * 100, 17, a, b)); k.top(-h, -h, .22, c => { const W = w * 100; c.strokeStyle = q ? k.css(col, .9) : "rgba(255,255,255,.4)"; c.lineWidth = q ? 5 : 3; for (const [x, y, sx, sy] of [[14, 14, 1, 1], [W - 14, 14, -1, 1], [W - 14, W - 14, -1, -1], [14, W - 14, 1, -1]]) { c.beginPath(); c.moveTo(x + sx * 34, y); c.lineTo(x, y); c.lineTo(x, y + sy * 34); c.stroke(); } }); },
    paint(k, w, h) {
      const c = k.c, r = random(13); fill(k, w, h, radial(k, w, k.U * .4, [[0, "#17808b"], [.42, "#0c505c"], [1, "#04242c"]]));
      grid(k, "#c9f6ff", .05, .5, -16, 21); grid(k, "#c9f6ff", .12, 2.5, -15, 20);
      plan(k, -13.4, -1.4, 5.2, 4.4, .26); plan(k, 1.6, -13.6, 5.4, 4, .24); plan(k, 9.6, 3.4, 4.4, 5, .2); plan(k, -3.2, 10, 5.6, 4, .2); for (const [x, y, q] of [[-8.6, -8.4, 2.6], [12.6, -4.6, 1.8], [-10.6, 9.4, 1.7]]) k.at(x, y, 0, () => { k.arc(q, css("#dffaff", .24), 2.4); k.arc(q * .62, css("#dffaff", .2), 2, 0, TAU, 0, [8, 8]); k.line([[-q * 1.25, 0], [q * 1.25, 0]], css("#dffaff", .22), 1.8); k.line([[0, -q * 1.25], [0, q * 1.25]], css("#dffaff", .22), 1.8); });
      k.alpha(.6, () => { k.at(-9.6, -9.6, 0, () => ISO.model.crane(k, { high: 6.4, len: 4.6, turn: .5, drop: 2.2, load: "second" })); k.at(-12.4, 1.2, 0, () => ISO.model.bricks(k, {})); k.at(3.6, -12.4, 0, () => ISO.model.bricks(k, { n: 3 })); for (const [x, y] of [[-8.7, 5.6], [-7.9, 6.3], [8.3, -6.8], [12.2, 1.6]]) k.at(x, y, 0, () => ISO.model.cone(k, {})); });
      vignette(k, w, h, "#021318", .74);
    },
    live(k) { const q = (k.t * .16) % 1; k.line([[-13.4 + 5.2 * q, 3.7], [-13.4 + 5.2 * Math.min(1, q + .16), 3.7]], "rgba(255,207,63,.8)", 4); k.line([[9.6 + 4.4 * q, 9.1], [9.6 + 4.4 * Math.min(1, q + .16), 9.1]], "rgba(255,207,63,.7)", 4); for (const [x, y, z] of [[-9.6, -9.6, 7.45]]) if (Math.sin(k.t * 3) > 0) k.glow(x, y, z, .7, "bad", .9, 1); }
  };

  /* ---------- Entrepreneurship: a sunny market street. This world is light ---------- */
  const front = (c, w, h, r, i) => {                                                                  // the front of a shop
    const wall = ["#fff4dc", "#f7e3c8", "#eef0d2", "#ffe9d6", "#e6efe0"][i % 5], stripe = ["#c3d911", "#ff7a45", "#2f9d8f", "#e0523f", "#7b9b1e"][(i * 2) % 5]; c.fillStyle = wall; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(60,70,40,.25)"; c.lineWidth = 3; c.strokeRect(1, 1, w - 2, h - 2); c.fillStyle = "rgba(60,70,40,.18)"; c.fillRect(0, 0, w, 13);
    for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) { const x = 24 + b * (w - 30) / 3, y = 34 + a * 104; c.fillStyle = r() < .3 ? "#ffe39a" : "#a9c9c6"; rr(c, x, y, 48, 66, 4); c.fill(); c.strokeStyle = "#ffffff"; c.lineWidth = 6; c.stroke(); c.beginPath(); c.moveTo(x + 24, y); c.lineTo(x + 24, y + 66); c.stroke(); }
    c.fillStyle = "#2b4a37"; c.fillRect(14, h - 128, w - 28, 128); c.fillStyle = "#ffeeb8"; rr(c, 24, h - 112, w * .52, 84, 4); c.fill(); rr(c, w * .66, h - 112, w * .24, 112, 4); c.fill(); const n = 9, s = (w - 12) / n; for (let a = 0; a < n; a++) { c.fillStyle = a % 2 ? "#fffdf4" : stripe; c.beginPath(); c.moveTo(6 + a * s, h - 168); c.lineTo(6 + a * s + s, h - 168); c.lineTo(6 + a * s + s, h - 118); c.arc(6 + a * s + s / 2, h - 118, s / 2, 0, Math.PI); c.closePath(); c.fill(); }
  };
  W.business = {
    name: "business", top: .16, active: "#8ea300", accent: "#c3d911", second: "#ff7a45", good: "#1c9a55", bad: "#d8313f", warn: "#f0a000", probe: "#ff7a45", light: 1, onAccent: "#1b3325",
    body: "#fffaf0", metal: "#c7ccb4", dark: "#264634", slab: "#f1f3dd", gap: "#7d8768", brick: "#d7764d",
    edge: ["#ffffff", .8], neon: 0, round: .6, shade: [60, 78, 48], sheen: .24, shadow: .58, bloom: 0, darkGear: 1, leds: ["#1c9a55", "#ff7a45", "#c3d911"],
    screen: ["#fffdf4", "#eef2d8", "#8ea300", "#e2e7c6", "#c7cfa4"], ink: "#1b3325", dim: "#4b5e4c", card: "#1b3325", line: "#8fa56c", sky: "#e4ebcd", title: "#1b3325", cardInk: "#ffffff", cardDim: "#cfdcc0", bar: "rgba(27,51,37,.18)",
    base(k, w, col, on, toned) { const r = w * .53, q = on > .02 || toned; k.shadow(ring(0, 0, r), .3, .5, .28, .12); k.tube(0, 0, 0, r, .16, "slab"); k.arc(r - .14, q ? k.css(col, .5 + .5 * on) : "rgba(60,84,48,.28)", q ? 5 : 2.5, 0, TAU, .16); if (q) k.arc(r + .2, k.css(col, .6 * Math.max(on, .4)), 4); },
    paint(k, w, h) {
      const c = k.c, r = random(6), a = 9, H = 5.4, n = 11; fill(k, w, h, radial(k, w, k.U, [[0, "#f6f7e4"], [.5, "#e7edd0"], [1, "#c4d1a4"]]));
      for (let i = 0; i < 300; i++) { const x = -a + Math.floor(r() * 32), y = -a + Math.floor(r() * 32); k.quad([[x, y, 0], [x + 1, y, 0], [x + 1, y + 1, 0], [x, y + 1, 0]], css(r() < .5 ? "#ffffff" : "#8c9a62", .05 + r() * .12), false); } grid(k, "#6f8050", .13, 1, -a, 24);
      for (let i = 0; i < n; i++) { const p = -a + i * 2.7; k.face([p, -a, H], [1, 0, 0], [0, 0, -1], c => front(c, 262, H * 100, r, i)); k.face([-a, p + 2.7, H], [0, -1, 0], [0, 0, -1], c => { front(c, 262, H * 100, r, i + 2); c.fillStyle = "rgba(40,60,40,.12)"; c.fillRect(0, 0, 262, H * 100); }); }
      k.quad([[-a, -a, H], [27, -a, H], [27, -a, H + 9], [-a, -a, H + 9]], "#d5ebe6", false); k.quad([[-a, -a, H], [-a, 27, H], [-a, 27, H + 9], [-a, -a, H + 9]], "#c8e3df", false);
      k.quad([[-a, -a + 1.1, 0], [27, -a + 1.1, 0], [27, -a, 0], [-a, -a, 0]], css("#8c9a62", .3), false); k.quad([[-a + 1.1, -a, 0], [-a + 1.1, 27, 0], [-a, 27, 0], [-a, -a, 0]], css("#8c9a62", .36), false);
      for (const [x, y, s] of [[-7, -3.4, 1.2], [-3.6, -7.1, 1.25], [4.4, -7.2, 1.15], [-7.1, 5, 1.2], [11.4, -6.6, 1.2], [-6.4, 11.6, 1.1]]) k.at(x, y, 0, () => ISO.model.tree(k, { s })); vignette(k, w, h, "#5d7038", .36);
    },
    live(k) { const c = [["#ff7a45", 0], ["#2f9d8f", 11], ["#5b7fd6", 21]]; for (const [col, s] of c) { const q = ((k.t * .62 + s) % 34) - 9; k.alpha(.85, () => k.at(q, -7.6, 0, () => ISO.model.person(k, { col, seed: s, s: .92 }))); } }
  };

  /* ---------- a light, neutral world for anything else ---------- */
  W.plain = {
    name: "plain", top: .2, accent: "#ff4f17", second: "#1d4f9e", good: "#12a150", bad: "#e0152b", warn: "#f0a000", probe: "#1d4f9e",
    body: "#eef0f5", metal: "#c5c9d6", dark: "#3a3c48", slab: "#e6e8ef", gap: "#5c6072", edge: ["#ffffff", .8], neon: 0, round: 1, shade: [70, 78, 150], sheen: .2, shadow: .5, bloom: 0, leds: ["#27c46b"],
    screen: ["#ffffff", "#eceff6", "#ff4f17", "#dfe2ec", "#c8ccda"], ink: "#1c1c1d", dim: "#555557", card: "#ffffff", line: "#bcbdbc", sky: "#dfe0df",
    base(k, w, col, on) { const h = w / 2; k.shadow(rect(-h, -h, w, w, .5), .34, .3, .34, .14); k.box(-h, -h, 0, w, w, .2, "slab", .5); },
    paint(k, w, h) { fill(k, w, h, radial(k, w, 0, [[0, "#f3f4f3"], [1, "#d3d5d4"]])); grid(k, "#3a3c60", .06, 2, -16, 20); }, live() {}
  };

  /* ---------- Dark mode: the same worlds in the evening. Darker, in their own colour, never black ----------
     scenes.js and campus.js take W.x.night while the switch is on. The videos never use it.
     veil: colour and strength over the still background.   front: the same over the objects. */
  const evening = (id, veil, o = {}) => { const day = W[id]; day.night = Object.assign(Object.create(day), { name: day.name + "-night", paint(k, w, h) { day.paint.call(this, k, w, h); fill(k, w, h, css(...veil)); } }, o); };
  evening("attacks", ["#2a1a66", .55], { sky: "#1d1346" }); evening("mobile", ["#084a36", .55], { sky: "#07301f" }); evening("qos", ["#20394f", .6], { sky: "#182b3d" }); evening("cloud", ["#084568", .55], { sky: "#07324d" }); evening("parallel", ["#432d10", .55], { sky: "#2b1e0c" }); evening("projects", ["#0a4853", .55], { sky: "#083640" });

  /* the desk of the writer under a lamp: ink blue, the paper stays light */
  evening("writing", null, {
    light: 0, accent: "#ff5f59", second: "#6f8df0", good: "#35b377", warn: "#ef9f2c", probe: "#6f8df0", mark: "#ff8a84", onAccent: "#ffffff",
    body: "#efe5cf", metal: "#a79d86", slab: "#eadfc7", gap: "#1a2042", edge: ["#ffffff", .5], shade: [26, 30, 74], sheen: .16, shadow: 1, ink: "#fdf8ec", dim: "#cdd2ea", sky: "#20284d", front: ["#5a3c0c", .14],
    paint(k, w, h) {
      const c = k.c, r = random(8); fill(k, w, h, radial(k, w, 0, [[0, "#4f5c9c"], [.5, "#323d74"], [1, "#20294f"]]));
      for (let i = -15; i < 22; i += .9) k.line([[-22, i], [26, i]], "rgba(200,212,255,.1)", 1.6); k.line([[-9.4, -20], [-9.4, 24]], "rgba(255,110,104,.42)", 3); k.line([[-9.15, -20], [-9.15, 24]], "rgba(255,110,104,.24)", 2);
      const words = [["Aa", -13, 4, 3], ["[1]", 10, -9, 2.6], ["¶", -5, -11, 3.2], ["“ ”", 12, 5, 3], ["&", -12, -6, 3], ["?", 4, 12, 2.6], [";", -4, 12, 3]]; for (const [s, x, y, z] of words) k.face([x, y, 0], [1, 0, 0], [0, 1, 0], c => { c.fillStyle = "rgba(255,255,255,.06)"; c.font = `700 expanded ${z * 100}px ${ISO.FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, 0, 0); });
      k.at(9.5, 9.2, 0, () => { k.arc(1, "rgba(255,214,150,.2)", 9); k.arc(.96, "rgba(255,214,150,.14)", 4, .4, 4.2); }); k.at(-10.5, 9, 0, () => ISO.model.pencil(k, { col: "second" }), .5); k.at(11.6, -4.6, 0, () => ISO.model.pencil(k, {}), -.9);
      for (let i = 0; i < 40; i++) dot(c, (r() - .5) * w, (r() - .5) * h, 1 + r() * 2.4, `rgba(255,255,255,${.04 + r() * .1})`); k.glow(0, 0, 0, 11, "#ffdc9a", .2); vignette(k, w, h, "#141a3a", .5);
    }
  });

  /* the market street in the evening: the shops are open, and small lamps hang over the street */
  const lamps = (c, w, h, r) => { for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) if (r() < .55) { const x = 24 + b * (w - 30) / 3, y = 34 + a * 104; c.fillStyle = "#ffd987"; rr(c, x + 3, y + 3, 42, 60, 3); c.fill(); c.strokeStyle = "rgba(90,70,30,.6)"; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 24, y + 3); c.lineTo(x + 24, y + 63); c.stroke(); } c.fillStyle = "#ffe6a6"; rr(c, 24, h - 101, w * .52, 73, 4); c.fill(); rr(c, w * .66, h - 101, w * .24, 101, 4); c.fill(); };
  evening("business", null, {
    light: 0, active: "#c3d911", mark: "#d3e838", body: "#eee4c8", metal: "#95a37c", slab: "#556e3b", gap: "#2a3d1b", edge: ["#ffffff", .42], shade: [24, 40, 12], sheen: .16, shadow: 1, ink: "#fbfdf0", dim: "#d3e0b4", sky: "#24381c", front: ["#3a3408", .13],
    paint(k, w, h) {
      const c = k.c, r = random(41), a = 9, H = 5.4, n = 11; W.business.paint.call(this, k, w, h); c.save(); c.globalCompositeOperation = "multiply"; fill(k, w, h, "#62803f"); c.restore();
      k.quad([[-a, -a, H], [27, -a, H], [27, -a, H + 9], [-a, -a, H + 9]], "#2c4422", false); k.quad([[-a, -a, H], [-a, 27, H], [-a, 27, H + 9], [-a, -a, H + 9]], "#273e1f", false);
      for (let i = 0; i < n; i++) { const p = -a + i * 2.7; k.face([p, -a, H], [1, 0, 0], [0, 0, -1], c => lamps(c, 262, H * 100, r)); k.face([-a, p + 2.7, H], [0, -1, 0], [0, 0, -1], c => lamps(c, 262, H * 100, r)); k.glow(p + 1.2, -a + 1.2, 0, 2.4, "#ffd27a", .3); k.glow(-a + 1.2, p + 1.5, 0, 2.4, "#ffd27a", .3); }
      for (const [p, q] of [[1.5, 1.5], [7.5, 7.5], [13.5, 13.5]]) { const at = t => [-a + (p + a) * t, q + (-a - q) * t, 5 - 1.5 * 4 * t * (1 - t)], m = 6 + Math.round(p); k.line(Array.from({ length: 25 }, (_, i) => at(i / 24)), "rgba(20,32,10,.75)", 2.4); for (let i = 1; i < m; i++) { const z = at(i / m); k.glow(z[0], z[1], z[2] - .12, .7, "#ffd27a", .75, 1); const s = k.P(z[0], z[1], z[2] - .12); dot(c, s[0], s[1], 5, "#fff3cf"); } }
      vignette(k, w, h, "#1a2b10", .5);
    }
  });
}
