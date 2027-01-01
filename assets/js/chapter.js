/* Builds a chapter page from its content file. */
{
  const { el } = RS;
  const m = RS.findModule(RS.param("m"));
  const c = m && m.chapters.find(x => x.id === RS.param("c"));

  if (!c || !c.file) RS.notFound("This chapter does not exist yet.");
  else {
    document.title = c.title + " - " + m.name;
    RS.crumbs({ text: "All modules", href: "index.html" }, { text: m.name, href: RS.moduleUrl(m) }, { text: c.title });
    const id = m.id + "/" + c.id;
    document.head.append(el("script", {
      src: "content/" + c.file,
      onload: () => {
        const go = () => build(RS.content[id], RS.videos[id] || []);
        document.head.append(el("script", { src: "assets/video/" + id + ".js", onload: go, onerror: go }));
      },
      onerror: () => RS.notFound("The content file of this chapter could not be loaded.")
    }));
  }

  /* Accepts a YouTube link or id. Returns the id, or null. */
  function youtubeId(v) {
    const r = /(?:youtu\.be\/|v=|embed\/|^)([\w-]{11})(?:[?&].*)?$/.exec((v || "").trim());
    return r && r[1];
  }

  function build(d, videos) {
    const main = document.getElementById("main");
    document.getElementById("hero").append(RS.hero(m, c.title, d.lead, null, m.chapters.indexOf(c)));

    const toc = el("ol", { class: "toc" });
    const course = el("section", { id: "course" }, el("h2", {}, "Course"), toc);
    d.course.forEach((s, i) => {
      const id = "part-" + (i + 1);
      toc.append(el("li", {}, el("a", { href: "#" + id }, s.title)));
      course.append(el("article", { id, class: "part" },
        el("h3", {}, s.title),
        el("div", { class: "prose", html: s.html }),
        s.source ? el("p", { class: "source" }, "Source: " + s.source) : null));
    });

    /* d.videos: how many videos the chapter should have. They are described in assets/video/<module>/<chapter>.js */
    const films = el("section", { id: "videos" }, el("h2", {}, "Videos"), videos.map(v => RS.player(m.id + "/" + c.id, v)),
      el("p", { class: videos.length ? "source" : null }, videos.length ? "The voice is made by a computer (Kokoro, voice George)." : "The videos of this chapter are not ready yet."));

    const summary = el("section", { id: "summary" }, el("h2", {}, "Summary"), el("div", { class: "cheat", html: d.summary }));
    const quiz = el("section", { id: "quiz" }, el("h2", {}, "Quiz"), RS.quiz(d.quiz));
    main.append(course, films, summary, quiz);
    RS.markWords(m.id + "/" + c.id, main);

    /* On phones, .stack tables become blocks: give each cell its column name. */
    main.querySelectorAll("table.stack").forEach(t => {
      const heads = [...t.querySelectorAll("thead th")].map(h => h.textContent);
      t.querySelectorAll("tbody tr").forEach(r => [...r.children].forEach((td, i) => { if (i && heads[i]) td.dataset.l = heads[i]; }));
    });

    const tabs = [["course", "Course"], ["videos", "Videos"], ["summary", "Summary"], ["quiz", "Quiz"]];
    const yt = youtubeId(d.youtube);
    if (yt) {
      /* A plain link: YouTube only loads if the student chooses to open it. */
      main.append(el("section", { id: "video" }, el("h2", {}, "Video"),
        el("p", {}, el("a", { href: "https://www.youtube.com/watch?v=" + yt, rel: "noopener noreferrer", target: "_blank" }, "Watch the video on YouTube"))));
      tabs.push(["video", "YouTube"]);
    }

    const nav = document.getElementById("tabs");
    const inner = el("div", {});
    tabs.forEach(([id, t]) => inner.append(el("a", { href: "#" + id }, t)));
    nav.append(inner);
    const mark = () => {
      let cur = tabs[0][0];
      for (const [id] of tabs) if (document.getElementById(id).getBoundingClientRect().top < 140) cur = id;
      for (const a of inner.children) a.toggleAttribute("data-on", a.hash === "#" + cur);
    };
    addEventListener("scroll", mark, { passive: true });
    mark();
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
}
