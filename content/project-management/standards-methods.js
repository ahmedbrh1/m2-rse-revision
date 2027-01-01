RS.chapter("project-management", "standards-methods", {
  lead: "Standards give everybody the same words. Methods say how to work. This chapter compares the organisations, their definitions, and the two large families of methods.",

  youtube: "",

  course: [
    {
      title: "Standard and standardisation",
      source: "Course, chapter 2, part a",
      html: `
<ul>
<li>A <b>standard</b> (norme) is a rule, a principle, a criterion or a law that a person or a company must follow. The <b>technical committees</b> of the organisations write them. In general they are guidelines for the management of quality in the project.</li>
<li><b>Standardisation</b> (normalisation) is the set of techniques that define the products and the methods that can satisfy specific needs.</li>
</ul>
<p>Standards and methods frame the planning, the execution and the closing of a project, so that cost, time and quality are respected.</p>`
    },
    {
      title: "Three organisations",
      source: "Course, chapter 2, part a",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Organisation</th><th>What the course says</th></tr></thead><tbody>
<tr><td><b>PMI</b><br>Project Management Institute</td><td>International and known all over the world. It promotes the techniques of project management, and develops <b>international standards</b> for it.</td></tr>
<tr><td><b>IPMA</b><br>International Project Management Association</td><td>A professional organisation. It helps to develop the professional status of the people who manage projects, and makes them more visible.</td></tr>
<tr><td><b>ISO</b><br>International Organisation for Standardisation</td><td>A <b>non-governmental</b> organisation, created in <b>1947</b>. It produces international standards for industry and trade.</td></tr>
</tbody></table></div>
<div class="extra"><p><b>Extra</b> The course says that IPMA was founded in 1984 in the USA, under the name "Legal Assistant Management Association (LAMA)", for legal professions. This is the history of another association with the same four letters, for paralegals. The IPMA of project management started in Europe, in 1965. In the exam, know the text of the course; if you can, ask the teacher which version is expected.</p></div>`
    },
    {
      title: "What is a project? Three definitions",
      source: "Course, chapter 2, part b",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>According to</th><th>A project is…</th><th>Key words</th></tr></thead><tbody>
<tr><td><b>PMI</b></td><td>a temporary effort, made to produce a unique result, product or service.</td><td><b>temporary, unique</b></td></tr>
<tr><td><b>IPMA</b></td><td>a set of actions to satisfy a defined objective, within a precise mission. It needs an identified start and end.</td><td><b>objective, start and end</b></td></tr>
<tr><td><b>ISO 21500:2012</b></td><td>a unique set of <b>processes</b>: coordinated and controlled activities, with a start date and an end date, done to reach the objectives of the project. It can have several constraints.</td><td><b>processes, coordinated, constraints</b></td></tr>
</tbody></table></div>
<p>A <b>process</b> (processus) is a set of linked activities that <b>transforms inputs into outputs</b>. The output of one process is often the input of the next one.</p>`
    },
    {
      title: "What is project management? Four definitions",
      source: "Course, chapter 2, part b",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>According to</th><th>Project management is…</th></tr></thead><tbody>
<tr><td><b>AFITEP / AFNOR</b> <small>(the French association of project management; Association Française de Normalisation)</small></td><td>all the actions that make it possible to <b>control</b> the course of a project and to <b>optimise</b> it, from the definition of the objectives to the finished work.</td></tr>
<tr><td><b>PMI</b></td><td>the application of <b>knowledge, skills, tools and methods</b> to the activities of a project, to meet its needs.</td></tr>
<tr><td><b>IPMA</b></td><td><b>planning, organising, steering and controlling</b> all the aspects of a project.</td></tr>
<tr><td><b>ISO 21500:2012</b></td><td>applying <b>methods, tools, techniques and skills</b> to a project. It <b>integrates the phases</b> of the life cycle.</td></tr>
</tbody></table></div>`
    },
    {
      title: "The predictive methods",
      source: "Course, chapter 2, part c",
      html: `
<p><b>Predictive</b> methods (prédictives, traditionnelles) use a detailed plan, step after step, that is defined <b>before</b> the work starts.</p>
<ul>
<li><b>Waterfall</b> (en cascade): the stages follow one another: framing, design, realisation, delivery. Each stage must be <b>validated</b> before the next one starts. Ideal for stable and predictable projects, for example a building.</li>
<li><b>V-cycle</b> (cycle en V): a variant of the waterfall. <b>Each design stage has its own test stage</b> on the other side of the V.</li>
</ul>`
    },
    {
      title: "The adaptive methods",
      source: "Course, chapter 2, part c",
      html: `
<p><b>Adaptive</b> methods (adaptatives, agiles) prefer flexibility, collaboration and continuous adaptation to change.</p>
<ul>
<li><b>Scrum</b>: the project is cut into short cycles that repeat, called <b>sprints</b>, often of <b>2 to 4 weeks</b>, with regular follow-up meetings.</li>
<li><b>Kanban</b>: a board shows the flow of the work: <b>to do, in progress, done</b>. It <b>limits the tasks in progress</b>, so the work flows better.</li>
</ul>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Predictive</th><th>Adaptive</th></tr></thead><tbody>
<tr><td><b>The plan</b></td><td>complete, at the start</td><td>adjusted all the time</td></tr>
<tr><td><b>A change</b></td><td>is difficult and expensive</td><td>is expected</td></tr>
<tr><td><b>Good for</b></td><td>stable needs</td><td>needs that move</td></tr>
</tbody></table></div>
<p>The first video runs the same project with both families. The second one shows a Kanban board with its limit.</p>`
    },
    {
      title: "PRINCE2: seven, seven, seven",
      source: "Course, chapter 2, part c",
      html: `
<p><b>PRINCE2</b> means <b>PR</b>ojects <b>IN</b> <b>C</b>ontrolled <b>E</b>nvironments. It is a structured method, known all over the world, that frames the whole life cycle. It has three components: <b>7 principles, 7 themes, 7 processes</b>.</p>
<h4>The 7 principles, all of them mandatory</h4>
<ol>
<li><b>Continued business justification</b>: the project stays useful and valid from the start to the end.</li>
<li><b>Learn from experience</b>: the lessons of past and present projects are written down and used.</li>
<li><b>Defined roles and responsibilities</b>: everybody knows who does what.</li>
<li><b>Manage by stages</b>: the project is cut into stages, validated one by one by the project board (comité de pilotage).</li>
<li><b>Manage by exception</b>: limits of cost and time (seuils de tolérance) say how far the project manager can decide alone. The board only steps in when a limit is passed.</li>
<li><b>Focus on products</b>: first define the deliverables and their quality.</li>
<li><b>Tailor to the context</b>: adapt the method to the size, the risks and the complexity.</li>
</ol>
<p><b>The 7 themes</b> are watched all the time: business case, organisation, quality, plans, risk, change, progress.</p>
<p><b>The 7 processes</b> give the activities: starting up (élaboration), initiation, directing, controlling a stage, managing product delivery, managing a stage boundary, closing.</p>
<p>The third video shows the difference between stages and exception.</p>
<div class="extra"><p><b>Extra</b> The course puts PRINCE2 in the list of the agile methods. By itself it is not agile: it is a structured method with stages and controls. It can be combined with agile work.</p></div>`
    },
    {
      title: "Other methods named in the course",
      source: "Files \"Chapitre 1 et 2\" and \"Chapitre 4\", list of methods (to consult)",
      html: `
<p>One line for each is enough.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Method</th><th>Its idea</th></tr></thead><tbody>
<tr><td><b>Critical path</b> (chemin critique)</td><td>Find the key activities that decide the date of the end. See the next chapter.</td></tr>
<tr><td><b>Critical chain</b> (chaîne critique)</td><td>Works on the calendar: keep periods of time between the tasks, so that the deadlines hold.</td></tr>
<tr><td><b>Risk-based</b></td><td>Find, evaluate and reduce the risks first.</td></tr>
<tr><td><b>Adaptive Project Framework</b> (APF)</td><td>Choose techniques from several methods, adapt them, and involve the client.</td></tr>
<tr><td><b>Extreme</b> (extreme programming)</td><td>For software that changes fast: short cycles, two developers on the same code, many small tests, continuous integration.</td></tr>
<tr><td><b>Benefits realisation</b></td><td>Define the benefits with the partners at the start, and judge each task by them.</td></tr>
<tr><td><b>Scrumban</b></td><td>Scrum + Kanban, often to move softly from one to the other.</td></tr>
<tr><td><b>Six Sigma</b></td><td>Improve the processes all the time and correct the defects: a quality method.</td></tr>
<tr><td><b>Hybrid</b> (hybride)</td><td>Classic planning at the start, agile work to face the changes.</td></tr>
<tr><td><b>Brainstorming</b></td><td>Group sessions to find ideas: define the problem, prepare the place, give clear rules, produce many ideas, develop them, sort them, make a plan.</td></tr>
<tr><td><b>PRISM</b> <small>(Projects integrating Sustainable Methods)</small></td><td>Sustainable projects: waste, pollution, energy, human rights.</td></tr>
</tbody></table></div>`
    },
    {
      title: "Practice: choose the method",
      source: "Our exercises, with the criteria of the course",
      html: `
<ol>
<li>A bridge, with plans that will not change. → <b>Waterfall</b>: stable and predictable.</li>
<li>A mobile application: the client changes the priorities every month. → <b>Scrum</b>: short sprints, each one can take a new direction.</li>
<li>A support team receives requests all day, and too many are open at the same time. → <b>Kanban</b>: show the flow, limit the work in progress.</li>
<li>Medical software: each part of the design must have its test. → <b>V-cycle</b>.</li>
<li>A large public project: a board must validate each stage, and wants to be called only when a limit is passed. → <b>PRINCE2</b>: stages and exception.</li>
</ol>`
    }
  ],

  videos: 3,

  summary: `
<div><h3>Organisations</h3><ul>
<li><b>PMI</b>: international standards of project management.</li>
<li><b>IPMA</b>: the professional status.</li>
<li><b>ISO</b>: non-governmental, 1947. ISO 21500:2012.</li></ul>
<h3>A project is…</h3><ul>
<li>PMI: temporary effort, unique result.</li>
<li>IPMA: objective, start and end.</li>
<li>ISO: set of coordinated processes.</li></ul></div>
<div><h3>Two families</h3><table><tbody>
<tr><td>Predictive</td><td>waterfall, V-cycle: plan first, stable needs</td></tr>
<tr><td>Adaptive</td><td>Scrum, Kanban: change is expected</td></tr></tbody></table>
<ul><li>Scrum: sprints of 2 to 4 weeks.</li><li>Kanban: to do, in progress, done; limit the middle.</li></ul></div>
<div><h3>PRINCE2: 7 + 7 + 7</h3><ul>
<li><b>Principles</b>: justification, experience, roles, stages, exception, products, context.</li>
<li><b>Themes</b>: business case, organisation, quality, plans, risk, change, progress.</li>
<li><b>Processes</b>: from starting up to closing.</li></ul></div>
<div><h3>Do not confuse</h3><ul>
<li>By <b>stages</b>: the board validates each stage. By <b>exception</b>: it steps in when a limit is passed.</li>
<li><b>Waterfall</b>: tests near the end. <b>V-cycle</b>: one test level for each design level.</li>
<li><b>Process</b>: inputs become outputs.</li></ul></div>`,

  quiz: [
    { q: "Which organisation is non-governmental, was created in 1947, and writes standards for industry and trade?", points: 1,
      options: ["PMI", "AFITEP", "ISO", "IPMA"], answer: [2],
      why: "ISO is the International Organisation for Standardisation." },
    { q: "For the PMI, a project is an effort that is…", points: 1,
      options: ["permanent, with a repeated result", "temporary, with a unique result", "temporary, with a repeated result", "permanent, with a unique result"], answer: [1],
      why: "Two key words: temporary and unique. Work that repeats every day is not a project." },
    { q: "What does a process do?", points: 1,
      options: ["It transforms inputs into outputs", "It replaces the project manager", "It gives the budget to the client", "It measures the motivation of a team"], answer: [0],
      why: "A process is a set of linked activities that transforms inputs into outputs." },
    { q: "In which method must each stage be validated before the next one starts, in a straight line?", points: 1,
      options: ["Kanban", "Scrum", "Brainstorming", "Waterfall"], answer: [3],
      why: "In the waterfall method, framing, design, realisation and delivery follow one another." },
    { q: "How long is a sprint in Scrum, most of the time?", points: 1,
      options: ["2 to 4 days", "2 to 4 weeks", "2 to 4 months", "As long as the project"], answer: [1],
      why: "Sprints are short cycles that repeat, with regular follow-up." },
    { q: "What are the three columns of a Kanban board in the course?", points: 1,
      options: ["To do, in progress, done", "Cost, time, quality", "Green, orange, red", "Plan, design, deliver"], answer: [0],
      why: "The board shows the flow of the work and limits the tasks in progress." },
    { q: "What does the V-cycle add to the waterfall method?", points: 1,
      options: ["A daily meeting with the client", "A limit on the number of tasks in progress", "A test stage for each design stage", "A new plan every two weeks"], answer: [2],
      why: "The tests are symmetrical to the design stages, on the other side of the V." },
    { q: "What are the three components of PRINCE2?", points: 1,
      options: ["5 stages, 5 tests, 5 reports", "3 roles, 3 meetings, 3 documents", "10 rules, 5 themes, 2 processes", "7 principles, 7 themes, 7 processes"], answer: [3],
      why: "Three times seven. The seven principles are mandatory." },
    { q: "Which methods are adaptive (agile)?", points: 2,
      options: ["Scrum", "V-cycle", "Kanban", "Waterfall"], answer: [0, 2],
      why: "Waterfall and V-cycle are predictive: the plan is defined before the work." },
    { q: "Which ones are principles of PRINCE2?", points: 2,
      options: ["Manage by stages", "Learn from experience", "Work in pairs on the same code", "Focus on products"], answer: [0, 1, 3],
      why: "Two developers on the same code is a practice of extreme programming." },
    { q: "The project is 3% over its budget. The tolerance is 5%. In PRINCE2, what happens?", points: 2,
      options: ["The board stops the project at once", "The project manager continues without the board", "The client must sign a new contract", "The project goes back to its first stage"], answer: [1],
      why: "Management by exception: the board only steps in when the limit is passed. 3% is still inside it." },
    { q: "A client is not sure of what they want, and the priorities change every month. Which choice fits?", points: 2,
      options: ["Waterfall, because every stage is validated", "V-cycle, because each design stage is tested", "No method, because the need is not clear", "Scrum, because each sprint can change direction"], answer: [3],
      why: "Adaptive methods expect the change. Predictive ones need a stable and complete need at the start." },
    { q: "\"Planning, organising, steering and controlling all the aspects of a project.\" Whose definition is it?", points: 2,
      options: ["IPMA", "PMI", "ISO 21500:2012", "AFITEP / AFNOR"], answer: [0],
      why: "PMI speaks of knowledge, skills, tools and methods. ISO adds the integration of the phases. AFITEP/AFNOR speaks of control and optimisation." },
    { q: "Which project is the best example for the waterfall method?", points: 2,
      options: ["A video game that players test every week", "A start-up that is still looking for its product", "A warehouse with approved and stable plans", "A support team with new requests every hour"], answer: [2],
      why: "The course gives construction as the example: stable and predictable." }
  ]
});
