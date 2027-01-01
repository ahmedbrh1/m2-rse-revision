RS.chapter("scientific-writing", "paper", {
  lead: "Every part of a paper answers one question. Once you know the question, you know what to write, and you can recognise any sentence in the exam.",

  youtube: "",

  course: [
    {
      title: "IMRaD: four sections, four questions",
      source: "Lesson 3, sections 1 and 3; Lesson 9, section 6",
      html: `
<p>Many papers follow the structure <b>IMRaD</b>: <b>I</b>ntroduction, <b>M</b>ethods, <b>R</b>esults <b>a</b>nd <b>D</b>iscussion.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Section</th><th>Question</th></tr></thead><tbody>
<tr><td><b>Introduction</b></td><td><b>Why</b> was the research conducted?</td></tr>
<tr><td><b>Methods</b></td><td><b>How</b> was it conducted?</td></tr>
<tr><td><b>Results</b></td><td><b>What</b> was found?</td></tr>
<tr><td><b>Discussion</b></td><td>What do the findings <b>mean</b>?</td></tr>
</tbody></table></div>
<p>A complete paper, in order: <b>title, abstract, keywords, introduction, methods, results, discussion, conclusion, references</b>. Not every paper has exactly this structure: follow the rules of the university, the journal or the conference. The first video builds the paper section by section.</p>`
    },
    {
      title: "The title",
      source: "Lesson 3, section 2.1; Lesson 7, section 1",
      html: `
<p>A title is short and precise. It must be <b>clear, concise, informative, specific and accurate</b>: it describes what the paper really contains.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Weak</th><th>Better</th></tr></thead><tbody>
<tr><td>Computers and Security</td><td>Machine Learning Techniques for Detecting Cybersecurity Threats</td></tr>
<tr><td>Artificial Intelligence in Education</td><td>The Impact of Artificial Intelligence on Student Learning Performance</td></tr>
<tr><td>Cloud Computing</td><td>Security Challenges in Cloud Computing Environments</td></tr>
</tbody></table></div>
<p>Not too broad, not too long, not misleading.</p>`
    },
    {
      title: "The abstract and the keywords",
      source: "Lesson 7, sections 2 to 4",
      html: `
<p>The <b>abstract</b> is a short summary of the whole paper, generally <b>150 to 250 words</b>. It has five elements:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Element</th><th>Role</th><th>Example</th></tr></thead><tbody>
<tr><td><b>1. Background</b></td><td>The topic and why it matters</td><td>Cybersecurity has become a major concern…</td></tr>
<tr><td><b>2. Objective</b></td><td>The purpose of the study</td><td>This study aims to evaluate…</td></tr>
<tr><td><b>3. Methodology</b></td><td>How, in one sentence</td><td>The study uses three machine learning algorithms…</td></tr>
<tr><td><b>4. Results</b></td><td>The main findings</td><td>The results show that…</td></tr>
<tr><td><b>5. Conclusion</b></td><td>What they mean</td><td>These findings demonstrate the potential of…</td></tr>
</tbody></table></div>
<p>Never invent a result, never add something that is not in the paper, and no citation unless it is required.</p>
<p><b>Keywords</b> help people find the paper in search engines and databases: generally <b>4 to 6</b> words or short phrases, <b>relevant, specific, concise and representative</b>. They do not simply repeat the title. For the title above: machine learning, cybersecurity, intrusion detection, network security, artificial intelligence.</p>`
    },
    {
      title: "The introduction: from the topic to the question",
      source: "Lesson 8, section 1",
      html: `
<p>The introduction goes from general to specific, in five steps. The second video shows this funnel.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Step</th><th>What it does</th><th>Example</th></tr></thead><tbody>
<tr><td><b>1. Background</b></td><td>The general topic</td><td>AI has become an important technology in modern computing.</td></tr>
<tr><td><b>2. Research problem</b></td><td>The precise difficulty</td><td>Traditional security systems often fail to detect sophisticated attacks.</td></tr>
<tr><td><b>3. Research gap</b></td><td>What earlier studies did not investigate enough</td><td>The detection of unknown threats remains insufficiently investigated.</td></tr>
<tr><td><b>4. Objectives</b></td><td>What the study wants to do</td><td>This study aims to evaluate the effectiveness of…</td></tr>
<tr><td><b>5. Research questions</b></td><td>The questions it answers</td><td>How can machine learning improve intrusion detection?</td></tr>
</tbody></table></div>
<p>Do not confuse the objective (<i>this study aims to…</i>) with the question (<i>how can…?</i>).</p>`
    },
    {
      title: "The literature review",
      source: "Lesson 8, sections 2 to 4",
      html: `
<p>A <b>literature review</b> critically examines earlier studies on the topic. Its aims: find the earlier research, <b>compare</b> the findings and the methods, show their limits and the gaps, and justify the new study. A list of summaries is <b>not</b> a review.</p>
<p><b>Synthesis</b> means putting several studies together. The example of the lesson:</p>
<ul>
<li><b>Separate notes:</b> Smith (2021), machine learning. Brown (2022), deep learning. Ahmed (2023), unknown attacks.</li>
<li><b>Synthesis:</b> <i>Several researchers have investigated artificial intelligence in cybersecurity. Smith (2021) examined machine learning techniques, <b>while</b> Brown (2022) focused on deep learning. <b>Similarly</b>, Ahmed (2023) investigated the detection of unknown attacks. <b>Collectively</b>, these studies demonstrate the importance of AI.</i></li>
</ul>
<p>To show a gap: <i>Nevertheless, limited attention has been given to… Further research is required to…</i></p>`
    },
    {
      title: "Methods, results, discussion",
      source: "Lesson 9, sections 1 to 3",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Section</th><th>What it contains</th><th>Typical sentences</th></tr></thead><tbody>
<tr><td><b>Methods</b></td><td>Research design (experimental, quantitative, qualitative), data collection, tools, analysis</td><td>This study adopts… Data were collected from… The experiment was conducted using…</td></tr>
<tr><td><b>Results</b></td><td>The findings, in numbers, tables and figures, <b>without a long interpretation</b></td><td>The results show that… As illustrated in Figure 1… Table 1 presents…</td></tr>
<tr><td><b>Discussion</b></td><td>The meaning, the comparison with earlier studies, the <b>limits</b>, the future research</td><td>These findings suggest that… The results are consistent with… One limitation of this study is…</td></tr>
</tbody></table></div>
<p><b>The sentence to remember:</b> Methods explain <b>how</b>, Results explain <b>what</b>, and Discussion explains <b>why the findings matter</b>.</p>
<p>Example. <i>Algorithm B achieved 95%</i> is a result. <i>Algorithm B may be more suitable, but tests on other datasets are necessary</i> is a discussion.</p>`
    },
    {
      title: "Conclusion and references",
      source: "Lesson 3, sections 2.8 and 2.9",
      html: `
<ul>
<li>The <b>conclusion</b> summarises the main findings, explains the contribution, and may propose future work. It does not repeat the whole paper.</li>
<li>The <b>references</b> list the sources that are cited: articles, conference papers, books, reliable online publications. Computer science often uses the <b>IEEE</b> <small>(Institute of Electrical and Electronics Engineers)</small> style, with numbers in square brackets such as [1]. The next chapter is about them.</li>
</ul>`
    },
    {
      title: "The classic mistakes",
      source: "Lesson 3, section 4; Lessons 7, 8 and 9, common mistakes",
      html: `
<ul>
<li>A title that is too general, too long or misleading.</li>
<li>An abstract without the main findings, or with something that is not in the paper.</li>
<li>An introduction without a clear problem, or without a gap.</li>
<li>Earlier studies summarised one by one, without a comparison.</li>
<li>Methods that are too vague: nobody could do the work again.</li>
<li>Results mixed with their interpretation.</li>
<li>No limits in the discussion, or claims without evidence.</li>
<li>A conclusion that repeats the whole paper.</li>
</ul>`
    },
    {
      title: "Practice: the exercises of the TD, solved",
      source: "Exercises on sections, titles, abstract and introduction. The TD has no correction: these answers apply the lessons",
      html: `
<h4>Which section?</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Sentence</th><th>Section</th></tr></thead><tbody>
<tr><td>The experiment used Python and two classification algorithms.</td><td>Methods</td></tr>
<tr><td>The model achieved an accuracy of 95%.</td><td>Results</td></tr>
<tr><td>The study investigates methods for detecting network attacks.</td><td>Introduction</td></tr>
<tr><td>The findings suggest that the algorithm may improve detection.</td><td>Discussion</td></tr>
<tr><td>Future research should test the model on larger datasets.</td><td>Conclusion (it also fits in the discussion)</td></tr>
<tr><td>The paper cites previous studies on cybersecurity.</td><td>References</td></tr>
<tr><td>Network traffic data were collected from a public dataset.</td><td>Methods</td></tr>
<tr><td>The dataset was divided into training and testing sets.</td><td>Methods</td></tr>
<tr><td>The lower accuracy may be related to the complexity of the dataset.</td><td>Discussion</td></tr>
<tr><td>The Random Forest algorithm achieved an accuracy of 94%.</td><td>Results</td></tr>
<tr><td>These findings suggest that Random Forest improves intrusion detection.</td><td>Discussion</td></tr>
<tr><td>The experiment was conducted using Python.</td><td>Methods</td></tr>
</tbody></table></div>
<h4>Complete the sentences</h4>
<p>The <b>introduction</b> explains the research problem and objectives. The <b>methods</b> describe how the research was conducted. The <b>results</b> present the findings. The <b>discussion</b> interprets the findings.</p>
<h4>Put the sections in order</h4>
<p>Title → Abstract → Introduction → Methods → Results → Discussion → Conclusion. (The keywords come after the abstract, and the references at the end.)</p>
<h4>Better titles</h4>
<ul>
<li>Computers and Security → <i>Machine Learning Techniques for Detecting Cybersecurity Threats</i></li>
<li>Artificial Intelligence → <i>Artificial Intelligence for Predicting Student Performance in Online Courses</i></li>
<li>Internet Problems → <i>Analysis of Network Congestion in University Campus Networks</i></li>
<li>Cloud Computing → <i>Security Challenges in Cloud Computing Environments</i></li>
</ul>
<h4>Find the elements of the abstract on online education</h4>
<ol>
<li><b>Background:</b> online education has become important, but evaluating students remains challenging.</li>
<li><b>Objective:</b> this study aims to examine the effectiveness of AI in predicting performance.</li>
<li><b>Methodology:</b> machine learning algorithms analyse data from an online platform.</li>
<li><b>Results:</b> machine learning can identify students at risk.</li>
<li><b>Conclusion:</b> these findings demonstrate the potential of AI for educational monitoring.</li>
</ol>
<h4>Find the elements of the introduction on healthcare</h4>
<ol>
<li><b>Background:</b> AI is important in healthcare, and machine learning analyses medical data.</li>
<li><b>Problem:</b> incomplete datasets may affect the accuracy.</li>
<li><b>Gap:</b> the impact of data quality requires further investigation.</li>
<li><b>Objective:</b> this study aims to evaluate the influence of data quality.</li>
<li><b>Question:</b> how does data quality affect prediction accuracy?</li>
</ol>
<h4>Complete</h4>
<p>Smith (2021) examined healthcare. <b>Similarly</b>, Brown (2022) investigated medical diagnosis. Traditional systems depend on rules. <b>In contrast</b>, machine learning systems learn from data. <b>The main objective of this study is to</b> evaluate the performance of different algorithms.</p>
<p><b>However</b>, traditional algorithms may require large amounts of training data. <b>Furthermore</b>, deep learning techniques have been widely applied to image recognition.</p>`
    }
  ],

  videos: 3,

  summary: `
<div><h3>IMRaD</h3><table><tbody>
<tr><td>Introduction</td><td>why?</td></tr>
<tr><td>Methods</td><td>how?</td></tr>
<tr><td>Results</td><td>what was found?</td></tr>
<tr><td>Discussion</td><td>what does it mean?</td></tr></tbody></table>
<p>Order: title, abstract, keywords, IMRaD, conclusion, references.</p></div>
<div><h3>Abstract, 150 to 250 words</h3><ul>
<li>Background, objective, methodology, results, conclusion.</li>
<li>Nothing invented, nothing that is not in the paper.</li></ul>
<h3>Keywords</h3><ul><li>4 to 6, relevant, specific, concise, representative.</li></ul></div>
<div><h3>Introduction</h3><ul>
<li>Background → problem → gap → objective → question.</li>
<li>Objective: "aims to…". Question: "How…?"</li></ul>
<h3>Literature review</h3><ul><li>Compare and synthesise. Not a list of summaries.</li></ul></div>
<div><h3>Results or discussion?</h3><ul>
<li>"achieved 94%": results.</li>
<li>"suggests, is consistent with, limitation, may be related to": discussion.</li></ul>
<h3>Title</h3><ul><li>Clear, concise, informative, specific, accurate.</li></ul></div>`,

  quiz: [
    { q: "What does IMRaD stand for?", points: 1,
      options: ["Idea, Model, Report and Draft", "Introduction, Methods, Results and Discussion", "Introduction, Materials, References and Data", "Index, Methods, Review and Design"], answer: [1],
      why: "It is the common structure of scientific papers. Title, abstract, keywords, conclusion and references are added around it." },
    { q: "Which section answers the question \"How was the research conducted?\"", points: 1,
      options: ["Introduction", "Methods", "Results", "Discussion"], answer: [1],
      why: "The methods describe the design, the data, the tools and the analysis." },
    { q: "\"The model achieved an accuracy of 95%.\" Which section?", points: 1,
      options: ["Methods", "Results", "Discussion", "References"], answer: [1],
      why: "It gives a finding, without interpreting it." },
    { q: "How long is an abstract, in general?", points: 1,
      options: ["20 to 50 words", "150 to 250 words", "500 to 800 words", "Two pages"], answer: [1],
      why: "Lesson 7: between 150 and 250 words, depending on the journal or the conference." },
    { q: "How many keywords does a paper generally have?", points: 1,
      options: ["1", "4 to 6", "10 to 20", "As many as possible"], answer: [1],
      why: "Lesson 7: between 4 and 6, depending on the requirements." },
    { q: "Which title is the best one?", points: 1,
      options: ["Cloud Computing", "Security Challenges in Cloud Computing Environments", "Everything You Need to Know About the Cloud", "Some Problems"], answer: [1],
      why: "It is clear, specific and informative. The others are too broad or misleading." },
    { q: "What is a research gap?", points: 1,
      options: ["What the experiment measured in a wrong way", "What earlier studies have not investigated enough", "What the reviewers asked the authors to remove", "What the authors wrote twice in the same paper"], answer: [1],
      why: "The gap justifies the new study." },
    { q: "\"These results are consistent with Smith (2023).\" Which section?", points: 1,
      options: ["Methods", "Results", "Discussion", "Abstract"], answer: [2],
      why: "The comparison with earlier studies belongs to the discussion." },
    { q: "Which elements belong to an abstract?", points: 2,
      options: ["The objective", "The main results", "The full list of references", "The methodology, in short"], answer: [0, 1, 3],
      why: "Background, objective, methodology, results and conclusion. References stay out, unless they are required." },
    { q: "What does the discussion contain?", points: 2,
      options: ["The meaning of the findings", "The limits of the study", "Ideas for future research", "The installation of the software, step by step"], answer: [0, 1, 2],
      why: "It interprets, compares, names the limits and proposes future work. The procedure belongs to the methods." },
    { q: "What is the difference between a literature review and a list of summaries?", points: 2,
      options: ["A review presents each study alone, one after the other", "A review compares and evaluates the studies, and shows the gaps", "A review only contains the studies that were made by the authors", "A review has no citations, because everybody knows the studies"], answer: [1],
      why: "Lesson 8: a literature review is not simply a summary of previous studies." },
    { q: "Put the introduction in order.", points: 2,
      options: ["Question, gap, background, problem, objective", "Background, problem, gap, objective, question", "Objective, results, problem, background, gap", "Problem, conclusion, gap, background, question"], answer: [1],
      why: "From general to specific: the topic, the difficulty, what is missing, what we want to do, and the question." },
    { q: "\"This study aims to evaluate the influence of data quality.\" What is it?", points: 2,
      options: ["The research question", "The research objective", "The research gap", "The background"], answer: [1],
      why: "\"Aims to\" announces the objective. The question would be: how does data quality affect accuracy?" },
    { q: "A student writes in the results: \"Accuracy was 94%, probably because the dataset was simple.\" What is wrong?", points: 2,
      options: ["The number is a measure: it belongs to the methods", "The second half is an interpretation: it belongs to the discussion", "The past tense is not allowed: results need the present simple", "The word dataset is not explained: it belongs to the keywords"], answer: [1],
      why: "The results say what was found, not why it occurred." }
  ]
});
