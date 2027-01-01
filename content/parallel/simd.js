RS.chapter("parallel", "simd", {
  lead: "The data-parallel machine. One control unit sends one instruction to many processing units, each working on a different datum. Plus multithreading, the shared-memory programming model, and vector processors.",

  youtube: "",

  course: [
    {
      title: "What SIMD is",
      source: "Course, Chapter 4, pp. 2–3",
      html: `
<p><b>SIMD (Single Instruction, Multiple Data)</b> is a class of architecture that lets a single CPU instruction process several data at once. Instead of running the same operation once per element, SIMD performs it on a whole <b>vector (array) of data in one step</b>.</p>
<p>Its hardware has three parts:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>Role</th></tr></thead><tbody>
<tr><td><b>Control unit</b> (UC<small>, unité de contrôle</small>)</td><td>The "brain": it decodes <b>one</b> instruction and sends it <b>simultaneously to all</b> the processing units, so they all do the same operation at the same time</td></tr>
<tr><td><b>Processing units</b> (UT<small>, unité de traitement</small>, with ALU<small>, Arithmetic Logic Unit: the part that calculates</small>)</td><td>The compute "cores": each runs that same operation on a <b>different</b> data element</td></tr>
<tr><td><b>Local memory / vector registers</b></td><td>Each unit keeps the data it works on in local registers</td></tr>
</tbody></table></div>
<p>Note: SIMD has <b>one</b> control unit (unlike MISD/MIMD, where each processor has its own). <small><b>MISD</b> is Multiple Instruction, Single Data; <b>MIMD</b> is Multiple Instruction, Multiple Data.</small></p>`
    },
    {
      title: "How SIMD works",
      source: "Course, Chapter 4, pp. 4–5",
      html: `
<p>The principle: one instruction from the control unit, many processing units executing it in parallel on different data. The steps:</p>
<ol>
<li><b>Load data</b>: data are organised as vectors (e.g. [a1,a2,a3,a4] and [b1,b2,b3,b4]) in vector registers.</li>
<li><b>Decode one instruction</b>: the control unit decodes it (e.g. "add") and sends it once to all units.</li>
<li><b>Parallel execution</b>: each unit applies the operation to its pair, UT1: a1+b1, UT2: a2+b2, and so on, all at once.</li>
<li><b>Store the result</b>: the results are grouped into a result vector [c1,c2,c3,c4].</li>
</ol>
<p><b>Example.</b> A = [1,2,3,4], B = [5,6,7,8], one "add" instruction gives [1+5, 2+6, 3+7, 4+8] = <b>[6,8,10,12]</b>. One SIMD instruction replaces four scalar ones. The first video shows this.</p>`
    },
    {
      title: "SIMD: advantages and limits",
      source: "Course, Chapter 4, p. 6",
      html: `
<p><b>Advantages:</b></p>
<ul>
<li><b>Performance</b>: higher throughput, many data processed in parallel.</li>
<li><b>Reduced latency</b>: fewer instructions to execute.</li>
<li><b>Better CPU use</b>: exploits vector registers and pipelines, saving energy; and better cache/memory use.</li>
</ul>
<p><b>Limits:</b></p>
<ul>
<li>Poorly suited to <b>varied instructions</b> (e.g. a switch with many branches).</li>
<li><b>Vectorisation is hard</b>: loops with dependencies or branches resist automatic vectorisation.</li>
<li><b>Memory-alignment constraints</b>: badly aligned data cost performance or cause errors.</li>
<li><b>Load imbalance / masking cost</b>: if only some elements of a vector satisfy a condition, the other lanes sit unused, lowering efficiency.</li>
</ul>`
    },
    {
      title: "The programming model: multithreading",
      source: "Course, Chapter 4, pp. 7–8",
      html: `
<p><b>Multithreading</b> runs several <b>threads</b> (tasks) in parallel inside a <b>single process</b>. The simplest parallel programming has several threads working on data in a <b>shared memory</b>, which makes it the natural model for shared-memory architectures.</p>
<p>A <b>thread</b> is a short sequence of instructions a processor can execute as one unit. Tools: <b>POSIX</b> <small>(Portable Operating System Interface: the common standard of Unix systems)</small> thread libraries, and languages with threads built in, like <b>C</b> and <b>Java</b>. The key difficulty is <b>synchronising memory access</b> between concurrent tasks; to go faster you keep enough concurrent threads ready to keep every processor busy.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>Better performance on multicore; less waiting (e.g. during a slow download); optimal CPU use</td><td>Harder to program (synchronisation); risk of <b>conflicts</b> if threads touch the same data unprotected; risk of <b>deadlock</b> (mutual blocking)</td></tr>
</tbody></table></div>
<div class="extra"><p><b>Everyday example.</b> In a word processor, as you type you see the keystrokes while misspelt words are underlined in red. The computer does not copy the document; one thread shows your typing and another checks spelling, on the same data, thanks to multithreading. The second video shows this.</p></div>`
    },
    {
      title: "SIMD machines: vector processors",
      source: "Course, Chapter 4, pp. 10–12",
      html: `
<p>The typical SIMD machines are <b>vector processors</b>: processors that operate on sets of data (vectors) rather than single values (scalars), following data parallelism, one instruction applied to many elements at once.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Feature</th><th>Description</th></tr></thead><tbody>
<tr><td>Vector registers</td><td>Hold many elements (e.g. 64 floats)</td></tr>
<tr><td>Vector instructions</td><td>Operate on whole vectors (add, multiply…)</td></tr>
<tr><td>Pipeline channels</td><td>Run operation stages in parallel</td></tr>
<tr><td>Loop-optimised</td><td>Ideal for repetitive calculation on big data sets</td></tr>
</tbody></table></div>
<p><b>Good for:</b> image processing, scientific simulation, signal processing, machine learning; cuts loop time. <b>Weak:</b> non-vectorisable (irregular) tasks, costly/complex hardware, and <b>less flexible than MIMD</b> (which does task parallelism). Examples: <b>Cray-1</b> (an early vector supercomputer), NEC SX, Fujitsu VP, IBM Blue Gene, Hitachi SR.</p>
<p>In short, SIMD suits very <b>regular</b> processing such as matrix computation and array-heavy scientific or signal code. It was common among the first parallel machines but is <b>less used on its own today</b> (though its idea lives on in CPU vector units and GPUs<small>, the processors of graphics cards</small>).</p>`
    },
    {
      title: "Synchronisation: what can go wrong",
      source: "Course, suite of Chapter 4, pp. 1–6",
      html: `
<p>Threads share variables, files and memory. <b>Synchronisation</b> controls who uses a shared resource, and when. Without it, you get a <b>race condition</b> (condition de concurrence):</p>
<ol>
<li>The counter is 5. Thread 1 reads 5. Thread 2 also reads 5.</li>
<li>Thread 1 adds 1 and writes 6. Thread 2 adds 1 and writes 6.</li>
<li>The counter is <b>6 instead of 7</b>: one addition is lost.</li>
</ol>
<p>Synchronisation can create three other problems:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Problem</th><th>What happens</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Deadlock (interblocage)</b></td><td>Two threads wait for each other, for ever. Nothing moves</td><td>T1 has R1 and wants R2; T2 has R2 and wants R1</td></tr>
<tr><td><b>Starvation (famine)</b></td><td>One thread waits far too long, because the others always go first. The others continue</td><td>The system always serves T1 and T2, so T3 never gets the resource</td></tr>
<tr><td><b>Livelock (interblocage actif)</b></td><td>The threads are active and react to each other, but nobody makes progress</td><td>To avoid a deadlock, both release their resource, then both try again at the same moment, again and again</td></tr>
</tbody></table></div>
<p><b>How to avoid a livelock?</b> Each thread waits a <b>random time</b> before it tries again (random backoff): for example 100 ms for T1 and 300 ms for T2.</p>
<h4>The three cases of the course</h4>
<ul>
<li>A printer always serves T1 first, and T2 and T3 never print: <b>starvation</b>.</li>
<li>T1 locks table A and asks for B, while T2 locks B and asks for A: <b>deadlock</b>.</li>
<li>Two threads keep cancelling their reservation to let the other one pass: <b>livelock</b>.</li>
</ul>
<p class="source">The course gives these cases as questions. The answers follow from its definitions.</p>`
    },
    {
      title: "Locks and semaphores",
      source: "Course, suite of Chapter 4, pp. 7–8; TD 5",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Mechanism</th><th>How it works</th></tr></thead><tbody>
<tr><td><b>Lock or mutex (verrou)</b></td><td>Only <b>one</b> thread at a time. It takes the lock, uses the resource, then releases the lock. The others wait</td></tr>
<tr><td><b>Semaphore (sémaphore)</b></td><td>Lets a <b>limited number</b> of threads in. A binary semaphore (0 or 1) works like a mutex; a counting semaphore accepts several, up to a limit, for example 4 threads in a database</td></tr>
<tr><td><b>Barrier (barrière)</b></td><td>All the threads wait there until everybody has finished the phase</td></tr>
</tbody></table></div>
<p>Two mistakes with locks: two threads that wait for each other's lock (deadlock), and a thread that keeps its lock too long (starvation of the others).</p>`
    },
    {
      title: "Practice: count the SIMD instructions",
      source: "TD 3, exercises 1 and 2, with its correction",
      html: `
<ul>
<li><b>1,024 elements, 8 at a time:</b> 1,024 ÷ 8 = <b>128 instructions</b> instead of 1,024, so 8 times faster.</li>
<li><b>A register of 128 bits, numbers of 32 bits:</b> 128 ÷ 32 = 4 numbers per instruction. For 1,000 numbers: 1,000 ÷ 4 = <b>250 instructions</b>.</li>
<li><b>The same register, numbers of 64 bits:</b> only 2 numbers per instruction, so <b>500 instructions</b>.</li>
</ul>
<p>The method: numbers per instruction = size of the register ÷ size of a number. Then divide the quantity of data by the result.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>SIMD</h3><table><tbody>
<tr><td>Meaning</td><td>single instruction, multiple data</td></tr>
<tr><td>Control unit</td><td>one; decodes an instruction, sends to all units</td></tr>
<tr><td>Processing units</td><td>each runs the same op on different data</td></tr>
<tr><td>Steps</td><td>load vectors → decode once → execute in parallel → gather</td></tr>
<tr><td>Example</td><td>[1,2,3,4]+[5,6,7,8] = [6,8,10,12] in one instruction</td></tr></tbody></table></div>
<div><h3>SIMD trade-offs</h3><ul>
<li>+ throughput, − latency (fewer instructions), good CPU/cache use.</li>
<li>− varied instructions (switch), hard to vectorise, alignment, idle lanes (masking).</li></ul></div>
<div><h3>Multithreading</h3><ul>
<li>Several threads in one process over shared memory; a thread = a flow of instructions.</li>
<li>Tools: POSIX, C, Java. Hard part: synchronisation.</li>
<li>Risks: conflicts on shared data, deadlock.</li></ul></div>
<div><h3>Vector processors</h3><ul>
<li>Operate on vectors (e.g. 64 floats); loop-optimised; great for scientific/image/signal/ML.</li>
<li>Weak on irregular data; costly; less flexible than MIMD.</li>
<li>Examples: Cray-1, NEC SX, Fujitsu VP. Common early, now mostly as CPU vector units / GPUs.</li></ul></div>
<div><h3>Synchronisation</h3><table><tbody>
<tr><td>Race condition</td><td>two threads write at once, one change is lost</td></tr>
<tr><td>Deadlock</td><td>each waits for the other, blocked for ever</td></tr>
<tr><td>Starvation</td><td>one never gets its turn</td></tr>
<tr><td>Livelock</td><td>active, no progress; wait a random time</td></tr>
<tr><td>Lock / semaphore</td><td>one thread / a limited number of threads</td></tr></tbody></table></div>`,

  quiz: [
    { q: "What does SIMD mean?", points: 1,
      options: ["Several Instructions, Main Data: many operations on one single value", "Single Instruction, Multiple Data: one instruction for a whole vector", "Single Input, Multiple Devices: one file that is sent to many machines", "Simple Instruction, Minimal Data: a small operation on one register"], answer: [1],
      why: "SIMD applies one instruction to many data simultaneously, doing in one step what would otherwise be repeated per element." },
    { q: "What is the role of the control unit in a SIMD machine?", points: 1,
      options: ["It gives a different instruction to each one of the processing units", "It decodes one instruction and sends it simultaneously to all the processing units", "It stores the vector, and sends it to the memory after each operation", "It chooses which processing unit works, while the other ones wait"], answer: [1],
      why: "SIMD has a single control unit that broadcasts one decoded instruction to every processing unit, so they all do the same op at once." },
    { q: "Two threads read a shared counter at 5. Both add 1 and both write 6. What is this problem called?", points: 1,
      options: ["A deadlock", "A race condition", "Starvation", "A pipeline hazard"], answer: [1],
      why: "The two threads use the same data without protection, so one addition is lost: 6 instead of 7. A lock around the reading and the writing prevents it." },
    { q: "For A=[1,2,3,4] and B=[5,6,7,8], what does one SIMD 'add' produce?", points: 1,
      options: ["[1,2,3,4,5,6,7,8]", "[6,8,10,12]", "26", "[5,12,21,32]"], answer: [1],
      why: "Element-wise: [1+5, 2+6, 3+7, 4+8] = [6,8,10,12], computed by one SIMD instruction instead of four scalar adds." },
    { q: "What is multithreading?", points: 1,
      options: ["Several processes that run on several machines of a cluster", "Several threads that run in parallel inside one process", "One thread that runs the same instruction on several data", "One process that waits while another process uses the CPU"], answer: [1],
      why: "Multithreading runs multiple threads within one process, typically over shared memory, to speed up or smooth the program." },
    { q: "What is a thread?", points: 1,
      options: ["A complete program with its own memory", "A flow (short sequence) of execution inside a program", "A computing unit inside a processor", "A message between two machines"], answer: [1],
      why: "A thread is a short sequence of instructions the processor can run as one unit, a flow of execution within a process." },
    { q: "What is the main difficulty of multithreading?", points: 1,
      options: ["Copying the data to each machine, with a risk of a slow network", "Synchronising the access to shared memory, with a risk of deadlock", "Finding a processor with several cores, with a risk of a high price", "Writing the program in order, with a risk of too much sequential code"], answer: [1],
      why: "Because threads share memory, synchronising their access is hard; done wrong it causes conflicts or deadlock." },
    { q: "What is a vector processor?", points: 1,
      options: ["A processor that applies one instruction to one number at a time", "A processor that applies one instruction to a complete vector", "A processor that applies several instructions to one number", "A processor that sends its data as messages to other machines"], answer: [1],
      why: "Vector processors are SIMD machines: they operate on vectors (e.g. 64 floats) with vector instructions, ideal for regular loops." },
    { q: "Which are advantages of SIMD?", points: 2,
      options: ["Higher throughput, many data processed in parallel", "Reduced latency, because fewer instructions are executed", "Better use of CPU vector registers, pipelines and cache", "Excellent handling of heavily branching code"], answer: [0, 1, 2],
      why: "SIMD boosts throughput, cuts instruction count and uses vector hardware well, but it is poor at branchy, varied code." },
    { q: "Which statements about multithreading are correct?", points: 2,
      options: ["It improves performance on multicore processors", "Threads sharing data without protection risk conflicts", "Threads that each wait on the other can deadlock", "Threads never need synchronisation"], answer: [0, 1, 2],
      why: "Multithreading helps on multicore and hides waiting, but shared data must be synchronised to avoid conflicts and deadlock." },
    { q: "What is a limitation of SIMD?", points: 2,
      options: ["It does not suit regular data: with matrices, each unit needs its own instruction", "It does not suit varied instructions: with masking, some units have nothing to do", "It does not suit numbers: with additions, the control unit must stop each time", "It does not suit images: with pixels, all the units need the same memory address"], answer: [1],
      why: "SIMD struggles with branchy/varied code and wastes lanes when conditions apply to only part of a vector; alignment also matters." },
    { q: "Two threads keep releasing their resource to let the other one pass, then try again at the same moment. What is it, and what helps?", points: 2,
      options: ["A deadlock; add one more lock to each resource", "A livelock; wait a random time before trying again", "Starvation; give a higher priority to the first thread", "A race condition; remove the locks and start again"], answer: [1],
      why: "The threads are active but make no progress: this is a livelock. With random waiting times, they do not repeat the same action at the same moment. In a deadlock, they would be blocked." },
    { q: "What kind of processing does SIMD suit best?", points: 2,
      options: ["Very irregular processing: many conditions and branches", "Very regular processing: matrices, images, signals", "Very varied processing: many users with different requests", "Very short processing: one value, one time, one core"], answer: [1],
      why: "SIMD shines on regular, array-heavy, repetitive calculation; irregular or branchy work does not vectorise well." },
    { q: "How does a vector processor compare with a MIMD machine in flexibility?", points: 2,
      options: ["More flexible: MIMD can only run the same instruction on all the data", "Less flexible: MIMD can also run different instructions on different data", "As flexible: both of them have one control unit for all the processors", "Less flexible: MIMD has more memory, but it runs the same instructions"], answer: [1],
      why: "A vector/SIMD processor is tied to data parallelism; MIMD runs independent instruction streams, so it is more flexible for varied tasks." }
  ]
});
