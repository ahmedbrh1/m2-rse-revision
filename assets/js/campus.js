/* The picture of the home page: one island for each module around a calendar, clockwise in the order of the exams.
   Each island has the colours of its own world (worlds.js), so it looks like the page behind it.
     RS.campus(host, modules, o)   o.next: number of the next exam, -1 when all are finished
                                   o.placed(list): called after each change of size, with the place of each island in pixels
     returns { hot(i) }: lifts island i and shows its date on the calendar, -1: none */
{
  const { TAU, FONT, model, css, mix, rr, icon, ring, rect, clamp, fit, worlds } = ISO;
  const SIDE = 5, s = SIDE / 2;                                                                          // size of an island
  const RING = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];                   // wide screens
  const TOWER = [[-1, -2], [1, -2], [0, -1], [-1, 0], [1, 0], [0, 1], [-1, 2], [1, 2]].map(([u, v]) => [(u + v * 1.32) / 2, (v * 1.32 - u) / 2]);   // phones: five rows

  const night = {
    name: "home", accent: "#ff3d84", second: "#9fb4ff", good: "#43e07a", bad: "#ff4d5e", warn: "#ffc23c", body: "#eceef6", metal: "#8d93b4", dark: "#262941", slab: "#4a4f78",
    edge: ["#ffffff", .5], neon: 0, round: .6, shade: [16, 16, 52], sheen: .3, shadow: 1, darkGear: 1, leds: ["#ffffff", "#9fb4ff"], ink: "#ffffff", card: "#14152a", line: "#8d93b4", sky: "#0e0f1c"
  };

  /* the colours of the city: normal, and in dark mode deep indigo with the lights on.  win, cold: how many windows are lit, warm or blue */
  const CITY = [{ ground: ["#4b4f79", "#282b47", "#0e0f1c"], block: "#1a1c33", roof: ["#2f3355", "#2a2d4d", "#34385c"], win: .17, cold: .25, off: "rgba(8,9,24,.5)", edge: "14,15,28", light: .5 }, { ground: ["#3d3599", "#221d66", "#120f38"], block: "#1a1650", roof: ["#2b2672", "#262164", "#302a7c"], win: .46, cold: .56, off: "rgba(9,7,34,.55)", edge: "18,15,56", light: .85 }], mood = () => CITY[RS.dark && RS.dark() ? 1 : 0];

  /* fn draws at (x, y, z), f times smaller or larger, turned by a */
  const put = (k, x, y, z, f, fn, a = 0) => { const p = k.P(x, y, z), c = k.c, o = k.o, was = k.a; c.save(); c.translate(p[0], p[1]); c.scale(f, f); k.o = [0, 0, 0]; k.a = was + a; fn(k); k.o = o; k.a = was; c.restore(); };
  const by = list => list.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
  const tiles = (c, col, step, w = 2.5) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let i = step; i < SIDE * 100; i += step) { c.moveTo(i, 0); c.lineTo(i, SIDE * 100); c.moveTo(0, i); c.lineTo(SIDE * 100, i); } c.stroke(); };
  const wave = (c, x, y, l) => { c.beginPath(); for (let i = 0; i <= 16; i++) c[i ? "lineTo" : "moveTo"](x + l * i / 16, y + 5 * Math.sin(i * 1.7)); c.stroke(); };

  /* paint: on the ground, in a square of 500.   things: what stands there, drawn once.   live: what moves, always above the things */
  const ISLES = {
    "network-attacks": {
      ground: "#4d3f94", L: [[1.4, -1.35, -Math.PI / 2], [-1.35, 1.4, 0], [1.3, 1.25, -Math.PI / 4]],
      paint(c) { c.fillStyle = "rgba(205,190,255,.13)"; for (const [x, y] of [[0, 1], [3, 0], [1, 3], [4, 3], [2, 4]]) c.fillRect(x * 100, y * 100, 100, 100); tiles(c, "rgba(205,190,255,.3)", 100); },
      things(k) {
        k.glow(-.7, -.7, 0, 2.6, "bad", .5); for (const [x, y] of this.L) k.beam([[-.6, -.6, .02], [x, y, .02]], "bad", 3.4, 1);
        put(k, -.8, -.8, 0, .92, () => model.hub(k, { r: 1.08, units: 3 })); for (const [x, y, a] of this.L) put(k, x, y, 0, .8, () => model.laptop(k, { screen: "bug" }), a);
      },
      live(k) { this.L.forEach(([x, y], i) => { const q = 1 - (k.t * .5 + i * .37) % 1, f = .42 + q * .2; k.glow(-.7 + (x + .7) * f, -.7 + (y + .7) * f, .05, .5, "bad", .9); }); }
    },
    mobile: {
      ground: "#0d4a37",
      paint(c) { tiles(c, "rgba(29,255,154,.2)", 50, 2); c.strokeStyle = "rgba(29,255,154,.75)"; c.lineWidth = 5; c.strokeRect(64, 64, 372, 372); },
      wall(k, h, side) { for (let i = 0; i < 7; i++) { const p = -2.3 + i * .66, box = (x, y, w, d) => { k.box(x, y, 0, w, d, h, "dark", 0, { edge: .8 }); if (i % 2 === 0) k.box(x, y, h, w, d, .24, "dark", 0, { edge: .8 }); }; if (side < 0) { box(p, -2.34, .62, .34); box(-2.34, p, .34, .62); } else if (i < 6) { box(p, 2, .62, .34); box(2, p, .34, .62); } } },
      things(k) {
        this.wall(k, .8, -1); k.glow(0, 0, 0, 2.6, "accent", .55); [1.35, 1.7].forEach((r, i) => k.arc(r, k.css("accent", .9 - i * .4), 4 - i)); k.tube(0, 0, 0, 1.1, .16, "dark");
        put(k, -.12, -.12, .16, 1.32, () => model.phone(k, { screen: "dark:guard" })); this.wall(k, .4, 1); k.box(2, 2, 0, .34, .34, .95, "dark", 0, { edge: .9 });
      },
      live(k) { k.arc(1.95, k.css("second", .9), 4, k.t * .8, k.t * .8 + 1.2); for (const [x, y, f] of [[1.45, -1.3, 0], [-1.3, 1.45, 2]]) { const z = 1.15 + .1 * Math.sin(k.t * 1.6 + f); k.glow(x, y, z + .5, .9, "accent", .5, 1); k.at(x, y, z, () => model.plate(k, { s: .95, z: 0, icon: "guard" })); } }
    },
    qos: {
      ground: "#3a5876",
      paint(c) { tiles(c, "rgba(255,255,255,.07)", 100); c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = 4; for (const [r, d] of [[205, []], [232, [4, 16]]]) { c.setLineDash(d); c.beginPath(); c.arc(250, 250, r, 0, TAU); c.stroke(); } c.setLineDash([]); },
      things(k) { put(k, .15, .15, 0, .62, () => RS.scenes.qos.things(k, { n: 0, hot: -1 })); },
      live(k) { ["accent", "good", "second"].forEach((q, i) => k.arc(2.05, k.css(q), 6, k.t * .5 + i * 2.1, k.t * .5 + i * 2.1 + .8)); put(k, .1, .1, 0, .7, () => RS.scenes.qos.air(k, {})); }
    },
    cloud: {
      ground: "#1272b8", P: [[1.2, -1.25], [-1.25, 1.2], [1.2, 1.2]],
      paint(c) { tiles(c, "rgba(210,248,255,.12)", 100); c.strokeStyle = "rgba(216,251,255,.75)"; c.lineWidth = 5; c.lineJoin = "round"; c.strokeRect(120, 120, 260, 260); for (const [x, y] of [[120, 120], [380, 120], [120, 380], [380, 380]]) { c.beginPath(); c.arc(x, y, 15, 0, TAU); c.fillStyle = "#d8fbff"; c.fill(); } },
      things(k) { for (const [x, y] of this.P) put(k, x, y, 0, .86, () => { k.shadow(rect(-.85, -.85, 1.7, 1.7, .1), .25, .5, .3, .1); model.server(k, { units: 2, w: 1.7 }); k.at(0, 0, 1.19, () => k.light(1.3, 1.3, "#d8fbff", .6)); }); },
      live(k) { for (const [x, y] of this.P) k.line([[x, y, 1.1], [x, y, 2.2]], "rgba(230,252,255,.8)", 2.6); k.at(.3, .3, 0, () => { k.glow(0, 0, 3, 2.4, "accent", .45, 1); model.cloud(k, { s: 1.05, z: 1.5 }); }); }
    },
    parallel: {
      ground: "#4d381d",
      paint(c) { c.strokeStyle = "rgba(255,194,60,.35)"; c.lineWidth = 4; for (let i = 0; i < 9; i++) for (const [a, b] of [[0, 34], [466, 500]]) { c.beginPath(); c.moveTo(a, 90 + i * 40); c.lineTo(b, 90 + i * 40); c.moveTo(90 + i * 40, a); c.lineTo(90 + i * 40, b); c.stroke(); } },
      things(k) { put(k, 0, 0, 0, .45, () => RS.scenes.parallel.things(k, { n: 7, hot: 3 })); },
      live(k) { put(k, 0, 0, 0, .45, () => RS.scenes.parallel.air(k, { hot: -1 })); }
    },
    "scientific-writing": {
      ground: "#f1e4c6", night: "#46528f",
      paint(c, k) { const on = !k.w.light; c.strokeStyle = on ? "rgba(214,224,255,.26)" : "rgba(47,79,163,.2)"; c.lineWidth = 2.5; c.beginPath(); for (let i = 45; i < 500; i += 45) { c.moveTo(0, i); c.lineTo(500, i); } c.stroke(); c.strokeStyle = on ? "rgba(255,122,116,.75)" : "rgba(224,50,47,.5)"; c.lineWidth = 4; c.beginPath(); c.moveTo(40, 0); c.lineTo(40, 500); c.stroke(); },
      things(k) {
        by([[-9, () => k.at(-.35, -.05, 0, () => {
          k.shadow(rect(-1.55, -1.85, 3.1, 3.7, .05), .3, .5, .25, .1); for (let i = 0; i < 3; i++) k.box(-1.55 + i % 2 * .07, -1.85 + i % 2 * .05, i * .07, 3.1, 3.7, .06, "slab", .04);
          k.top(-1.55, -1.85, .2, c => { c.fillStyle = k.css("dark"); rr(c, 52, 28, 190, 26, 5); c.fill(); rr(c, 52, 66, 120, 14, 5); c.fill(); for (let i = 0; i < 11; i++) { c.fillStyle = "rgba(38,44,78,.36)"; rr(c, 52, 104 + i * 23, [216, 196, 222, 140][i % 4], 10, 5); c.fill(); } c.strokeStyle = k.css("accent"); c.lineWidth = 6; c.lineCap = "round"; wave(c, 90, 143, 90); wave(c, 150, 235, 90); c.beginPath(); c.ellipse(120, 291, 50, 17, -.05, 0, Math.PI * 2.08); c.stroke(); icon(c, "check", 272, 44, 46, k.css("good")); });
        })], [.2, () => put(k, 1.75, -1.55, 0, .82, () => model.page(k, { title: "Paper", tone: "second" }))], [3.4, () => put(k, 1.75, 1.6, 0, .66, () => model.books(k, { units: 3, cols: ["second", "accent", "good"], icon: "book" }))]]);
      },
      live(k) { const q = (k.t * .22) % 1; k.at(-.7 + q * 1.2, .72 + .03 * Math.sin(k.t * 9), .2, () => put(k, .78, -.32, .4, .64, () => model.pencil(k, {}), Math.PI - .4)); }
    },
    "project-management": {
      ground: "#1a7f8c",
      paint(c) { tiles(c, "rgba(220,250,255,.12)", 50, 2); tiles(c, "rgba(220,250,255,.2)", 250, 3); c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 4; c.setLineDash([16, 12]); c.strokeRect(38, 38, 424, 424); c.setLineDash([]); },
      things(k) { by([[.8, () => put(k, 1, -.2, 0, .98, () => model.site(k, { n: 4, k: 3, wide: 2.1 }))], [1.1, () => put(k, -.75, 1.72, 0, .78, () => model.bricks(k, {}))], [2.7, () => put(k, .75, 1.85, 0, .78, () => model.person(k, { helmet: "warn", col: "accent" }))], [3.5, () => { k.at(1.95, 1.6, 0, () => model.cone(k, {})); k.at(1.55, 2.02, 0, () => model.cone(k, {})); }]]); },
      live(k) { put(k, -1.75, .1, 0, .76, () => model.crane(k, { high: 5, len: 4, turn: -.12 + .2 * Math.sin(k.t * .35), reach: .62 + .25 * Math.sin(k.t * .5), drop: .75 + .2 * Math.sin(k.t * .7), load: "accent" })); }
    },
    entrepreneurship: {
      ground: "#d8e3b0", night: "#58743a",
      paint(c, k) { const on = !k.w.light; c.fillStyle = on ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.4)"; for (const [x, y] of [[0, 2], [2, 0], [4, 1], [1, 4], [3, 3], [4, 4]]) c.fillRect(x * 100, y * 100, 100, 100); tiles(c, on ? "rgba(20,34,8,.3)" : "rgba(90,110,60,.22)", 100); if (on) k.glow(.2, .9, 0, 2.6, "#ffd27a", .4); },
      things(k) { by([[-.8, () => put(k, -.45, -.5, 0, .98, () => model.shop(k, { wide: 2.8, high: 2, text: "Shop" }))], [.1, () => put(k, 1.8, -1.6, 0, .8, () => model.tree(k, {}))], [2.2, () => put(k, 1.2, 1.15, 0, .8, () => { model.person(k, { col: "#5b7fd6", long: 1 }); k.at(.85, -.05, 0, () => model.person(k, { col: "second", seed: 2, skin: "#e2b48c" })); })], [.05, () => put(k, -1.8, 1.85, 0, .72, () => model.tree(k, {}))]]); },
      live(k) { const z = 2.55 + .08 * Math.sin(k.t * 1.5); k.at(-.45, -.5, 0, () => { k.glow(0, 0, z + .45, 1, "#fff6b0", .9, 1); ISO.facing(k, z, 0, c => icon(c, "idea", 0, -45, 92, k.css("warn"), "#fffbe0")); }); }
    }
  };

  /* slab: ground, coloured line, name on the left side, date on the right side */
  const slab = (k, h, F, m, isle, name, date) => {
    k.box(-s, -s, -h, SIDE, SIDE, h, !k.w.light && isle.night || isle.ground, .1); k.top(-s, -s, 0, c => { c.save(); rr(c, 3, 3, 494, 494, 8); c.clip(); isle.paint(c, k); c.restore(); });
    const ink = k.w.light ? k.w.ink : "#ffffff", H = h * 100, side = (text, x, align) => c => { c.fillStyle = m.colour; c.fillRect(0, H - 9, 500, 9); c.fillStyle = ink; c.font = `700 expanded ${F}px ${FONT}`; c.textAlign = align; c.textBaseline = "middle"; c.fillText(text, x, H / 2 - 3); };
    k.left(-s, s, 0, side(name, 24, "left")); k.right(s, s, 0, side(date, 476, "right"));
  };

  RS.campus = function (host, modules, o = {}) {
    const n = Math.min(modules.length, RING.length), next = o.next == null ? -1 : o.next, cv = document.createElement("canvas"), c = cv.getContext("2d"), calm = matchMedia("(prefers-reduced-motion: reduce)");
    const lift = modules.map(() => 0), worldOf = i => RS.worldOf(modules[i].id), colour = i => modules[i].colour, day = m => RS.date(m.exam), past = m => RS.daysUntil(m.exam) < 0;
    let W = 0, H = 0, d = 1, U = 40, h = .85, F = 46, ox = 0, oy = 0, spots = [], back, sprites = [], hub = null, shown = null, STEP = 6.8, hot = -1, raf = 0, seen = false, last = 0, born = 0; const t0 = performance.now();
    cv.setAttribute("aria-hidden", "true"); host.prepend(cv);

    /* ---------- pictures that are drawn once ---------- */
    const PAD = [4.8, 6.4];                                                                              // room around the middle of an island: sideways, upwards
    const sprite = (world, draw) => { const v = ISO.canvas(PAD[0] * 2 * U, (PAD[1] + s + h + .5) * U), g = v.getContext("2d"); g.translate(PAD[0] * U, PAD[1] * U); const k = new ISO.Kit(g, U, world); k.t = 1.2; draw(k); return v; };
    const isle = i => sprite(worldOf(i), k => { const m = modules[i], e = ISLES[m.id], old = past(m); if (old) k.grey = .8; slab(k, h, F, m, e, m.short, RS.dateText(m.exam, { day: "2-digit", month: "short" })); k.alpha(old ? .75 : 1, () => e.things(k)); if (old) put(k, 1.5, 1.5, 0, 1.2, () => { k.grey = 0; model.flag(k, { col: "#1c9a55", icon: "check" }); }); });
    /* the calendar in the middle */
    const calendar = i => sprite(night, k => {
      const m = modules[i], w = 2.2, name = !m ? "Finished" : i === next ? "Next exam" : m.short, left = m ? RS.daysUntil(m.exam) : 0, text = !m ? "" : left < 0 ? "done" : left === 0 ? "today" : left === 1 ? "tomorrow" : "in " + left + " days", col = m ? m.colour : night.good;
      k.box(-w, -w, -h, w * 2, w * 2, h * .72, "slab", .12); k.top(-w, -w, -h * .28, c => { c.strokeStyle = css(col, .95); c.lineWidth = 7; rr(c, 20, 20, w * 200 - 40, w * 200 - 40, 10); c.stroke(); c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 3; rr(c, 38, 38, w * 200 - 76, w * 200 - 76, 8); c.stroke(); });
      const T = h * 72, side = (s, x, align) => c => { c.fillStyle = "#ffffff"; c.textAlign = align; c.textBaseline = "middle"; c.font = `700 expanded ${F * .8}px ${FONT}`; c.fillText(s, x, T / 2 + 1); };
      k.left(-w, w, -h * .28, side(name, 18, "left")); k.right(w, w, -h * .28, side(text, w * 200 - 18, "right"));
      k.at(-.1, -.1, -h * .28, () => {
        k.shadow(rect(-1.25, -.5, 2.5, 1, .05), .3, .6, .35, .15); k.lid(-1.25, .5, 0, 2.5, 2.75, .7, "dark", (c, X, Y) => {
          c.fillStyle = "#fbfbfd"; c.fillRect(0, 0, X, Y); c.fillStyle = col; c.fillRect(0, 0, X, 62); c.fillStyle = "#14152a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 expanded 32px ${FONT}`; c.fillText(m ? day(m).toLocaleDateString("en-GB", { month: "long" }).toUpperCase() : "WELL", X / 2, 34);
          fit(c, String(m ? day(m).getDate() : "DONE"), X - 36, m ? 148 : 74); c.fillText(m ? day(m).getDate() : "DONE", X / 2, m ? 150 : 158); if (m) { c.font = `600 expanded 25px ${FONT}`; c.fillStyle = "#4d5070"; c.fillText(day(m).toLocaleDateString("en-GB", { weekday: "long" }), X / 2, 238); }
        }, .12);
        for (const x of [-.75, .75]) k.at(x, -.2, 2.55, () => { k.line([[0, .1, 0], [0, 0, .28], [0, -.22, .05]], "#dfe2f2", 5); });
      });
      k.at(1.85, .1, -h * .28, () => put(k, 0, 0, 0, .86, () => model.person(k, { col: col, seed: 1, pose: "hold" }))); k.at(-1.75, 1.35, -h * .28, () => put(k, 0, 0, 0, .86, () => model.person(k, { col: "second", long: 1, seed: 3 })));
    });

    /* a dark city around the islands. from: distance from the middle where it begins */
    function city(k, g, from) {
      const M = mood(), r = ISO.random(12), list = [], b = 2.6, m = Math.ceil(W / U / 2.4); for (let i = -m; i <= m; i++) for (let j = -m; j <= m; j++) { const x = i * b, y = j * b, a = r(), q = r(), z = r(); if (Math.max(Math.abs(x), Math.abs(y)) < from || a < .3) continue; const p = k.P(x, y, 0), X = p[0] + ox, Y = p[1] + oy; if (X < -3 * U || X > W + 3 * U || Y < -2 * U || Y > H + 5 * U) continue; list.push([x + y, x, y, q, z, X / W]); }
      list.sort((a, b) => a[0] - b[0]).forEach(([, x, y, q, z, X]) => { const w = 1.3 + q * .7, high = X < .4 ? .25 + z * .5 : .5 + z * z * 3.2; k.at(x, y, 0, () => { k.box(-w / 2, -w / 2, 0, w, w, high, M.block, 0, { edge: .06, top: M.roof[q * 3 | 0] }); const lit = c => { const cols = Math.floor(w * 100 / 30), rows = Math.floor(high * 100 / 34); for (let a = 0; a < cols; a++) for (let e = 0; e < rows; e++) { const v = r(); c.fillStyle = v < M.win ? "rgba(255,206,128,.8)" : v < M.cold ? "rgba(150,180,255,.45)" : M.off; c.fillRect(12 + a * 30, 12 + e * 34, 14, 17); } }; k.left(-w / 2, w / 2, high, lit); k.right(w / 2, w / 2, high, lit); }); });
      const v = g.createRadialGradient(0, 0, 12 * U, 0, 0, 25 * U); v.addColorStop(0, `rgba(${M.edge},0)`); v.addColorStop(1, `rgba(${M.edge},.88)`); g.fillStyle = v; g.fillRect(-ox, -oy, W, H);
    }
    function ground() {
      const M = mood(); back = ISO.canvas(W, H); const g = back.getContext("2d"), q = g.createRadialGradient(ox, oy, U, ox, oy, Math.max(W * .72, H)); [0, .45, 1].forEach((p, i) => q.addColorStop(p, M.ground[i])); g.fillStyle = q; g.fillRect(0, 0, W, H); g.translate(ox, oy);
      const k = new ISO.Kit(g, U, night), R = Math.ceil(Math.max(W, H) / U); for (let i = -R; i <= R; i++) { const a = i % 3 ? .035 : .085; k.line([[i, -R], [i, R]], `rgba(214,220,255,${a})`, 2); k.line([[-R, i], [R, i]], `rgba(214,220,255,${a})`, 2); }
      spots.forEach(([x, y], i) => { if (!past(modules[i])) k.glow(x, y, 0, 7.4, colour(i), M.light); }); city(k, g, W > H * 1.12 ? STEP + 4.2 : 99); spots.forEach(([x, y]) => k.at(x, y, 0, () => k.shadow(rect(-s, -s, SIDE, SIDE, .1), .55, .75, .5, .25))); if (W > H) k.shadow(rect(-2.2, -2.2, 4.4, 4.4, .1), .45, .7, .4, .2);
    }

    function size() {
      const r = host.getBoundingClientRect(), st = getComputedStyle(host), v = (name, or) => { const x = parseFloat(st.getPropertyValue(name)); return isNaN(x) ? or : x; }; if (!r.width || !r.height) return;
      d = Math.min(devicePixelRatio || 1, 1.75); W = Math.round(r.width * d); H = Math.round(r.height * d); cv.width = W; cv.height = H; const wide = W / H > 1.12, room = v("--room", 1), P = wide ? RING : TOWER; STEP = wide ? 6.8 : 6.1;
      U = wide ? Math.min(W * room / 33, H / 23.2) : Math.min(W / 19.8, H / 25); F = clamp(13 * d / U * 100, 44, 66); h = F * 1.9 / 100; spots = P.slice(0, n).map(p => [p[0] * STEP, p[1] * STEP]);
      const half = (wide ? 2 * STEP + SIDE : STEP + SIDE) * ISO.C * U; ox = wide ? W - half - v("--right", .02) * W : W / 2; oy = H * .5 + (wide ? 1.3 : 1.6) * U;
      sprites = modules.slice(0, n).map((m, i) => isle(i)); hub = null; ground(); draw(performance.now());
      if (o.placed) o.placed(spots.map(p => { const q = new ISO.Kit(c, U, night).P(p[0], p[1], h / 2); return { x: (ox + q[0]) / d, y: (oy + q[1]) / d, w: SIDE * 2 * ISO.C * U / d, h: (SIDE + h) * U / d, top: h / (SIDE + h) }; }));
    }

    /* ---------- every picture ---------- */
    function draw(now) {
      if (!W) return; const t = (now - t0) / 1000 + 1.2, wide = W > H * 1.12; if (!born) born = now; const age = calm.matches ? 9 : (now - born) / 1000, k = new ISO.Kit(c, U, night); k.t = t;
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(back, 0, 0); c.setTransform(1, 0, 0, 1, ox, oy);
      const at = hot >= 0 ? hot : next, list = [];
      if (at >= 0) { const [x, y] = spots[at]; k.at(x, y, .02, () => { k.glow(0, 0, 0, 5.6, colour(at), .5 + .12 * Math.sin(t * 3)); for (let j = 0; j < 2; j++) { const q = (t * .45 + j / 2) % 1, e = s + .15 + q * .85; k.line([[-e, -e], [e, -e], [e, e], [-e, e], [-e, -e]], css(colour(at), .9 * (1 - q)), 5); } }); }
      spots.forEach(([x, y], i) => {
        const e = clamp((age - i * .07) / .55); if (!e) return;
        list.push([x + y, () => {
          const up = lift[i] * .62 + (1 - ISO.back(e)) * 2.4, p = k.P(x, y, h + up), was = c.globalAlpha; c.globalAlpha = Math.min(1, e * 2); c.drawImage(sprites[i], Math.round(p[0] - PAD[0] * U), Math.round(p[1] - PAD[1] * U));
          if (!past(modules[i])) { const q = new ISO.Kit(c, U, worldOf(i)); q.t = t; c.save(); c.translate(p[0], p[1]); ISLES[modules[i].id].live(q); c.restore(); } c.globalAlpha = was;
        }]);
        /* a small bridge to the next exam */
        const b = wide && i < n - 1 && spots[i + 1]; if (b && age > .5 + i * .07) { const along = b[1] === y, m = [(x + b[0]) / 2, (y + b[1]) / 2], gap = STEP - SIDE, dir = along ? Math.sign(b[0] - x) : Math.sign(b[1] - y), ok = past(modules[i + 1]) || i + 1 === next && past(modules[i]); list.push([m[0] + m[1], () => k.at(m[0] + (along ? 0 : .85), m[1] + (along ? .85 : 0), h - .34, () => { k.box(-(along ? gap : 1.3) / 2, -(along ? 1.3 : gap) / 2, 0, along ? gap : 1.3, along ? 1.3 : gap, .16, "metal", 0); k.top(0, 0, .16, c => { c.rotate(along ? dir < 0 ? Math.PI : 0 : dir * Math.PI / 2); c.strokeStyle = ok ? "#43e07a" : "#ffffff"; c.lineWidth = 11; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(-14, -26); c.lineTo(14, 0); c.lineTo(-14, 26); c.stroke(); }); })]); }
      });
      if (wide) list.push([.01, () => { const i = at; if (!hub || shown !== i) { hub = calendar(i); shown = i; } const p = k.P(0, 0, h); c.globalAlpha = clamp(age * 2.5); c.drawImage(hub, Math.round(p[0] - PAD[0] * U), Math.round(p[1] - PAD[1] * U)); c.globalAlpha = 1; }]);
      by(list);
    }
    function loop(now) {
      raf = 0; const gap = now - last; if (gap > 30) { last = now; for (let i = 0; i < n; i++) { const to = i === hot ? 1 : i === next && hot < 0 ? .4 : 0; lift[i] += (to - lift[i]) * (calm.matches ? 1 : Math.min(1, gap / 110)); } draw(now); }
      if (seen && (!calm.matches || lift.some((v, i) => Math.abs(v - (i === hot ? 1 : i === next && hot < 0 ? .4 : 0)) > .01))) raf = requestAnimationFrame(loop);
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
    let late = 0; new ResizeObserver(() => { cancelAnimationFrame(late); late = requestAnimationFrame(size); }).observe(host); addEventListener("rse-mode", size); new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }).observe(host); if (document.fonts) document.fonts.ready.then(() => { if (W) size(); wake(); });
    return { hot(i) { hot = i; wake(); } };
  };
}
