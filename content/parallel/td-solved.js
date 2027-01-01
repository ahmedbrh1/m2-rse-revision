RS.chapter("parallel", "td-solved", {
  lead: "The exercises of the five TDs with their answers, and the quizzes of the teacher. The exam of last year used the same kinds of exercise, so try each one alone before you read the answer.",

  youtube: "",

  course: [
    {
      title: "The formulas to know by heart",
      source: "TD 2, with its correction",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Question</th><th>Formula</th><th>With</th></tr></thead><tbody>
<tr><td>Speed-up (accélération), from the program</td><td><b>a = 1 / (S + (1 − S) / N)</b></td><td>Amdahl: S = sequential part, N = processors</td></tr>
<tr><td>The best speed-up possible</td><td><b>1 / S</b></td><td>With an infinite number of processors</td></tr>
<tr><td>Speed-up, from the times</td><td><b>a = t<sub>seq</sub> / t<sub>par</sub></b></td><td>Measured times</td></tr>
<tr><td>Efficiency (efficacité)</td><td><b>e = a / N</b></td><td>Between 0 and 1</td></tr>
<tr><td>Throughput (débit)</td><td><b>P = operations / time</b></td><td>In operations per second</td></tr>
<tr><td>Cycles without pipeline</td><td><b>n × k</b></td><td>n = instructions, k = stages</td></tr>
<tr><td>Cycles with pipeline</td><td><b>k + n − 1</b></td><td>Without any stall</td></tr>
<tr><td>Gain of the pipeline</td><td><b>n × k / (k + n − 1)</b></td><td>Never more than k</td></tr>
</tbody></table></div>
<h4>Say what the number means</h4>
<ul>
<li><b>a = 1</b>: no gain. <b>a = N</b>: the ideal, which real programs do not reach.</li>
<li><b>e = 1</b>: the processors are used perfectly. <b>e = 0.8</b>: on average, each one gives 80% of what it can; the rest is lost in synchronisation, communication and the sequential part.</li>
</ul>
<p>The exam always asks you to interpret the result, so finish every calculation with one sentence.</p>`
    },
    {
      title: "TD 1: data or control parallelism?",
      source: "TD 1, exercises 5 to 9, with the correction",
      html: `
<p>One question decides: is it <b>the same operation on many data</b> (data parallelism), or <b>different tasks at the same time</b> (control parallelism)? Exercises 1 to 4 and 10 are solved in the chapter “Parallelism”.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Exercise</th><th>Data parallelism</th><th>Control parallelism</th></tr></thead><tbody>
<tr><td>5. Squares of a list</td><td>x = x × x for all the elements together: 1, 2, 3, 4, 5 → 1, 4, 9, 16, 25</td><td>Task 1 calculates the squares, task 2 shows the sum, task 3 saves the array</td></tr>
<tr><td>6. A loop with even and odd indices</td><td>The loop: each A[i] is independent, even with the condition</td><td>—</td></tr>
<tr><td>7. Sharpen an HD image, then show 3 cameras</td><td>The filter: the same operation on each pixel</td><td>The 3 video streams, each with its own reading and display</td></tr>
<tr><td>8. Temperatures of the sensors</td><td>The loop <code>(sensor[i] + offset) / 2</code></td><td>“Show” and “save in a file”: two different tasks</td></tr>
<tr><td>9. A social network</td><td>The popularity score of each post</td><td>Thousands of requests, all different</td></tr>
</tbody></table></div>
<h4>Exercise 6, second question: can we get more parallelism?</h4>
<p>Yes. Cut the loop into two loops without a condition:</p>
<pre><code>for i even in 1..N:   A[i] = A[i] + 1
for i odd  in 1..N:   A[i] = A[i] * 2</code></pre>
<p>Inside each loop, every element gets the same instruction, so each loop can use <b>SIMD</b> <small>(Single Instruction, Multiple Data: the same instruction on many pieces of data)</small>. The two loops can also run in parallel.</p>`
    },
    {
      title: "TD 2: calculate the performance",
      source: "TD 2, exercises 1, 2, 6, 7 and 8, with the correction",
      html: `
<h4>Exercise 1. 20% sequential, 80% parallel, 4 processors</h4>
<p>a = 1 / (0.2 + 0.8 / 4) = 1 / 0.4 = <b>2.5</b>. The program is 2.5 times faster, not 4 times, because the sequential part limits it.</p>
<h4>Exercise 2. 100,000 operations, 100 s alone, 30 s on 4 processors</h4>
<ul>
<li>Throughput: 100,000 / 100 = <b>1,000 op/s</b> alone, 100,000 / 30 = <b>3,333 op/s</b> in parallel.</li>
<li>Speed-up: 100 / 30 = <b>3.33</b>. Efficiency: 3.33 / 4 = <b>0.83</b>.</li>
<li>The processors are well used; about 17% is lost.</li>
</ul>
<h4>Exercise 6. 200,000 operations, 100 s alone, 30 s on 5 processors</h4>
<p>2,000 op/s against 6,667 op/s: <b>3.33</b> times more. Not 5 times, because of the losses.</p>
<h4>Exercise 7. 80 s alone, 25 s on 4 processors</h4>
<p>a = 80 / 25 = <b>3.2</b> and e = 3.2 / 4 = <b>0.8</b>. A good gain, but not linear: 20% of the power is lost.</p>
<h4>Exercise 8. The sequential part is 10%</h4>
<ul>
<li>The maximum: 1 / 0.1 = <b>10</b>, even with an infinite number of processors.</li>
<li>N = 4: 1 / (0.1 + 0.9 / 4) = 1 / 0.325 = <b>3.08</b>.</li>
<li>N = 8: 1 / (0.1 + 0.9 / 8) = 1 / 0.2125 = <b>4.71</b>.</li>
</ul>
<p>With twice as many processors, the speed-up is not twice as large. Each new processor helps less than the one before. The first video shows why.</p>`
    },
    {
      title: "TD 2: read a pipeline",
      source: "TD 2, exercises 3 to 5, with the correction",
      html: `
<h4>Exercise 4. Five stages A, B, C, D, E and four instructions</h4>
<div class="scroll"><table><thead><tr><th>Cycle</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody>
<tr><td>A</td><td>1</td><td>2</td><td>3</td><td>4</td><td></td><td></td><td></td><td></td></tr>
<tr><td>B</td><td></td><td>1</td><td>2</td><td>3</td><td>4</td><td></td><td></td><td></td></tr>
<tr><td>C</td><td></td><td></td><td>1</td><td>2</td><td>3</td><td>4</td><td></td><td></td></tr>
<tr><td>D</td><td></td><td></td><td></td><td>1</td><td>2</td><td>3</td><td>4</td><td></td></tr>
<tr><td>E</td><td></td><td></td><td></td><td></td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
</tbody></table></div>
<p>(The numbers are the instructions.)</p>
<ul>
<li><b>From which cycle does it work at full speed?</b> From cycle <b>5</b>. This is the first cycle where the last stage works too.</li>
<li><b>Without pipeline, when does instruction 2 end?</b> At cycle 2 × 5 = <b>10</b>.</li>
<li><b>The gain for 2 instructions?</b> (2 × 5) / (5 + 2 − 1) = 10 / 6 ≈ <b>1.67</b>.</li>
</ul>
<h4>Exercise 5. A diagram with the stages A to F and three instructions</h4>
<ul>
<li>6 stages, 3 instructions, 6 + 3 − 1 = <b>8 cycles</b>.</li>
<li>Gain: 18 / 8 = <b>2.25</b>.</li>
<li><b>In the 18 cycles of the classical model, how many instructions could the pipeline finish?</b> k + n − 1 = 18, so n = 18 − 5 = <b>13</b>.</li>
</ul>
<h4>Exercise 3. Five stages, four instructions, then a problem</h4>
<ul>
<li>Without pipeline 4 × 5 = 20 cycles, with pipeline 8 cycles, gain <b>2.5</b>.</li>
<li>Instruction 2 must wait one cycle for the result of instruction 1: one <b>stall</b> (bulle). The total is <b>9</b> cycles.</li>
</ul>
<p>A <b>stall</b> is a lost cycle: a stage cannot go on, because it waits for a result, a decision or a resource. The cause is called a <b>hazard</b> (data, control or resource).</p>`
    },
    {
      title: "TD 3: threads in trouble",
      source: "TD 3, exercises 3 to 7. The answers to exercise 4 and to the second case of exercise 3 are ours",
      html: `
<h4>Exercise 3. Two situations</h4>
<ul>
<li>Two threads wait for each other to free a lock: a <b>deadlock</b> (interblocage). A holds lock 1 and waits for lock 2; B holds lock 2 and waits for lock 1. Nothing moves, forever.</li>
<li>Two threads use the same variable without synchronisation: a <b>conflict of access</b> (race condition). The program continues, but the result can be wrong.</li>
</ul>
<h4>Exercise 4. A large image in 4 zones, 4 threads</h4>
<ul>
<li>The interest: the work is divided, and the four zones are treated at the same time.</li>
<li>No writing at the same place: each thread writes <b>only in its own zone</b>; what is shared is protected by a mutex.</li>
<li>One zone is more complex: <b>load imbalance</b>. The three other threads finish early and wait.</li>
</ul>
<h4>Exercise 5. The bank account</h4>
<p>1000 € on the account. A deposits 100, B withdraws 50. The right answer is always <b>1050</b>, but sometimes it is 950.</p>
<ul>
<li><b>Cause</b>: two accesses at the same time, without synchronisation. Both read 1000. A writes 1100, then B writes 950. The deposit is lost.</li>
<li><b>Why does it change at each run?</b> The order of the threads is never the same.</li>
<li><b>Solution</b>: a lock (mutex, or a <code>synchronized</code> block in Java) around “read, calculate, write”.</li>
<li>It is a problem of <b>synchronisation</b>, not of scheduling.</li>
</ul>
<h4>Exercise 6. The downloads</h4>
<ul>
<li>The program blocks: a deadlock, or a thread that never ends (an endless loop).</li>
<li>“All downloads finished” comes too early: the main thread does not <b>wait</b> for the end of the others.</li>
</ul>
<h4>Exercise 7. The web server</h4>
<ul>
<li><b>One thread per request</b>, not one process: a thread is lighter.</li>
<li>Advantages: less memory, faster communication between threads (the same memory), and while one waits for the disk, another works.</li>
<li>Shared: the memory of the server (cache, open files, data structures), the connections to the database.</li>
<li>If a thread fails, it can damage the shared memory and stop the others. This is a major risk of multithreading, so the errors must be controlled and the threads isolated.</li>
</ul>`
    },
    {
      title: "The quizzes of the teacher: SIMD and threads",
      source: "Chapter 4, pp. 13–15; TD 3, QCM 1 and 2, with the answers of the teacher",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>SIMD</th><th>Answer</th></tr></thead><tbody>
<tr><td>Its main characteristic</td><td>One instruction is applied to several data</td></tr>
<tr><td>Its main advantage</td><td>It runs repetitive tasks faster, for example loops on arrays</td></tr>
<tr><td>It is the most efficient when…</td><td>the data are independent and similar</td></tr>
<tr><td>Its main applications</td><td>Images, sound, video, games</td></tr>
<tr><td>It is limited when…</td><td>the data depend on each other</td></tr>
<tr><td>It does not fit…</td><td>a recursive equation, where each result needs the one before</td></tr>
<tr><td>The vector registers are for…</td><td>several data that are treated together</td></tr>
<tr><td>One 128-bit instruction on 32-bit integers</td><td>128 / 32 = 4 integers at a time</td></tr>
</tbody></table></div>
<div class="scroll"><table class="stack"><thead><tr><th>Threads</th><th>Answer</th></tr></thead><tbody>
<tr><td>What is a thread?</td><td>A flow of execution inside a program</td></tr>
<tr><td>Multithreading allows…</td><td>several threads to run in parallel</td></tr>
<tr><td>What do the threads of a process share?</td><td>The memory space and the resources of the process</td></tr>
<tr><td>The problem of synchronisation is about…</td><td>variables or resources that are shared</td></tr>
<tr><td>When does a deadlock happen?</td><td>Two threads wait forever for resources that the other one holds</td></tr>
<tr><td>A slow task can…</td><td>block all the threads, if the synchronisation is bad</td></tr>
<tr><td>The main disadvantage</td><td>The programming is more complex, because of the synchronisation</td></tr>
</tbody></table></div>`
    },
    {
      title: "TD 4: one data, several instructions",
      source: "TD 4, exercises 1 to 3, with the correction",
      html: `
<h4>Exercise 1. x = 10 goes to three units at the same time</h4>
<p>U1: x + 5 = <b>15</b>. U2: 2 × x = <b>20</b>. U3: x / 2 = <b>5</b>. Several instructions, one data: this is <b>MISD</b> <small>(Multiple Instruction, Single Data: several instructions on the same data)</small>. If x changes, the three results change together.</p>
<h4>Exercise 2. Why does a pipeline look like MISD?</h4>
<p>The same data passes through all the stages (read, transformation A, transformation B, check), and each stage applies a <b>different</b> instruction to it.</p>
<h4>Exercise 3. The flight control</h4>
<p>The position of the plane goes to three processors: stability, corrections, security.</p>
<ul>
<li><b>Why MISD?</b> The same input, and different treatments.</li>
<li><b>Advantages</b>: if one processor fails, the others can still give a decision; the results can be compared; this redundancy makes the system reliable.</li>
<li><b>Disadvantages for heavy calculation</b>: no data parallelism, so it is slow on large volumes; expensive hardware; the coordination is difficult.</li>
</ul>`
    },
    {
      title: "TD 4: processes that send messages",
      source: "TD 4, exercises 4 to 9. The correction stops at exercise 3: these answers are ours, from the course",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Exercise</th><th>Answer</th></tr></thead><tbody>
<tr><td>4. P1 reads the disk and sends the data to P2, without shared memory</td><td>Message passing, <b>point-to-point</b>, with send and receive. Limit: the latency of the network, and the synchronisation that you must organise</td></tr>
<tr><td>5. “Data ready”, then a long calculation, then “result ready”</td><td><b>Synchronous</b>: P1 waits until P2 receives. <b>Asynchronous</b>: P1 continues at once. If the calculation of P2 is long, choose asynchronous: P1 can work in the meantime</td></tr>
<tr><td>6. P0 gives one data to P1, P2 and P3</td><td>A <b>broadcast</b>. Very large message: the network is overloaded and everybody waits. If P0 fails in the middle, some processes have the data and the others wait</td></tr>
<tr><td>7. Each process has a partial sum, and one must get the total</td><td>A <b>reduction</b> (reduce, with the sum). It is a <b>collective</b> communication</td></tr>
<tr><td>8. The weather, by regions: neighbours exchange their borders</td><td><b>Point-to-point</b> between neighbours. If a process is late, the others wait, or calculate with old values, and the simulation becomes wrong</td></tr>
<tr><td>9. A robot with 4 processors: sensors, image, decision, motors</td><td>Message passing fits, because each processor has its own task and its own memory. If a link is cut, the robot stops or loses data. Solution: a backup link, an acknowledgement for each message, and sending again</td></tr>
</tbody></table></div>`
    },
    {
      title: "TD 5: which machine for which work?",
      source: "TD 5, exercises 1 to 4, with the correction",
      html: `
<h4>Exercise 1. A cluster of 16 nodes, each with its memory</h4>
<p>Use <b>message passing</b> with MPI <small>(Message Passing Interface: the library that sends messages between processes)</small>: <code>MPI_Send</code> to the next node, <code>MPI_Recv</code> from the one before (or <code>MPI_Isend</code> and <code>MPI_Irecv</code>). Shared memory is impossible: each node has its own physical memory, and there is no common address space.</p>
<h4>Exercise 2. Eight threads, three phases: load, calculate, write</h4>
<p>MIMD <small>(Multiple Instruction, Multiple Data: each processor has its own program and its own data)</small> fits, because the threads can run different instructions: one thread loads, eight calculate, one writes. Between the phases, use a <b>barrier</b> (barrière): everybody waits there until the last one arrives. The second video shows it.</p>
<h4>Exercise 3. A hospital server on an SMP with 16 cores</h4>
<ul>
<li><b>Why MIMD and SMP?</b> <small>(SMP is Symmetric MultiProcessing: several equal processors share one memory.)</small> The requests are different and independent, so each core runs its own instructions. The shared memory gives a fast access to the data of the patients.</li>
<li><b>Problems</b>: two updates of the same file at the same time; a deadlock, if two threads take two locks in a different order; a thread that waits too long.</li>
<li><b>Tools</b>: a <b>mutex</b> for the critical part; a <b>read-write lock</b> (many readers, or one writer); a <b>semaphore</b> to limit the connections; always take the locks in the same order.</li>
</ul>
<h4>Exercise 4. Image recognition on a CPU and a GPU</h4>
<ul>
<li><b>Why not only SIMD?</b> The organisation, the decisions and the input/output are not the same instruction on many data.</li>
<li><b>The role of MIMD</b>: distribute the tasks, join the results, prepare the data for the GPU <small>(Graphics Processing Unit: the processor of the graphics card)</small>.</li>
<li><b>The main difficulty</b>: copying the data between CPU and GPU takes time, and they must wait for each other. Many small calls make it worse.</li>
</ul>`
    },
    {
      title: "TD 5: bus, ring, hypercube, UMA, NUMA",
      source: "TD 5, exercises 5 to 8, with the correction",
      html: `
<h4>Exercise 5. 32 processors, private memories, a hypercube</h4>
<ul>
<li>It is a <b>MIMD with distributed memory</b>. It is not an SMP: an SMP has one shared memory, with the same access time for all.</li>
<li>The interest of the hypercube: the longest path is only <b>log₂(N)</b>, here log₂(32) = <b>5</b> steps. It grows well, and the bandwidth between the nodes is high.</li>
<li>Disadvantages: programming with messages is more difficult, and the cables are expensive.</li>
</ul>
<h4>Exercise 6. A cluster: 2 × 16 cores per node, Ethernet 10 Gb, MPI</h4>
<ul>
<li>MIMD with distributed memory: each node has a private memory, and the nodes send messages.</li>
<li><b>Inside</b> a node: shared memory, very fast. <b>Between</b> the nodes: the network, much slower.</li>
<li>MPI gives send, receive, broadcast, reduce and barrier, to coordinate the work.</li>
<li>The latency depends on the type of network, on the topology, on the congestion and on the number of steps.</li>
</ul>
<h4>Exercise 7. Compare</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Question</th><th>A: 8 processors, shared memory, one bus</th><th>B: 64 processors, distributed memory, a ring</th></tr></thead><tbody>
<tr><td>Bottleneck?</td><td><b>Yes</b>: everybody wants the same bus</td><td>Less</td></tr>
<tr><td>Cache coherence?</td><td><b>Yes</b>: shared data in several caches</td><td>No shared memory</td></tr>
<tr><td>Latency of communication?</td><td>Low</td><td><b>High</b>: the message crosses many nodes</td></tr>
<tr><td>Can it grow?</td><td>Badly</td><td><b>Better</b>: each node brings its own memory</td></tr>
</tbody></table></div>
<h4>Exercise 8. Name the access</h4>
<p>System 1 (one memory for 4 processors) is <b>UMA</b> <small>(Uniform Memory Access)</small>. System 2 (each node has its memory, the access time varies) is <b>NUMA</b> <small>(Non-Uniform Memory Access)</small>. UMA is easier to program: the place of the data does not matter. NUMA can be faster: each processor reaches <b>its own</b> memory quickly. The price is the slow access to a distant memory. Good examples: databases, web servers, scientific calculation that is cut into parts.</p>`
    },
    {
      title: "The quiz of the teacher: UMA and NUMA",
      source: "TD 5, QCM. The sheet has no answers: these are ours, from chapter 6",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>Which one has a memory that all the processors share completely?</td><td>UMA</td></tr>
<tr><td>What must you manage well in NUMA?</td><td>The <b>locality</b> of the data</td></tr>
<tr><td>Why does the bus of UMA become a bottleneck?</td><td>All the processors use one bus to reach the memory</td></tr>
<tr><td>Which model do supercomputers and modern servers use?</td><td>NUMA</td></tr>
<tr><td>Why is the distant memory slower in NUMA?</td><td>The request crosses the network between the nodes</td></tr>
<tr><td>A major defect of UMA with many processors?</td><td>The bus cannot handle all the invalidations of the caches at the same time</td></tr>
<tr><td>The threads move often between the nodes of a NUMA machine. The result?</td><td>More latency, because of the distant accesses</td></tr>
<tr><td>The most common coherence protocol?</td><td>MESI <small>(Modified, Exclusive, Shared, Invalid)</small></td></tr>
<tr><td>What reduces the fight for the bus in UMA?</td><td>A hierarchy of buses</td></tr>
<tr><td>The main advantage of NUMA over UMA?</td><td>It grows better, because the memory is distributed</td></tr>
</tbody></table></div>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Performance</h3><table><tbody>
<tr><td>Amdahl</td><td>1 / (S + (1 − S) / N), maximum 1 / S</td></tr>
<tr><td>Speed-up</td><td>sequential time / parallel time</td></tr>
<tr><td>Efficiency</td><td>speed-up / N</td></tr>
<tr><td>Throughput</td><td>operations / time</td></tr>
<tr><td>10% sequential</td><td>N = 4: 3.08; N = 8: 4.71; never more than 10</td></tr></tbody></table></div>
<div><h3>Pipeline</h3><table><tbody>
<tr><td>Cycles</td><td>k + n − 1, against n × k</td></tr>
<tr><td>Full speed</td><td>from cycle k</td></tr>
<tr><td>In C cycles</td><td>n = C − (k − 1) instructions</td></tr>
<tr><td>Stall</td><td>one lost cycle, because of a hazard</td></tr></tbody></table></div>
<div><h3>Threads and messages</h3><ul>
<li>Same operation on many data = data parallelism. Different tasks = control parallelism.</li>
<li>Wrong balance = race: use a mutex. Threads that wait for each other = deadlock.</li>
<li>Phases one after the other: a barrier. Partial sums to one process: a reduction.</li>
<li>Long calculation at the other side: asynchronous messages.</li></ul></div>
<div><h3>Machines</h3><ul>
<li>Bus: bottleneck and cache coherence. Ring: latency, but it grows better.</li>
<li>Hypercube: at most log₂(N) steps, expensive cables.</li>
<li>UMA: easy to program. NUMA: fast near, slow far; keep the data local.</li>
<li>MISD: compare the results, survive a failure; slow for large volumes.</li></ul></div>`,

  quiz: [
    { q: "25% of a program is sequential. What is the speed-up with 3 processors?", points: 1,
      options: ["3", "2", "4", "1.33"], answer: [1],
      why: "a = 1 / (0.25 + 0.75 / 3) = 1 / (0.25 + 0.25) = 2." },
    { q: "5% of a program is sequential. What is the best speed-up, even with an infinite number of processors?", points: 1,
      options: ["5", "20", "95", "There is no limit"], answer: [1],
      why: "The maximum is 1 / S = 1 / 0.05 = 20." },
    { q: "A program takes 60 s alone and 20 s on 4 processors. What is the efficiency?", points: 1,
      options: ["3", "0.75", "0.33", "1.33"], answer: [1],
      why: "Speed-up = 60 / 20 = 3. Efficiency = 3 / 4 = 0.75: each processor gives 75% of what it can. The value 3 is the speed-up." },
    { q: "A pipeline has 4 stages. How many cycles are needed for 6 instructions, without any stall?", points: 1,
      options: ["24", "9", "10", "6"], answer: [1],
      why: "k + n − 1 = 4 + 6 − 1 = 9. Without pipeline it is 4 × 6 = 24." },
    { q: "In a pipeline with 5 stages, from which cycle are all the stages busy?", points: 1,
      options: ["Cycle 1", "Cycle 4", "Cycle 5", "Cycle 10"], answer: [2],
      why: "The first instruction reaches the last stage at cycle 5. Before that, some stages are still empty." },
    { q: "Which case is control parallelism?", points: 1,
      options: ["One task shows the temperatures while another one saves them in a file", "The value 2 is added to all the elements of an array", "The same filter is applied to each pixel of an image", "The popularity score is calculated for each post"], answer: [0],
      why: "Two different tasks run at the same time. The three others apply the same operation to many data." },
    { q: "Two threads each hold a lock and wait for the lock of the other one. What is it?", points: 1,
      options: ["A race condition: the result can be wrong", "A deadlock: nothing moves any more", "A stall: one cycle is lost", "A barrier: they wait for the last one"], answer: [1],
      why: "Each one holds what the other needs, so neither can continue. In a race condition the program goes on, but the result can be wrong." },
    { q: "Each process has a partial sum. Which operation gives the total to one process?", points: 1,
      options: ["Broadcast", "Scatter", "Reduce", "Barrier"], answer: [2],
      why: "A reduction combines the values of all the processes into one, for example with a sum. It is a collective communication." },
    { q: "With 10% sequential, the speed-up is 3.08 with 4 processors and 4.71 with 8. Why is it not twice as large?", points: 2,
      options: ["The sequential part takes the same time, whatever the number of processors", "Eight processors are slower than four, because they share one clock", "The program has too few operations for the formula", "The efficiency must stay equal to 1"], answer: [0],
      why: "Only the parallel part becomes shorter. The 10% stay, so the speed-up can never pass 10, and each new processor helps less." },
    { q: "A pipeline has 6 stages. How many instructions can it finish in 18 cycles, without a stall?", points: 2,
      options: ["3", "13", "18", "12"], answer: [1],
      why: "k + n − 1 = 18, so n = 18 − 5 = 13. Without pipeline, 18 cycles are enough for only 3 instructions." },
    { q: "An account has 1000 €. One thread adds 100, another one removes 50, without synchronisation. What can happen, and what is the solution?", points: 2,
      options: ["The balance can be 950 in place of 1050; protect the account with a mutex", "The balance is always 1050; no solution is needed", "The two threads block each other; remove one lock", "The balance is always 1100; give the second thread a higher priority"], answer: [0],
      why: "Both threads can read 1000. The last one to write wins, and one operation is lost. A mutex lets only one thread read, calculate and write at a time." },
    { q: "Eight threads calculate, and one of them must then write the results. What do you put between the two phases?", points: 2,
      options: ["A mutex around the calculation", "A barrier, where everybody waits for the last one", "A broadcast of the results to all the threads", "Nothing: the threads finish at the same time"], answer: [1],
      why: "The writing can only start when the last calculation is finished. A mutex around the calculation would make the threads work one after the other." },
    { q: "A: 8 processors on one bus with shared memory. B: 64 processors on a ring with distributed memory. Which sentences are correct?", points: 2,
      options: ["A has the bottleneck: everybody uses the same bus", "A has the problem of cache coherence", "B has more latency between distant nodes, but it grows better", "B is easier to program, because the memory is shared"], answer: [0, 1, 2],
      why: "In B the memory is distributed, so the program must send messages, which is more difficult." },
    { q: "Why is a MISD architecture interesting in a plane?", points: 2,
      options: ["The results of the processors can be compared", "If one processor fails, the others can still give a decision", "The redundancy makes the system reliable", "It treats very large volumes of data faster than SIMD"], answer: [0, 1, 2],
      why: "MISD brings reliability. It has no data parallelism, so for large volumes it is the wrong choice." }
  ]
});
