RS.chapter("parallel", "misd", {
  lead: "The class that barely exists, and the model that powers clusters. MISD runs many instructions on one data stream (and is mostly theoretical); message passing lets separate-memory processes cooperate by sending messages.",

  youtube: "",

  course: [
    {
      title: "What MISD is",
      source: "Course, Chapter 5, pp. 2–4",
      html: `
<p><b>MISD (Multiple Instruction, Single Data)</b> is a pipelined class in which a <b>single data stream is processed by several instructions at once</b>. The same datum circulates through several compute units, each doing a <b>different</b> treatment on it. Its parts:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>Role</th></tr></thead><tbody>
<tr><td><b>Data memory</b></td><td>Holds the single data stream and feeds the <b>same data</b> to all units</td></tr>
<tr><td><b>Instruction memory</b></td><td>Each processor has its <b>own</b>, so each runs a different instruction</td></tr>
<tr><td><b>Processing units</b></td><td>Several processors, each applying a different instruction to the same datum (e.g. P1 adds, P2 squares, P3 takes the root)</td></tr>
<tr><td><b>Control units</b></td><td>Each processor has its <b>own</b> control unit (unlike SIMD, which has one<small>; Single Instruction, Multiple Data</small>)</td></tr>
<tr><td><b>Common data bus</b></td><td>Distributes the same data to every unit</td></tr>
</tbody></table></div>
<p>The first video shows one datum fanning out to processors that each do something different.</p>`
    },
    {
      title: "Why MISD is (almost) never built",
      source: "Course, Chapter 5, pp. 6, 18–19",
      html: `
<p>Some authors say MISD was never commercialised; others treat the <b>pipeline</b> as an MISD scheme. Either way MISD stays a <b>theoretical model</b>, with essentially no machine built on it. The reasons:</p>
<ul>
<li><b>No real need</b>: it is rare to want several different treatments on the <b>same</b> data at the same moment. Real systems want either <b>SIMD</b> (one op, many data) or <b>MIMD</b> (independent programs<small>: Multiple Instruction, Multiple Data</small>).</li>
<li><b>Design complexity</b>: very hard to synchronise, each processor runs a different program yet all must receive the same data at once, and processors often just wait for the common datum.</li>
<li><b>No real performance gain</b>: it does not parallelise tasks efficiently, so it gives no acceleration worth building.</li>
</ul>
<p>It is <b>rarely used commercially, but appears in specialised systems</b>: critical real-time embedded systems (aircraft, rockets, power plants) and <b>fault-tolerant</b> designs, where the same data is deliberately processed several ways.</p>`
    },
    {
      title: "The programming model: message passing",
      source: "Course, Chapter 5, pp. 6–8",
      html: `
<p><b>Message passing (passage de messages)</b> is the communication model for <b>distributed-memory</b> parallel systems: processes exchange information by <b>sending messages</b> rather than sharing memory.</p>
<p><b>Principle:</b> each process has its own <b>private local memory</b>; no variable is shared directly, and all communication is through <b>send</b> and <b>receive</b>. Memory is <b>distributed</b> when it is split across nodes, each portion reachable only by certain processors, with a network linking the nodes and all exchange made explicit.</p>
<p>A message carries not just the data but the <b>sender's ID, the data type, its length, and the receiver's ID</b>:</p>
<pre><code>send   (destination address, variable name, type, size);
receive(sender address,      type, variable name, size);</code></pre>
<p>An efficient parallelisation <b>minimises communication relative to computation</b>. The second video shows a send/receive.</p>`
    },
    {
      title: "Modes and MPI operations",
      source: "Course, Chapter 5, pp. 9–14",
      html: `
<p>Two communication modes: <b>blocking (synchronous)</b> and <b>non-blocking (asynchronous)</b>. A <b>blocking</b> send waits for the receiver to receive before continuing; a <b>non-blocking</b> send sends and carries on.</p>
<p>With <b>MPI (Message Passing Interface)</b>:</p>
<ul>
<li><b>Point-to-point</b>: <code>MPI_SEND</code> and <code>MPI_RECV</code> (blocking) between two processes. The message <b>envelope</b> = sender rank, receiver rank, <b>tag</b>, communicator.</li>
<li><b>Collective</b> (many processes at once):
<div class="scroll"><table class="stack"><thead><tr><th>Operation</th><th>Does</th></tr></thead><tbody>
<tr><td><b>Broadcast</b> (MPI_BCAST)</td><td>Send one value from one process to all</td></tr>
<tr><td><b>Gather</b> (MPI_GATHER)</td><td>Collect pieces from all processes into one</td></tr>
<tr><td><b>Scatter</b> (MPI_SCATTER)</td><td>Split an array and send a piece to each (the inverse of gather)</td></tr>
<tr><td><b>Reduce</b> (MPI_REDUCE)</td><td>Combine values from all with an operation (+, etc.) and send the result to a root process</td></tr>
</tbody></table></div></li>
</ul>
<div class="extra"><p><b>Domain decomposition</b> is a very common MPI pattern: the global problem (e.g. a mesh) is split into N subdomains, numbered 0…N−1, one process per subdomain on one core. Each process holds its subdomain in local memory, runs the same code, and <b>exchanges data with its neighbours at the subdomain interfaces</b>.</p></div>`
    },
    {
      title: "Multithreading vs message passing",
      source: "Course, Chapter 5, pp. 20–21",
      html: `
<p>The two parallel programming models compared:</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Multithreading</th><th>Message passing</th></tr></thead><tbody>
<tr><td><b>Principle</b></td><td>Several threads share one memory inside one process</td><td>Several independent processes exchange messages</td></tr>
<tr><td><b>Data sharing</b></td><td>Shared memory (same global variables)</td><td>No sharing: data sent as messages (copied)</td></tr>
<tr><td><b>Communication</b></td><td>Implicit (via common memory)</td><td>Explicit (send/receive)</td></tr>
<tr><td><b>Risks</b></td><td>High: races, deadlock, memory incoherence</td><td>Fewer conflicts (no shared memory)</td></tr>
<tr><td><b>Memory</b></td><td>One shared space</td><td>Each process its own</td></tr>
<tr><td><b>Performance</b></td><td>Faster on one machine (no copying)</td><td>Can be slower (copies over the network)</td></tr>
<tr><td><b>Used for</b></td><td>One machine, multicore</td><td>Many machines: distributed systems, clusters</td></tr>
</tbody></table></div>
<p><b>Message passing advantages:</b> no memory-access conflicts, easy to deploy on networked machines, good portability. <b>Disadvantages:</b> managing communication/synchronisation is complex, and performance depends on the network (latency, bandwidth).</p>`
    },
    {
      title: "Exam exercise: the nuclear plant",
      source: "Exam of 11 January 2026, exercise 1; test of TD, exercise 1",
      html: `
<p>The temperature of a reactor is sent at the same time to three independent processors. The first compares it with a mathematical model, the second checks the statistics, the third filters it to find an anomaly. The system accepts a conclusion when <b>at least two processors agree</b>.</p>
<ol>
<li><b>Which architecture?</b> MISD: one single data (the temperature) and three different treatments.</li>
<li><b>Why is it useful in a critical system?</b> One wrong result is found by the <b>vote</b> of the two others (tolerance to faults, tolérance aux fautes). The system continues if one processor stops (tolerance to failures, tolérance aux pannes). And the three results arrive together, so the decision is fast (real time).</li>
<li><b>What if each processor received different data?</b> It becomes <b>MIMD</b>: faster, but less safe, because nobody checks the same data any more.</li>
<li><b>Which two kinds of memory access does MIMD have?</b> UMA <small>(Uniform Memory Access)</small>, the same time for everybody (example: SMP<small>, Symmetric MultiProcessing</small>), and NUMA <small>(Non-Uniform Memory Access)</small>, fast near and slower far (example in the correction: clusters).</li>
</ol>
<p><b>Useful words from the test.</b> <b>Redundancy</b> (redondance): several units do or check the same work. MISD shows its value in planes, satellites, nuclear plants and medical machines, where safety counts more than price. It was not sold as an ordinary computer because it is expensive, complex, difficult to program, and few applications need it.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>MISD</h3><table><tbody>
<tr><td>Meaning</td><td>multiple instruction, single data</td></tr>
<tr><td>Idea</td><td>same datum, each processor a different instruction</td></tr>
<tr><td>Control units</td><td>one per processor (unlike SIMD)</td></tr>
<tr><td>Reality</td><td>theoretical; pipeline is its closest fit; rare, used in fault-tolerant/real-time systems</td></tr></tbody></table></div>
<div><h3>Message passing</h3><table><tbody>
<tr><td>For</td><td>distributed memory (private per process)</td></tr>
<tr><td>How</td><td>explicit send / receive only</td></tr>
<tr><td>Message</td><td>data + sender ID, type, length, receiver ID</td></tr>
<tr><td>Modes</td><td>blocking (waits) / non-blocking (continues)</td></tr></tbody></table></div>
<div><h3>MPI</h3><ul>
<li>Point-to-point: MPI_SEND / MPI_RECV; envelope = sender rank, receiver rank, tag, communicator.</li>
<li>Collective: broadcast, gather, scatter, reduce.</li>
<li>Domain decomposition: a subdomain per process, exchanges at interfaces.</li></ul></div>
<div><h3>Two models</h3><ul>
<li>Multithreading: shared memory, implicit, one machine; fast but race/deadlock risk.</li>
<li>Message passing: separate memory, explicit, clusters; fewer conflicts, portable, but network-bound.</li></ul></div>`,

  quiz: [
    { q: "What does MISD mean?", points: 1,
      options: ["Multiple Input, Several Devices: several files for several machines", "Multiple Instruction, Single Data: several instructions on the same data", "Main Instruction, Simple Data: one instruction on one small value", "Mixed Instructions, Separate Data: each core with its own data"], answer: [1],
      why: "In MISD one data stream passes through several processors, each applying a different instruction to it." },
    { q: "How do the control units of MISD differ from SIMD?", points: 1,
      options: ["In MISD there is one control unit for all (SIMD has one per processor)", "In MISD each processor has its own control unit (SIMD has a single one)", "In MISD there is no control unit at all (SIMD has one or two of them)", "In MISD the control unit is outside the machine (SIMD has it inside)"], answer: [1],
      why: "MISD gives each processor its own control unit so each can run a different instruction, unlike SIMD's single broadcasting control unit." },
    { q: "Why was MISD essentially never commercialised?", points: 1,
      options: ["The price is too low, the machine is too small, and nobody can earn money with it", "The need is rare, the synchronisation is hard, and there is no real gain of speed", "The speed is too high, the memory cannot follow, and the results are lost", "The idea is too recent, the first prototype exists, and the sale starts next year"], answer: [1],
      why: "MISD matches few real needs, is complex to synchronise and yields no worthwhile acceleration, so it stays theoretical." },
    { q: "Which Flynn class is often said to match the pipeline?", points: 1,
      options: ["SISD", "SIMD", "MISD", "MIMD"], answer: [2],
      why: "A pipeline passes one data stream through stages doing different things, which several authors describe as an MISD scheme." },
    { q: "What is the principle of message passing?", points: 1,
      options: ["All the processes read and write one common global memory", "Each process has its own memory, and they only exchange messages", "Each process works alone, and nothing is exchanged until the end", "All the processes run on one core, and they share its cache"], answer: [1],
      why: "Message passing targets distributed memory: nothing is shared, so processes exchange data explicitly via send/receive." },
    { q: "What is distributed memory?", points: 1,
      options: ["One single memory for all the processors, at the same distance from each one", "Memory split across nodes, each portion reachable only by certain processors, linked by a network", "A small and fast memory inside each core, which copies a part of the RAM", "A memory on the disk, which is used when the RAM of a computer is full"], answer: [1],
      why: "In distributed memory each node owns a portion; processors reach other nodes' data only by explicit message passing over the network." },
    { q: "What are the two message-passing primitives?", points: 1,
      options: ["read and write", "send and receive", "lock and unlock", "open and close"], answer: [1],
      why: "Communication is done with a send primitive (from the source) and a receive primitive (at the target)." },
    { q: "What is the difference between a blocking and a non-blocking send?", points: 1,
      options: ["Blocking: continues at once. Non-blocking: waits until the message is received", "Blocking: waits until the message is received. Non-blocking: continues at once", "Blocking: sends to all the processes. Non-blocking: sends to only one process", "Blocking: stops the other processes. Non-blocking: starts them once more"], answer: [1],
      why: "Blocking (synchronous) send pauses the sender until reception; non-blocking (asynchronous) lets it continue immediately." },
    { q: "Which are MPI collective operations?", points: 2,
      options: ["Broadcast (one to all)", "Gather (collect pieces) and Scatter (split and distribute)", "Reduce (combine with an operation to a root)", "Send (one process to one other process)"], answer: [0, 1, 2],
      why: "Broadcast, gather, scatter and reduce are collective operations. Send and receive are point-to-point: only two processes take part." },
    { q: "Which are advantages of message passing?", points: 2,
      options: ["No memory-access conflicts (nothing is shared)", "Easy to deploy on networked / distributed machines", "Good portability across systems", "It never depends on the network"], answer: [0, 1, 2],
      why: "Because memory is private, there are no shared-memory conflicts, and the model ports well to clusters, but performance does depend on the network." },
    { q: "What does MPI_REDUCE do?", points: 2,
      options: ["Cuts a table into equal parts and gives one part to each of the processes", "Combines the values of all the processes (e.g. sum) and gives the result to one", "Sends one value from the root process to all the other ones, without a change", "Collects the parts of a table from all the processes and puts them in order"], answer: [1],
      why: "Reduce aggregates each process's local value using an operation such as MPI_SUM and delivers the single result to the root." },
    { q: "How do multithreading and message passing differ?", points: 2,
      options: ["Threads connect separate memories; messages share the memory of one machine", "Threads share the memory of one machine; messages connect separate memories", "Threads need a network; messages only work inside one single process", "Threads have a private memory; messages use global variables and locks"], answer: [1],
      why: "Multithreading = shared memory, one machine, implicit communication; message passing = private memories, explicit messages, distributed machines." },
    { q: "Three processors apply three different methods to the same temperature, then vote. Which class is it, and what is the interest?", points: 2,
      options: ["SIMD: one instruction treats the three results faster", "MISD: a wrong result is corrected by the two others", "MIMD: each processor works on its own temperature", "SISD: the three methods run one after the other"], answer: [1],
      why: "One single data and several instructions: MISD. The vote makes the system tolerant to faults, which is essential in a nuclear plant. This is exercise 1 of the exam of January 2026." },
    { q: "What is domain decomposition in MPI?", points: 2,
      options: ["Copying the problem to each process; the first one that finishes gives the result", "Cutting the problem into parts, one per process; neighbours exchange their borders", "Keeping the problem in one memory; the processes read it one after the other", "Removing the parts that are not needed; one process calculates the rest alone"], answer: [1],
      why: "Each process owns a subdomain in its local memory, runs the same code, and swaps boundary data with neighbouring subdomains via messages." }
  ]
});
