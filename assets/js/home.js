/* The home page: the 8 modules as islands (campus.js) with the next exam, then each module in its own world, moving sideways. */
{
  const { el } = RS;
  const main = document.getElementById("main");
  const next = RS.modules.find(m => RS.daysUntil(m.exam) >= 0);
  document.documentElement.style.setProperty("--module", next ? next.colour : "#43e07a");
  const go = (href, text) => el("a", { class: "go", href }, el("i", { "aria-hidden": "true" }, "→"), el("span", {}, text));

  /* --- first screen --- */
  const isles = RS.modules.map(m => el("li", {}, el("a", { href: RS.moduleUrl(m), style: "--module:" + m.colour },
    el("span", { class: "hit" }), el("span", { class: "name" }, el("b", {}, m.name), " ", el("span", {}, RS.dateText(m.exam) + ", " + m.time)))));
  const view = el("div", { class: "scene" }, el("nav", { class: "isles", "aria-label": "Modules" }, el("ol", {}, isles)));
  main.append(el("section", { class: "world campus" },
    el("header", { class: "intro" },
      el("h1", {}, el("span", {}, "M2 RSE "), el("span", {}, "Revision")),
      el("p", { class: "lead" }, "One page per chapter: the course explained step by step, short videos, a summary and a quiz out of 20.")),
    view,
    el("div", { class: "nextexam" },
      el("p", { class: "when" }, el("b", {}, next ? RS.whenText(next.exam) : "Exams finished"), next ? el("strong", {}, next.name) : null, next ? RS.dateText(next.exam) + ", " + next.time : "Well done."),
      go(next ? RS.moduleUrl(next) : "#modules", next ? "Revise it now" : "See the modules"))));

  const campus = RS.campus(view, RS.modules, {
    next: RS.modules.indexOf(next),
    placed: list => list.forEach((p, i) => { isles[i].style.cssText = `left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;--side:${(p.top * 100).toFixed(1)}%`; })
  });
  isles.forEach((li, i) => { for (const [e, on] of [["pointerover", i], ["pointerout", -1], ["focusin", i], ["focusout", -1]]) li.addEventListener(e, () => campus.hot(on)); });

  /* --- modules, moving sideways --- */
  const strip = el("ol", { class: "strip" }), rail = el("ol", { class: "rail" });
  const look = m => { const w = RS.worldOf(m.id); return `--module:${m.colour};--sky:${w.sky};--on:${w.light ? w.ink : "#ffffff"};--mark:${w.mark || (w.light ? w.ink : m.colour)}`; };
  RS.modules.forEach(m => {
    const past = RS.daysUntil(m.exam) < 0, n = m.chapters.length, art = el("div", { class: "view", "aria-hidden": "true" });
    const panel = el("li", { class: "panel" + (past ? " past" : ""), id: "m-" + m.id, style: look(m) },
      el("a", { href: RS.moduleUrl(m) }, art,
        el("h3", {}, m.name),
        el("p", { class: "when" }, el("b", {}, RS.whenText(m.exam)), RS.dateText(m.exam) + ", " + m.time),
        el("p", { class: "state" }, n + " chapters", el("i", { "aria-hidden": "true" }, "→"))));
    const tick = el("a", { href: "#m-" + m.id, style: "--module:" + m.colour, onclick: e => { e.preventDefault(); show(panel); } },
      el("b", {}, String(RS.date(m.exam).getDate()).padStart(2, "0")), el("span", {}, m.short));
    strip.append(el("li", {}, tick));
    rail.append(panel);
    const scene = RS.scene(art, m.id, { lazy: true, n }); for (const [e, on] of [["pointerenter", 1], ["pointerleave", 0], ["focusin", 1], ["focusout", 0]]) panel.addEventListener(e, () => scene.play(on));
  });
  const pin = el("div", { class: "pin" },
    el("div", { class: "pinhead" }, el("h2", {}, "January exams"), strip), rail);
  const track = el("section", { class: "track", id: "modules" }, pin);
  main.append(track);

  main.append(el("footer", { class: "foot" },
    el("p", { class: "big" }, "Written by students, for students."),
    el("p", {}, "Always check against your own course notes. Attacks are explained with simulations only. Nothing you do here is recorded. If you choose dark mode, only this choice is kept, on your own device.")));

  /* Wide screens: the section stays still while scrolling down moves the modules sideways.
     Phones, short windows and "reduce motion": the row is simply swiped or scrolled. */
  const wide = matchMedia("(min-width: 700px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
  const panels = [...rail.children], ticks = [...strip.querySelectorAll("a")];
  let max = 0, pinned = false;

  function measure() {
    pinned = wide.matches;
    track.classList.toggle("pinned", pinned);
    rail.style.transform = "";
    max = Math.max(0, rail.scrollWidth - pin.clientWidth);
    track.style.height = pinned ? pin.offsetHeight + max + "px" : "";
    move();
  }
  function move() {
    const x = pinned ? Math.min(max, Math.max(0, -track.getBoundingClientRect().top)) : rail.scrollLeft;
    if (pinned) rail.style.transform = `translate3d(${-x}px,0,0)`;
    /* Mark every date whose module is mostly on screen. */
    panels.forEach((p, i) => {
      const a = p.offsetLeft - x, mid = a + p.offsetWidth / 2;
      ticks[i].toggleAttribute("data-on", mid > 0 && mid < pin.clientWidth);
    });
  }
  function show(p) {
    const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (pinned) scrollTo({ top: track.getBoundingClientRect().top + scrollY + Math.min(max, p.offsetLeft), behavior: smooth });
    else rail.scrollTo({ left: p.offsetLeft, behavior: smooth });
  }
  addEventListener("rse-mode", () => panels.forEach((p, i) => { p.style.cssText = look(RS.modules[i]); }));
  addEventListener("scroll", move, { passive: true });
  rail.addEventListener("scroll", move, { passive: true });
  addEventListener("resize", measure);
  wide.addEventListener("change", measure);
  /* Keyboard: bring the focused module into view. */
  rail.addEventListener("focusin", e => {
    if (!pinned || !e.target.matches(":focus-visible")) return;
    const r = e.target.getBoundingClientRect();
    if (r.left < 0 || r.right > innerWidth) show(e.target.closest("li"));
  });
  measure();
  if (document.fonts) document.fonts.ready.then(measure);
}
