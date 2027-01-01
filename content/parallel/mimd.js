RS.chapter("parallel", "mimd", {
  lead: "The architecture that runs the modern world. Independent processors, each on its own instructions and data. Shared vs distributed memory, SMP (equal processors with one memory) and clusters, bus vs network topologies, and the UMA / NUMA memory models (the same access time for all, or not).",

  youtube: "",

  course: [
    {
      title: "What MIMD is",
      source: "Course, Chapter 6, pp. 2–4",
      html: `
<p><b>MIMD (Multiple Instruction, Multiple Data)</b> is a parallel model where several processors (or cores) <b>simultaneously execute different instructions on different data</b>. It is the <b>most common architecture</b> in modern computers. Each processor has its own control unit and its own local (or shared) memory, and runs a distinct instruction stream. The idea: combine many small, cheap, high-performance processors into one powerful machine.</p>
<p>Its parts: several <b>processing units</b> (each with its own instruction stream and data), an independent <b>control unit</b> per processor, <b>memory</b> (shared or distributed), and an <b>interconnection network</b> (a common bus, or a ring, mesh, hypercube…). Examples: multicore servers and workstations, clusters, modern supercomputers (Cray, IBM Blue Gene), and distributed systems. Processors run <b>asynchronously</b>, each following its own program.</p>`
    },
    {
      title: "Classifying MIMD by memory: shared vs distributed",
      source: "Course, Chapter 6, pp. 6–7, 10",
      html: `
<p>MIMD machines are classified first by <b>how memory is organised</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Shared memory</th><th>Distributed memory</th></tr></thead><tbody>
<tr><td><b>Principle</b></td><td>All processors access one common memory</td><td>Each processor has its own local memory; no direct access to others</td></tr>
<tr><td><b>Communication</b></td><td>Through the shared memory; sync with <b>semaphores, locks, barriers</b></td><td>By <b>message passing</b> (send/receive)</td></tr>
<tr><td><b>Advantages</b></td><td>Global address space (easy to program), fast data sharing</td><td>Scalable (just add nodes), no memory-access conflicts, good for HPC <small>(High-Performance Computing: very large calculations on very fast machines)</small></td></tr>
<tr><td><b>Disadvantages</b></td><td>Poor scalability (each new CPU adds memory traffic); <b>cache coherence</b> problem</td><td>Slower communication (network), harder to program, risk of inconsistency</td></tr>
</tbody></table></div>
<p>The first video contrasts the two. A hybrid memory (shared + distributed) is also possible, and is the modern trend.</p>
<p>Examples of the course (Chapter 3, p. 7). Shared memory: servers with Intel Xeon or AMD EPYC, SGI <small>(Silicon Graphics)</small> Origin 2000, IBM Power Systems. Distributed memory: Linux clusters with MPI <small>(Message Passing Interface: the library that sends messages between processes)</small>, IBM Blue Gene, Cray XT5.</p>
<p><b>“Hybrid” has two meanings</b> (Chapter 3, p. 8):</p>
<ul>
<li><b>Hardware</b>: different processors in one machine, for example CPU + GPU, or FPGA and AI coprocessors. <small><b>GPU</b> is Graphics Processing Unit, the processor of a graphics card. <b>FPGA</b> is Field-Programmable Gate Array, a chip whose circuits can be programmed.</small> The supercomputer <b>Frontier</b> combines CPUs and GPUs of AMD.</li>
<li><b>Programming</b>: in a cluster, each node uses <b>OpenMP</b> on its shared memory, and the nodes talk to each other with <b>MPI</b>.</li>
</ul>`
    },
    {
      title: "SMP and clusters",
      source: "Course, Chapter 6, pp. 8–9, 12–15",
      html: `
<p><b>SMP (Symmetric MultiProcessing)</b> is the classic shared-memory MIMD: several <b>identical</b> processors share the <b>same main memory and the same OS</b>, with equal (symmetric) access to memory and devices. Examples: multiprocessor servers (Dell PowerEdge, HP ProLiant), modern multicore chips (Core i7, Ryzen), workstations. Simple to program and great for multithreaded code, but limited in scalability and needing careful cache coherence.</p>
<p>A <b>cluster</b> is the classic distributed-memory MIMD: several <b>autonomous machines (nodes)</b> linked by a fast network, cooperating on one parallel job. The work is split into sub-tasks, each node computes a part, nodes exchange data by message passing, and partial results are combined. Components: a <b>master node</b> (coordinates and collects), <b>compute nodes</b> (CPU/GPU), an interconnect (Ethernet, <b>InfiniBand</b>), shared storage, OS + middleware, and parallel tools (<b>PVM, MPI</b><small>; PVM is Parallel Virtual Machine</small>). Clusters give high power at modest cost, scale easily, and stay up if a node fails. Examples: <b>Beowulf</b> clusters, MPI clusters, Hadoop/Spark (Big Data).</p>`
    },
    {
      title: "Classifying MIMD by connectivity",
      source: "Course, Chapter 6, pp. 16–22",
      html: `
<p>The second classification is by <b>how the processors are connected</b>.</p>
<p><b>Single bus:</b> the simplest, N processors (each with its own cache) share one data bus to a common memory. A processor reserving the bus makes the others wait, so the bus becomes a <b>bottleneck</b>, limiting it to a <b>few processors (≤ 8)</b>; the caches ease the traffic but then need a coherence mechanism.</p>
<p><b>Network:</b> each processor has local memory and they connect through a <b>topology</b>. The interconnection network is decisive for performance and cost. Links can be <b>static</b> (fixed) or <b>dynamic</b> (reconfigurable), and <b>direct</b> (node-to-neighbours) or <b>indirect</b>. Common topologies:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Topology</th><th>Idea</th></tr></thead><tbody>
<tr><td><b>Fully connected</b></td><td>Every node linked to every other: fastest delivery and simple routing, but very costly in links</td></tr>
<tr><td><b>Mesh</b></td><td>Each node linked to one or more neighbours: redundant, reliable, fault-tolerant</td></tr>
<tr><td><b>Hypercube</b> (Q<sub>n</sub>)</td><td>2<sup>n</sup> nodes, each connected to n others: high connectivity, short communication paths, very scalable</td></tr>
</tbody></table></div>`
    },
    {
      title: "Memory access: UMA and NUMA",
      source: "Course, Chapter 6 (suite), pp. 1–6, 11",
      html: `
<p>Shared-memory MIMD comes in two access models. The second video compares them.</p>
<p><b>UMA (Uniform Memory Access):</b> all processors have the <b>same access time</b> to one central shared memory, no processor is favoured (symmetric). Via a bus or network. Good: simple shared-memory programming, predictable timing, easy cache coherence. Bad: the bus is a bottleneck and scalability is <b>limited (beyond 8–16 processors performance drops)</b>. Used in multiprocessor PCs, small stations, simple SMP.</p>
<p><b>NUMA (Non-Uniform Memory Access):</b> the RAM is split into <b>local memories</b>, each attached to a group of processors forming a <b>NUMA node</b>. A processor reads its <b>local</b> memory fast and a <b>remote</b> node's memory more slowly, so the access time is <b>not uniform</b>. Good: <b>very scalable</b> (dozens–hundreds of processors), less bus saturation, high performance if data stays local. Bad: harder to program, remote access is slow, and performance degrades if data is badly placed, so <b>data locality</b> matters.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Criterion</th><th>UMA</th><th>NUMA</th></tr></thead><tbody>
<tr><td>Memory</td><td>Single shared block</td><td>Distributed, per node</td></tr>
<tr><td>Access time</td><td>Identical for all</td><td>Varies with location</td></tr>
<tr><td>Scalability</td><td>Low to medium</td><td>High</td></tr>
<tr><td>Local/remote</td><td>No distinction</td><td>Local fast, remote slow</td></tr>
<tr><td>Complexity</td><td>Simple</td><td>Complex (data locality)</td></tr>
</tbody></table></div>
<div class="extra"><p><b>Why MIMD dominates.</b> Modern CPUs are multicore, each core a distinct instruction stream (the very definition of MIMD); smartphones have 8–10 cores; and datacenters (Google, Amazon, Meta) run clusters of thousands of servers, each on its own data, which is distributed MIMD. It fits multicore, distributed systems and the cloud exactly.</p></div>`
    },
    {
      title: "Why parallel programming is difficult",
      source: "Course, Chapter 6, pp. 23–24",
      html: `
<p>MIMD can use the two models: <b>multithreading</b> with a shared memory, <b>message passing</b> with a distributed memory. In both cases the programmer must:</p>
<ul>
<li>find the parts that can run in parallel, without breaking the logic (not every problem can be divided);</li>
<li>study the dependencies, and manage synchronisation, communication and shared memory;</li>
<li><b>share the work fairly</b>, so that no processor waits for the others;</li>
<li>adapt the program to each machine: a program made for SMP is not always good on a GPU or a cluster (portability).</li>
</ul>`
    },
    {
      title: "Practice: the driving assistant",
      source: "Test of TD, exercise 2, with its correction",
      html: `
<p>A car treats four sources at the same time: camera, radar, LiDAR <small>(Light Detection and Ranging: it measures distances with a laser)</small> and GPS.</p>
<ol>
<li><b>Why is parallelism necessary?</b> To react in time. One treatment after the other would be too slow.</li>
<li><b>Data or control parallelism?</b> Control: each task is different (recognise images, calculate distances, analyse space, find the position).</li>
<li><b>Which architecture?</b> MIMD: different instructions on different data, at the same time.</li>
<li><b>What if one treatment is late?</b> An obstacle is seen too late, the sensors no longer describe the same moment, and the car takes a bad decision.</li>
</ol>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>MIMD</h3><table><tbody>
<tr><td>Meaning</td><td>multiple instruction, multiple data</td></tr>
<tr><td>Idea</td><td>independent processors, own instructions & data, asynchronous</td></tr>
<tr><td>Status</td><td>the most common modern architecture</td></tr>
<tr><td>Network</td><td>bus, ring, mesh, hypercube</td></tr></tbody></table></div>
<div><h3>By memory</h3><table><tbody>
<tr><td>Shared</td><td>common memory; locks/semaphores; easy but scales poorly + coherence</td></tr>
<tr><td>SMP</td><td>identical CPUs, one memory + one OS, symmetric</td></tr>
<tr><td>Distributed</td><td>local memory each; message passing; scalable</td></tr>
<tr><td>Cluster</td><td>autonomous nodes + fast network; master + compute nodes; MPI/PVM</td></tr></tbody></table></div>
<div><h3>By connectivity</h3><ul>
<li>Single bus: simple/cheap, but a bottleneck (≤ 8 processors).</li>
<li>Network topologies: fully connected (fast, costly), mesh (fault-tolerant), hypercube (2ⁿ nodes, scalable).</li></ul></div>
<div><h3>UMA vs NUMA</h3><ul>
<li>UMA: one memory, same access time; simple; scales to ~8–16.</li>
<li>NUMA: memory per node; local fast, remote slow; scales to hundreds; needs data locality.</li>
<li>MIMD dominates: multicore CPUs, smartphones, cloud clusters.</li></ul></div>`,

  quiz: [
    { q: "What is a MIMD machine?", points: 1,
      options: ["Several processors, all with the same instruction, in the same cycle", "Several processors, each with its own instructions and data, asynchronous", "One processor with several memories, which reads them one after the other", "One control unit with several computing units, which work in step"], answer: [1],
      why: "MIMD has independent processors, each with its own control unit, running its own instruction stream on its own data; it is the most common modern architecture." },
    { q: "By memory organisation, what are the two kinds of MIMD?", points: 1,
      options: ["Static memory and dynamic memory", "Shared memory and distributed memory", "Read-only memory and flash memory", "Cache memory and virtual memory"], answer: [1],
      why: "MIMD machines use either shared memory (one common memory) or distributed memory (private per processor, message passing)." },
    { q: "How do processors synchronise in a shared-memory MIMD?", points: 1,
      options: ["With messages, tags and ranks", "With semaphores, locks and barriers", "With routers, switches and links", "With tags, lines and state bits"], answer: [1],
      why: "Because they share memory, they coordinate access with synchronisation primitives like semaphores, locks and barriers." },
    { q: "What is SMP (Symmetric MultiProcessing)?", points: 1,
      options: ["Different processors that each have their own memory and their own OS", "Identical processors that share one memory and one OS, with equal access", "Several computers in a network that exchange messages for one program", "One master processor that gives the work to slower helper processors"], answer: [1],
      why: "SMP is shared-memory MIMD: identical CPUs with symmetric (equal) access to one shared memory and a single OS." },
    { q: "What is a cluster?", points: 1,
      options: ["Several cores in one chip, which work together with a shared cache", "Autonomous machines on a fast network, which work together with messages", "Several processors on one bus, which work together with one memory", "Several caches around one core, which work together with state bits"], answer: [1],
      why: "A cluster is distributed-memory MIMD: independent nodes connected by a fast network (Ethernet/InfiniBand), coordinated by a master node, using MPI/PVM." },
    { q: "What does UMA mean?", points: 1,
      options: ["Unique Memory Address: one address that only one processor can read", "Uniform Memory Access: the same time to the memory for all the processors", "Unlimited Memory Access: no limit on the number of the processors", "Unshared Memory Area: one private memory for each of the processors"], answer: [1],
      why: "In UMA every processor has identical access time to the one shared central memory, symmetric but limited in scalability." },
    { q: "What does NUMA mean?", points: 1,
      options: ["Non-Unique Memory Address: the same address exists on several of the nodes", "Non-Uniform Memory Access: the local memory is fast, the remote one is slow", "New Unified Memory Access: one central memory, at the same distance for all", "No User Memory Access: only the system can read the memory of a node"], answer: [1],
      why: "In NUMA each node has its own local memory; a processor reaches local memory quickly and remote memory slowly, so access time is non-uniform." },
    { q: "In a single-bus MIMD, why is the number of processors limited?", points: 1,
      options: ["The bus only accepts processors of the same brand and speed", "The bus becomes a bottleneck when many processors want the memory", "The bus gives each processor its own memory, which is too expensive", "The bus sends messages to other machines, which answer too slowly"], answer: [1],
      why: "All processors contend for the one bus; saturation limits a single-bus design to only a handful of processors." },
    { q: "Which are examples of MIMD systems?", points: 2,
      options: ["Multicore servers and workstations", "Clusters for scientific computing", "Modern supercomputers and distributed systems", "A single-core 1990s PC"], answer: [0, 1, 2],
      why: "Multicore machines, clusters, supercomputers and distributed systems are all MIMD; a lone single-core CPU is SISD." },
    { q: "Which are MIMD network topologies?", points: 2,
      options: ["Fully connected (every node to every other)", "Mesh (each node to one or more neighbours)", "Hypercube (2ⁿ nodes, each connected to n others)", "Shared cache (several cores read the same lines)"], answer: [0, 1, 2],
      why: "Fully connected, mesh and hypercube are interconnection topologies. A shared cache is a memory inside one processor, not a network." },
    { q: "What is a disadvantage of shared-memory MIMD?", points: 2,
      options: ["Slow messages (each exchange crosses the network) and no common variables", "Poor scalability (each added CPU increases memory traffic) and the cache-coherence problem", "No synchronisation (each CPU works alone) and no way to share a result", "Only one thread (each CPU waits for the others) and no use of the caches"], answer: [1],
      why: "Shared memory is easy to program but adding processors congests the memory and forces careful cache-coherence management." },
    { q: "What is the key limit of a single-bus MIMD, and its advantage?", points: 2,
      options: ["Simple and cheap, and it grows without limit to thousands of nodes", "Simple and cheap, but the bus limits it to a few processors (≤ 8)", "Complex and expensive, but the bus accepts all the processors you add", "Complex and expensive, and its processors cannot share any data"], answer: [1],
      why: "A single bus is cheap and simple to design, but contention for it limits the processor count sharply." },
    { q: "What is NUMA's main advantage and its catch?", points: 2,
      options: ["It is very simple, but it accepts only eight processors: keep it small", "It scales well, but remote access is slow: keep the data close", "It has the same time everywhere, but one bus: keep the caches large", "It needs no memory at all, but many messages: keep them short"], answer: [1],
      why: "NUMA scales to many processors by giving each node local memory, but performance suffers unless data is kept close to the processor using it." },
    { q: "Why does MIMD dominate modern computing?", points: 2,
      options: ["Processors have one core again and the cloud uses one computer: both are MIMD", "Processors have several cores and the cloud uses clusters: both are MIMD", "Processors have no cache now, and MIMD is the only class without coherence", "Processors are all vectorial now, and MIMD is another name for vectors"], answer: [1],
      why: "Multicore chips, smartphones and cloud datacenter clusters all run independent instruction streams on independent data, exactly the MIMD model." }
  ]
});
