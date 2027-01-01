/* Video player with the steps of the lesson: play, pause, previous, next, restart, and the text of every step.
   assets/video/<module>/<chapter>.js calls RS.video(id, [{ n, title, length, words, steps: [{ t, title, text }] }]). */
RS.videos = {};
RS.video = (id, list) => { RS.videos[id] = list; };

RS.player = function (id, v) {
  const { el } = RS, base = "assets/video/" + id + "-" + v.n, last = v.steps.length - 1;
  const time = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const film = el("video", { controls: true, playsinline: true, preload: "none", poster: base + ".jpg", src: base + ".mp4", width: 1280, height: 720, "aria-label": v.title });
  const btn = (text, fn, cls) => el("button", { type: "button", class: cls, onclick: fn }, text);
  const start = () => { const p = film.play(); if (p) p.catch(() => { }); };                      // stopped before it could start: nothing to say
  const bPlay = btn("Play", () => film.paused ? start() : film.pause(), "main play"), bPrev = btn("Previous", () => go(step - 1)), bNext = btn("Next", () => go(step + 1)), bRestart = btn("Restart", () => { jump(0); start(); });
  const count = el("span", { class: "count" }), note = el("p", { class: "note-video", role: "status" });
  let step = -1;

  const rows = v.steps.map((s, i) => el("li", {}, el("button", { type: "button", onclick: () => { go(i); start(); } }, el("b", {}, s.title), el("time", {}, time(s.t))), el("p", {}, s.text)));
  const list = el("ol", { class: "steps" }, rows);

  /* The first jump needs the file, so it is made as soon as the length is known. */
  function jump(t) { if (film.readyState) film.currentTime = t; else { film.addEventListener("loadedmetadata", () => { film.currentTime = t; }, { once: true }); film.load(); } }
  function go(i) { i = Math.max(-1, Math.min(last, i)); jump(i < 0 ? 0 : v.steps[i].t + .05); mark(i); }
  function mark(i) {
    step = i; count.textContent = i < 0 ? v.steps.length + " steps, " + time(v.length) : "Step " + (i + 1) + " of " + v.steps.length;
    bPrev.disabled = i < 0; bNext.disabled = i === last; rows.forEach((r, n) => r.toggleAttribute("data-on", n === i));
  }
  film.addEventListener("timeupdate", () => { let i = -1; v.steps.forEach((s, n) => { if (film.currentTime >= s.t) i = n; }); if (i !== step && !film.seeking) mark(i); });
  for (const e of ["play", "pause", "ended"]) film.addEventListener(e, () => { bPlay.textContent = film.paused ? "Play" : "Pause"; });
  /* Only one video speaks at a time. */
  film.addEventListener("play", () => { if (!film.paused) document.querySelectorAll("video").forEach(o => { if (o !== film) o.pause(); }); });
  film.addEventListener("error", () => { note.textContent = "The video could not be loaded. The text of every step is below."; });

  mark(-1);
  return el("div", { class: "player" }, el("h3", {}, v.title), el("div", { class: "screen" }, film),
    el("div", { class: "row controls" }, bPlay, bPrev, bNext, bRestart, count), note, RS.terms(id, v.words), list);
};
