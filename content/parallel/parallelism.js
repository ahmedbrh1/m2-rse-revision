RS.chapter("parallel", "parallelism", {
  lead: "Why parallelism exists at all. The classic Von Neumann machine has a bottleneck: one CPU, one bus, one memory answering one request at a time. Parallelism breaks a big job into pieces that run at once.",

  youtube: "",

  course: [
    {
      title: "The Von Neumann architecture",
      source: "Course, Chapter 2, pp. 14–15",
      html: `
<p>The <b>Von Neumann architecture</b> (published 1945, used in ENIAC<small>, one of the first computers</small>) puts <b>programs and data in the same address space</b>. Almost every modern computer still follows its basic scheme: <b>CPU + memory + bus</b>. It has four parts:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>Role</th></tr></thead><tbody>
<tr><td><b>ALU</b> (UAL, unité arithmétique et logique<small>; Arithmetic Logic Unit</small>)</td><td>Performs the basic operations</td></tr>
<tr><td><b>Control unit</b> (unité de contrôle)</td><td>Sequences those operations</td></tr>
<tr><td><b>Memory</b></td><td>Holds both the data and the program: volatile <b>RAM</b> (running programs/data<small>; Random Access Memory</small>) and permanent <b>ROM</b> (the machine's base programs/data<small>; Read-Only Memory</small>)</td></tr>
<tr><td><b>I/O devices</b> (entrée-sortie)</td><td>Communicate with the outside world</td></tr>
</tbody></table></div>
<p>It works <b>sequentially</b>: instructions are executed one by one.</p>
<div class="extra"><p><b>Extra.</b> The course says that the plan of 1945 was used to build ENIAC. In the history books, that plan describes the next machine, <b>EDVAC</b> <small>(Electronic Discrete Variable Automatic Computer)</small>; ENIAC did not keep its program in memory at first. In the exam, follow the course.</p></div>`
    },
    {
      title: "The Von Neumann bottleneck",
      source: "Course, Chapter 2, p. 15",
      html: `
<p>The weakness is the <b>Von Neumann bottleneck (goulot d'étranglement)</b>: the CPU and the memory <b>share the same bus</b>. A single processor sends successive requests over that one bus to a memory that can only answer <b>one request at a time</b>, which chokes the flow and slows everything down.</p>
<p>A great deal of research went into removing this bottleneck, and it all led to the same idea: <b>work in parallel</b>. That means:</p>
<ul>
<li>Several <b>compute units</b> (processors, cores) working at the same time.</li>
<li>Several <b>memories or simultaneous memory accesses</b> (cache, shared or distributed memory).</li>
</ul>
<p>The first video shows the bottleneck and why parallelism answers it.</p>`
    },
    {
      title: "What parallelism is, and why",
      source: "Course, Chapter 2, pp. 15–16",
      html: `
<p><b>Parallelism</b> is dividing a large task into small sub-tasks that can run <b>simultaneously on several processors</b>, to reduce the computing time and handle large volumes of data faster. A <b>parallel machine</b> is a set of processors that cooperate and communicate to execute a parallel program.</p>
<p>The motivations: the growing need for <b>high performance</b>, the <b>evolution of technology</b>, and the <b>evolution of applications</b>.</p>
<h4>Three kinds of execution (a reminder)</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Execution</th><th>Tasks at once</th><th>Processors</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Sequential</b></td><td>One</td><td>1 CPU is enough</td><td>Read a file → sum → display, in order</td></tr>
<tr><td><b>Concurrent</b></td><td>Several (alternating)</td><td>1 CPU is enough</td><td>Download a file while playing music; the CPU switches quickly between them</td></tr>
<tr><td><b>Parallel</b></td><td>Several (at the same time)</td><td>Multi-core / multi-processor</td><td>Sum two halves of an array at once, one half per core</td></tr>
</tbody></table></div>
<p>The key distinction: <b>concurrent</b> only looks simultaneous (one CPU time-sharing); <b>parallel</b> is genuinely simultaneous (several cores).</p>`
    },
    {
      title: "Data parallelism and control parallelism",
      source: "Course, Chapter 2, pp. 17–18",
      html: `
<p>There are two forms of parallelism, depending on the structure of the application. The second video contrasts them.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Data parallelism</th><th>Control parallelism</th></tr></thead><tbody>
<tr><td><b>Idea</b></td><td>The <b>same operation</b> applied to many different data, at once</td><td>Several <b>different instructions</b> run at once (also called <b>task parallelism</b>)</td></tr>
<tr><td><b>Depends on</b></td><td>The data</td><td>The program's structure, not the data</td></tr>
<tr><td><b>Use</b></td><td>Massive data: images, signals, scientific calculations</td><td>Running different programs or parts of a program in parallel</td></tr>
<tr><td><b>Advantage</b></td><td>Greatly speeds up repetitive calculations on large data</td><td>More flexible: heterogeneous tasks in parallel</td></tr>
<tr><td><b>Limit</b></td><td>Needs independent data and identical operations</td><td>Harder to synchronise and manage (concurrency, memory coherence, scheduling)</td></tr>
<tr><td><b>Example</b></td><td><code>C[i] = A[i] + B[i]</code> on two vectors/matrices</td><td>One task reads a file, another computes, a third handles the display</td></tr>
</tbody></table></div>
<p>In a word: <b>data parallelism</b> = one operation → many data in parallel; <b>control parallelism</b> = many instructions → different tasks in parallel.</p>`
    },
    {
      title: "Practice: the exercises of TD 1",
      source: "TD 1 with its correction, exercises 1 to 4 and 10",
      html: `
<p>Two questions are enough. Does one step need the result of another one? Then it is <b>sequential</b>. If not, is it the same operation on many data (<b>data</b> parallelism) or different tasks (<b>control</b> parallelism)?</p>
<div class="scroll"><table class="stack"><thead><tr><th>Situation</th><th>Answer</th><th>Why</th></tr></thead><tbody>
<tr><td><b>Add two numbers, then multiply the result by 3</b></td><td>Sequential</td><td>The second step needs the result of the first</td></tr>
<tr><td><b>Several cooks prepare different dishes</b></td><td>Parallel</td><td>The tasks are independent</td></tr>
<tr><td><b>Download a file, then install it</b></td><td>Sequential</td><td>The installation needs the file</td></tr>
<tr><td><b>A website answers 1,000 users at once</b></td><td>Parallel</td><td>Each request is independent</td></tr>
<tr><td><b>Add 1,000 integers</b></td><td>Data parallelism</td><td>The same operation on different elements</td></tr>
<tr><td><b>Launch 10 drones, each with its own route</b></td><td>Control parallelism</td><td>Each drone follows its own logic</td></tr>
<tr><td><b>Test every character of a text: is it a vowel?</b></td><td>Data parallelism</td><td>The same test on each character</td></tr>
<tr><td><b>Run several different test scenarios of a program</b></td><td>Control parallelism</td><td>Each scenario is a different task</td></tr>
</tbody></table></div>
<p><b>Counting cycles.</b> Six independent instructions of 1 cycle take 6 cycles on one processor and 6 ÷ 3 = <b>2 cycles</b> on three processors. Eight additions take 8 cycles in sequence and <b>2 cycles</b> on four processors, two additions each. This is the ideal case: no dependency, no lost time.</p>
<p><b>8! in two ways.</b> With data parallelism, four processors calculate 1×2 = 2, 3×4 = 12, 5×6 = 30 and 7×8 = 56; then 24 × 1,680 = <b>40,320</b>. With control parallelism, one processor creates the list, one multiplies the even numbers (384), one the odd numbers (105); then 384 × 105 = <b>40,320</b>.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Von Neumann</h3><table><tbody>
<tr><td>Scheme</td><td>CPU + memory + bus; program and data share memory</td></tr>
<tr><td>Four parts</td><td>ALU, control unit, memory (RAM+ROM), I/O</td></tr>
<tr><td>Runs</td><td>sequentially, one instruction at a time</td></tr>
<tr><td>Bottleneck</td><td>CPU and memory share one bus; memory answers one request at a time</td></tr></tbody></table></div>
<div><h3>Parallelism</h3><table><tbody>
<tr><td>What</td><td>split a task into sub-tasks run at once on several processors</td></tr>
<tr><td>Why</td><td>beat the bottleneck; high performance; tech & app evolution</td></tr>
<tr><td>Parallel machine</td><td>processors that cooperate and communicate</td></tr></tbody></table></div>
<div><h3>Execution types</h3><ul>
<li>Sequential: 1 task, 1 CPU, in order.</li>
<li>Concurrent: several tasks alternating on 1 CPU (only seems simultaneous).</li>
<li>Parallel: several tasks truly at once, multi-core/multi-processor.</li></ul></div>
<div><h3>Two forms</h3><ul>
<li>Data parallelism: same operation, different data (C[i]=A[i]+B[i]); needs independent data.</li>
<li>Control/task parallelism: different instructions/tasks at once; flexible but harder to synchronise.</li></ul></div>`,

  quiz: [
    { q: "What characterises the Von Neumann architecture?", points: 1,
      options: ["Programs and data are in two separate memories, each one with its own bus", "Programs and data share the same memory/address space, with a CPU, memory and bus", "Programs and data are in the registers, so the machine needs no other memory", "Programs and data are on several machines, which exchange messages"], answer: [1],
      why: "Von Neumann put program and data in the same address space; modern machines still follow its CPU + memory + bus scheme." },
    { q: "What is the Von Neumann bottleneck?", points: 1,
      options: ["CPU and memory have two buses, and the data do not arrive in the right order", "CPU and memory share one bus, and the memory answers one request at a time", "CPU and disk have the same speed, and the memory has nothing left to do", "CPU and screen share one cache, and the images use all of its space"], answer: [1],
      why: "A single processor sends successive requests over one shared bus to a memory serving one at a time, which slows everything down." },
    { q: "What are the four parts of the Von Neumann architecture?", points: 1,
      options: ["Registers, cache, RAM and disk", "ALU, control unit, memory, and I/O devices", "Bus, network, router and server", "Fetch, decode, execute and write"], answer: [1],
      why: "The ALU does operations, the control unit sequences them, memory holds data and program, and I/O talks to the outside world." },
    { q: "What is parallelism?", points: 1,
      options: ["Dividing a large task into parts that run one after the other on one processor", "Dividing a large task into parts that run at the same time on several processors", "Running a large task on one processor with a higher clock frequency", "Running a large task twice, to be sure that the two results are the same"], answer: [1],
      why: "Parallelism splits a job into pieces executed at the same time on multiple processors, reducing the overall time." },
    { q: "What is sequential execution?", points: 1,
      options: ["Instructions executed at the same time, on the several cores of a CPU", "Instructions executed one by one, in order, on a single CPU", "Instructions that alternate between two tasks, on a single CPU", "Instructions sent as messages, to the several machines of a cluster"], answer: [1],
      why: "Sequential execution runs instructions strictly one after another; one CPU is enough." },
    { q: "How does concurrent execution differ from parallel execution?", points: 1,
      options: ["Concurrent: several cores work at the same time. Parallel: one CPU alternates quickly", "Concurrent: one CPU alternates quickly. Parallel: several cores work at the same time", "Concurrent: the tasks wait for each other. Parallel: the tasks are executed in order", "Concurrent: for data that are identical. Parallel: for data that are all different"], answer: [1],
      why: "Concurrency is time-sharing on one CPU (tasks alternate); parallelism uses multiple cores/processors genuinely at the same time." },
    { q: "Ten drones are launched at the same time, each with its own route. Which kind of parallelism is it?", points: 1,
      options: ["Data (SIMD) parallelism", "Control (task) parallelism", "Sequential (SISD) execution", "Pipeline (stage) parallelism"], answer: [1],
      why: "Each drone follows its own logic, so the tasks are different: this is control parallelism (TD 1). Data parallelism repeats one operation on many data." },
    { q: "What is data parallelism?", points: 1,
      options: ["Different operations, applied to the same data at once", "The same operation, applied to many different data at once", "The same data, stored in two places for more safety", "Different data, processed one after the other by one core"], answer: [1],
      why: "Data parallelism applies one identical operation across many data items at once, e.g. adding two matrices element by element." },
    { q: "Why was parallelism developed?", points: 2,
      options: ["To overcome the Von Neumann bottleneck", "To meet the growing need for high performance", "Because of the evolution of technology and of applications", "To make programs shorter and easier to write"], answer: [0, 1, 2],
      why: "Parallelism answers the bottleneck and the rising demands of performance, technology and applications. The programs are harder to write, not easier: the work must be divided and synchronised." },
    { q: "What is control parallelism?", points: 2,
      options: ["One identical operation at once, according to the size of the data", "Several different tasks at once, according to the structure of the program", "One single task at a time, according to the order of the instructions", "Several copies of one task, to compare the results at the end"], answer: [1],
      why: "Control (task) parallelism runs different instructions in parallel, e.g. one core displays while another handles the network." },
    { q: "Which statements about the three execution types are correct?", points: 2,
      options: ["Sequential: one task, one CPU is enough", "Concurrent: several tasks alternating, one CPU is enough", "Parallel: several tasks at once, needs multi-core / multi-processor", "Concurrent: several tasks at the very same instant, on one core"], answer: [0, 1, 2],
      why: "Sequential and concurrent both run on one CPU (concurrent alternates); only parallel truly needs multiple cores/processors." },
    { q: "Which is a textbook example of data parallelism?", points: 2,
      options: ["Playing music while a file is copied and a page is loaded", "C[i] = A[i] + B[i]: each pair of elements is added on another core", "A web server that answers a login, a search and a payment", "A program that opens a window, reads a file and prints it"], answer: [1],
      why: "Element-wise vector or matrix addition applies the same operation to independent data, the classic data-parallel case." },
    { q: "What does data parallelism require to work?", points: 2,
      options: ["The data to depend on each other and the operations to differ", "The data to be independent and the operations to be identical", "The data to be in one file and the operations to be very short", "The data to be numbers and the operations to be additions"], answer: [1],
      why: "Because the same operation runs on many items at once, the data must be independent and the operation identical across them." },
    { q: "Why is control parallelism harder than data parallelism?", points: 2,
      options: ["Its data must be identical: vectors, matrices, images, sounds", "Its tasks must be synchronised: concurrency, coherence, scheduling", "Its processors must be slower: heat, energy, noise, size", "Its programs must be sequential: order, one core, one memory"], answer: [1],
      why: "Running different, interacting tasks in parallel raises synchronisation, memory-coherence and scheduling problems that uniform data parallelism avoids." }
  ]
});
