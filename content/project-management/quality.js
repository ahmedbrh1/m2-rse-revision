RS.chapter("project-management", "quality", {
  lead: "Quality does not mean luxury. It means: the result does what was expected. This chapter explains the three processes, the cost of quality, and the famous seven tools.",

  youtube: "",

  course: [
    {
      title: "What is quality?",
      source: "Course, chapter 6, part a",
      html: `
<p>The <b>quality</b> of a project (qualité) is the ability of its deliverables <b>and of its processes</b> to satisfy the needs that were <b>expressed</b>, and the expectations that were <b>not said</b> (attentes implicites) by the stakeholders.</p>
<ul>
<li><b>External quality</b> (qualité externe): does the final product answer the real needs? Are the users satisfied?</li>
<li><b>Internal quality</b> (qualité interne): is the work of the team controlled, efficient and well organised?</li>
</ul>
<p><b>Two main goals:</b> prevent the defects, instead of correcting them later; and improve all the time (amélioration continue).</p>`
    },
    {
      title: "Three processes",
      source: "Course, chapter 6, part a",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Process</th><th>Question</th><th>How</th></tr></thead><tbody>
<tr><td><b>1. Plan the quality</b> (planifier)</td><td>What do we want?</td><td>Find the requirements and the standards, and say how to meet them.</td></tr>
<tr><td><b>2. Quality assurance</b> (assurance qualité, AQ)</td><td>Do we <b>work</b> in the right way?</td><td>Audits and reviews of the <b>processes</b>, to <b>prevent</b> the defects.</td></tr>
<tr><td><b>3. Quality control</b> (contrôle de la qualité, CQ)</td><td>Is the <b>result</b> right?</td><td>Inspect and test the <b>deliverables</b>, to <b>find</b> the defects before the delivery.</td></tr>
</tbody></table></div>
<p><b>The classic trap:</b> assurance looks at the way of working, control looks at the product. The first video shows both in a bakery.</p>
<p><b>What it gives:</b> satisfied clients, lower costs (less work done again, less waste), and a team that gets better.</p>`
    },
    {
      title: "The quality plan",
      source: "Course, chapter 6, part b",
      html: `
<p>The <b>quality plan</b> (plan qualité de projet) is the official document with the standards, the objectives and the procedures. It fixes clear rules at the start, prevents the defects, and proves the conformity to the stakeholders. Its sections:</p>
<ul>
<li>general information: name, context, goals, project manager;</li>
<li>organisation and roles;</li>
<li>standards and requirements: ISO <small>(International Organization for Standardization)</small>, laws;</li>
<li>quality assurance: the preventive processes;</li>
<li>quality control: inspections, tests, audits;</li>
<li>metrics (indicateurs): objectives that can be measured (<b>SMART</b><small>: Specific, Measurable, Attainable, Realistic, Time-bound</small>);</li>
<li>what to do when something does not conform: corrective and preventive actions.</li>
</ul>
<p>It is built with the <b>PDCA</b> cycle <small>(Plan, Do, Check, Act)</small>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Step</th><th>What you do</th></tr></thead><tbody>
<tr><td><b>Plan</b> (planifier)</td><td>Define what to do, and with which resources</td></tr>
<tr><td><b>Do</b> (mettre en œuvre)</td><td>Apply the processes every day</td></tr>
<tr><td><b>Check</b> (surveiller)</td><td>Measure the results with tests and audits</td></tr>
<tr><td><b>Act</b> (améliorer)</td><td>Correct the gaps and adjust the methods. Then start again.</td></tr>
</tbody></table></div>`
    },
    {
      title: "What decides the quality",
      source: "Course, chapter 6, part c",
      html: `
<ul>
<li><b>Scope and requirements</b>: are the specifications of the client clear?</li>
<li><b>Time</b>: is there enough time to test and validate?</li>
<li><b>People and skills</b>: experience, supervision, training.</li>
<li><b>Processes</b>: standards, clear procedures, continuous improvement.</li>
<li><b>Tools and technologies</b>: are they adapted to the need?</li>
</ul>`
    },
    {
      title: "The cost of quality",
      source: "Course, chapter 6, part c",
      html: `
<p>The <b>cost of quality</b> (coût de la qualité, CoQ) has two halves: what you pay to do it <b>right</b>, and what you pay because it was <b>wrong</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Family</th><th>Type</th><th>Examples</th></tr></thead><tbody>
<tr><td><b>Conformity</b> (conformité): invest</td><td><b>Prevention</b> (prévention)</td><td>training, definition of the processes, standards</td></tr>
<tr><td><b>Conformity</b></td><td><b>Evaluation</b> (évaluation)</td><td>controls, tests, inspections, audits</td></tr>
<tr><td><b>Non-conformity</b> (non-conformité): the price of the errors</td><td><b>Internal defects</b> (défauts internes): found <b>before</b> the delivery</td><td>scrap, work done again, code corrections, new tests</td></tr>
<tr><td><b>Non-conformity</b></td><td><b>External defects</b> (défauts externes): found <b>after</b> the delivery, or by the client</td><td>returned products, repairs under warranty, complaints, damaged image</td></tr>
</tbody></table></div>
<p><b>To remember:</b> a balanced investment in prevention and evaluation reduces the total cost, because late corrections are the most expensive ones.</p>`
    },
    {
      title: "Ishikawa: find the causes",
      source: "Course, chapter 6, part d. The example is ours",
      html: `
<p>The <b>Ishikawa diagram</b> (diagramme d'Ishikawa, en arêtes de poisson, des 5M) finds all the possible <b>causes of one problem</b>. The problem is written on the right, the causes are grouped into five families, the <b>5M</b>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>The 5M</th><th>What it means</th><th>Problem: the site is slow</th></tr></thead><tbody>
<tr><td><b>Matière</b> (material)</td><td>raw materials, components</td><td>pictures that are too heavy</td></tr>
<tr><td><b>Matériel</b> (equipment)</td><td>machines, tools</td><td>an old server</td></tr>
<tr><td><b>Méthode</b> (method)</td><td>procedures, organisation</td><td>no test before the release</td></tr>
<tr><td><b>Main-d'œuvre</b> (people)</td><td>staff, skills, training</td><td>nobody is trained in databases</td></tr>
<tr><td><b>Milieu</b> (environment)</td><td>temperature, noise, light, dust</td><td>a server room that is too hot</td></tr>
</tbody></table></div>`
    },
    {
      title: "Pareto: choose where to act",
      source: "Course, chapter 6, part d. The numbers are our example",
      html: `
<p>The <b>Pareto diagram</b> sorts the causes from the largest to the smallest. It uses the <b>80/20 rule</b>: 80% of the problems often come from 20% of the causes. It combines <b>bars</b> and a <b>cumulative curve</b> (courbe cumulée).</p>
<div class="scroll"><table><thead><tr><th>Cause of the calls</th><th>Calls</th><th>Share</th><th>Cumulative</th></tr></thead><tbody>
<tr><td><b>Forgotten password</b></td><td>50</td><td>50%</td><td><b>50%</b></td></tr>
<tr><td><b>Printer</b></td><td>30</td><td>30%</td><td><b>80%</b></td></tr>
<tr><td>Wi-Fi</td><td>10</td><td>10%</td><td>90%</td></tr>
<tr><td>Screen</td><td>6</td><td>6%</td><td>96%</td></tr>
<tr><td>Other</td><td>4</td><td>4%</td><td>100%</td></tr>
</tbody></table></div>
<p>Two causes make 80% of the calls: start with them.</p>`
    },
    {
      title: "Control chart: is it stable?",
      source: "Course, chapter 6, part d",
      html: `
<p>The <b>control chart</b> (carte de contrôle) follows a process <b>in time</b>. It has a <b>central line</b>, the average, and <b>two limits</b>, one above and one below.</p>
<ul>
<li>All the points between the limits: the process is stable.</li>
<li>One point outside: the process becomes unstable. <b>Act before it produces defects.</b></li>
</ul>
<p>The second video builds an Ishikawa diagram. The third one shows Pareto and the control chart.</p>`
    },
    {
      title: "The seven basic tools",
      source: "Course, chapter 6, parts a and d",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Tool</th><th>What it is for</th></tr></thead><tbody>
<tr><td><b>Ishikawa</b></td><td>find the causes of a problem</td></tr>
<tr><td><b>Pareto</b></td><td>find the priorities (80/20)</td></tr>
<tr><td><b>Control chart</b></td><td>follow the stability in time</td></tr>
<tr><td><b>Histogram</b> (histogramme)</td><td>see how the data are distributed</td></tr>
<tr><td><b>Check sheet</b> (feuille de relevé)</td><td>collect and count the data, on the spot</td></tr>
<tr><td><b>Scatter diagram</b> (diagramme de corrélation ou de dispersion)</td><td>see if two variables are linked</td></tr>
<tr><td><b>Flow chart</b> (logigramme)</td><td>draw the steps of a process</td></tr>
</tbody></table></div>
<div class="extra"><p><b>Extra</b> The course gives this list twice. The second time, the last tool is <b>stratification</b> (separate the data into groups, to see where a problem comes from) in the place of the flow chart. Know both.</p></div>`
    },
    {
      title: "Practice",
      source: "Our exercises, with the definitions of the course",
      html: `
<h4>Which cost of quality?</h4>
<ol>
<li>Train the team in secure code. → <b>Prevention</b> (conformity)</li>
<li>Run the tests before the release. → <b>Evaluation</b> (conformity)</li>
<li>Correct a bug found by the testers. → <b>Internal defect</b> (non-conformity)</li>
<li>Pay the client back because the application lost data. → <b>External defect</b> (non-conformity)</li>
</ol>
<h4>Assurance or control?</h4>
<ol>
<li>An auditor checks that the team follows the review procedure. → <b>Assurance</b></li>
<li>A tester opens the application and tries each button. → <b>Control</b></li>
</ol>
<h4>Which tool?</h4>
<ol>
<li>"Why do the parts break?" → <b>Ishikawa</b></li>
<li>"We have forty kinds of defects. Where do we start?" → <b>Pareto</b></li>
<li>"Is the machine still regular this week?" → <b>Control chart</b></li>
<li>"Does the temperature change the number of defects?" → <b>Scatter diagram</b></li>
</ol>`
    }
  ],

  videos: 3,

  summary: `
<div><h3>Quality</h3><ul>
<li>Expressed needs + expectations that were not said.</li>
<li>External: the product. Internal: the way of working.</li></ul>
<h3>Three processes</h3><table><tbody>
<tr><td>Plan</td><td>requirements and standards</td></tr>
<tr><td>Assurance</td><td>processes, audits, prevent</td></tr>
<tr><td>Control</td><td>deliverables, tests, find</td></tr></tbody></table></div>
<div><h3>Cost of quality</h3><ul>
<li><b>Conformity</b>: prevention + evaluation.</li>
<li><b>Non-conformity</b>: internal defects (before delivery) + external defects (after).</li></ul>
<h3>PDCA</h3><ul><li>Plan, do, check, act.</li></ul></div>
<div><h3>Three key tools</h3><ul>
<li><b>Ishikawa</b>: causes, 5M (matière, matériel, méthode, main-d'œuvre, milieu).</li>
<li><b>Pareto</b>: 80/20, bars + cumulative curve.</li>
<li><b>Control chart</b>: average and two limits, in time.</li></ul></div>
<div><h3>The four others</h3><ul>
<li>Histogram: distribution.</li>
<li>Check sheet: count.</li>
<li>Scatter diagram: two variables.</li>
<li>Flow chart, or stratification.</li></ul></div>`,

  quiz: [
    { q: "Quality control (contrôle de la qualité) checks…", points: 1,
      options: ["the way the team works", "the deliverables", "the salaries", "the calendar"], answer: [1],
      why: "Control inspects and tests the results. The way of working is the subject of quality assurance." },
    { q: "Which rule is behind the Pareto diagram?", points: 1,
      options: ["50/50", "60/40", "80/20", "99/1"], answer: [2],
      why: "80% of the problems often come from 20% of the causes." },
    { q: "Which tool finds the possible causes of one problem, in five families?", points: 1,
      options: ["Ishikawa", "Histogram", "Gantt", "Check sheet"], answer: [0],
      why: "The fishbone diagram, with the 5M: matière, matériel, méthode, main-d'œuvre, milieu." },
    { q: "What are the lines of a control chart?", points: 1,
      options: ["A start line and an end line", "One line for each member of the team", "Bars and a cumulative curve", "An average and two limits"], answer: [3],
      why: "A central line, an upper limit and a lower limit. Bars with a cumulative curve: Pareto." },
    { q: "What does PDCA mean?", points: 1,
      options: ["Prepare, Decide, Correct, Approve", "Plan, Do, Check, Act", "Predict, Design, Create, Audit", "Project, Delay, Cost, Action"], answer: [1],
      why: "Plan, do, check, act, and start again: continuous improvement." },
    { q: "A client returns a broken product. Which cost of quality is it?", points: 1,
      options: ["Prevention", "Evaluation", "External defect", "Internal defect"], answer: [2],
      why: "The defect is found after the delivery, by the client." },
    { q: "Which tool shows if two variables are linked?", points: 1,
      options: ["The scatter diagram", "The control chart", "The flow chart", "The Pareto diagram"], answer: [0],
      why: "Each point is a pair of values. If the points follow a line, there is a correlation." },
    { q: "In the 5M, where do you put \"the room is too hot and too noisy\"?", points: 1,
      options: ["Méthode", "Matériel", "Matière", "Milieu"], answer: [3],
      why: "Milieu is the working environment: temperature, noise, light, dust." },
    { q: "Which ones are costs of conformity?", points: 2,
      options: ["Training the staff", "Repairs under warranty", "Tests before the delivery", "Quality audits"], answer: [0, 2, 3],
      why: "Prevention and evaluation are costs of conformity. Warranty repairs are external defects." },
    { q: "Which sections belong to a quality plan?", points: 2,
      options: ["Standards and requirements", "The critical path of the project", "Metrics that can be measured", "What to do with a non-conformity"], answer: [0, 2, 3],
      why: "Also: general information, organisation and roles, assurance and control. The critical path belongs to the schedule." },
    { q: "An auditor checks that the developers really follow the code review procedure. What is it?", points: 2,
      options: ["Quality control", "Quality assurance", "A cost of external defects", "The closing of the project"], answer: [1],
      why: "It checks the process, not the product, in order to prevent defects." },
    { q: "Calls to the support: password 50, printer 30, Wi-Fi 10, screen 6, other 4. What does Pareto say?", points: 2,
      options: ["Start with the screen, it is the easiest", "Treat the five causes at the same time", "Start with the password and the printer", "Nothing, because there are only 100 calls"], answer: [2],
      why: "Together they make 80 calls out of 100." },
    { q: "On a control chart, a point goes above the upper limit. What should you do?", points: 2,
      options: ["Look for the cause now, before defects appear", "Wait for ten more points, then calculate the average again", "Move the limit a little higher, so that the point is inside", "Remove the point from the chart, because it is only one"], answer: [0],
      why: "The process is becoming unstable: act before it produces defects." },
    { q: "Why does the course say to invest in prevention?", points: 2,
      options: ["Because prevention costs nothing", "Because the clients ask to see the training", "Because then no test is needed", "Because late corrections cost more"], answer: [3],
      why: "A balanced investment in prevention and evaluation reduces the total cost." }
  ]
});
