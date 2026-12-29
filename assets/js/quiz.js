/* Quiz. Question format:
   { q: "text", points: 1, options: ["a", "b", ...], answer: [index, ...], why: "explanation" }
   Several indexes in `answer` = "choose all that apply". Full points only for the exact set.
   The options are mixed each time they are shown, so never write "the first one" in `why`.
   Nothing is stored: a page reload clears it. */

/* Pure scoring function, so it can be tested alone. chosen = array of arrays of indexes. */
RS.score = function (questions, chosen) {
  let earned = 0, total = 0;
  const right = questions.map((q, i) => {
    const pick = chosen[i] || [];
    const ok = pick.length === q.answer.length && q.answer.every(a => pick.includes(a));
    total += q.points || 1;
    if (ok) earned += q.points || 1;
    return ok;
  });
  return { right, out20: Math.round(earned / total * 200) / 10 };
};

/* Order in which the options are shown. "None of them" stays at the end. */
RS.mix = function (options) {
  const order = options.map((_, k) => k), end = k => /^(none|nothing|neither|there is none|all of)\b/i.test(options[k]) ? 1 : 0;
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return order.sort((a, b) => end(a) - end(b));
};

RS.quiz = function (questions) {
  const { el } = RS;
  const form = el("form", { class: "quiz", novalidate: true });
  const result = el("div", { class: "result", role: "status", tabindex: "-1", hidden: true });
  const msg = el("p", { class: "quiz-msg", role: "status" });
  const total = questions.reduce((s, q) => s + (q.points || 1), 0);

  form.append(el("p", {}, questions.length + " questions, " + total + " points, marked out of 20. When a question says “choose all that apply”, you need the exact set to score."), result);

  const boxes = questions.map((q, i) => {
    const multi = q.answer.length > 1;
    const why = el("p", { class: "why", hidden: true });
    const labels = q.options.map((o, k) => el("label", {},
      el("input", { type: multi ? "checkbox" : "radio", name: "q" + i, value: k, id: "q" + i + "-" + k }),
      el("span", {}, o), el("em", {})));
    const fs = el("fieldset", {},
      el("legend", {}, (i + 1) + ". " + q.q,
        el("small", {}, (q.points || 1) + ((q.points || 1) > 1 ? " points" : " point") + (multi ? ", choose all that apply" : ""))),
      why);
    form.append(fs);
    const mix = () => why.before(...RS.mix(q.options).map(k => labels[k]));
    mix();
    return { fs, why, mix, inputs: labels.map(l => l.querySelector("input")) };
  });

  const check = el("button", { type: "submit", class: "main" }, "Check my answers");
  const again = el("button", { type: "button", hidden: true }, "Try again");
  form.append(msg, el("div", { class: "row" }, check, again));

  const read = () => boxes.map(b => b.inputs.filter(x => x.checked).map(x => +x.value));
  let warned = false;

  form.addEventListener("change", () => { warned = false; msg.textContent = ""; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const chosen = read();
    const empty = chosen.map((c, i) => c.length ? 0 : i + 1).filter(Boolean);
    if (empty.length && !warned) {
      warned = true;
      msg.textContent = "Not answered yet: " + empty.join(", ") + ". Press the button again to mark them as wrong.";
      return;
    }
    const s = RS.score(questions, chosen);
    boxes.forEach((b, i) => {
      const q = questions[i];
      b.fs.dataset.result = s.right[i] ? "right" : "wrong";
      b.inputs.forEach((x, k) => {
        x.disabled = true;
        const good = q.answer.includes(k);
        x.parentElement.dataset.mark = good ? "good" : x.checked ? "bad" : "";
        x.parentElement.querySelector("em").textContent = good ? "Correct answer" : x.checked ? "Your answer, wrong" : "";
      });
      b.why.textContent = (s.right[i] ? "Right. " : chosen[i].length ? "Wrong. " : "No answer. ") + q.why;
      b.why.hidden = false;
    });
    result.replaceChildren(
      el("strong", {}, s.out20 + " / 20"),
      el("span", {}, s.right.filter(Boolean).length + " of " + questions.length + " questions right. The correct answers and the reasons are shown below."));
    result.hidden = false;
    msg.textContent = "";
    check.hidden = true;
    again.hidden = false;
    result.scrollIntoView({ block: "center" });
    result.focus({ preventScroll: true });
  });

  again.addEventListener("click", () => {
    form.reset();
    warned = false;
    boxes.forEach(b => {
      delete b.fs.dataset.result;
      b.why.hidden = true;
      b.mix();
      b.inputs.forEach(x => { x.disabled = false; delete x.parentElement.dataset.mark; x.parentElement.querySelector("em").textContent = ""; });
    });
    result.hidden = true;
    again.hidden = true;
    check.hidden = false;
    form.scrollIntoView();
  });
  return form;
};
