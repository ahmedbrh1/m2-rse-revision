/* Shared helpers. Everything lives under one global, RS.
   Plain scripts (no modules, no fetch) so the site also opens by double-click. */
window.RS = {
  modules: [],
  content: {},

  /* Content files call this to register themselves. */
  chapter(moduleId, chapterId, data) { RS.content[moduleId + "/" + chapterId] = data; },

  el(tag, attrs, ...children) {
    const n = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === "html") n.innerHTML = attrs[k];            // only for our own content files
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    }
    for (const c of children.flat()) if (c != null) n.append(c);
    return n;
  },

  param(name) { return new URLSearchParams(location.search).get(name); },
  findModule(id) { return RS.modules.find(m => m.id === id); },
  moduleUrl(m) { return "module.html?m=" + m.id; },
  chapterUrl(m, c) { return "chapter.html?m=" + m.id + "&c=" + c.id; },

  date(iso) { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); },
  daysUntil(iso) {
    const t = new Date();
    return Math.round((RS.date(iso) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5);
  },
  whenText(iso) {
    const n = RS.daysUntil(iso);
    return n < 0 ? "Exam finished" : n === 0 ? "Exam today" : n === 1 ? "Exam tomorrow" : "Exam in " + n + " days";
  },
  dateText(iso, opts) { return RS.date(iso).toLocaleDateString("en-GB", opts || { weekday: "long", day: "numeric", month: "long" }); },

  /* Called in the head of the module and chapter pages, before anything is drawn. */
  loadTheme() {
    const m = RS.findModule(RS.param("m"));
    if (!m) return;
    document.documentElement.style.setProperty("--module", m.colour);
    if (m.theme) document.write('<link rel="stylesheet" href="themes/' + m.theme + '.css">');
  },

  crumbs(...items) {
    const nav = document.getElementById("crumbs");
    items.forEach((it, i) => {
      if (i) nav.append(RS.el("span", { "aria-hidden": "true" }, " / "));
      nav.append(it.href ? RS.el("a", { href: it.href }, it.text) : RS.el("span", { "aria-current": "page" }, it.text));
    });
  },

  /* Top of a chapter page (or of a module without a scene): title, text, drawing. "here" is the number of the chapter, from 0. */
  hero(m, title, lead, extra, here) {
    const text = RS.el("div", { class: "herotext" }, RS.el("h1", {}, title), lead ? RS.el("p", { class: "lead" }, lead) : null, extra);
    if (!RS.hasScene(m.id)) return RS.el("div", { class: "hero" }, RS.el("div", { class: "stripes", "aria-hidden": "true" }), text);
    const view = RS.el("div", { class: "scene" });
    RS.scene(view, m.id, { big: true, n: m.chapters.length, here, names: m.chapters.map(c => c.title), pick: i => { if (i !== here && m.chapters[i].file) location.href = RS.chapterUrl(m, m.chapters[i]); } });
    return RS.el("div", { class: "hero live" }, view, text);
  },

  notFound(text) {
    document.getElementById("main").append(
      RS.el("h1", {}, "Page not found"), RS.el("p", {}, text),
      RS.el("p", {}, RS.el("a", { href: "index.html" }, "Back to all modules")));
  }
};
