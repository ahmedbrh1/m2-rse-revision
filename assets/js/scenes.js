/* A live isometric scene for each module: big on the module page, small on the home page and chapter pages.
   Each scene has three layers:
     floor(k, v)   moves, drawn under the objects
     things(k, v)  the objects, drawn once and kept (again only when v.hot changes)
     air(k, v)     moves, drawn over the objects
   v.hot: number of the chapter under the pointer, or -1.   spots(n): where each chapter is, [x, y, z].
   need: width and height of the scene in units, for the small pictures.   U: size in the large ones. */
{
  const { TAU, C, FONT, model, css, mix, rr, dot, icon, ring, rect, clamp } = ISO;
  const by = list => list.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
  const tag = (k, p, n, hot) => { const c = k.c, q = k.P(...p), r = k.U * .23; c.beginPath(); c.arc(q[0], q[1], r, 0, TAU); c.fillStyle = hot ? k.accent : css(k.w.card, .92); c.fill(); c.strokeStyle = k.accent; c.lineWidth = k.U / 34; c.stroke(); c.fillStyle = hot ? k.w.onAccent || (k.w.light ? "#ffffff" : k.w.sky) : "#ffffff"; c.font = `700 expanded ${k.U * .22}px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(n, q[0], q[1] + k.U * .015); };

  const S = {
    /* ---------- infected laptops around one server ---------- */
    "network-attacks": {
      world: "attacks", U: 52, need: [18.8, 13.6], R: 6.2, N: 12, aim: [0, .5, 1.1],
      angle(i) { return (i + .5) / this.N * TAU - Math.PI * .28; },
      spots(n) { return Array.from({ length: n }, (_, i) => [Math.cos(this.angle(i)) * this.R, Math.sin(this.angle(i)) * this.R, 1]); },
      floor(k, v) {
        for (let i = 0; i < this.N; i++) {
          const a = this.angle(i), x = Math.cos(a), y = Math.sin(a), safe = v.hot === i, col = safe ? "good" : "bad";
          for (const s of [-.16, .16]) k.beam([[x * 1.5 - y * s, y * 1.5 + x * s, .12], [x * (this.R - 1) - y * s, y * (this.R - 1) + x * s, .12]], col, 2.6, .75 + .25 * Math.sin(k.t * 3 + i));
          if (!safe) for (let j = 0; j < 2; j++) { const q = 1 - (k.t * .32 + j / 2 + i * .37) % 1, r = 1.6 + q * (this.R - 2.7); k.glow(x * r, y * r, .15, .55, "bad", .9); }
        }
        k.glow(0, 0, 0, 4.2, "bad", .32 + .08 * Math.sin(k.t * 3));
      },
      things(k, v) {
        const list = [[0, () => { k.tube(0, 0, 0, 1.75, .32, "slab"); k.at(0, 0, .32, () => model.hub(k, { r: 1.3, units: 4 })); }]];
        for (let i = 0; i < this.N; i++) { const a = this.angle(i), x = Math.cos(a) * this.R, y = Math.sin(a) * this.R; list.push([x + y, () => k.at(x, y, 0, () => { k.shadow(ring(0, 0, 1.2), .3, .6, .25, .1); k.tube(0, 0, 0, 1.2, .3, "slab"); k.at(0, 0, .3, () => { const U = k.U; k.at(0, 0, 0, () => model.laptop(k, { screen: v.hot === i ? "dark:shield" : "bug", tone: "good" }), a - Math.PI / 2); k.U = U; }); })]); }
        by(list);
      },
      air(k, v) { if (v.big) this.spots(v.n).forEach((p, i) => tag(k, [p[0], p[1], 2.1], i + 1, v.hot === i)); }
    },

    /* ---------- a phone inside a neon fortress ---------- */
    mobile: {
      world: "mobile", U: 45, need: [17.6, 14.4], aim: [0, 0, 2.1], R: 6.3,
      spots(n) { return Array.from({ length: n }, (_, i) => { const a = Math.PI * .25 + Math.PI + (i - (n - 1) / 2) * .62; return [Math.cos(a) * this.R, Math.sin(a) * this.R, 2.3]; }); },
      floor(k) { [1.9, 2.5, 3.2].forEach((r, i) => k.arc(r, k.css("accent", .75 - i * .2), 3 - i * .7)); k.arc(3.7, k.css("second", .8), 5, k.t * .5, k.t * .5 + 1.4); k.arc(3.7, k.css("second", .8), 5, k.t * .5 + Math.PI, k.t * .5 + Math.PI + 1.4); k.glow(0, 0, 0, 5.5, "accent", .5); },
      things(k, v) {
        const list = [], R = this.R, n = 40;
        for (let i = 0; i < n; i++) {
          const a = i / n * TAU + Math.PI / n, x = Math.cos(a) * R, y = Math.sin(a) * R, gate = Math.abs(((a - Math.PI / 4 + Math.PI * 3) % TAU) - Math.PI) < .1, tower = i % 10 === 4 || i % 10 === 5;
          if (gate) continue; list.push([x + y, () => k.at(x, y, 0, () => { const h = tower ? 1.55 : .95; k.box(-.52, -.25, 0, 1.04, .5, h, "dark", 0, { edge: .75 }); for (const q of tower ? [-.4, .1] : [-.4, .1]) k.box(q, -.25, h, .3, .5, .24, "dark", 0, { edge: .8 }); }, a + Math.PI / 2)]);
        }
        const g = R * Math.SQRT1_2; list.push([g * 2, () => k.at(g, g, 0, () => { for (const s of [-1, 1]) k.at(s * .75, -s * .75, 0, () => { k.box(-.42, -.42, 0, .84, .84, 2, "dark", 0); for (const [x, y] of [[-.42, -.42], [.14, -.42], [-.42, .14], [.14, .14]]) k.box(x, y, 2, .28, .28, .28, "dark", 0); }); k.face([-.5, .5, 1.6], [Math.SQRT1_2, -Math.SQRT1_2, 0], [0, 0, -1], c => { rr(c, 0, 0, 141, 160, 60); c.fillStyle = "#03120d"; c.fill(); c.strokeStyle = k.css("accent"); c.lineWidth = 6; c.stroke(); for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(i * 23, 8); c.lineTo(i * 23, 160); c.stroke(); } icon(c, "guard", 70, 80, 74, k.css("accent"), "#03120d"); }); })]);
        list.push([-1.2, () => k.face([-2.7, .9, 5.2], [Math.SQRT1_2, -Math.SQRT1_2, 0], [0, 0, -1], c => {                      // floating browser window
          const W = 510, H = 330; rr(c, 0, 0, W, H, 14); c.fillStyle = "rgba(3,34,26,.86)"; c.fill(); c.strokeStyle = k.css("accent"); c.lineWidth = 5; c.stroke(); c.beginPath(); c.moveTo(0, 40); c.lineTo(W, 40); c.stroke(); [22, 44, 66].forEach(x => dot(c, x, 20, 6, k.css("accent")));
          c.fillStyle = k.css("accent", .22); rr(c, 18, 60, 110, 250, 8); c.fill(); rr(c, 145, 60, 345, 110, 8); c.fill(); rr(c, 145, 188, 165, 122, 8); c.fill(); rr(c, 326, 188, 165, 122, 8); c.fill(); c.fillStyle = k.css("accent", .6); for (let i = 0; i < 6; i++) { rr(c, 32, 80 + i * 36, 78 - i % 2 * 22, 10, 5); c.fill(); }
        })]);
        list.push([.2, () => { k.tube(0, 0, 0, 1.6, .22, "dark"); k.at(-.25, -.25, .22, () => model.phone(k, { s: 1.35, screen: "dark:guard" })); }]);
        this.spots(v.n).forEach((p, i) => list.push([p[0] + p[1] + 1.2, () => k.at(p[0], p[1], p[2], () => { k.glow(0, 0, .8, 1.1, v.hot === i ? "second" : "accent", v.hot === i ? 1 : .5, 1); model.plate(k, { s: v.hot === i ? 1.75 : 1.4, z: 0, icon: "guard", col: v.hot === i ? "#7dfcff" : "accent" }); })]));
        by(list);
      },
      air(k, v) { const p = k.P(0, 0, .3), q = k.P(0, 0, 4.4), g = k.c.createLinearGradient(0, p[1], 0, q[1]); g.addColorStop(0, "rgba(29,255,154,.32)"); g.addColorStop(1, "rgba(29,255,154,0)"); k.c.save(); k.c.globalCompositeOperation = "lighter"; k.c.fillStyle = g; const w = k.U * 1.9; k.c.beginPath(); k.c.moveTo(p[0] - w, p[1]); k.c.ellipse(p[0], p[1], w, w * .577, 0, Math.PI, 0, true); k.c.lineTo(q[0] + w * .8, q[1]); k.c.lineTo(q[0] - w * .8, q[1]); k.c.closePath(); k.c.fill(); k.c.restore(); if (v.big) this.spots(v.n).forEach((s, i) => tag(k, [s[0], s[1], s[2] + 2], i + 1, v.hot === i)); }
    },

    /* ---------- the award, a tablet and the check lists ---------- */
    qos: {
      world: "qos", U: 54, need: [17.8, 12.6], aim: [0, 0, 1.7], cols: ["#43e07a", "#4bb3ff", "#ff9d2e", "#ffffff", "#43e07a", "#4bb3ff"],
      spots(n) { const d = [[-6.6, 1.2], [-4.4, 3.9], [-1.2, 5.9], [1.2, -6.6], [3.9, -4.4], [5.9, -1.2]]; return Array.from({ length: n }, (_, i) => [d[i % 6][0], d[i % 6][1], .3]); },
      floor(k) { k.glow(0, 0, 0, 5, "second", .3); [3.6, 4.4].forEach((r, i) => k.arc(r, `rgba(255,255,255,${.4 - i * .2})`, 2, 0, TAU, 0, i ? [3, 13] : null)); k.arc(4.4, k.css("accent"), 5, k.t * .4, k.t * .4 + .8); k.arc(4.4, k.css("good"), 5, k.t * .4 + 2.1, k.t * .4 + 2.9); k.arc(4.4, k.css("second"), 5, k.t * .4 + 4.2, k.t * .4 + 5); },
      things(k, v) {
        const list = [[0, () => { k.shadow(rect(-2.6, -1.8, 5.2, 3.6, .3), .4, .6, .3, .1); k.box(-2.6, -1.8, 0, 5.2, 3.6, .24, "dark", .3); k.top(-2.6, -1.8, .24, c => { rr(c, 16, 16, 488, 328, 20); const g = c.createLinearGradient(0, 0, 500, 330); g.addColorStop(0, "#1f4a78"); g.addColorStop(1, "#0f2136"); c.fillStyle = g; c.fill(); c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = 3; c.stroke(); ["#43e07a", "#4bb3ff", "#ff9d2e"].forEach((q, i) => { c.strokeStyle = q; c.lineWidth = 11; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(56, 84 + i * 86); c.lineTo(76, 106 + i * 86); c.lineTo(116, 60 + i * 86); c.stroke(); c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 9; c.beginPath(); c.moveTo(154, 84 + i * 86); c.lineTo(430 - i * 60, 84 + i * 86); c.stroke(); }); }); k.light(3.4, 3.6, "second", .4, .8); }]];
        this.spots(v.n).forEach((p, i) => list.push([p[0] + p[1], () => k.at(p[0], p[1], 0, () => {
          const hot = v.hot === i, col = this.cols[i % 6]; if (hot) k.glow(0, 0, 0, 2.4, col, .8); k.arc(1.15, css(col, hot ? 1 : .55), hot ? 5 : 2.5); k.tube(0, 0, 0, .95, .12, "slab");
          k.shadow(rect(-.7, -.1, 1.4, .3, .1), .2, .5, .2, .1); k.lid(-.78, .12, hot ? .5 : .2, 1.56, 2.05, .18, "body", (c, W, H) => { c.fillStyle = "#f4f7fa"; c.fillRect(0, 0, W, H); c.fillStyle = css(col === "#ffffff" ? "#22344a" : col); c.fillRect(0, 0, W, 26); for (let r = 0; r < 4; r++) { c.strokeStyle = css(col === "#ffffff" ? "#22344a" : col); c.lineWidth = 7; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(18, 58 + r * 36); c.lineTo(27, 67 + r * 36); c.lineTo(43, 48 + r * 36); c.stroke(); c.strokeStyle = "#a9b8c7"; c.lineWidth = 7; c.beginPath(); c.moveTo(60, 58 + r * 36); c.lineTo(W - 20 - (r % 2) * 22, 58 + r * 36); c.stroke(); } }, .12);
        })]));
        by(list);
      },
      air(k, v) { const z = 1.9 + .13 * Math.sin(k.t * 1.4), s = 3.3; k.glow(0, 0, z + 1.6, 3, "#ffffff", .16, 1); const n = 9; for (let i = 0; i <= n; i++) k.face([-s * .3062 - (1 - i / n) * .16, s * .3062 - (1 - i / n) * .16, z + s], [Math.SQRT1_2 * .866, -Math.SQRT1_2 * .866, 0], [0, 0, -1], c => icon(c, "award", s * 50, s * 50, s * 100, i === n ? "#ffffff" : "#7f97ad", i === n ? "#1b3148" : "#7f97ad")); if (v.big) this.spots(v.n).forEach((p, i) => tag(k, [p[0], p[1], 2.95], i + 1, v.hot === i)); }
    },

    /* ---------- the cloud on one side, the virtual servers on the other ---------- */
    cloud: {
      world: "cloud", U: 45, need: [23.6, 14], aim: [0, 0, 2.1], T: [[3.1, -5.7], [5.7, -5.7], [3.1, -3.1], [5.7, -3.1]], L: [[-5.7, 3.1], [-3.1, 3.1], [-5.7, 5.7], [-3.1, 5.7]],
      spots(n) { return [[-4.4, 4.4, 5], ...this.T.map(p => [p[0], p[1], 3]), [4.4, -4.4, 6.2]].slice(0, n); },
      floor(k) {
        const p = [[-7.5, 1.3], [-1.3, 1.3], [-1.3, 7.5], [-7.5, 7.5], [-7.5, 1.3]].map(q => [q[0], q[1], .02]); k.line(p, "rgba(220,250,255,.75)", 3); for (const q of p) k.at(q[0], q[1], 0, () => { k.glow(0, 0, 0, .9, "accent", .8); k.arc(.34, "#d8fbff", 2.5); k.arc(.12, "#ffffff", 6); });
        for (let i = 0; i < 4; i++) { const d = (k.t * 2.2 + i * 6.2) % 24.8, j = Math.min(3, Math.floor(d / 6.2)), q = clamp(d / 6.2 - j); k.glow(p[j][0] + (p[j + 1][0] - p[j][0]) * q, p[j][1] + (p[j + 1][1] - p[j][1]) * q, 0, .7, "#ffffff", .9); }
        k.at(4.4, -4.4, 0, () => { for (let i = 0; i < 3; i++) { const q = (k.t * .22 + i / 3) % 1; k.arc(2.8 + q * 2.6, k.css("accent", .55 * (1 - q)), 2.5); } }); k.line([[-1.3, 4.4], [0, 4.4], [0, -4.4], [1.6, -4.4]], k.css("accent", .5), 2.5, [8, 9], -k.t * 26);
      },
      things(k, v) {
        const list = [], side = v.hot === 0;
        this.L.forEach(([x, y], i) => list.push([x + y, () => k.at(x, y, 0, () => { k.shadow(rect(-.85, -.85, 1.7, 1.7, .1), .25, .5, .3, .1); if (i === 3) { k.box(-1.3, -1.3, 0, 2.6, 2.6, .16, "slab", .2); } k.at(0, 0, i === 3 ? .16 : 0, () => { model.server(k, { units: 2, w: 1.5 }); k.at(0, 0, 1.19, () => k.light(1.2, 1.5, "#d8fbff", side ? .9 : .6)); }); })]));
        this.T.forEach(([x, y], i) => list.push([x + y, () => k.at(x, y, 0, () => { const hot = v.hot === i + 1; k.shadow(rect(-1.15, -1.15, 2.3, 2.3, .05), .35, .6, .35, .12); for (let j = 0; j < 5; j++) k.box(-1.1, -1.1, j * .5, 2.2, 2.2, .44, j === 4 ? "dark" : hot ? "#56e4ff" : "body", .04); k.left(-1.1, 1.1, 2, c => { for (let j = 0; j < 4; j++) for (let q = 0; q < 5; q++) { c.fillStyle = q % 2 ? "rgba(255,255,255,.55)" : "rgba(6,30,80,.45)"; c.fillRect(16 + q * 40, 12 + j * 50, 28, 6); c.fillRect(16 + q * 40, 24 + j * 50, 18, 6); } }); k.top(-1.1, -1.1, 2.44, c => { c.strokeStyle = "rgba(180,240,255,.8)"; c.lineWidth = 4; c.strokeRect(62, 62, 96, 96); }); k.at(0, 0, 2.44, () => k.light(1, 1.9, hot ? "#ffffff" : "accent", hot ? 1 : .7)); })]));
        list.push([-3, () => k.at(4.4, -4.4, 0, () => { k.c.save(); k.c.globalAlpha = .5; model.cloud(k, { s: 2.1, z: 3.5, col: "#0e6aa0" }); k.c.restore(); for (const s of [-1.25, 0, 1.25]) k.face([s * 1.2 - .42, -s * 1.2 + .42, 7], [Math.SQRT1_2 * .82, -Math.SQRT1_2 * .82, 0], [0, 0, -1], c => { rr(c, 0, 0, 105, 160, 6); c.fillStyle = v.hot === 5 ? "rgba(25,150,215,.95)" : "rgba(9,84,130,.85)"; c.fill(); for (let i = 0; i < 7; i++) { c.fillStyle = i % 3 ? "rgba(125,230,255,.75)" : "#ffffff"; c.fillRect(12, 14 + i * 20, 48 - i % 2 * 16, 8); c.fillRect(70, 14 + i * 20, 22, 8); } }); })]);
        list.push([12, () => { for (const [x, y] of this.L.slice(0, 3)) k.line([[x, y, 1.3], [x, y, 4.7]], "rgba(230,252,255,.85)", 2.5); k.at(-4.4, 4.4, 0, () => { k.glow(0, 0, 5.8, 4, "accent", side ? .9 : .5, 1); model.cloud(k, { s: 1.75, z: 4, icon: "" }); }); }]);
        by(list);
      },
      air(k, v) { const p = k.P(0, 0, 2.4), c = k.c, r = k.U * .95; c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.fillStyle = k.css("accent"); c.fill(); c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = k.U / 18; c.stroke(); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `italic 700 expanded ${k.U * .72}px ${FONT}`; c.fillText("VS", p[0] - k.U * .03, p[1] + k.U * .05); if (v.big) this.spots(v.n).forEach((s, i) => tag(k, [s[0], s[1], s[2] + (i ? 1.6 : 2.4)], i + 1, v.hot === i)); }
    },

    /* ---------- a sheet that is being corrected, one page per chapter ---------- */
    "scientific-writing": {
      world: "writing", U: 54, need: [17.2, 12.4], aim: [0, 0, .8], P: [[-6.3, .3], [-1.4, -5.6], [5.7, -1.3], [.6, 5.5]], T: [["Grammar", "accent"], ["Style", "second"], ["Paper", "good"], ["Sources", "warn"]],
      spots(n) { return this.P.slice(0, n).map(p => [p[0], p[1], 1.6]); },
      floor(k) { k.glow(0, 0, 0, 6, "#ffffff", .25); },
      things(k, v) {
        const w = 5.6, d = 6.6, list = [[-9, () => {
          k.shadow(rect(-w / 2, -d / 2, w, d, .1), .4, .5, .35, .15); for (let i = 0; i < 4; i++) k.box(-w / 2 + (i % 2) * .09, -d / 2 + (i % 2) * .07, i * .07, w, d, .06, "slab", .05);
          k.top(-w / 2, -d / 2, .28, c => {
            c.fillStyle = k.css("dark"); rr(c, 90, 48, 330, 30, 6); c.fill(); rr(c, 90, 90, 210, 20, 6); c.fill(); c.strokeStyle = "rgba(224,50,47,.6)"; c.lineWidth = 4; c.beginPath(); c.moveTo(62, 0); c.lineTo(62, d * 100); c.stroke();
            for (let i = 0; i < 18; i++) { c.fillStyle = "rgba(38,44,78,.36)"; rr(c, 90, 142 + i * 28, [430, 400, 440, 260][i % 4], 11, 5); c.fill(); }
            c.strokeStyle = k.css("accent"); c.lineCap = "round"; c.lineWidth = 7; const wave = (x, y, l) => { c.beginPath(); for (let i = 0; i <= 16; i++) c[i ? "lineTo" : "moveTo"](x + l * i / 16, y + 5 * Math.sin(i * 1.7)); c.stroke(); }; wave(150, 192, 130); wave(320, 304, 150); c.beginPath(); c.ellipse(210, 372, 74, 22, -.05, 0, Math.PI * 2.08); c.stroke(); c.beginPath(); c.moveTo(330, 488); c.lineTo(470, 474); c.stroke();
            icon(c, "check", 480, 80, 70, k.css("good"));
          });
        }]];
        this.P.forEach(([x, y], i) => { if (i >= v.n) return; const hot = v.hot === i; list.push([x + y, () => k.at(x, y, 0, () => { if (hot) k.glow(0, 0, 0, 3, "#ffffff", .8); k.w.base(k, 2.6, this.T[i][1], hot ? 1 : 0, 0); k.at(0, 0, .2 + (hot ? .35 : 0), () => ISO.model.page(k, { title: this.T[i][0], tone: this.T[i][1], wide: 1.95, high: 2.5 })); })]); });
        list.push([7.4, () => k.at(5.4, 4.6, 0, () => ISO.model.books(k, { units: 3, cols: ["second", "accent", "good"], icon: "book" }))]); by(list);
      },
      air(k, v) { const q = (k.t * .22) % 1, x = -1.2 + q * 2.6, y = 1.72 + .05 * Math.sin(k.t * 9); k.at(x, y, .3, () => { k.at(1.2, -.5, .62, () => ISO.model.pencil(k, {}), -.4 + Math.PI); }); if (v.big) this.spots(v.n).forEach((s, i) => tag(k, [s[0], s[1], s[2] + 1.75], i + 1, v.hot === i)); }
    },

    /* ---------- the plan of the project, one bar per chapter, and the building that comes out of it ---------- */
    "project-management": {
      world: "projects", U: 50, need: [17.6, 13], aim: [.2, .2, 1.5], B: [[-4.6, 2.9], [-3.1, 3.1], [-1.7, 4.3], [.5, 2.8], [1.4, 3.1], [2.3, 2.7]], cols: ["accent", "second", "warn", "good", "accent", "second"],
      at(i) { const b = this.B[i % 6]; return [b[0], -2.55 + i * 1.02, b[1]]; },
      spots(n) { return Array.from({ length: n }, (_, i) => { const [x, y, w] = this.at(i); return [x + w / 2, y + .37, .75]; }); },
      floor(k) { k.glow(0, 0, 0, 7, "second", .16); },
      things(k, v) {
        const W = 10.6, D = 7.4, list = [[-20, () => {
          k.shadow(rect(-W / 2, -D / 2, W, D, .05), .5, .6, .45, .18); k.box(-W / 2, -D / 2, 0, W, D, .2, "slab", .04);
          k.top(-W / 2, -D / 2, .2, c => { c.strokeStyle = "rgba(255,255,255,.2)"; c.lineWidth = 2.5; for (let i = 0; i <= 10; i++) { c.beginPath(); c.moveTo(30 + i * 100, 22); c.lineTo(30 + i * 100, D * 100 - 22); c.stroke(); } c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 4; c.strokeRect(22, 22, W * 100 - 44, D * 100 - 44); c.beginPath(); c.moveTo(22, 88); c.lineTo(W * 100 - 22, 88); c.stroke(); c.fillStyle = "rgba(255,255,255,.75)"; c.font = `700 expanded 32px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; for (let i = 0; i < 10; i++) c.fillText(i + 1, 80 + i * 100, 57); });
        }]];
        for (let i = 0; i < v.n; i++) { const [x, y, w] = this.at(i), hot = v.hot === i, h = hot ? .95 : .45; list.push([-10 + i, () => k.at(x, y, .2, () => { if (hot) k.at(w / 2, .37, 0, () => k.glow(0, 0, 0, 2.6, this.cols[i % 6], .9)); k.shadow(rect(0, 0, w, .74, .05), .18, .5, .2, .08); k.box(0, 0, 0, w, .74, h, this.cols[i % 6], .06); if (i < v.n - 1) { const [x2, , ] = this.at(i + 1); k.line([[w - .2, .74, .02], [w - .2, 1.02 + .37, .02], [Math.min(w - .2, x2 - x), 1.02 + .37, .02]], "rgba(255,255,255,.6)", 3); } })]); }
        list.push([12, () => k.at(6.8, .1, 0, () => model.site(k, { n: 5, k: 3, wide: 2.1 }))], [9.5, () => k.at(-1.2, 5, 0, () => { model.cone(k, {}); k.at(-1, .35, 0, () => model.cone(k, {})); })], [9.2, () => k.at(-5.9, 1.2, 0, () => model.bricks(k, {}))], [11, () => k.at(3.2, 4.9, 0, () => { model.person(k, { helmet: "warn", col: "accent" }); k.at(1, -.35, 0, () => model.person(k, { helmet: "#ffffff", col: "second", long: 1, pose: "hold", seed: 2 })); })]); by(list);
      },
      air(k, v) { const a = Math.sin(k.t * .35); k.at(5.4, -3.5, 0, () => model.crane(k, { high: 5.6, len: 4.1, turn: 1.75 + a * .3, reach: .72 + .15 * Math.sin(k.t * .5), drop: 1.1 + .35 * Math.sin(k.t * .7), load: "accent" })); if (v.big) this.spots(v.n).forEach((s, i) => tag(k, [s[0], s[1], s[2] + (v.hot === i ? .85 : .35)], i + 1, v.hot === i)); }
    },

    /* ---------- a shop that opens on the market square ---------- */
    entrepreneurship: {
      world: "business", U: 56, need: [15.6, 11.4], aim: [0, 0, 1.1], T: [[4.4, -.6, "second", ["#e5533d", "#f4a021", "#6fae2e"]], [2.2, 3.3, "#2f9d8f", ["#f4a021", "#e5533d", "#8f63c4"]]],
      spots(n) { return [[-2.6, -1.4, 2.2], [4.4, -.6, 1.6]].slice(0, n); },
      floor(k) { k.glow(0, 0, 0, 7, "#ffffff", .4); [5.6, 5.9].forEach((r, i) => k.arc(r, k.css("dark", .22 - i * .08), 3)); },
      things(k, v) {
        const a = v.hot === 0, b = v.hot === 1, list = [[-4, () => k.at(-2.6, -1.4, 0, () => { if (a) k.glow(0, 0, 0, 4, "accent", .9); k.tube(0, 0, 0, 2.3, .14, a ? "accent" : "slab"); k.at(0, 0, .14, () => model.shop(k, { wide: 3, high: 2.2, text: "My shop" })); })]];
        for (const [x, y, col, goods] of this.T) list.push([x + y, () => k.at(x, y, 0, () => { if (b) k.glow(0, 0, 0, 3, "second", .8); k.tube(0, 0, 0, 1.75, .12, b ? "accent" : "slab"); k.at(0, 0, .12, () => model.stall(k, { col, goods })); })]);
        list.push([-.4, () => k.at(1.1, -1.5, 0, () => { model.person(k, { col: "#5b7fd6", long: 1 }); k.at(.75, .1, 0, () => model.person(k, { col: "second", seed: 2, skin: "#e2b48c" })); })], [6.6, () => k.at(4.9, 1.75, 0, () => model.person(k, { col: "good", pose: "hold", seed: 4 }))], [3, () => k.at(-1.6, 4.6, 0, () => model.tree(k, { s: 1.2 }))], [5.8, () => k.at(.2, 5.6, 0, () => model.coins(k, { n: 13 }))], [-6, () => k.at(.9, -5, 0, () => model.tree(k, { s: 1.3 }))], [1, () => k.at(-4.8, 2.4, 0, () => { model.person(k, { col: "warn", seed: 5, hair: "#4b2e1c" }); })]); by(list);
      },
      air(k, v) { const z = 4.35 + .12 * Math.sin(k.t * 1.5); k.at(-2.6, -1.4, 0, () => { k.glow(0, 0, z, 1.5, "#fff6b0", .8, 1); ISO.facing(k, z - .55, 0, c => icon(c, "idea", 0, -55, 116, k.css("warn"), "#fffbe0")); }); if (v.big) this.spots(v.n).forEach((s, i) => tag(k, [s[0], s[1], s[2] + (i ? 1.6 : 1.1)], i + 1, v.hot === i)); }
    },

    /* ---------- one chip, many cores ---------- */
    parallel: {
      world: "parallel", U: 58, need: [16.8, 11], aim: [0, 0, .5], G: [[-2.75, -2.75], [0, -2.75], [2.75, -2.75], [2.75, 0], [2.75, 2.75], [0, 2.75], [-2.75, 2.75], [-2.75, 0]],
      spots(n) { return [...this.G, [0, 0]].slice(0, n).map(p => [p[0], p[1], 1.1]); },
      floor() { },
      things(k, v) {
        const s = 4.6, n = 13, pin = z => { for (let i = 0; i < n; i++) { const p = -s + .4 + i * (s * 2 - 1.1) / (n - 1), q = z ? s - .1 : -s - .5; k.box(q, p, 0, .6, .3, .13, "#e0b155", 0, { edge: .15 }); k.box(p, q, 0, .3, .6, .13, "#e0b155", 0, { edge: .15 }); } };
        k.shadow(rect(-s, -s, s * 2, s * 2, .2), .6, .7, .5, .2); pin(0); k.box(-s, -s, .06, s * 2, s * 2, .4, "slab", .2); pin(1);
        k.top(-s, -s, .46, c => { const w = s * 200; c.strokeStyle = k.css("accent", .8); c.lineWidth = 6; c.strokeRect(24, 24, w - 48, w - 48); c.strokeStyle = k.css("accent", .4); c.lineWidth = 5; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(60 + i * 100, 40); c.lineTo(60 + i * 100, w - 40); c.moveTo(40, 60 + i * 100); c.lineTo(w - 40, 60 + i * 100); c.stroke(); } });
        const list = this.G.map((p, i) => [p[0] + p[1], () => k.at(p[0], p[1], .46, () => { const on = i < v.n, hot = v.hot === i, h = hot ? .95 : .5; if (hot) k.glow(0, 0, 0, 2.2, "accent", 1); k.shadow(rect(-1.02, -1.02, 2.04, 2.04, .1), .2, .6, .2, .1); k.box(-1.02, -1.02, 0, 2.04, 2.04, h, hot ? "accent" : "dark", .1); k.top(-1.02, -1.02, h, c => { c.strokeStyle = hot ? "rgba(40,20,0,.6)" : k.css(i % 2 ? "second" : "accent", .9); c.lineWidth = 5; rr(c, 15, 15, 174, 174, 8); c.stroke(); icon(c, on ? "C" + (i + 1) : "I/O", 102, 102, 116, hot ? "#241503" : "#ffffff", k.css("dark")); }); })]);
        list.push([0, () => k.at(0, 0, .46, () => { const hot = v.hot === 8, h = hot ? .95 : .72; if (hot) k.glow(0, 0, 0, 2.2, "accent", 1); k.shadow(rect(-1, -1, 2, 2, .1), .2, .6, .2, .1); k.box(-1.02, -1.02, 0, 2.04, 2.04, h, hot ? "accent" : "metal", .1); k.top(-1.02, -1.02, h, c => { if (v.n > 8) { c.strokeStyle = "rgba(40,20,0,.55)"; c.lineWidth = 5; rr(c, 15, 15, 174, 174, 8); c.stroke(); icon(c, "C9", 102, 102, 116, "#241503", "#ffe9b8"); return; } for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { c.fillStyle = (x + y) % 3 ? "rgba(40,20,0,.4)" : "rgba(255,240,200,.8)"; rr(c, 18 + x * 34, 18 + y * 34, 27, 27, 4); c.fill(); } }); })]); by(list);
      },
      air(k, v) { for (let i = 0; i < 10; i++) { const q = (k.t * .4 + i / 10) % 1, side = i % 4, x = side < 2 ? -1.37 : 1.37, y = side % 2 ? 2.75 - q * 5.5 : -2.75 + q * 5.5, p = i % 2 ? [x, y] : [y, x]; k.glow(p[0], p[1], .5, .42, i % 3 ? "accent" : "second", 1); } if (v.big && v.hot >= 0) this.spots(v.n).forEach((s, i) => { if (i === v.hot) k.glow(s[0], s[1], s[2] + .2, 1.6, "accent", .35, 1); }); }
    }
  };

  RS.scenes = S;                                                   // campus.js borrows some objects
  RS.hasScene = id => !!S[id];
  /* the world of a module; in dark mode its evening version */
  RS.worldOf = id => { const w = S[id] && ISO.worlds[S[id].world]; return w && w.night && RS.dark && RS.dark() ? w.night : w; };

  /* Puts a scene into "host". o.big: with chapter numbers; o.n: number of chapters; o.here: the chapter that is always marked; o.names: titles, shown under the pointer; o.pick(i): a chapter was chosen; o.lazy: moves only after play(true).
     The style sheet of the module places it: --sx, --sy move the middle (part of the size), --room is the part of the width that is free, --size makes it larger. */
  RS.scene = function (host, id, o = {}) {
    const s = S[id], home = o.here == null ? -1 : o.here, view = { hot: home, big: !!o.big, n: o.n || 0 }, cv = document.createElement("canvas"), c = cv.getContext("2d"); let world = RS.worldOf(id);
    const calm = matchMedia("(prefers-reduced-motion: reduce)"), back = ISO.canvas(1, 1), front = ISO.canvas(1, 1); let W = 0, H = 0, U = 40, ox = 0, oy = 0, raf = 0, seen = false, hover = !o.lazy, dirty = true, t0 = performance.now(), last = 0;
    cv.setAttribute("aria-hidden", "true"); host.append(cv);
    const kit = (ctx, u) => { const k = new ISO.Kit(ctx, u, world); k.t = o.lazy && !hover ? 1.2 : (performance.now() - t0) / 1000 + 1.2; return k; };
    function size() {
      const r = host.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, o.big ? 1.5 : 2), st = getComputedStyle(host), v = (n, or) => parseFloat(st.getPropertyValue(n)) || or, sx = v("--sx", 0), sy = v("--sy", 0); if (!r.width) return; W = Math.round(r.width * d); H = Math.round(r.height * d); cv.width = back.width = front.width = W; cv.height = back.height = front.height = H;
      U = (o.big ? Math.min(W * v("--room", 1) / 21, H / 14.5) * s.U / 50 : Math.min(W / s.need[0], H / s.need[1])) * v("--size", 1);
      const p = new ISO.Kit(c, U, world).P(...s.aim); ox = W * (.5 + sx) - p[0]; oy = H * (.5 + sy) - p[1];
      const b = back.getContext("2d"), f = Math.max(W / 1920, H / 1080) * 1.02, kb = new ISO.Kit(b, 72, world); b.setTransform(f, 0, 0, f, W * (.5 + sx * .8), H / 2); world.paint(kb, Math.max(W, H * 1.7) / f * (1.05 + Math.abs(sx) * 1.6), H / f * 1.05); dirty = true; draw();
    }
    function objects() { const g = front.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.translate(ox, oy); s.things(kit(g, U), view); if (world.front) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = css(...world.front); g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over"; } dirty = false; }
    function draw() {
      if (!W) return; if (dirty) objects(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(back, 0, 0); c.setTransform(1, 0, 0, 1, ox, oy); const k = kit(c, U); s.floor(k, view); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(front, 0, 0); c.setTransform(1, 0, 0, 1, ox, oy); s.air(k, view); 
    }
    function loop(now) { raf = 0; if (now - last > 30) { last = now; draw(); } if (seen && hover && !calm.matches) raf = requestAnimationFrame(loop); }
    const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
    new ResizeObserver(size).observe(host); new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }, { rootMargin: "80px" }).observe(host); if (document.fonts) document.fonts.ready.then(() => { dirty = true; wake(); });
    addEventListener("rse-mode", () => { world = RS.worldOf(id); size(); });
    const api = { hot(i) { if (i < 0) i = home; if (view.hot !== i) { view.hot = i; dirty = true; wake(); } }, play(on) { hover = on; wake(); } };
    if (o.pick) {
      const find = e => { const r = cv.getBoundingClientRect(), d = W / r.width, x = (e.clientX - r.left) * d - ox, y = (e.clientY - r.top) * d - oy, k = new ISO.Kit(c, U, world); let best = -1, near = U * 1.5; s.spots(view.n).forEach((p, i) => { const q = k.P(...p), l = Math.hypot(q[0] - x, q[1] - y); if (l < near) { near = l; best = i; } }); return best; };
      cv.addEventListener("pointermove", e => { const i = find(e); api.hot(i); cv.style.cursor = i < 0 ? "" : "pointer"; cv.title = i < 0 || !o.names ? "" : o.names[i]; if (o.over) o.over(i); }); cv.addEventListener("pointerleave", () => { api.hot(-1); if (o.over) o.over(-1); }); cv.addEventListener("click", e => { const i = find(e); if (i >= 0) o.pick(i); });
    }
    return api;
  };
}
