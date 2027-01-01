RS.chapter("parallel", "flynn-performance", {
  lead: "The core of the module. Flynn's four classes (SISD, SIMD, MISD, MIMD), Amdahl's law on why the sequential part limits you, the three performance measures, and the pipeline that overlaps instructions.",

  youtube: "",

  course: [
    {
      title: "Parallel architecture: idea and limits",
      source: "Course, Chapter 3, pp. 2–3",
      html: `
<p>A <b>parallel architecture</b> keeps Von Neumann's general idea but <b>multiplies the processors and the memory paths</b>, to ease or bypass the bottleneck. It is a hardware and/or software organisation that lets a computer execute several instructions, or process several data, at the same time using several compute units. Techniques: <b>pipeline</b> (overlapping instructions), <b>multicore</b>, and <b>supercomputers</b> (thousands of networked processors).</p>
<p><b>Advantages:</b> massive acceleration of scientific calculation, simulation, AI and Big Data; reduced execution time; and even <b>energy optimisation</b> (several low-frequency cores can use less than one very fast core).</p>
<p><b>Limits:</b></p>
<ul>
<li><b>Data dependency</b> (dépendance de données): one datum waits for a previous result.</li>
<li><b>Control dependency</b>: one instruction waits for a previous result.</li>
<li><b>Resource conflicts</b>: competing access to memory or registers.</li>
<li><b>Communication time</b>: talking between processors can add to the execution time.</li>
</ul>`
    },
    {
      title: "Flynn's classification (1966)",
      source: "Course, Chapter 3, pp. 4–6",
      html: `
<p>The most-used classification of parallel architectures, by <b>Michael Flynn (1966)</b>, is based on two independent streams: the <b>instruction stream</b> and the <b>data stream</b>. Two choices each give <b>four combinations</b>. The first video walks through them.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Class</th><th>Meaning</th><th>What it is</th></tr></thead><tbody>
<tr><td><b>SISD</b></td><td>Single Instruction, Single Data</td><td>The classic sequential (Von Neumann) machine: one instruction on one datum at a time</td></tr>
<tr><td><b>SIMD</b></td><td>Single Instruction, Multiple Data</td><td><b>One</b> control unit sends one instruction to <b>many ALUs</b> <small>(Arithmetic Logic Units: the parts that calculate)</small> that apply it to different data at once</td></tr>
<tr><td><b>MISD</b></td><td>Multiple Instruction, Single Data</td><td>One data stream through several processors doing different things; the <b>pipeline</b> fits this. Many say true MISD machines do not exist</td></tr>
<tr><td><b>MIMD</b></td><td>Multiple Instruction, Multiple Data</td><td>Independent CPUs each on their own data. <b>Most current parallel architectures</b> are MIMD</td></tr>
</tbody></table></div>`
    },
    {
      title: "Amdahl's law: the sequential part bites",
      source: "Course, Chapter 3, p. 9",
      html: `
<p>Even with many processors, the <b>sequential part</b> of a program limits performance. <b>Amdahl's law</b> gives the speedup you can expect:</p>
<pre><code>Speedup = 1 / ( S + (1 − S) / N )

S = sequential proportion of the program
N = number of processors</code></pre>
<p class="source">Careful: the course first calls S the "parallelisable" part, then defines it as the sequential part. The formula is right only with the <b>sequential</b> part.</p>
<p>The famous consequence: <b>if 10% of the program is sequential (S = 0.1), then even with 1000 processors the maximum speedup is about ×10</b> (because 1/S = 1/0.1 = 10). Two lessons the course draws:</p>
<ul>
<li>You <b>must limit the sequential part</b>.</li>
<li>A parallel computer <b>should also be a fast sequential computer</b>, to get through the sequential part quickly.</li>
</ul>`
    },
    {
      title: "Measuring performance",
      source: "Course, Chapter 3, pp. 10–12",
      html: `
<p>Three measures are used in parallel architecture:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Measure</th><th>Formula</th><th>Reading</th></tr></thead><tbody>
<tr><td><b>Throughput</b> (débit)</td><td>operations ÷ time</td><td>How many results per unit time; higher is better</td></tr>
<tr><td><b>Speedup</b> (accélération) a</td><td>t<sub>sequential</sub> ÷ t<sub>parallel</sub></td><td>a = 1: no gain; a > 1: a gain; a = N: ideal (linear) speedup</td></tr>
<tr><td><b>Efficiency</b> (efficacité) e</td><td>speedup ÷ number of processors</td><td>e = 1: perfect use of the processors; e &lt; 1: losses to synchronisation, communication, etc.</td></tr>
</tbody></table></div>
<p>So speedup tells you how much faster you got; efficiency tells you how well the processors were actually used to get there.</p>`
    },
    {
      title: "The pipeline",
      source: "Course, Chapter 3, pp. 17–19",
      html: `
<p>A <b>pipeline (chaîne de traitement)</b> splits the execution of an instruction into successive <b>stages (étages)</b>, so several instructions can be in the processor at once, each at a different stage. The number of stages is the pipeline's <b>depth</b>. The classic <b>RISC 5-stage</b> pipeline <small>(Reduced Instruction Set Computer: a processor with few, simple instructions)</small>:</p>
<ol>
<li><b>IF</b> (Instruction Fetch): load the instruction.</li>
<li><b>ID</b> (Instruction Decode): decode it and read the registers.</li>
<li><b>EX</b> (Execute): do the operation in the ALU.</li>
<li><b>MEM</b> (Memory Access): read/write memory (a LOAD reads, a STORE writes).</li>
<li><b>WB</b> (Write Back): store the result in a register.</li>
</ol>
<p>Without a pipeline, each instruction takes 5 cycles (15 for three). <b>With</b> the pipeline, 5 instructions finish in <b>9 cycles</b>, and from the 5th cycle on the processor <b>completes one instruction per cycle</b>, even though each still needs 5 cycles end to end. The second video shows this.</p>
<p><b>Benefit:</b> higher throughput, exploiting internal parallelism. <b>Hazards (aléas)</b> that can stall it: <b>data dependency</b> (wait for a previous result), <b>control dependency</b> (jumps and branches), and <b>resource conflicts</b> (memory, registers).</p>`
    },
    {
      title: "Superscalar and vectorial",
      source: "Course, Chapter 3, pp. 20–21; comparison pp. 1–3",
      html: `
<p><b>Superscalar</b> architecture has <b>several pipelines in parallel</b>, so it can issue <b>several instructions per cycle</b> (a degree-2 superscalar loads two at once). It exploits <b>ILP (Instruction-Level Parallelism)</b> and is <b>transparent to the programmer</b>: the processor itself finds instructions that can run together. Limits: high hardware complexity (dynamic scheduling, register renaming), gains capped by dependencies, and more power and heat.</p>
<p><b>Vectorial</b> architecture applies <b>one instruction to a whole vector of data at once</b>, pure <b>data parallelism</b>, with pipelined compute operators. Excellent for massive, regular scientific/multimedia/AI calculation; weak when there is little parallelisable data, and dependent on compiler and library support.</p>
<h4>Exercise of the course</h4>
<p>Add 8 numbers R = A1+…+A8 (each addition = 1 cycle):</p>
<div class="scroll"><table class="stack"><thead><tr><th>Architecture</th><th>Cycles</th><th>Why</th></tr></thead><tbody>
<tr><td>Sequential</td><td>7</td><td>7 additions, one after another</td></tr>
<tr><td>Scalar (pipeline)</td><td>≈7</td><td>Each sum needs the previous one (chained dependency), so the pipeline cannot help here</td></tr>
<tr><td>Superscalar (2 adders)</td><td>4</td><td>Two independent additions per step</td></tr>
<tr><td>Vectorial</td><td>3</td><td>One vector instruction adds 4 pairs at once</td></tr>
</tbody></table></div>`
    },
    {
      title: "The processor in short",
      source: "Course, Chapter 3, pp. 13–16; suite of Chapter 3, pp. 4–6",
      html: `
<p>A <b>processor</b> (CPU) is the electronic circuit that calculates and runs the programs: the brain of the computer. At the rhythm of its clock, it repeats a cycle of three steps: <b>fetch</b> (récupération), <b>decode</b> (décodage) and <b>execute</b> (exécution).</p>
<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>Role</th></tr></thead><tbody>
<tr><td><b>ALU (unité arithmétique et logique)</b></td><td>Does the arithmetic and logical operations</td></tr>
<tr><td><b>Control unit</b></td><td>Directs the others and asks them to run the instructions</td></tr>
<tr><td><b>Registers</b></td><td>Very fast memories inside the processor: the data in use, the address of the current or next instruction</td></tr>
<tr><td><b>Bus</b></td><td>Carries the data between the parts</td></tr>
<tr><td><b>Clock</b></td><td>Gives the rhythm, in GHz. In the course, 3 GHz means 3 billion operations per second</td></tr>
<tr><td><b>Cores (cœurs)</b></td><td>Small processors on the same chip that calculate at the same time</td></tr>
<tr><td><b>Cache</b></td><td>Keeps the data used recently close to the processor, to need the RAM less often</td></tr>
<tr><td><b>Integrated graphics (IGP)</b> <small>(Integrated Graphics Processor)</small></td><td>A small graphics processor, common in laptops</td></tr>
</tbody></table></div>
<p>A <b>single-core</b> processor runs one stream of instructions (Pentium 4, Athlon XP). A <b>multicore</b> processor has several independent cores, each with its own stream (Core i5 to i9, Ryzen, Apple M1).</p>
<p><b>How to choose a processor?</b> (question of the course) Look at the <b>frequency</b>, the <b>number of cores</b> and the <b>cache</b>, then at the <b>needs</b> and the <b>budget</b> of the person, and check that it fits the computer.</p>`
    },
    {
      title: "Exam exercise: calculate the performance",
      source: "Exam of 11 January 2026, exercise 2, with its correction",
      html: `
<p>A program does 10,000 operations. Its function A is 80% of the program, runs in parallel, and takes 10 s on 4 processors. The rest, B, is sequential. Every operation costs the same.</p>
<p>First find <b>S, the sequential part: 20% = 0.2</b>, and N = 4. Then:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Question</th><th>Calculation</th><th>Result</th></tr></thead><tbody>
<tr><td><b>Real speedup</b></td><td>1 ÷ (0.2 + 0.8 ÷ 4) = 1 ÷ 0.4</td><td><b>2.5</b>: 2.5 times faster, not 4</td></tr>
<tr><td><b>Maximum speedup</b></td><td>With endless processors: 1 ÷ S = 1 ÷ 0.2</td><td><b>5</b>: never more, because of B</td></tr>
<tr><td><b>Efficiency</b></td><td>2.5 ÷ 4</td><td><b>62.5%</b>: more than a third of the power is lost</td></tr>
<tr><td><b>Parallel throughput (A)</b></td><td>8,000 operations ÷ 10 s</td><td><b>800 op/s</b></td></tr>
<tr><td><b>Sequential throughput (B)</b></td><td>A alone on one processor needs 10 × 4 = 40 s for 8,000 operations, so B needs 10 s for its 2,000: 2,000 ÷ 10</td><td><b>200 op/s</b></td></tr>
<tr><td><b>Total throughput</b></td><td>10,000 ÷ (10 s + 10 s)</td><td><b>500 op/s</b></td></tr>
</tbody></table></div>
<p>What to write in the interpretation: parallelism helps clearly, but the sequential part slows the whole program, and adding processors cannot remove it.</p>`
    },
    {
      title: "Exam exercise: read a pipeline",
      source: "Exam of 11 January 2026, exercise 3; TD 2, exercise 3",
      html: `
<p>The exam gives a diagram and asks what it shows. One axis is the <b>instructions</b>, the other the <b>clock cycles</b> (cycles d'horloge). The diagram has <b>5 stages, 10 instructions and 14 cycles</b>.</p>
<ul>
<li><b>Without a pipeline:</b> 10 instructions × 5 stages = <b>50 cycles</b>. (The correction then writes "cycle 70". Its own calculation gives 50, so this is a typing error.)</li>
<li><b>Gain:</b> 50 ÷ 14 ≈ <b>3.57</b>, so three and a half times faster.</li>
<li><b>Extra, to check your diagram:</b> cycles = stages + instructions − 1 = 5 + 10 − 1 = 14.</li>
</ul>
<p><b>TD 2:</b> 4 instructions take 4 × 5 = 20 cycles without the pipeline and 8 cycles with it: a speedup of 2.5. If one instruction must wait one cycle, the total becomes 9. This lost cycle is called a <b>stall</b> or bubble (bulle). It is caused by a hazard: a data, a decision or a resource that is not ready.</p>`
    },
    {
      title: "Practice: recognise the class",
      source: "Test of TD, exercises 1 and 3, with its correction",
      html: `
<p>Ask: the <b>same operation on many data</b>? SIMD. <b>Different operations on the same data</b>? MISD. <b>Different operations on different data</b>? MIMD. One thing at a time? SISD.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Situation</th><th>Class</th></tr></thead><tbody>
<tr><td><b>A map service calculates many parts of a map in the same way</b></td><td>SIMD</td></tr>
<tr><td><b>A server treats one search, one instruction after the other</b></td><td>SISD</td></tr>
<tr><td><b>A music service: search, playlists and sound, on several servers</b></td><td>MIMD</td></tr>
<tr><td><b>A filter applies the same effect to all the pixels of a video</b></td><td>SIMD</td></tr>
<tr><td><b>A photo is published: compression, small pictures and notifications, on several servers</b></td><td>MIMD</td></tr>
<tr><td><b>One message is analysed by several different models to find hate speech</b></td><td>MISD</td></tr>
<tr><td><b>Several units decode the blocks of a video in the same way</b></td><td>SIMD</td></tr>
<tr><td><b>A video platform serves thousands of users: login, advice, playing</b></td><td>MIMD</td></tr>
</tbody></table></div>
<p><b>Which class is not parallel, but is the base of all the others?</b> SISD. Every unit of a parallel machine runs its own instructions in sequence, so parallelism means copying and combining SISD units.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Flynn (1966)</h3><table><tbody>
<tr><td>Basis</td><td>instruction stream × data stream</td></tr>
<tr><td>SISD</td><td>single/single — sequential (Von Neumann)</td></tr>
<tr><td>SIMD</td><td>single/multiple — one instr, many ALUs</td></tr>
<tr><td>MISD</td><td>multiple/single — pipeline-like, rare</td></tr>
<tr><td>MIMD</td><td>multiple/multiple — most modern machines</td></tr></tbody></table></div>
<div><h3>Amdahl & measures</h3><table><tbody>
<tr><td>Amdahl</td><td>Speedup = 1/(S + (1−S)/N); 10% seq → max ×10</td></tr>
<tr><td>Throughput</td><td>operations ÷ time</td></tr>
<tr><td>Speedup a</td><td>t_seq ÷ t_par; a=N is ideal</td></tr>
<tr><td>Efficiency e</td><td>speedup ÷ processors; e&lt;1 = losses</td></tr></tbody></table></div>
<div><h3>Pipeline</h3><ul>
<li>5 RISC stages: IF, ID, EX, MEM, WB; depth = number of stages.</li>
<li>After filling: 1 instruction/cycle (5 instrs in 9 cycles).</li>
<li>Hazards: data dependency, control (branches), resource conflicts.</li></ul></div>
<div><h3>Superscalar & vectorial</h3><ul>
<li>Superscalar: several pipelines, several instr/cycle, ILP, transparent to the programmer.</li>
<li>Vectorial: one instruction over a whole vector — data parallelism.</li>
<li>8-number add: sequential 7, scalar ≈7, superscalar 4, vectorial 3 cycles.</li></ul></div>`,

  quiz: [
    { q: "On what two things is Flynn's classification based?", points: 1,
      options: ["Clock speed and price", "The instruction stream and the data stream", "RAM and ROM", "The number of cores and the cache size"], answer: [1],
      why: "Flynn (1966) classifies machines by whether the instruction stream and the data stream are single or multiple, giving four classes." },
    { q: "What is a SISD machine?", points: 1,
      options: ["Single instruction on many data: the machine for vectors and images", "Single instruction on single data: the classic sequential (Von Neumann) machine", "Many instructions on single data: the machine that is almost never built", "Many instructions on many data: the machine with several autonomous cores"], answer: [1],
      why: "SISD executes one instruction on one datum at a time; it is the ordinary sequential processor." },
    { q: "What is a SIMD machine?", points: 1,
      options: ["One control unit sends the same instruction to many ALUs, on different data", "Many control units send different instructions to one ALU, on the same data", "Many control units send different instructions to many ALUs, on different data", "One control unit sends one instruction to one ALU, on one single datum"], answer: [0],
      why: "SIMD has one control unit broadcasting a single instruction to many processing units, each applying it to different data." },
    { q: "What is a MISD machine, and does it really exist?", points: 1,
      options: ["Several instructions on several data; it is the most common class in our computers", "Several instructions on one datum; close to a pipeline, but real ones are very rare", "One instruction on several data; it exists in all the graphics cards of today", "One instruction on one datum; it existed only before the invention of the bus"], answer: [1],
      why: "MISD passes one data stream through processors doing different things; the pipeline resembles it, but real MISD machines are essentially not built." },
    { q: "What is a MIMD machine?", points: 1,
      options: ["Identical processors, all with the same instruction and different data", "Independent processors, each with its own instructions and its own data", "Several processors with different instructions, all on the same datum", "One processor with one instruction and one datum, in a fixed order"], answer: [1],
      why: "MIMD has independent CPUs running their own instructions on their own data; almost all current parallel architectures are MIMD." },
    { q: "What does Amdahl's law tell us?", points: 1,
      options: ["The number of processors decides alone: with 1000 of them, always ×1000", "The sequential part limits the speedup: with 10% of it, never more than ×10", "The memory limits the speedup: with 10% more RAM, the program is ×10 faster", "The clock decides alone: with a frequency ×10, the sequential part disappears"], answer: [1],
      why: "Speedup = 1/(S + (1−S)/N); the sequential fraction S caps the gain (S=0.1 → max ≈ ×10), so the sequential part must be minimised." },
    { q: "How is speedup (acceleration) defined?", points: 1,
      options: ["Number of processors × clock", "Sequential time ÷ parallel time", "Parallel time ÷ sequential time", "Operations ÷ cores"], answer: [1],
      why: "Speedup a = t_sequential / t_parallel; a = 1 means no gain, a = N (processors) is the ideal linear speedup." },
    { q: "What are the five stages of the classic RISC pipeline, in order?", points: 1,
      options: ["Decode, Fetch, Execute, Write, Read", "IF, ID, EX, MEM, WB", "WB, MEM, EX, ID, IF", "Fetch, Execute, Store only"], answer: [1],
      why: "Instruction Fetch, Instruction Decode, Execute, Memory Access, Write Back, in that order." },
    { q: "Which are the three performance measures and their formulas?", points: 2,
      options: ["Throughput = operations ÷ time", "Speedup = sequential time ÷ parallel time", "Efficiency = speedup ÷ number of processors", "Latency = cores × clock"], answer: [0, 1, 2],
      why: "Throughput, speedup and efficiency are the three; efficiency relates the speedup achieved to the processors used (e<1 means losses)." },
    { q: "Which are pipeline hazards that can stall the pipeline?", points: 2,
      options: ["Data dependency (waiting for a previous result)", "Control dependency (jumps and branches)", "Resource conflicts (memory, registers)", "Clock frequency (a slow clock makes every stage longer)"], answer: [0, 1, 2],
      why: "Data, control and resource hazards all stall a pipeline. A slow clock makes the whole pipeline slower, but it does not make it wait: it is not a hazard." },
    { q: "What characterises a superscalar architecture?", points: 2,
      options: ["One very long pipeline that starts one instruction in each cycle, with the programmer", "Several pipelines that start several instructions in each cycle, without the programmer", "Several computers that start one program together, with messages between them", "One control unit that starts the same instruction on a complete vector of data"], answer: [1],
      why: "Superscalar uses multiple pipelines to run several independent instructions per cycle (instruction-level parallelism) without the programmer changing the code." },
    { q: "What does a vectorial architecture do?", points: 2,
      options: ["Applies several instructions to one single value (instruction parallelism)", "Applies one instruction to a whole vector of data at once (data parallelism)", "Applies one instruction to one value, but with a much faster clock", "Applies several programs to several files (task parallelism)"], answer: [1],
      why: "A vector instruction operates on many data elements simultaneously, excellent for regular massive calculation but weak on irregular code." },
    { q: "80% of a program runs in parallel, on 4 processors. What are the speedup and the efficiency?", points: 2,
      options: ["×4 and 100%", "×2.5 and 62.5%", "×5 and 125%", "×3.2 and 80%"], answer: [1],
      why: "S = 0.2, so the speedup is 1 ÷ (0.2 + 0.8 ÷ 4) = 2.5, and the efficiency is 2.5 ÷ 4 = 62.5%. ×5 is the limit with endless processors. This is exercise 2 of the exam of January 2026." },
    { q: "Why does the course say a parallel computer should also be a fast sequential computer?", points: 2,
      options: ["Because, by Flynn's classification, every machine is sequential at first", "Because, by Amdahl's law, the sequential part limits the whole speedup", "Because, by Moore's law, the number of cores doubles every two years", "Because, by Gustafson's law, the parallel part becomes smaller each time"], answer: [1],
      why: "The sequential fraction caps the speedup, so getting through it fast (a strong single core) matters even on a parallel machine." }
  ]
});
