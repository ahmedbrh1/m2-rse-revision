RS.chapter("project-management", "risk", {
  lead: "Something will go wrong. The question is: did you expect it? This chapter shows how to find the risks, measure them, choose an answer, and follow them until the end.",

  youtube: "",

  course: [
    {
      title: "What is a risk?",
      source: "Course, chapter 5, part a",
      html: `
<p>A <b>risk</b> (risque) is an <b>uncertain event</b>. If it happens, it has an effect on at least one objective of the project: time, cost, quality, scope or performance.</p>
<ul>
<li>a <b>threat</b> (menace) has a negative impact;</li>
<li>an <b>opportunity</b> (opportunité) has a positive impact.</li>
</ul>
<p><b>Risk management</b> (management des risques) is a <b>continuous</b> process: identify, evaluate and control these events, in order to reach the objectives.</p>
<p><b>Remember:</b> a risk has not happened yet. When it has happened, it is a problem.</p>`
    },
    {
      title: "The plan: five steps",
      source: "Course, chapter 5, parts a and b",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Step</th><th>What you do</th></tr></thead><tbody>
<tr><td><b>1. Identify</b> (identification)</td><td>List everything that could happen: technical, human, financial, calendar.</td></tr>
<tr><td><b>2. Evaluate</b> (évaluation)</td><td>Give a mark to the probability and to the impact, often <b>from 1 to 4</b>, and calculate the criticality.</td></tr>
<tr><td><b>3. Prioritise</b> (hiérarchisation)</td><td>Put the risks in a matrix: green, orange, red.</td></tr>
<tr><td><b>4. Answer</b> (choix des réponses)</td><td>Choose a strategy for each risk.</td></tr>
<tr><td><b>5. Follow</b> (suivi et maîtrise)</td><td>Update the risk register during the whole life of the project, in the steering meetings.</td></tr>
</tbody></table></div>
<p>The course also gives this list with "planning" as the first step: first decide how the risks will be managed.</p>
<p><b>Three essential tools:</b> the criticality matrix, the risk register, brainstorming.</p>`
    },
    {
      title: "Step 1: identify",
      source: "Course, chapter 5, part c",
      html: `
<p><b>Four methods:</b></p>
<ul>
<li><b>Brainstorming</b>: a workshop where the team speaks freely and lists as much as possible.</li>
<li><b>Interviews and experts</b>: ask people who know similar projects.</li>
<li><b>SWOT analysis</b>: strengths, weaknesses, opportunities, threats (forces, faiblesses, opportunités, menaces).</li>
<li><b>Document review</b> (revue documentaire): history of the company, contracts, technical documents.</li>
</ul>
<div class="scroll"><table class="stack"><thead><tr><th>Category</th><th>Examples</th></tr></thead><tbody>
<tr><td><b>Technical</b></td><td>a technology that we do not master, a hardware failure</td></tr>
<tr><td><b>Human</b></td><td>missing skills, people who leave, a key person who is absent</td></tr>
<tr><td><b>Financial</b></td><td>the budget is exceeded, the costs were badly estimated</td></tr>
<tr><td><b>Planning</b></td><td>deadlines too short, work load badly evaluated</td></tr>
<tr><td><b>Organisational</b></td><td>the management changes its priorities, roles are not clear</td></tr>
</tbody></table></div>`
    },
    {
      title: "Step 2: the qualitative analysis",
      source: "Course, chapter 5, part d. The marks and the example are ours",
      html: `
<p>The <b>qualitative analysis</b> (analyse qualitative) ranks the risks. One formula:</p>
<pre><code>criticality = probability × impact</code></pre>
<p>Then the <b>criticality matrix</b> (matrice de criticité) shows where to act first:</p>
<div class="scroll"><table><thead><tr><th>Risk</th><th>P</th><th>I</th><th>P × I</th><th>Zone</th></tr></thead><tbody>
<tr><td>The only database expert leaves</td><td>3</td><td>4</td><td><b>12</b></td><td class="closed">red</td></tr>
<tr><td>The server arrives two weeks late</td><td>2</td><td>3</td><td><b>6</b></td><td class="filtered">orange</td></tr>
<tr><td>The meeting room is not free</td><td>3</td><td>1</td><td><b>3</b></td><td class="open">green</td></tr>
</tbody></table></div>
<p>After that: group the risks by category, put the time and the money on the most critical ones, and write everything in the <b>risk register</b>. The first video puts these three risks on the matrix.</p>
<div class="extra"><p><b>Extra</b> The limits between the colours are a choice of each project. Here: green up to 4, orange from 6 to 9, red from 12.</p></div>`
    },
    {
      title: "Step 2 again: the quantitative analysis",
      source: "Course, chapter 5, part e",
      html: `
<p>The <b>quantitative analysis</b> (analyse quantitative) gives <b>numbers</b>: the combined effect of the risks on the total cost and the total time.</p>
<ol>
<li><b>Prepare the data</b>: register, management plan, schedule.</li>
<li><b>Give ranges</b>: optimistic, pessimistic, most probable (triangular or beta law).</li>
<li><b>Choose a tool:</b>
<ul>
<li><b>Monte Carlo simulation</b>: thousands of random scenarios, and a distribution of the final costs or dates;</li>
<li><b>decision tree</b> (arbre de décision): the <b>expected monetary value</b> (valeur monétaire attendue, VMA) of each option;</li>
<li><b>sensitivity analysis</b> (analyse de sensibilité): which risk has the most influence on the result?</li>
</ul></li>
<li><b>Read the results</b>: how much reserve, in money and in time, do we need to reach a chosen confidence, for example 80% or 90%?</li>
<li><b>Update</b> the plan and the forecasts.</li>
</ol>
<div class="extra"><p><b>Extra, an example of expected value.</b> A failure has a 20% chance and would cost 500,000 DA <small>(Algerian dinars)</small>: 0.20 × 500,000 = 100,000 DA. A protection that costs 60,000 DA and removes the risk is a good choice, because 60,000 is less than 100,000.</p></div>`
    },
    {
      title: "Step 4: the answers",
      source: "Course, chapter 5, part f",
      html: `
<h4>For a threat</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Strategy</th><th>What it means</th><th>Our example</th></tr></thead><tbody>
<tr><td><b>Avoid</b> (éviter)</td><td>Change the plan so that the threat disappears</td><td>Use a technology that we know</td></tr>
<tr><td><b>Mitigate</b> (atténuer)</td><td>Reduce the probability or the impact</td><td>Train a second expert</td></tr>
<tr><td><b>Transfer</b> (transférer)</td><td>Give the impact to somebody else</td><td>Insurance, subcontracting contract</td></tr>
<tr><td><b>Accept</b> (accepter)</td><td>Do nothing before, because the criticality is low; keep a reserve</td><td>A room that may not be free</td></tr>
<tr><td><b>Escalate</b> (escalader)</td><td>Send it to a higher level: it is bigger than the authority or the budget of the project manager</td><td>A change of the law</td></tr>
</tbody></table></div>
<h4>For an opportunity</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Strategy</th><th>What it means</th></tr></thead><tbody>
<tr><td><b>Exploit</b> (exploiter)</td><td>Make sure that it happens</td></tr>
<tr><td><b>Enhance</b> (améliorer)</td><td>Increase its probability or its positive impact</td></tr>
<tr><td><b>Share</b> (partager)</td><td>With a partner who can use it better</td></tr>
<tr><td><b>Accept</b> (accepter)</td><td>Take it if it comes, without special action</td></tr>
</tbody></table></div>
<p>The second video gives the five answers to the same threat.</p>`
    },
    {
      title: "Step 5: keep control",
      source: "Course, chapter 5, parts a and g",
      html: `
<p>The <b>risk register</b> (registre des risques) is a shared document. For each risk: its description, its gravity, its <b>owner</b> (le responsable) and the planned answer. It is updated during the whole project, and the team checks that the answers really work.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Risk</th><th>P × I</th><th>Owner</th><th>Answer</th></tr></thead><tbody>
<tr><td>The only database expert leaves</td><td>3 × 4 = 12</td><td>Project manager</td><td>Mitigate: train a second person in January</td></tr>
<tr><td>The server arrives late</td><td>2 × 3 = 6</td><td>Purchases</td><td>Transfer: penalties in the contract</td></tr>
<tr><td>The meeting room is not free</td><td>3 × 1 = 3</td><td>Assistant</td><td>Accept: meet online</td></tr>
</tbody></table></div>`
    },
    {
      title: "Practice",
      source: "Our exercises, with the definitions of the course",
      html: `
<h4>Which strategy?</h4>
<ol>
<li>We insure the equipment. → <b>Transfer</b></li>
<li>We remove the function that is too dangerous from the project. → <b>Avoid</b></li>
<li>We make two backups per day. → <b>Mitigate</b>: the impact is lower</li>
<li>The ministry may change the rules: we warn the direction. → <b>Escalate</b></li>
<li>A supplier may offer a discount. We sign now to be sure to get it. → <b>Exploit</b></li>
</ol>
<h4>Qualitative or quantitative?</h4>
<ol>
<li>"This risk is red." → <b>qualitative</b></li>
<li>"We have a 90% chance to stay under 2 million DA." → <b>quantitative</b></li>
</ol>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Risk</h3><ul>
<li>Uncertain event: threat (−) or opportunity (+).</li>
<li>Criticality = probability × impact.</li></ul>
<h3>Five steps</h3><ul>
<li>Identify, evaluate, prioritise, answer, follow.</li></ul></div>
<div><h3>Identify</h3><ul>
<li>Brainstorming, experts, SWOT, documents.</li>
<li>Technical, human, financial, planning, organisational.</li></ul>
<h3>Two analyses</h3><table><tbody>
<tr><td>Qualitative</td><td>marks, matrix, colours: rank</td></tr>
<tr><td>Quantitative</td><td>Monte Carlo, decision tree, sensitivity: numbers</td></tr></tbody></table></div>
<div><h3>Threats</h3><ul>
<li><b>Avoid</b>: change the plan.</li>
<li><b>Mitigate</b>: less probable, less serious.</li>
<li><b>Transfer</b>: insurance, contract.</li>
<li><b>Accept</b>: low criticality, keep a reserve.</li>
<li><b>Escalate</b>: above my authority.</li></ul></div>
<div><h3>Opportunities</h3><ul>
<li>Exploit, enhance, share, accept.</li></ul>
<h3>Register</h3><ul>
<li>Risk, gravity, owner, answer. Updated until the end.</li></ul></div>`,

  quiz: [
    { q: "What is a risk?", points: 1,
      options: ["A problem that already stopped the project", "An uncertain event that can affect the objectives", "A mistake that a member of the team made", "A task without any margin"], answer: [1],
      why: "A risk is uncertain. When it has happened, it is a problem to solve." },
    { q: "How is the criticality of a risk calculated?", points: 1,
      options: ["Probability + impact", "Impact ÷ probability", "Probability × impact", "Impact − probability"], answer: [2],
      why: "Two marks, multiplied. The result gives the zone in the matrix." },
    { q: "What does the letter W mean in SWOT?", points: 1,
      options: ["Weaknesses", "Work", "Warnings", "Weeks"], answer: [0],
      why: "Strengths, weaknesses, opportunities, threats (forces, faiblesses, opportunités, menaces)." },
    { q: "Which document lists the risks with their gravity, their owner and the planned answer?", points: 1,
      options: ["The project charter", "The Gantt chart", "The quality plan", "The risk register"], answer: [3],
      why: "It is shared with the team and updated during the whole project." },
    { q: "We buy an insurance for the equipment. Which strategy is it?", points: 1,
      options: ["Avoid", "Transfer", "Mitigate", "Accept"], answer: [1],
      why: "The impact moves to somebody else: the insurance company." },
    { q: "A key developer may leave the project. Which category of risk is it?", points: 1,
      options: ["Technical", "Financial", "Human", "Planning"], answer: [2],
      why: "Human risks: missing skills, people who leave, a key person who is absent." },
    { q: "What is a positive risk called?", points: 1,
      options: ["An opportunity", "A sensitivity", "A tolerance", "A mitigation"], answer: [0],
      why: "A risk can be a threat (negative) or an opportunity (positive)." },
    { q: "Which tool runs thousands of random scenarios?", points: 1,
      options: ["The decision tree", "The criticality matrix", "The brainstorming", "The Monte Carlo simulation"], answer: [3],
      why: "It gives a distribution of the final costs or dates." },
    { q: "Which strategies are for an opportunity?", points: 2,
      options: ["Exploit", "Mitigate", "Share", "Enhance"], answer: [0, 2, 3],
      why: "Mitigating reduces a threat. The fourth strategy for an opportunity is to accept it." },
    { q: "Which tools belong to the quantitative analysis?", points: 2,
      options: ["Monte Carlo simulation", "Decision tree", "Green, orange and red zones", "Sensitivity analysis"], answer: [0, 1, 3],
      why: "The coloured matrix belongs to the qualitative analysis: it ranks, it does not give money or days." },
    { q: "Risk X: probability 2, impact 4. Risk Y: probability 3, impact 3. Risk Z: probability 4, impact 1. Which one comes first?", points: 2,
      options: ["X, because it has the highest impact", "Y, because its criticality is 9", "Z, because it is the most probable", "They have the same priority"], answer: [1],
      why: "X = 8, Y = 9, Z = 4. The product decides, not one single mark." },
    { q: "A task uses a technology that nobody knows. The team chooses another one that it masters. Which strategy is it?", points: 2,
      options: ["Accept", "Transfer", "Escalate", "Avoid"], answer: [3],
      why: "The plan changes, and the threat disappears." },
    { q: "A threat is bigger than the authority and the budget of the project manager. What should they do?", points: 2,
      options: ["Escalate it to a higher level", "Accept it and say nothing", "Remove it from the register", "Wait until the closing stage"], answer: [0],
      why: "Escalating means sending the risk to the level that can decide." },
    { q: "\"With a reserve of 300,000 DA, we have a 90% chance to respect the budget.\" Where does this sentence come from?", points: 2,
      options: ["From the qualitative analysis", "From the document review", "From the quantitative analysis", "From the SWOT analysis"], answer: [2],
      why: "It gives numbers: a reserve and a level of confidence." }
  ]
});
