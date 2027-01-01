RS.chapter("project-management", "scope-planning", {
  lead: "This is the chapter with the calculations: cut the project into tasks, estimate them, draw the Gantt chart and the PERT network, and find the critical path. All the exercises of the practical part are solved here.",

  youtube: "",

  course: [
    {
      title: "The scope",
      source: "Course, chapter 3, part a",
      html: `
<p>The <b>scope</b> (périmètre) is everything that makes up the project: its limits, objectives, tasks, time limits, resources and deliverables. Four key elements:</p>
<ul>
<li><b>Objectives</b>: the precise goals.</li>
<li><b>Deliverables</b> (livrables): the products, services or results to hand over.</li>
<li><b>Tasks</b>: the actions that produce the deliverables.</li>
<li><b>Exclusions</b>, or constraints: what is <b>not</b> part of the project. They avoid misunderstandings with the stakeholders.</li>
</ul>`
    },
    {
      title: "The requirements document",
      source: "Course, chapter 3, part a",
      html: `
<p>The <b>cahier des charges</b> is written when the project is framed. It describes the needs, the objectives, the constraints, the expected functions, the time limits and the planned budget. Two kinds:</p>
<ul>
<li><b>technical</b> (technique): the requirements and constraints of the product;</li>
<li><b>functional</b> (fonctionnel): the needs that the project must answer.</li>
</ul>`
    },
    {
      title: "WBS: cut the project into pieces",
      source: "Course, chapter 3, part b",
      html: `
<p>The <b>WBS</b> (Work Breakdown Structure) cuts a parent project into child tasks, and these into sub-tasks. It comes from the <b>PMBOK</b> guide of the PMI <small>(Project Management Body of Knowledge; Project Management Institute)</small>. In French it is also called <b>OTP</b> (organigramme des tâches du projet) or <b>SDP</b> (structure de découpage du projet).</p>
<ul>
<li><b>What it is for:</b> give a structure to the project, see it as a whole, show all the deliverables and the tasks.</li>
<li><b>Its shapes:</b> a chart (the most common), a mind map, a list, or a plan.</li>
</ul>
<pre><code>1  A house                    (our example)
   1.1  Foundations
        1.1.1  Dig
        1.1.2  Pour the concrete
   1.2  Walls
   1.3  Roof</code></pre>
<p>The first video cuts this house into tasks.</p>`
    },
    {
      title: "The schedule",
      source: "Course, chapter 3, parts c and d",
      html: `
<p>The <b>schedule</b> (échéancier, planning) lists the tasks with their durations, their dates, the milestones and the resources. Its key elements:</p>
<ul>
<li>the <b>activities</b>;</li>
<li>the <b>chronology</b>: planned start and end of each one;</li>
<li>the <b>dependencies</b>: the logical order;</li>
<li>the <b>milestones</b> (jalons): the key dates that validate a stage;</li>
<li>the <b>resources</b>: people, material, budget.</li>
</ul>
<p>It gives <b>visibility</b>, it lets us <b>follow</b> the gap between the planned work and the real work, and it helps <b>communication</b>.</p>
<p>Planning how to manage the schedule (planification de la gestion de l'échéancier) fixes the rules first: policies, procedures and documents. Then come <b>five steps</b>:</p>
<ol>
<li><b>Define</b> the activities.</li>
<li><b>Sequence</b> them: order and dependencies.</li>
<li><b>Estimate the resources.</b></li>
<li><b>Estimate the durations.</b></li>
<li><b>Build the schedule</b>, often as a Gantt chart.</li>
</ol>`
    },
    {
      title: "Activities and their order",
      source: "Course, chapter 3, parts e and f",
      html: `
<p>An <b>activity</b> is a precise unit of work with a start and an end. It comes from the WBS, and it helps to produce a deliverable. Examples of the course: write the functional requirements, organise a framing meeting, develop a function, run the acceptance tests.</p>
<p>To put them <b>in sequence</b>: link each task to its <b>predecessors</b> (before) and its <b>successors</b> (after), say why the link exists (technical, organisational or external), and build the network. Four kinds of link:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Link</th><th>Rule</th><th>Our example</th></tr></thead><tbody>
<tr><td><b>Finish to start</b> (fin à début, FD)</td><td>B starts when A is finished. <b>The most frequent.</b></td><td>Pour the concrete, then build the walls</td></tr>
<tr><td><b>Start to start</b> (début à début, DD)</td><td>B starts at the same time as A.</td><td>Write the program and its documentation</td></tr>
<tr><td><b>Finish to finish</b> (fin à fin, FF)</td><td>B finishes at the same time as A.</td><td>The tests end with the development</td></tr>
<tr><td><b>Start to finish</b> (début à fin, DF)</td><td>B finishes when A starts. <b>Very rare.</b></td><td>The old system stops when the new one starts</td></tr>
</tbody></table></div>`
    },
    {
      title: "Estimate the durations",
      source: "Course, chapter 3, part g",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Method</th><th>How</th></tr></thead><tbody>
<tr><td><b>By analogy</b> (par analogie)</td><td>Use the data of similar projects from the past.</td></tr>
<tr><td><b>Parametric</b> (paramétrique)</td><td>Use a mathematical model, for example hours per unit.</td></tr>
<tr><td><b>Three points</b> (trois points, PERT<small>, Program Evaluation and Review Technique</small>)</td><td>Weighted average of three scenarios: optimistic, most probable, pessimistic.</td></tr>
<tr><td><b>Bottom-up</b> (ascendante)</td><td>Cut the task into small elements, estimate each one, add them up.</td></tr>
</tbody></table></div>
<p>The formulas, with O optimistic, M most probable, P pessimistic:</p>
<pre><code>Beta (the most used)   (O + 4M + P) ÷ 6
Triangular             (O + M + P) ÷ 3
Normal                 O + (P − O) ÷ 2
Variance               ((P − O) ÷ 6)²</code></pre>
<p><b>Example of the course.</b> At best 0.5 day per week, at worst 2, probably 1: (0.5 + 4 × 1 + 2) ÷ 6 = 6.5 ÷ 6 = <b>1.1 days</b>.</p>`
    },
    {
      title: "The diagrams",
      source: "Course, chapter 3, part h; practical part",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Diagram</th><th>What to remember</th></tr></thead><tbody>
<tr><td><b>Network diagram</b> (diagramme réseau)</td><td>Boxes for the tasks, arrows for the sequence.</td></tr>
<tr><td><b>Arrow diagram</b> (diagramme fléché, ADM<small>, Arrow Diagram Method</small>)</td><td><b>The arrow is the activity.</b> Its tail is the start, its head is the end. A longer arrow means a longer task.</td></tr>
<tr><td><b>Precedence diagram</b> (diagramme de priorité, PDM<small>, Precedence Diagram Method</small>; méthode des potentiels)</td><td><b>The box is the activity.</b> The arrow is the link, with the four kinds: FS, SS, FF, SF <small>(finish to start, start to start, finish to finish, start to finish)</small>. The tools of today use it.</td></tr>
<tr><td><b>Gantt chart</b></td><td>One bar per task on a time scale. By Henry Gantt (1861–1919). Shows the progress and the work of each person, and is easy to change.</td></tr>
<tr><td><b>PERT</b> (Program Evaluation and Review Technique)</td><td>Created by the <b>US Navy</b> for the <b>Polaris</b> missiles, in <b>1956</b>. The task is an arrow between two stages.</td></tr>
<tr><td><b>Critical path method</b> (chemin critique, CPM)</td><td>Finds the chain of tasks that decides the total duration. It is in the PMBOK.</td></tr>
</tbody></table></div>
<p>Software named in the course: Microsoft Project, Gantt Project, Open Workbench, PMW <small>(Project Management Workbench)</small>, GPM <small>(Galaxys Project Management)</small>, Asana, Trello.</p>`
    },
    {
      title: "Gantt, exercise 1: read the constraints",
      source: "Practical part, chapter 3, first example",
      html: `
<p>Four activities, in weeks: A = 10, B = 8, C = 6, D = 4. A and B start together. C starts 2 weeks after them. D starts when C is finished. How long is the project?</p>
<pre><code>week  123456789012
A     ██████████··
B     ████████····
C     ··██████····
D     ········████</code></pre>
<p>C: from 2 to 2 + 6 = 8. D: from 8 to 8 + 4 = <b>12 weeks</b>. This is the end of the last bar.</p>
<div class="extra"><p><b>Extra</b> The practical notes write the critical path as B + D = 8 + 4 = 12. With the sentences above, D waits for C, not for B: the chain is 2 weeks of waiting + C (6) + D (4) = 12. The duration is the same.</p></div>`
    },
    {
      title: "Gantt, exercises 2 and 3: the critical path",
      source: "Practical part, chapter 3, projects 1 and 2",
      html: `
<h4>Project 1</h4>
<p>A = 3; B = 6 after A; C = 4 after A; D = 2 after B and C; E = 8 after D.</p>
<pre><code>day   1234567890123456789
A     ███················
B     ···██████··········
C     ···████··░░········   can slide 2 days
D     ·········██········
E     ···········████████</code></pre>
<p>D waits for the <b>slower</b> of B and C: it starts at 9, not at 7. Critical path: <b>A + B + D + E = 3 + 6 + 2 + 8 = 19</b>. C is not critical: it has a margin of 2 days (9 − 7). The second video draws this chart.</p>
<h4>Project 2</h4>
<p>A = 1; B = 2; C = 8 after B; D = 6 after B; E = 2 after C; F = 3 after D; G = 4 after C.</p>
<pre><code>day   12345678901234
A     █·············
B     ██············
C     ··████████····
D     ··██████······
E     ··········██··
F     ········███···
G     ··········████</code></pre>
<p>Critical path: <b>B + C + G = 2 + 8 + 4 = 14</b>.</p>`
    },
    {
      title: "PERT: the network and its dates",
      source: "Practical part, chapter 3, application of the PERT method",
      html: `
<p>A <b>stage</b> (étape, nœud, sommet) is a circle with three numbers: its number above, the <b>earliest date</b> (date au plus tôt) on the left, the <b>latest date</b> (date au plus tard) on the right. An arrow is a task, with its duration.</p>
<p>A = 2; B = 3; C = 4 after A; D = 2 after B; E = 1 after C and D.</p>
<pre><code>        A(2)       C(4)
   (1) ─────▶ (2) ─────▶ (4) ─────▶ (5)
    │                     ▲    E(1)
    └────────▶ (3) ───────┘
        B(3)       D(2)</code></pre>
<ol>
<li><b>Forward</b>, for the earliest dates: earliest = previous earliest + duration. When several arrows arrive, take the <b>largest</b>.</li>
<li><b>Backward</b>, for the latest dates: latest = next latest − duration. When several arrows leave, take the <b>smallest</b>. At the end, latest = earliest.</li>
</ol>
<div class="scroll"><table class="stack"><thead><tr><th>Stage</th><th>Earliest</th><th>Latest</th></tr></thead><tbody>
<tr><td><b>1</b></td><td>0</td><td>min(2 − 2, 4 − 3) = 0</td></tr>
<tr><td><b>2</b></td><td>0 + 2 = 2</td><td>6 − 4 = 2</td></tr>
<tr><td><b>3</b></td><td>0 + 3 = 3</td><td>6 − 2 = 4</td></tr>
<tr><td><b>4</b></td><td>max(2 + 4, 3 + 2) = 6</td><td>7 − 1 = 6</td></tr>
<tr><td><b>5</b></td><td>6 + 1 = 7</td><td>7</td></tr>
</tbody></table></div>
<p>The <b>critical path</b> goes through the stages where the two dates are <b>equal</b>: 1, 2, 4, 5. So A + C + E = 2 + 4 + 1 = <b>7 days</b>. The third video fills this network.</p>
<div class="extra"><p><b>Extra</b> One page of the practical notes writes "A + C + E = 2 + 6 + 7 = 15 days". These are the dates of the stages, not the durations. Two pages later the notes give the right sum: 2 + 4 + 1 = 7.</p></div>`
    },
    {
      title: "The margins",
      source: "Practical part, chapter 3, margins",
      html: `
<ul>
<li><b>Free margin</b> (marge libre): the delay that a task can take without delaying the next tasks.</li>
<li><b>Total margin</b> (marge totale): the delay that a task can take without delaying the <b>end of the project</b>.</li>
</ul>
<p>The formula of the practical part, for a task from stage i to stage j:</p>
<pre><code>margin = latest date of j − duration − earliest date of i

A   2 − 2 − 0 = 0
B   4 − 3 − 0 = 1
C   6 − 4 − 2 = 0
D   6 − 2 − 3 = 1
E   7 − 1 − 6 = 0</code></pre>
<p>A, C and E have <b>no margin: they are critical</b>. B and D can lose one day.</p>
<div class="extra"><p><b>Extra</b> The notes call this result "marge libre", and compute the "marge totale" on the stage: latest − earliest, so 4 − 3 = 1 for B. In most books, the formula above is the <b>total</b> margin, and the free margin uses the <b>earliest</b> date of j: 3 − 3 − 0 = 0 for B, because one day late on B already moves D. In the exam, write the formula that you use.</p></div>`
    },
    {
      title: "PERT with three durations: the probability",
      source: "Practical part, chapter 3, hypotheses of the PERT method",
      html: `
<p>When a duration is not certain, give three: a optimistic, m most probable, b pessimistic. Each task follows a beta law:</p>
<pre><code>mean      μ  = (a + 4m + b) ÷ 6
variance  σ² = ((b − a) ÷ 6)²</code></pre>
<div class="scroll"><table><thead><tr><th>Task</th><th>a</th><th>m</th><th>b</th><th>Mean</th><th>Variance</th></tr></thead><tbody>
<tr><td><b>A</b></td><td>3</td><td>4</td><td>5</td><td>4</td><td>0.111</td></tr>
<tr><td>B</td><td>5</td><td>5</td><td>6</td><td>5.167</td><td>0.028</td></tr>
<tr><td><b>C</b></td><td>2</td><td>4</td><td>5</td><td>3.833</td><td>0.250</td></tr>
<tr><td>D</td><td>1</td><td>2</td><td>2</td><td>1.833</td><td>0.028</td></tr>
<tr><td><b>E</b></td><td>2</td><td>3</td><td>4</td><td>3</td><td>0.111</td></tr>
</tbody></table></div>
<p>Then work <b>only on the critical path</b> (A, C, E) and use the normal law. The notes ask for at least 30 tasks to do that.</p>
<ol>
<li>Mean of the path: 4 + 3.833 + 3 = <b>10.833 days</b>.</li>
<li>Variance of the path: 0.111 + 0.250 + 0.111 = <b>0.472</b>, so σ = √0.472 = 0.687.</li>
<li>Centre and reduce: <b>z = (target − mean) ÷ σ</b>.</li>
<li>Read the probability in the table of the normal law.</li>
</ol>
<p><b>Finish in 11.5 days or less</b> (our example): z = (11.5 − 10.833) ÷ 0.687 = 0.97, and the table gives <b>0.834, so 83%</b>.<br>
<b>Finish in 15 days or less</b> (question of the notes): z = (15 − 10.833) ÷ 0.687 = 6.06, so practically <b>100%</b>.</p>
<div class="extra"><p><b>Extra</b> The notes write 1.111 for the variance of A. But ((5 − 3) ÷ 6)² = 0.111, like E, which has the same gap of 2. With 1.111 the notes find a variance of 1.472, z = 3.43 and 99.97%. The method is the same. Show each step in the exam.</p></div>
<p>Three rules for the table: P(Z &gt; a) = 1 − P(a). P(a ≤ Z ≤ b) = P(b) − P(a). P(−a ≤ Z ≤ a) = 2 P(a) − 1.</p>`
    },
    {
      title: "Practice: the two exercises without a correction",
      source: "Practical part, chapter 3, \"travail à faire\". The answers are ours, with the rules above",
      html: `
<h4>Exercise 1</h4>
<p>A = 3; B = 3 after A; C = 3 after B; D = 4 alone; E = 4 after A; F = 3 after C; G = 1 after E and F; H = 2 after G.</p>
<pre><code>day   123456789012345
A     ███············
B     ···███·········
C     ······███······
D     ████···········
E     ···████········
F     ·········███···
G     ············█··
H     ·············██</code></pre>
<p>Critical path: <b>A + B + C + F + G + H = 3 + 3 + 3 + 3 + 1 + 2 = 15 days</b>. E can lose 5 days (it ends at 7, G starts at 12). D can lose 11 days.</p>
<h4>Exercise 2</h4>
<p>A = 5; B = 4 after A; C = 14 after A; D = 6 after B; E = 2 after C; F = 1 after D and C. First find the successors:</p>
<div class="scroll"><table><thead><tr><th>Task</th><th>Successors</th><th>Start</th><th>End</th><th>Margin</th></tr></thead><tbody>
<tr><td><b>A</b></td><td>B, C</td><td>0</td><td>5</td><td>0</td></tr>
<tr><td>B</td><td>D</td><td>5</td><td>9</td><td>5</td></tr>
<tr><td><b>C</b></td><td>E, F</td><td>5</td><td>19</td><td>0</td></tr>
<tr><td>D</td><td>F</td><td>9</td><td>15</td><td>5</td></tr>
<tr><td><b>E</b></td><td>none</td><td>19</td><td>21</td><td>0</td></tr>
<tr><td>F</td><td>none</td><td>19</td><td>20</td><td>1</td></tr>
</tbody></table></div>
<p>Critical path: <b>A + C + E = 5 + 14 + 2 = 21</b>. The margins are the delays that do not move the end of the project.</p>`
    }
  ],

  videos: 4,

  summary: `
<div><h3>Scope and WBS</h3><ul>
<li>Scope: objectives, deliverables, tasks, exclusions.</li>
<li>WBS = OTP = SDP: project → tasks → sub-tasks.</li></ul>
<h3>Links</h3><ul>
<li>FD (most frequent), DD, FF, DF (very rare).</li></ul>
<h3>Estimate</h3><ul><li>Analogy, parametric, three points, bottom-up.</li></ul></div>
<div><h3>Formulas</h3><table><tbody>
<tr><td>Mean</td><td>(O + 4M + P) ÷ 6</td></tr>
<tr><td>Triangular</td><td>(O + M + P) ÷ 3</td></tr>
<tr><td>Variance</td><td>((P − O) ÷ 6)²</td></tr>
<tr><td>z</td><td>(target − mean) ÷ √variance</td></tr></tbody></table>
<ul><li>Mean and variance: add them on the critical path only.</li></ul></div>
<div><h3>PERT dates</h3><ul>
<li>Earliest: forward, +, the <b>largest</b>.</li>
<li>Latest: backward, −, the <b>smallest</b>.</li>
<li>Margin = latest of j − duration − earliest of i.</li>
<li>Critical: earliest = latest, margin 0, the longest path.</li></ul></div>
<div><h3>Diagrams</h3><ul>
<li>ADM: the arrow is the task. PDM: the box is the task.</li>
<li>Gantt: bars on a time scale.</li>
<li>PERT: US Navy, Polaris, 1956.</li></ul></div>`,

  quiz: [
    { q: "In the scope of a project, what are the exclusions?", points: 1,
      options: ["The people who leave the team", "What is not part of the project", "The tasks that are already finished", "The costs that the client refuses"], answer: [1],
      why: "Saying what is outside avoids misunderstandings with the stakeholders." },
    { q: "What does a WBS do?", points: 1,
      options: ["It puts the tasks on a calendar with bars", "It gives the probability to finish on time", "It cuts the project into tasks and sub-tasks", "It says who approves each task of the team"], answer: [2],
      why: "Work Breakdown Structure, in French OTP or SDP. The calendar with bars is the Gantt chart." },
    { q: "\"The walls can only start when the foundations are finished.\" Which link is it?", points: 1,
      options: ["Finish to start (FD)", "Start to start (DD)", "Finish to finish (FF)", "Start to finish (DF)"], answer: [0],
      why: "It is the most frequent link." },
    { q: "You estimate a task with the data of a similar project from last year. Which method is it?", points: 1,
      options: ["Parametric", "Bottom-up", "Three points", "By analogy"], answer: [3],
      why: "By analogy: historical data of similar projects." },
    { q: "Who created the PERT method, and for what?", points: 1,
      options: ["Henry Gantt, for a factory", "The US Navy, for the Polaris missiles", "The ISO, for the standard 21500", "The PMI, for the PMBOK guide"], answer: [1],
      why: "In 1956. PERT means Program Evaluation and Review Technique." },
    { q: "In an arrow diagram (ADM), what is an arrow?", points: 1,
      options: ["A milestone", "A person of the team", "An activity", "A link between two boxes"], answer: [2],
      why: "Its tail is the start and its head is the end. In the PDM, the activity is the box, and the arrow is only the link." },
    { q: "What does a Gantt chart show best?", points: 1,
      options: ["The tasks on a time scale", "The causes of a problem", "The gravity of the risks", "The cost of the quality"], answer: [0],
      why: "One bar per task on a calendar. Causes: Ishikawa. Risks: criticality matrix." },
    { q: "When do we build the schedule, in the five steps?", points: 1,
      options: ["First, before the list of the activities", "Just after the list, before the order", "Before the estimate of the durations", "At the end, with order, resources and durations"], answer: [3],
      why: "Define, sequence, estimate the resources, estimate the durations, build the schedule." },
    { q: "What is true for the critical path?", points: 2,
      options: ["Its tasks have no margin", "A delay on it moves the end of the project", "It contains all the tasks of the project", "It decides the total duration"], answer: [0, 1, 3],
      why: "It is the longest chain. The other tasks of the project can have a margin." },
    { q: "Which elements belong to a schedule?", points: 2,
      options: ["The dates of start and end", "The dependencies", "The probability of each risk", "The milestones"], answer: [0, 1, 3],
      why: "Activities, chronology, dependencies, milestones and resources. The probability of a risk goes in the risk register." },
    { q: "Optimistic 2 days, most probable 4, pessimistic 12. What is the PERT estimate?", points: 2,
      options: ["4 days", "5 days", "6 days", "7 days"], answer: [1],
      why: "(2 + 4 × 4 + 12) ÷ 6 = 30 ÷ 6 = 5. The simple average (triangular) would give 6." },
    { q: "A = 3; B = 6 after A; C = 4 after A; D = 2 after B and C; E = 8 after D. How long is the project?", points: 2,
      options: ["23 days", "17 days", "19 days", "13 days"], answer: [2],
      why: "A + B + D + E = 3 + 6 + 2 + 8 = 19. C runs at the same time as B, and it is shorter." },
    { q: "Two tasks arrive at the same PERT stage: one ends at 6, the other at 5. What is the earliest date of this stage?", points: 2,
      options: ["6", "5", "11", "5.5"], answer: [0],
      why: "Everything that arrives must be finished: take the largest. For the latest dates, going backward, take the smallest." },
    { q: "A task takes at best 2 days and at worst 8 days. What is its variance?", points: 2,
      options: ["6", "36", "3", "1"], answer: [3],
      why: "((8 − 2) ÷ 6)² = 1² = 1." }
  ]
});
