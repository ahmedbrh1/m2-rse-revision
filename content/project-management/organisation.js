RS.chapter("project-management", "organisation", {
  lead: "A good plan is not enough: people must know what to do, want to do it, and talk to each other. This chapter is about resources, the RACI matrix, motivation and conflicts.",

  youtube: "",

  course: [
    {
      title: "Two pillars",
      source: "Course, chapter 4, introduction",
      html: `
<ul>
<li><b>Organisation</b> defines the structure, the roles and the processes, to reach the objectives within the time and the budget.</li>
<li><b>Communication</b> gives the team its energy, and makes the information circulate between all the stakeholders.</li>
</ul>
<p>Together they turn a strategic vision into real actions.</p>`
    },
    {
      title: "Four human questions",
      source: "Course, chapter 4, part a",
      html: `
<p>Human resources management (gestion des ressources humaines, GRH) puts in line the interests of the company and the expectations of the employees. Four aspects, always with a problem, a risk and a solution:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Aspect</th><th>Problem</th><th>Risk</th><th>Solution</th></tr></thead><tbody>
<tr><td><b>Different objectives</b> (divergence d'objectifs)</td><td>The company wants profit, low costs and speed. The employee wants a good salary, security and well-being.</td><td>Conflicts, stress, people who stop caring</td><td>Dialogue, negotiation, shared benefits</td></tr>
<tr><td><b>Productivity</b> (productivité)</td><td>Measure and improve the quantity and the quality of the work.</td><td>Burn-out if the pressure is too strong; less competitive if the work is too slow</td><td>Good tools, motivation, regular training</td></tr>
<tr><td><b>Evaluation</b> (évaluation du travail)</td><td>Measure skills, results and commitment in an objective way.</td><td>A feeling of injustice, favouritism</td><td>Precise criteria, a clear yearly interview</td></tr>
<tr><td><b>Coordination</b> (coordination)</td><td>Make different people and services work together.</td><td>Rivalry, work done twice, lost information</td><td>Clear roles, common rules, better communication</td></tr>
</tbody></table></div>`
    },
    {
      title: "The resources of the project",
      source: "Course, chapter 4, part b",
      html: `
<p>Managing the resources means planning, obtaining, giving out and following the people, the money, the material and the time.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>Examples</th></tr></thead><tbody>
<tr><td><b>Human</b> (humaines)</td><td>the team, the experts</td></tr>
<tr><td><b>Financial</b> (financières)</td><td>budget, cash, investment costs</td></tr>
<tr><td><b>Material</b> (matérielles)</td><td>equipment, rooms, technical tools</td></tr>
<tr><td><b>Immaterial</b> (immatérielles)</td><td>time, software, data</td></tr>
</tbody></table></div>
<p>Four key steps:</p>
<ol>
<li><b>Estimate</b> (estimation): which resources, and how many, for each task.</li>
<li><b>Acquire</b> (acquisition): inside the company, by hiring, or with a subcontractor.</li>
<li><b>Allocate</b> (allocation): the right person or machine for each activity, by skill and availability.</li>
<li><b>Follow and optimise</b> (suivi et optimisation): watch the use, and correct the overload.</li>
</ol>`
    },
    {
      title: "Plan the resources in five steps",
      source: "Course, chapter 4, part c",
      html: `
<ol>
<li><b>Identify the needs</b>: list people, equipment, tools, budget.</li>
<li><b>Estimate the quantities</b>, or the working time, for each task.</li>
<li><b>Check the availability</b>: do we have them, or must we hire or buy?</li>
<li><b>Assign the roles</b>, with a tool such as the RACI <small>(Responsible, Accountable, Consulted, Informed: who does what for each task)</small> matrix.</li>
<li><b>Make a load plan</b> (plan de charge): a <b>histogram</b> that shows the work of each person, so that nobody is overloaded.</li>
</ol>
<p><b>What a good plan gives:</b> optimisation (less waste), anticipation (no delay because something is missing), well-being (less stress and overload).</p>`
    },
    {
      title: "Role or responsibility?",
      source: "Course, chapter 4, part d",
      html: `
<ul>
<li>A <b>role</b> (rôle) is a function or a position, given to a person or to a team. It answers: <b>who does what?</b></li>
<li>A <b>responsibility</b> (responsabilité) is a precise task or duty that belongs to this role. It answers: <b>what must they achieve?</b></li>
</ul>
<p><b>Our example.</b> Role: tester. Responsibility: test each version before Thursday, and write the report.</p>`
    },
    {
      title: "The RACI matrix",
      source: "Course, chapter 4, part d. The matrix is our example",
      html: `
<p>A table: the <b>rows</b> are the tasks or the deliverables, the <b>columns</b> are the people or the roles. Each cell contains a letter.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Letter</th><th>Who</th></tr></thead><tbody>
<tr><td><b>R</b>: Responsible (réalisateur)</td><td>The person who <b>does</b> the task.</td></tr>
<tr><td><b>A</b>: Accountable (approbateur, garant)</td><td>The person who <b>validates</b> and answers for the result. <b>Only one A per task.</b></td></tr>
<tr><td><b>C</b>: Consulted (consulté)</td><td>The expert who gives an opinion <b>before</b> the decision. Communication goes <b>both ways</b>.</td></tr>
<tr><td><b>I</b>: Informed (informé)</td><td>The person who is told about the progress. Communication goes <b>one way</b>.</td></tr>
</tbody></table></div>
<div class="scroll"><table><thead><tr><th>Task</th><th>Manager</th><th>Dev</th><th>Client</th><th>Direction</th></tr></thead><tbody>
<tr><td>Write the needs</td><td>R</td><td>C</td><td>A</td><td>I</td></tr>
<tr><td>Develop the application</td><td>A</td><td>R</td><td>C</td><td>I</td></tr>
<tr><td>Test it</td><td>A</td><td>R</td><td>I</td><td>I</td></tr>
</tbody></table></div>
<p><b>Golden rules:</b></p>
<ul>
<li>one A, and only one, on each row;</li>
<li>the same person can have several letters (R and A on a simple task);</li>
<li>not too many C and I: asking or informing everybody slows the project down;</li>
<li>the team builds the matrix together and validates it at the start.</li>
</ul>
<p>The first video fills a matrix, and finds its mistakes.</p>`
    },
    {
      title: "Motivation",
      source: "Course, chapter 4, part e",
      html: `
<p><b>Motivation</b> is the engine that makes a team commit, work together and reach the objectives of cost, quality and time. It brings better performance, a united team, and fewer people who leave (taux de rotation).</p>
<p><b>Five levers:</b></p>
<ul>
<li><b>give meaning</b>: explain the objectives and the effect of each person's work;</li>
<li><b>recognise the work</b>: congratulate, celebrate even the small successes;</li>
<li><b>give autonomy</b>: a manager who coaches, no micro-management;</li>
<li><b>offer prospects</b>: let people learn new skills;</li>
<li><b>balance the load</b>: share the tasks fairly, to avoid burn-out.</li>
</ul>
<p><b>Two practical methods:</b> regular reviews (listen, adjust, find what is blocked), and adapting to each person (security, recognition, self-fulfilment).</p>`
    },
    {
      title: "Conflicts",
      source: "Course, chapter 4, part g",
      html: `
<p><b>Frequent causes:</b> limited resources, unclear roles, the pressure of the deadlines, clashes of ego or of personality.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Strategy</th><th>What you do</th><th>When</th></tr></thead><tbody>
<tr><td><b>Collaboration</b></td><td>Look for a win-win solution that satisfies everybody</td><td>The best result for all the parties</td></tr>
<tr><td><b>Compromise</b> (compromis)</td><td>Each side gives something</td><td>A quick agreement is needed</td></tr>
<tr><td><b>Accommodation</b> (accommodement)</td><td>Give way to the other person</td><td>The subject is minor, calm is more important</td></tr>
<tr><td><b>Avoidance</b> (évitement)</td><td>Postpone the discussion</td><td>Everybody is too tense, wait for calm</td></tr>
<tr><td><b>Competition</b> (compétition)</td><td>Impose a decision</td><td>Critical emergency, danger for the project</td></tr>
</tbody></table></div>
<p><b>Good practice for the manager:</b> listen without judging, act fast, look at the facts and not at the emotions, and use the <b>DESC</b> method:</p>
<ol>
<li><b>D</b>escribe the facts (décrire);</li>
<li><b>E</b>xpress what you feel (exprimer);</li>
<li><b>S</b>pecify a solution (spécifier);</li>
<li><b>C</b>onclude on a positive agreement (conclure).</li>
</ol>
<p>The second video uses it in a real discussion.</p>`
    },
    {
      title: "Practice",
      source: "Our exercises, with the rules of the course",
      html: `
<h4>Find the mistakes in this RACI row</h4>
<p>Task "Choose the hosting": project manager <b>A</b>, client <b>A</b>, developer <b>C</b>, management <b>I</b>. → Two A: who decides? And no R: nobody does the work. One good answer: project manager A, developer R, client C, management I.</p>
<h4>Which strategy?</h4>
<ol>
<li>The server room is flooding, and the team discusses. → <b>Competition</b>: decide now.</li>
<li>Two colleagues do not agree on the colour of a button. → <b>Accommodation</b>: the subject is minor.</li>
<li>Voices are rising in the meeting. → <b>Avoidance</b>: stop, and talk again when everybody is calm.</li>
<li>Two teams want the same tester for the whole week. → <b>Compromise</b>: half a week each. Or <b>collaboration</b>, if they find a plan that satisfies both.</li>
</ol>
<h4>DESC</h4>
<p>D: "The report arrived two days late, twice this month." E: "It worries me, because the client is waiting." S: "Can you send me a first version on Tuesday?" C: "So we will be on time, and you will have less stress on Thursday."</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Resources</h3><ul>
<li>Human, financial, material, immaterial.</li>
<li>Estimate → acquire → allocate → follow.</li>
<li>Load plan: a histogram against the overload.</li></ul>
<h3>Four human questions</h3><ul>
<li>Objectives, productivity, evaluation, coordination.</li></ul></div>
<div><h3>RACI</h3><table><tbody>
<tr><td>R</td><td>does it</td></tr>
<tr><td>A</td><td>validates, only one per task</td></tr>
<tr><td>C</td><td>gives an opinion, both ways</td></tr>
<tr><td>I</td><td>is told, one way</td></tr></tbody></table>
<ul><li>Rows: tasks. Columns: people.</li><li>Role: who does what. Responsibility: what they must achieve.</li></ul></div>
<div><h3>Motivation</h3><ul>
<li>Meaning, recognition, autonomy, prospects, balanced load.</li></ul>
<h3>Causes of conflicts</h3><ul>
<li>Resources, unclear roles, deadlines, ego.</li></ul></div>
<div><h3>Five strategies</h3><ul>
<li>Collaboration: win-win. Compromise: each gives.</li>
<li>Accommodation: give way. Avoidance: later.</li>
<li>Competition: impose, in an emergency.</li></ul>
<h3>DESC</h3><ul><li>Describe, express, specify, conclude.</li></ul></div>`,

  quiz: [
    { q: "In a RACI matrix, what does the letter A mean?", points: 1,
      options: ["The person who is absent", "The person who does the task", "The person who gives advice", "The person who validates the result"], answer: [3],
      why: "Accountable (approbateur, garant). R does the task, C gives advice, I is told." },
    { q: "How many A can there be on one row of the matrix?", points: 1,
      options: ["Exactly one", "One or two", "One for each service", "As many as needed"], answer: [0],
      why: "A single authority avoids conflicts of decision." },
    { q: "What are the rows and the columns of a RACI matrix?", points: 1,
      options: ["Rows: risks. Columns: impacts", "Rows: tasks. Columns: people or roles", "Rows: weeks. Columns: tasks", "Rows: people. Columns: salaries"], answer: [1],
      why: "Each cell says what this person does for this task: R, A, C or I." },
    { q: "Which type of resource is a software licence, or a set of data?", points: 1,
      options: ["Human", "Financial", "Immaterial", "Material"], answer: [2],
      why: "In the course, time, software and data are immaterial. Material means equipment, rooms and technical tools." },
    { q: "Which drawing shows that a person has too much work?", points: 1,
      options: ["The arrows of the network diagram", "The bones of the Ishikawa diagram", "The two branches of the V-cycle", "The histogram of the load plan"], answer: [3],
      why: "The load plan (plan de charge) is a histogram of the work of each person." },
    { q: "\"Tester\" is a role. Which sentence is a responsibility?", points: 1,
      options: ["Work in the quality service", "Test each version before Thursday", "Have a diploma in computer science", "Be a member of the project team"], answer: [1],
      why: "A responsibility is a precise task or duty that belongs to the role." },
    { q: "Which risk appears when the evaluation of the work is not clear?", points: 1,
      options: ["A feeling of injustice", "Work that is done twice", "A lack of equipment", "A longer critical path"], answer: [0],
      why: "Injustice or favouritism. The solution: precise criteria and a clear yearly interview." },
    { q: "What is the first letter of the DESC method?", points: 1,
      options: ["Decide the punishment", "Discuss the salary", "Describe the facts", "Defend your idea"], answer: [2],
      why: "Describe the facts, express what you feel, specify a solution, conclude on an agreement." },
    { q: "Which ones are levers of motivation in the course?", points: 2,
      options: ["Give meaning to the work", "Control every detail of the work", "Celebrate the small successes", "Share the load fairly"], answer: [0, 2, 3],
      why: "Controlling every detail is micro-management. The course asks for autonomy." },
    { q: "Which ones are frequent causes of conflicts?", points: 2,
      options: ["Unclear roles", "Limited resources", "Delays and pressure", "A matrix that the team built together"], answer: [0, 1, 2],
      why: "Ego and personality are the fourth cause. A shared RACI matrix prevents conflicts." },
    { q: "In a RACI matrix, what is the difference between C and I?", points: 2,
      options: ["C is a manager, I is an employee", "C is asked before the decision, I is only told", "C does the task, I checks the task", "C is informed by e-mail, I is informed in a meeting"], answer: [1],
      why: "Consulted: both ways, before the decision. Informed: one way." },
    { q: "An attack is running on the production server, and two engineers argue about what to do. Which strategy fits?", points: 2,
      options: ["Avoidance: wait until everybody is calm", "Accommodation: let the loudest person choose", "Compromise: do half of each solution", "Competition: the manager decides at once"], answer: [3],
      why: "Imposing a decision is right in a critical emergency, when the project is in danger." },
    { q: "Two developers disagree. They look together for a solution that fully satisfies both. What is it?", points: 2,
      options: ["Collaboration", "Compromise", "Accommodation", "Avoidance"], answer: [0],
      why: "Win-win for everybody. In a compromise, each side gives something up." },
    { q: "A row of the matrix contains: manager A, client A, developer C, management I. What is wrong?", points: 2,
      options: ["The developer should be informed only", "Management should never be on a RACI matrix", "Two people validate, and nobody does the work", "Nothing, every person has a letter"], answer: [2],
      why: "One A only, and at least one R." }
  ]
});
