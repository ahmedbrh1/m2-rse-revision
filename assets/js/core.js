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
  },

  dark: () => document.documentElement.hasAttribute("data-dark")
};

/* Dark mode is an option: off until the student presses the button in the top bar.
   The colours are in the style sheets under :root[data-dark], the drawings in worlds.js (night). After each change the event "rse-mode" is sent, and the drawings change too.
   Only this choice is kept, on the device of the student ("rse-dark"). When it is off, nothing is kept. */
{
  const KEY = "rse-dark", root = document.documentElement;
  const saved = () => { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return RS.dark(); } };
  const keep = on => { try { if (on) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch (e) { } };
  const MOON = '<path d="M20.4 14.6A8.8 8.8 0 0 1 9.4 3.6a8.8 8.8 0 1 0 11 11z"/>', SUN = '<circle cx="12" cy="12" r="4.4"/><path d="M12 1.6v3M12 19.4v3M1.6 12h3M19.4 12h3M4.6 4.6l2.2 2.2M17.2 17.2l2.2 2.2M4.6 19.4l2.2-2.2M17.2 6.8l2.2-2.2" stroke="currentColor" stroke-width="2.4"/>';
  const button = RS.el("button", { type: "button", class: "mode", onclick: () => { change(!on); keep(on); } });
  const label = () => { const text = RS.dark() ? "Light mode" : "Dark mode"; button.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' + (RS.dark() ? SUN : MOON) + "</svg><span>" + text + "</span>"; button.setAttribute("aria-label", text); button.title = text; };
  const apply = () => { if (on !== RS.dark()) { root.toggleAttribute("data-dark", on); dispatchEvent(new Event("rse-mode")); } label(); };
  /* a soft change of the whole page, where the browser can do it */
  const change = want => { on = want; if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply(); const t = document.startViewTransition(apply); t.ready.catch(() => { }); t.finished.catch(() => { }); };

  let on = saved(); apply();                                                             // in the head, before anything is drawn
  addEventListener("DOMContentLoaded", () => { const bar = document.querySelector(".topbar"); if (bar) bar.append(button); });
  addEventListener("storage", e => { if ((e.key === KEY || e.key === null) && saved() !== on) change(!on); });       // another open page of the site
  addEventListener("pageshow", e => { if (e.persisted && saved() !== on) change(!on); });                          // back button of the browser
}
