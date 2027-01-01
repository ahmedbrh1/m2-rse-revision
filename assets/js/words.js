/* Short forms such as ACL or CAR (content/words.js).
   The text explains each one where it comes for the first time. A student who starts in the middle of the chapter needs more:
   in each part, the first one has a dotted line, and the mouse or a finger opens its meaning. Under each video there is a list. */
{
  const { el } = RS, words = id => ({ ...RS.words.all, ...RS.words[id.split("/")[0]], ...RS.words[id] });
  const plain = t => t.toLowerCase().replace(/[^a-z0-9\u00c0-\u017f]+/g, " ").trim();

  /* the small window with the meaning: one for the whole page */
  const tip = el("div", { class: "meaning", role: "tooltip", hidden: true }); let open = null, kept = false;
  const close = () => { if (open) open.removeAttribute("data-on"); open = null; kept = false; tip.hidden = true; };
  function show(a, [full, what]) {
    close(); open = a; a.setAttribute("data-on", ""); tip.replaceChildren(el("b", {}, full), what); if (!tip.isConnected) document.body.append(tip); tip.hidden = false;
    const r = a.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, under = r.bottom + h + 16 < innerHeight || r.top < h + 90;      // 90: the sticky tabs of a phone
    tip.style.left = Math.max(12, Math.min(r.left, document.documentElement.clientWidth - w - 12)) + scrollX + "px"; tip.style.top = (under ? r.bottom + 8 : r.top - h - 8) + scrollY + "px";
  }
  addEventListener("pointerdown", e => { if (open && !open.contains(e.target) && !tip.contains(e.target)) close(); });
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  addEventListener("resize", close);

  /* already explained here: an explanation or a bracket with words follows, or the full name stands in the same paragraph or line of a table, or an explanation there speaks of the word */
  function told(n, w, full, rest) {
    const box = n.parentElement, row = box.closest("tr,li,p") || box; let t = rest, x = n.nextSibling || (box.matches("b,i,strong,em") ? box.nextSibling : null);
    while (x && !t.replace(/^s(?!\w)/, "").trim()) { if (x.nodeName === "SMALL") return true; t += x.textContent; x = x.nextSibling; }
    if (/^s? ?\([^)]*[a-z]{3}/.test(t)) return true;
    const all = row.nodeName === "TR" ? [...row.cells].map(c => c.textContent).join(" ") : row.textContent; if ((" " + plain(all) + " ").includes(" " + plain(full))) return true;
    return [...row.querySelectorAll("small")].some(s => new RegExp("(^|[^\\w])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^\\w]|$)").test(s.textContent));
  }

  RS.markWords = (id, root) => {
    /* an explanation makes its column of a table wider: the short cells beside it must not break into two lines */
    root.querySelectorAll(".prose table").forEach(t => { if (t.querySelector("small")) t.querySelectorAll("td").forEach(c => { if (c.textContent.trim().length < 27 && !c.querySelector("small")) c.classList.add("short"); }); });
    const all = words(id), names = Object.keys(all).sort((a, b) => b.length - a.length).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const re = new RegExp("(^|[^\\w&#$.-])(" + names.join("|") + ")(?=s?(?!\\w))", "g"), once = new Set();      // once: the easy words (IP, RAM) have one dotted line in the chapter, not one in each part
    root.querySelectorAll(".part .prose, .cheat").forEach(part => {
      const here = new Set(), nodes = [], walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT); while (walk.nextNode()) nodes.push(walk.currentNode);
      for (const n of nodes) {
        const box = n.parentElement, t = n.data, bits = []; if (box.closest("code,pre,small,th,h3,h4,a,button,sub,sup")) continue;
        let from = 0, m; re.lastIndex = 0;
        while ((m = re.exec(t))) {
          const w = m[2], at = m.index + m[1].length, e = all[w]; re.lastIndex = at + w.length;
          if (here.has(w)) continue; here.add(w); if (e[2] && once.has(w)) continue; once.add(w); if (told(n, w, e[0], t.slice(at + w.length))) continue;
          const a = el("abbr", { class: "w", onclick: () => { if (open === a && kept) close(); else { show(a, e); kept = true; } }, onpointerenter: ev => { if (ev.pointerType === "mouse" && open !== a) show(a, e); }, onpointerleave: ev => { if (ev.pointerType === "mouse" && open === a && !kept) close(); } }, w);
          bits.push(t.slice(from, at), a); from = at + w.length;
        }
        if (bits.length) n.replaceWith(...bits, t.slice(from));
      }
    });
    const toc = root.querySelector(".toc"); if (toc && root.querySelector(".w")) toc.after(el("p", { class: "source hint" }, "A word with a ", el("span", { class: "dots" }, "dotted line"), "? Touch it to see its meaning."));
  };

  /* under a video: its short forms. Closed, it is one line with the names. */
  RS.terms = (id, list) => {
    const all = words(id), mine = (list || []).filter(w => all[w]); if (!mine.length) return null;
    return el("details", { class: "terms" }, el("summary", {}, el("b", {}, "Short forms in this video"), " ", el("span", {}, mine.join(", "))),
      el("dl", {}, mine.map(w => el("div", {}, el("dt", {}, w), el("dd", {}, el("b", {}, all[w][0]), ": " + all[w][1])))));
  };
}
