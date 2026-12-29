/* The page of a module. A module with a scene gets its own design: the scene, with one object per chapter,
   and the list of chapters. themes/<module>.css decides where they are and what the list looks like. */
{
  const { el } = RS;
  const m = RS.findModule(RS.param("m"));
  if (!m) RS.notFound("This module does not exist.");
  else {
    document.title = m.name + " - M2 RSE revision";
    RS.crumbs({ text: "All modules", href: "index.html" }, { text: m.name });
    const hero = document.getElementById("hero"), url = i => m.chapters[i].file && RS.chapterUrl(m, m.chapters[i]);
    const when = el("p", { class: "when" }, el("b", {}, RS.whenText(m.exam)), RS.dateText(m.exam) + ", " + m.time);

    if (!RS.hasScene(m.id)) {
      const list = el("ol", { class: "chapters" });
      m.chapters.forEach((c, i) => list.append(el("li", {},
        c.file ? el("a", { href: url(i) }, el("span", {}, c.title), el("i", { "aria-hidden": "true" }, "→"))
               : el("span", { class: "todo" }, el("span", {}, c.title), el("small", {}, "Not written yet")))));
      hero.append(RS.hero(m, m.name, m.blurb, when));
      document.getElementById("main").append(el("h2", {}, "Chapters"), list);
    } else {
      const parts = m.name.split(" and "), title = el("h1", {}, parts.map((p, i) => [i ? el("span", { class: "and" }, " and ") : null, el("span", {}, p)]).flat());
      const rows = m.chapters.map((c, i) => {
        const inside = [el("b", { "aria-hidden": "true" }, String(i + 1)), el("span", {}, c.title)];
        return el("li", {}, c.file ? el("a", { href: url(i) }, inside, el("i", { "aria-hidden": "true" }, "→")) : el("span", { class: "todo" }, inside, el("small", {}, "Not written yet")));
      });
      const view = el("div", { class: "scene", "aria-hidden": "true" });
      hero.append(el("div", { class: "world" }, view,
        el("header", { class: "intro" }, title, m.blurb ? el("p", { class: "lead" }, m.blurb) : null, when),
        el("nav", { class: "units", "aria-labelledby": "units" }, el("h2", { id: "units" }, "Chapters"), el("ol", {}, rows))));
      document.getElementById("main").remove(); view.parentNode.id = "main";

      /* The list and the scene point at each other. */
      const mark = i => rows.forEach((r, n) => r.toggleAttribute("data-on", n === i));
      const scene = RS.scene(view, m.id, { big: true, n: rows.length, names: m.chapters.map(c => c.title), over: mark, pick: i => { if (url(i)) location.href = url(i); } });
      rows.forEach((r, i) => {
        for (const e of ["pointerenter", "focusin"]) r.addEventListener(e, () => { scene.hot(i); mark(i); });
        for (const e of ["pointerleave", "focusout"]) r.addEventListener(e, () => { scene.hot(-1); mark(-1); });
      });
    }
  }
}
