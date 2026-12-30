RS.chapter("scientific-writing", "style", {
  lead: "Good scientific writing is not about difficult words. It is clear, precise, neutral and careful. Learn to turn \"it's really good\" into a sentence that a reviewer accepts.",

  youtube: "",

  course: [
    {
      title: "What scientific writing is",
      source: "Lesson 2, sections 1 and 2",
      html: `
<p><b>Scientific writing</b> is a formal and systematic way to communicate scientific knowledge, methods, observations, results and conclusions to a specific audience. The reader must be able to <b>understand</b> the work, <b>judge</b> it and, when it makes sense, <b>do it again</b>.</p>
<p>In computer science it serves to present findings, describe algorithms and architectures, report tests, compare technologies and explain the limits of a solution.</p>
<p><b>The example of the lesson:</b> a student builds a model that detects spam. A model that works is not enough for a paper. The student must explain the problem, describe the dataset and the algorithm, give the metrics, interpret the results, name the limits and cite the sources.</p>`
    },
    {
      title: "The characteristics, with one example each",
      source: "Lesson 2, section 3; Lesson 4, section 2",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Characteristic</th><th>Avoid</th><th>Prefer</th></tr></thead><tbody>
<tr><td><b>Clarity</b></td><td>The system does things in a better way.</td><td>The system reduces the time required to process user requests.</td></tr>
<tr><td><b>Accuracy and precision</b></td><td>The algorithm is very fast.</td><td>The algorithm processed 10,000 records in 2.4 seconds under the specified test conditions.</td></tr>
<tr><td><b>Objectivity</b></td><td>I think this is an amazing application.</td><td>The application achieved higher accuracy than the baseline model.</td></tr>
<tr><td><b>Formality</b></td><td>The program messes up when too many users log in.</td><td>The program exhibits performance degradation when the number of concurrent users increases.</td></tr>
<tr><td><b>Conciseness</b></td><td>Due to the fact that the server was overloaded…</td><td>Because the server was overloaded…</td></tr>
<tr><td><b>Evidence-based claims</b></td><td>AI improves every educational system.</td><td>AI-based tools may improve certain educational tasks, depending on the application and the users.</td></tr>
<tr><td><b>Logical organisation</b></td><td>The solution before the problem</td><td>First the problem, then the solution, then its evaluation</td></tr>
<tr><td><b>Referencing</b></td><td>An idea without its source</td><td>The source is named, so the reader can find it, and there is no plagiarism</td></tr>
</tbody></table></div>
<p>Lesson 2 lists seven of them. Lesson 4 speaks of five for academic writing: formality, clarity, precision, objectivity and <b>conciseness</b>. Being objective does not forbid <i>I</i> or <i>we</i>: they are accepted when the discipline and the journal allow them.</p>`
    },
    {
      title: "From informal to formal",
      source: "Lesson 2, section 4; Lesson 4, sections 2 and 4",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Informal</th><th>Formal</th></tr></thead><tbody>
<tr><td>a lot of</td><td>numerous, a large number of, considerable</td></tr>
<tr><td>find out</td><td>determine, identify, investigate</td></tr>
<tr><td>look at, look into</td><td>examine, analyse, investigate</td></tr>
<tr><td>get better</td><td>improve</td></tr>
<tr><td>show</td><td>demonstrate, indicate</td></tr>
<tr><td>deal with</td><td>address</td></tr>
<tr><td>go up, go down</td><td>increase, decrease</td></tr>
<tr><td>set up</td><td>establish, configure</td></tr>
<tr><td>come up with</td><td>propose, develop</td></tr>
<tr><td>make an experiment</td><td>conduct an experiment</td></tr>
<tr><td>big problem</td><td>significant problem, major limitation</td></tr>
<tr><td>things</td><td>factors, components, issues, variables</td></tr>
<tr><td>doesn't</td><td>does not</td></tr>
</tbody></table></div>
<p><b>Formal does not mean complicated.</b> <i>Use</i> is often better than <i>utilize</i>. The first video sends one informal sentence through all the corrections.</p>`
    },
    {
      title: "Useful verbs and sentences",
      source: "Lesson 4, section 3",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Verb of method</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>analyse</b></td><td>examine information in detail</td></tr>
<tr><td><b>investigate</b></td><td>study a problem in a systematic way</td></tr>
<tr><td><b>evaluate</b></td><td>assess how effective something is</td></tr>
<tr><td><b>implement</b></td><td>put a method into practice</td></tr>
<tr><td><b>develop</b></td><td>create or design</td></tr>
<tr><td><b>compare</b></td><td>find what is similar and what is different</td></tr>
<tr><td><b>measure</b></td><td>determine a value or a quantity</td></tr>
</tbody></table></div>
<ul>
<li><b>To open the topic:</b> This study investigates… This research focuses on… The present study examines…</li>
<li><b>To give the results:</b> The results indicate that… The findings demonstrate that… The data reveal that…</li>
<li><b>To give the limits:</b> One limitation of this approach is… Further research is required to… This approach could be applied to…</li>
</ul>`
    },
    {
      title: "Hedging: say how sure you are",
      source: "Lesson 4, section 5",
      html: `
<p><b>Hedging</b> means using careful words, so that a result does not look like an absolute truth: <b>may, might, could, appears to, seems to, suggests that, is likely to, possibly</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Too strong</th><th>Appropriate</th></tr></thead><tbody>
<tr><td>The proposed model <b>solves all</b> cybersecurity problems.</td><td>The proposed model <b>may help address certain</b> cybersecurity problems.</td></tr>
<tr><td>The results <b>prove</b> that AI is <b>always</b> more effective.</td><td>The results <b>suggest</b> that AI <b>can</b> be more effective <b>under certain conditions</b>.</td></tr>
</tbody></table></div>
<p>The second video shows how the words go from too strong to careful.</p>`
    },
    {
      title: "Linking words",
      source: "Lesson 4, section 6; Lesson 8, section 3",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Idea</th><th>Words</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Addition</b></td><td>furthermore, moreover, in addition</td><td>The model improves accuracy. <b>Furthermore</b>, it reduces false positives.</td></tr>
<tr><td><b>Contrast</b></td><td>however, nevertheless, in contrast, whereas, although</td><td>The first algorithm is accurate. <b>However</b>, it needs a lot of time.</td></tr>
<tr><td><b>Similarity</b></td><td>similarly, likewise, in the same way</td><td>Smith examined healthcare. <b>Similarly</b>, Brown investigated diagnosis.</td></tr>
<tr><td><b>Cause and effect</b></td><td>therefore, consequently, as a result, thus</td><td>Values were missing. <b>Consequently</b>, preprocessing was required.</td></tr>
<tr><td><b>Example</b></td><td>for example, for instance, such as</td><td></td></tr>
<tr><td><b>Conclusion</b></td><td>in conclusion, to summarise, overall</td><td></td></tr>
</tbody></table></div>`
    },
    {
      title: "Which document is it?",
      source: "Lesson 2, section 5",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Document</th><th>What it is</th></tr></thead><tbody>
<tr><td><b>Research article</b></td><td>An original investigation, method or experiment</td></tr>
<tr><td><b>Conference paper</b></td><td>Research presented at an academic conference; very important in computer science</td></tr>
<tr><td><b>Thesis or dissertation</b></td><td>The large research project of a university degree</td></tr>
<tr><td><b>Technical report</b></td><td>The documentation of an investigation, an implementation or an evaluation</td></tr>
<tr><td><b>Literature review</b></td><td>A critical examination and synthesis of existing research</td></tr>
</tbody></table></div>`
    },
    {
      title: "A paragraph, before and after",
      source: "Lesson 4, sections 7 and 8",
      html: `
<p><b>Before:</b> <i>Nowadays, lots of companies use AI because it is really useful. We looked at three machine learning algorithms, and the results were pretty good. The first algorithm was faster, but the second one got better accuracy. We think the second algorithm is the best.</i></p>
<p><b>After:</b> <i>Nowadays, many companies use artificial intelligence to improve their operations. This study evaluates three machine learning algorithms to compare their performance. The results indicate that the first algorithm has a shorter execution time, whereas the second achieves higher accuracy. These findings suggest that the second algorithm may be more suitable for applications in which classification accuracy is a priority.</i></p>
<p><b>Why is it better?</b> Formal words; objective findings; no personal opinion; linking words; a careful conclusion.</p>
<p><b>Five problems to hunt in your own text:</b> personal opinions, vague words, contractions, generalisations without proof, and vocabulary that is complicated for nothing.</p>`
    },
    {
      title: "The essay topic: is online learning better?",
      source: "Lesson 6: speaking topic. The plan and the arguments are Extra",
      html: `
<p>The lesson gives a topic to develop, <b>"Is online learning better than traditional classroom learning?"</b>, with six questions: how technology changed learning, the advantages of online learning, its quality, the difficulties of students and teachers, how to make lessons more interactive, and your own opinion with reasons.</p>
<div class="extra"><p><b>Extra: a plan for four paragraphs.</b></p>
<ol>
<li><b>Introduction:</b> the topic and the question. <i>Technology has changed the way students learn.</i></li>
<li><b>For:</b> flexible hours, no travel, lessons that can be watched again. <i>Furthermore, …</i></li>
<li><b>Against:</b> connection problems, isolation, less motivation, less practice. <i>However, …</i></li>
<li><b>Conclusion:</b> your opinion, with caution. <i>Overall, a combination of both methods may be the most effective solution.</i></li>
</ol></div>`
    },
    {
      title: "Practice: the exercises of the TD, solved",
      source: "Exercises on style and vocabulary. The TD has no correction: these answers apply the lessons",
      html: `
<h4>Which characteristic?</h4>
<ul>
<li>The report presents the problem, methodology, results and conclusion in a coherent order: <b>logical organisation</b>.</li>
<li>The algorithm completed the task in 1.8 seconds: <b>precision</b>.</li>
<li>The performance was evaluated using a dataset of 5,000 images: <b>evidence-based writing</b>.</li>
<li>The software exhibits a high error rate under heavy workloads: <b>formality</b>.</li>
<li>The procedure is explained in language that readers can easily understand: <b>clarity</b>.</li>
<li>The researcher avoids unsupported personal judgments: <b>objectivity</b>.</li>
</ul>
<h4>Rewrite in academic English</h4>
<ul>
<li><i>This software is really good and does the job super fast.</i> → The software performs the task efficiently and in a short time. (Better: give the time.)</li>
<li><i>We looked at different ways to protect data.</i> → This study examines several methods of data protection.</li>
<li><i>The application crashes when too many people use it.</i> → The application fails when the number of concurrent users is high.</li>
<li><i>The system got better after the software update.</i> → The performance of the system improved after the software update.</li>
<li><i>A lot of data was used to train the model.</i> → A large dataset was used to train the model.</li>
<li><i>The researchers found out why the application was slow.</i> → The researchers identified the cause of the slow performance.</li>
<li><i>I think this algorithm is much better than the old one.</i> → The proposed algorithm outperforms the previous one. (Better: say by how much.)</li>
<li><i>We got some interesting results when we tested the system.</i> → The evaluation of the system revealed several notable results.</li>
<li><i>The researchers looked into the security problems of the network.</i> → The researchers investigated the security vulnerabilities of the network.</li>
<li><i>The experiment showed that the new algorithm was really good.</i> → The experiment demonstrated the high performance of the new algorithm.</li>
</ul>
<h4>Choose the expression</h4>
<p>The study <b>investigates</b> the performance. The results <b>indicate</b> that the model improves accuracy. The first algorithm was faster. <b>However</b>, the second achieved higher accuracy. The findings <b>suggest</b> that the approach may be effective. The researchers <b>implemented</b> the system using Python.</p>
<h4>Rewrite a whole paragraph</h4>
<p><i>I think cybersecurity is a very important topic nowadays. Lots of companies have problems with hackers, and they need better systems. We looked at a machine learning model to find out if it can detect attacks. The results were pretty good, and the model worked better than the old one. So, we think this model is great and should be used everywhere.</i></p>
<p>→ Cybersecurity has become a major concern for organisations. <b>Many</b> companies are exposed to cyberattacks and require more effective protection systems. <b>This study evaluates</b> the ability of a machine learning model to detect attacks. The results <b>indicate</b> that the model achieves a higher detection rate than the previous one. <b>Therefore</b>, the proposed model <b>may</b> improve the detection of attacks; <b>however</b>, further tests in different environments are required.</p>
<p>What changed: no “I think” and no “we”, precise words, linking words, and a careful conclusion in place of “should be used everywhere”.</p>
<h4>Which document?</h4>
<p>An original experiment with three sorting algorithms: <b>research article</b>. A critical comparison of 40 published studies: <b>literature review</b>. The research of a Master's degree: <b>thesis or dissertation</b>. The results of a performance evaluation, by a team: <b>technical report</b>. A paper at an international conference: <b>conference paper</b>.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Characteristics</h3><ul>
<li>Clarity, accuracy and precision, objectivity, formality, logical organisation, evidence, referencing (Lesson 2).</li>
<li>Lesson 4 adds conciseness.</li>
<li>Numbers beat adjectives: "in 2.4 seconds", not "very fast".</li></ul></div>
<div><h3>Informal → formal</h3><table><tbody>
<tr><td>a lot of</td><td>numerous</td></tr>
<tr><td>find out</td><td>determine</td></tr>
<tr><td>look into</td><td>investigate</td></tr>
<tr><td>get better</td><td>improve</td></tr>
<tr><td>deal with</td><td>address</td></tr>
<tr><td>come up with</td><td>propose</td></tr></tbody></table></div>
<div><h3>Hedging</h3><ul>
<li>may, might, could, seems to, suggests that, is likely to</li>
<li>Avoid: prove, always, all, solves</li></ul>
<h3>Linking words</h3><ul>
<li>+ furthermore, moreover. ≠ however, whereas. = similarly. → therefore, consequently</li></ul></div>
<div><h3>Documents</h3><table><tbody>
<tr><td>Article</td><td>original work</td></tr>
<tr><td>Conference paper</td><td>presented at a conference</td></tr>
<tr><td>Thesis</td><td>for a degree</td></tr>
<tr><td>Technical report</td><td>documents a project</td></tr>
<tr><td>Literature review</td><td>compares existing research</td></tr></tbody></table></div>`,

  quiz: [
    { q: "What is the main purpose of scientific writing?", points: 1,
      options: ["To impress the reader with rare and complicated words", "To communicate information clearly, accurately and logically", "To give personal opinions in a convincing and friendly way", "To tell a story with a beginning, a surprise and an end"], answer: [1],
      why: "The reader must understand the research, judge it and, when appropriate, reproduce it. Complicated words are not the goal." },
    { q: "\"The algorithm processed 10,000 records in 2.4 seconds.\" Which characteristic does it show best?", points: 1,
      options: ["Precision", "Referencing", "Hedging", "Logical organisation"], answer: [0],
      why: "Exact values replace a vague sentence like \"the algorithm is very fast\"." },
    { q: "Which is the formal version of \"find out\"?", points: 1,
      options: ["Get to know", "Determine", "Look up", "Come up with"], answer: [1],
      why: "Determine, identify or investigate replace find out. Come up with is informal too: propose or develop." },
    { q: "Which sentence is concise?", points: 1,
      options: ["Due to the fact that the server was overloaded, it stopped.", "Because the server was overloaded, it stopped.", "In view of the fact that the server was in a state of overload, it stopped.", "The server, being overloaded because of an overload, stopped."], answer: [1],
      why: "Conciseness removes useless words: due to the fact that becomes because." },
    { q: "What is hedging?", points: 1,
      options: ["Repeating the main idea, so that the reader cannot forget it", "Using careful language, so that a result is not an absolute truth", "Hiding the sources, so that the reader has to look for them", "Writing very short sentences, so that nothing can be wrong"], answer: [1],
      why: "May, might, seems to or suggests that show how certain the writer is." },
    { q: "\"The dataset contained missing values. ___, preprocessing was required.\"", points: 1,
      options: ["However", "Consequently", "For example", "Similarly"], answer: [1],
      why: "The second sentence is the effect of the first one: consequently, therefore, as a result." },
    { q: "Which verb means \"put a method into practice\"?", points: 1,
      options: ["Measure", "Compare", "Implement", "Investigate"], answer: [2],
      why: "Implement. Investigate means study a problem in a systematic way, and measure means determine a value." },
    { q: "A researcher critically compares 40 published studies on cloud security. What kind of document is it?", points: 1,
      options: ["Technical report", "Literature review", "Conference paper", "Thesis"], answer: [1],
      why: "A literature review examines and synthesises existing research." },
    { q: "Which expressions are good hedges?", points: 2,
      options: ["The results suggest that…", "The results prove that… always…", "The model may help address certain problems.", "The method appears to reduce the time."], answer: [0, 2, 3],
      why: "Suggest, may and appears to express caution. Prove and always present the finding as an absolute truth." },
    { q: "Which corrections are right for an academic text?", points: 2,
      options: ["doesn't → does not", "make an experiment → conduct an experiment", "use → utilize, every time", "lots of companies → many companies"], answer: [0, 1, 3],
      why: "Contractions and lots of are informal, and an experiment is conducted. But formal does not mean complicated: use is often better than utilize." },
    { q: "\"I think this algorithm is excellent.\" Which version is objective?", points: 2,
      options: ["We really believe that this algorithm is an excellent solution.", "The results indicate that the algorithm achieves higher accuracy.", "Everybody knows that this algorithm is much better than others.", "In my opinion, this algorithm is the best one of the last years."], answer: [1],
      why: "It reports a finding instead of an opinion. The others are opinions or claims without evidence." },
    { q: "\"The first algorithm is faster, ___ the second one achieves higher accuracy.\"", points: 2,
      options: ["therefore", "whereas", "for instance", "in conclusion"], answer: [1],
      why: "Whereas puts two facts in contrast inside one sentence." },
    { q: "Why is \"AI improves every educational system\" a bad sentence?", points: 2,
      options: ["It uses the present simple for a general idea", "It makes an absolute claim without evidence", "It is too short for an academic paper", "It uses an abbreviation in place of a name"], answer: [1],
      why: "Evidence-based writing would say: AI-based tools may improve certain tasks, depending on the application, the users and the criteria." },
    { q: "Lesson 2 says that a working model is not enough for a paper. What else does the student need?", points: 2,
      options: ["The source code, the licence, the logo, the web site and a demonstration video", "The problem, the data, the method, the metrics, the limits and the sources", "A longer title, rare words, long sentences and a friendly introduction", "The opinions of the friends, of the family and of the future users"], answer: [1],
      why: "A paper explains what was done, how it was evaluated, what the results show and what limits remain." }
  ]
});
