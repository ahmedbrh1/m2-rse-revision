RS.chapter("parallel", "cache-coherence", {
  lead: "Caches make a CPU fast, but in a multicore machine the same datum can sit in several caches at once. When one core writes, the others go stale. Coherence protocols (MSI, MESI, MOESI) keep every copy correct.",

  youtube: "",

  course: [
    {
      title: "Cache memory and its hierarchy",
      source: "Course, Chapter 7, pp. 2–3",
      html: `
<p>Reaching RAM is slow, and while it waits the processor executes nothing (except with a pipeline). So a small, very fast <b>cache</b> is placed between the CPU and RAM: it is <b>10 to 100× faster than RAM</b> and holds a copy of recently used data, acting as a buffer.</p>
<p>Recent CPUs have <b>three levels</b>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Level</th><th>Speed/size</th><th>Note</th></tr></thead><tbody>
<tr><td><b>L1</b></td><td>Fastest, closest; 32–64 KB</td><td>Often split into L1 Data and L1 Instruction</td></tr>
<tr><td><b>L2</b></td><td>Middle; 256–512 KB</td><td>Between L1 and L3, in speed and in size</td></tr>
<tr><td><b>L3</b></td><td>Largest, slowest; 4–32 MB</td><td><b>Shared</b> between cores in a multicore CPU</td></tr>
</tbody></table></div>
<p>Hierarchy: <b>speed</b> L1 &gt; L2 &gt; L3 &gt; RAM &gt; disk; <b>size</b> L1 &lt; L2 &lt; L3 &lt; RAM &lt; disk. (In 2024, desktop L3 maxes near 25 MB on Intel, 32 MB on AMD.)</p>`
    },
    {
      title: "How a cache works: lines, hits and misses",
      source: "Course, Chapter 7, pp. 4–6",
      html: `
<p>The cache holds a copy of some RAM data; a datum is copied in when first read or written, and later accesses use the fast copy. Old data is evicted to make room. The unit of storage (and of transfer with RAM) is the <b>cache line</b>, typically <b>32 or 64 bytes</b>, holding: the <b>data</b>, the <b>tag</b> (its RAM address), and <b>state bits</b> (for multicore coherence).</p>
<p>On a memory access, the cache takes the tag from the address and compares it with its lines:</p>
<ul>
<li><b>Cache hit</b>: the data is in the cache (L1/L2/L3), so no RAM access, very fast.</li>
<li><b>Cache miss</b>: it is not there, so the CPU fetches from a lower level or RAM, slow, and may wait several cycles.</li>
</ul>
<p>The first video shows a hit and a miss.</p>`
    },
    {
      title: "Replacement and write policies",
      source: "Course, Chapter 7, p. 7",
      html: `
<p><b>Replacement policy</b> (which line to evict when the cache is full):</p>
<ul>
<li><b>LRU</b> (Least Recently Used): evict the least recently used line, the usual choice.</li>
<li><b>FIFO</b>: first in, first out.</li>
<li><b>Random</b>: a random line (in some simple architectures).</li>
</ul>
<p><b>Write policy</b> (what to do when the CPU writes):</p>
<ul>
<li><b>Write Through</b>: write to cache <b>and RAM immediately</b>, coherent but slow.</li>
<li><b>Write Back</b>: write to the <b>cache only</b>, update RAM later, fast, but needs state bits to track which lines are dirty.</li>
</ul>`
    },
    {
      title: "The cache coherence problem",
      source: "Course, Chapter 7, pp. 8–10",
      html: `
<p>Caches work with shared and distributed memory alike, but a problem arises when a datum sits in <b>several caches at once</b>. In a multicore system, each core has its own cache, so one datum can exist as several copies. <b>If one core modifies its copy, the others become stale</b>, giving wrong results. That is a loss of <b>cache coherence</b>: the different caches no longer agree.</p>
<p>A <b>coherence mechanism</b> keeps all copies correct and synchronised, using state protocols to detect stale copies and update them automatically. Any protocol must answer: how to identify invalid data, how the other caches learn their copy is invalid, and how to update it. Two approaches:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Approach</th><th>Idea</th><th>Protocols</th></tr></thead><tbody>
<tr><td><b>Invalidation</b> (most used)</td><td>When a core writes, it <b>invalidates</b> the other caches' copies; they must re-read the correct version (a read/write of an invalid line forces a cache miss)</td><td>MSI, MESI, MESIF, MOESI. <small>The letters are the possible states of a line: Modified, Owned, Exclusive, Shared, Invalid, Forward.</small></td></tr>
<tr><td><b>Update</b> (rare)</td><td>When a core writes, it <b>sends the new value</b> to the other caches, so all stay current</td><td>Dragon, Firefly</td></tr>
</tbody></table></div>
<p>The mechanism must guarantee: every read returns the most recent value, updates are seen in the right order, and synchronisation avoids conflicts/deadlocks, while limiting bus traffic and useless invalidations. The second video shows invalidation.</p>`
    },
    {
      title: "The protocols: MSI, MESI, MESIF, MOESI",
      source: "Course, Chapter 7, pp. 11–14",
      html: `
<p><b>MSI</b> uses three states per cache line:</p>
<ul>
<li><b>M (Modified)</b>: only in this cache, modified, differs from memory (must be written back before another cache reads it).</li>
<li><b>S (Shared)</b>: identical to memory, may be in several caches, read-only locally (needs exclusivity to write).</li>
<li><b>I (Invalid)</b>: not valid here; must be reloaded before use.</li>
</ul>
<p><b>MESI</b> improves MSI by adding <b>E (Exclusive)</b>: a line read when <b>no other cache has it</b> loads as Exclusive rather than Shared, which avoids a useless invalidation if the core later writes. Result: less bus traffic, higher performance; it is very common in modern CPUs and the base of MESIF and MOESI.</p>
<p><b>MESIF</b> (Intel) adds <b>F (Forward)</b>: when a line is Shared in several caches, one is designated F and is the single cache responsible for <b>forwarding</b> it on a read request, so the others don't all reply and flood the bus.</p>
<p><b>MOESI</b> (AMD, NUMA<small>, Non-Uniform Memory Access</small>) adds <b>O (Owned)</b>: a cache can keep a <b>modified</b> line and serve it to others <b>without first writing it to memory</b>, cutting write-back traffic; the Owned cache is the authoritative source.</p>`
    },
    {
      title: "Detection techniques, and the three levels",
      source: "Course, Chapter 7, pp. 15, 18–19",
      html: `
<p>How does a cache find out another has changed a datum? Two techniques:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Technique</th><th>How</th><th>Used in</th></tr></thead><tbody>
<tr><td><b>Snooping</b> (bus listening)</td><td>Each cache <b>listens to the shared bus</b>; when a core reads/writes, the others see it and update or invalidate</td><td>Multicore shared-bus systems (MSI, MESI, MOESI); simple and fast</td></tr>
<tr><td><b>Directory-based</b></td><td>A central/distributed <b>directory</b> records who holds which datum, in what state, and whether a write is allowed, so the bus is not flooded</td><td>Large NUMA machines, clusters, big servers</td></tr>
</tbody></table></div>
<h4>The question of synthesis: three levels of abstraction</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Level</th><th>Name</th><th>Role</th></tr></thead><tbody>
<tr><td>1</td><td><b>Mechanism</b> (invalidation / update)</td><td>The general strategy: what to do when a datum is modified</td></tr>
<tr><td>2</td><td><b>Protocol</b> (MSI, MESI, MOESI, MESIF)</td><td>The states, rules and transitions that apply the mechanism</td></tr>
<tr><td>3</td><td><b>Technique</b> (snooping / directory)</td><td>How the hardware detects the modifications</td></tr>
</tbody></table></div>
<p>Example: <b>MESI</b> = invalidation mechanism + snooping technique + M/E/S/I protocol. A NUMA supercomputer = invalidation + directory + (often) MOESI. Invalidation dominates the real world (Intel Core, AMD Ryzen/EPYC, Apple M-series, ARM Cortex-A, PS5, Xbox); update is rare.</p>`
    },
    {
      title: "Exam exercise: three memories",
      source: "Exam of 11 January 2026, exercise 4, with its correction",
      html: `
<p>The exam describes three memories without naming them.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Description</th><th>Name</th></tr></thead><tbody>
<tr><td><b>M1 keeps the data and programs in use, and loses them without power</b></td><td>RAM</td></tr>
<tr><td><b>M2 keeps some data for ever, even without power</b></td><td>ROM <small>(Read-Only Memory)</small></td></tr>
<tr><td><b>M3 is between the CPU and M1, and keeps the data used recently, in 3 levels</b></td><td>Cache</td></tr>
</tbody></table></div>
<ol>
<li><b>From the closest to the CPU:</b> cache, RAM, ROM.</li>
<li><b>The three levels:</b> L1 is the closest, the fastest and very small. L2 is in the middle. L3 is the farthest, the biggest and the slowest. Together they balance speed, capacity, energy and price.</li>
<li><b>The frequent problem of M3:</b> <b>coherence</b>. Each core has its own cache, so one data can exist in several copies. When a core changes its copy, the others are wrong. It happens in <b>MIMD</b> <small>(Multiple Instruction, Multiple Data)</small> machines, with shared or with distributed memory.</li>
<li><b>The solution has three parts:</b> a <b>mechanism</b> (what to do after a change: invalidate or update), a <b>protocol</b> (the states and their rules, like MESI) and a <b>detection technique</b> (how a cache learns about the change: snooping or directory).</li>
</ol>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Cache basics</h3><table><tbody>
<tr><td>Why</td><td>fast buffer between CPU and RAM (10–100× faster)</td></tr>
<tr><td>Hierarchy</td><td>L1 (32–64KB) > L2 (256–512KB) > L3 (MBs, shared)</td></tr>
<tr><td>Cache line</td><td>32–64 bytes: data + tag + state bits</td></tr>
<tr><td>Hit / miss</td><td>found = fast; not found = fetch from RAM, slow</td></tr></tbody></table></div>
<div><h3>Policies</h3><table><tbody>
<tr><td>Replacement</td><td>LRU, FIFO, Random</td></tr>
<tr><td>Write-through</td><td>cache + RAM now (coherent, slow)</td></tr>
<tr><td>Write-back</td><td>cache now, RAM later (fast, needs state bits)</td></tr></tbody></table></div>
<div><h3>Coherence</h3><ul>
<li>Problem: same datum in many caches; one writes → others stale.</li>
<li>Invalidation (most used): invalidate other copies — MSI, MESI, MESIF, MOESI.</li>
<li>Update (rare): send the new value — Dragon, Firefly.</li></ul></div>
<div><h3>Protocols & detection</h3><ul>
<li>MSI (M,S,I); MESI adds Exclusive; MESIF adds Forward (Intel); MOESI adds Owned (AMD/NUMA).</li>
<li>Detect by snooping (listen to bus) or directory (NUMA/clusters).</li>
<li>Three levels: mechanism > protocol > technique.</li></ul></div>`,

  quiz: [
    { q: "What is a cache memory for?", points: 1,
      options: ["A large and slow memory after the RAM, for the data used only once a month", "A small and very fast memory between CPU and RAM, for the data used recently", "A memory that keeps its content without power, for the operating system", "A memory of the network card, for the packets that wait to be sent"], answer: [1],
      why: "The cache buffers slow RAM access by keeping copies of recently or soon-to-be-used data close to the CPU." },
    { q: "What is the correct speed ordering of the hierarchy?", points: 1,
      options: ["RAM > L3 > L2 > L1", "L1 > L2 > L3 > RAM", "L3 > L2 > L1 > disk", "Disk > RAM > L1"], answer: [1],
      why: "L1 is fastest and smallest, then L2, then L3, then RAM, then disk; size runs the other way." },
    { q: "What is a cache line?", points: 1,
      options: ["The unit of time of the processor (one cycle): fetch, decode, execute", "The unit of transfer with the RAM (32–64 bytes): data, tag, state bits", "The unit of the network (1500 bytes): header, data, control sum", "The unit of the disk (4 KB): name, address, rights of the file"], answer: [1],
      why: "Caches store and move data in fixed-size lines (32/64 bytes), each with the data, its address tag, and coherence state bits." },
    { q: "What is the difference between a cache hit and a cache miss?", points: 1,
      options: ["Hit: the data come from the RAM (slow). Miss: they are in the cache (fast)", "Hit: the data are in the cache (fast). Miss: they come from the RAM (slow)", "Hit: the data were changed by another core. Miss: nobody changed the data", "Hit: the cache is full, so a line leaves. Miss: the cache has a free place"], answer: [1],
      why: "On a hit the data is already cached; on a miss the CPU must go to a lower level or RAM, waiting several cycles." },
    { q: "What is the difference between write-through and write-back?", points: 1,
      options: ["Write-through: cache now, RAM later. Write-back: cache and RAM at once", "Write-through: cache and RAM at once. Write-back: cache now, RAM later", "Write-through: only the RAM. Write-back: only the cache, never the RAM", "Write-through: for the instructions. Write-back: for the data of a program"], answer: [1],
      why: "Write-through keeps RAM in step at once; write-back defers the RAM update for speed, needing state bits to mark dirty lines." },
    { q: "What is the cache coherence problem?", points: 1,
      options: ["Several caches have different data; when one core needs them, it must read the RAM", "Several caches have the same datum; when one core changes it, the others are old", "Several cores share one cache; when it is full, the oldest datum is lost for all", "Several programs share one core; when it changes, the cache is empty for a moment"], answer: [1],
      why: "In multicore systems each core caches the datum; a write in one cache leaves the other copies out of date unless a protocol fixes it." },
    { q: "How does the invalidation approach keep caches coherent?", points: 1,
      options: ["A write sends the new value to all the copies; no core has to read it again", "A write makes the other copies invalid; the next read brings the correct version", "A write removes the line from all the caches, also from the core that writes", "A write goes to the RAM only; the copies stay different until the program ends"], answer: [1],
      why: "Invalidation marks other caches' copies invalid on a write; the most-used approach, behind MSI, MESI, MESIF and MOESI." },
    { q: "What state does MESI add to MSI, and why?", points: 1,
      options: ["Owned: a modified line can be shared with the others without the memory", "Exclusive: nobody else has the line, so a write needs no message on the bus", "Forward: only one of the caches answers when a line is asked by a core", "Expired: the line is too old, so the processor must read it again"], answer: [1],
      why: "MESI's Exclusive state marks a line only this cache has, so a later write needs no invalidation broadcast, reducing bus traffic." },
    { q: "Which are cache-coherence protocols?", points: 2,
      options: ["MSI (Modified, Shared, Invalid)", "MESI (adds Exclusive)", "MOESI (adds Owned) and MESIF (adds Forward)", "LRU and FIFO (which line leaves the cache)"], answer: [0, 1, 2],
      why: "MSI, MESI, MESIF and MOESI are the invalidation-based coherence protocols. LRU and FIFO are replacement policies: they only choose the line to remove." },
    { q: "Which are cache replacement policies?", points: 2,
      options: ["LRU (Least Recently Used)", "FIFO (First In, First Out)", "Random", "Write-back"], answer: [0, 1, 2],
      why: "LRU, FIFO and Random choose which line to evict; write-back is a write policy, not a replacement policy." },
    { q: "What is the difference between snooping and directory-based detection?", points: 2,
      options: ["Snooping: a table knows who has what. Directory: each cache listens to the bus", "Snooping: each cache listens to the bus. Directory: a table knows who has what", "Snooping: for clusters with many nodes. Directory: for chips with two cores", "Snooping: the copies become invalid. Directory: the copies receive the new value"], answer: [1],
      why: "Snooping watches a shared bus and suits classic multicore; a directory scales to large NUMA/cluster systems without flooding a bus." },
    { q: "What are the three levels of abstraction in cache coherence?", points: 2,
      options: ["Hardware (processor) → software (compiler) → network (messages between nodes)", "Mechanism (invalidation, update) → protocol (MESI…) → technique (snooping…)", "Level 1 (in the core) → level 2 (near the core) → level 3 (shared by the cores)", "Hit (data found) → miss (data not found) → write (data changed by a core)"], answer: [1],
      why: "The mechanism is the strategy, the protocol gives the states and transitions, and the technique is how hardware detects the changes." },
    { q: "What does MOESI's 'Owned' state allow?", points: 2,
      options: ["A cache keeps a line alone, so that it can change it without any message", "A cache keeps a modified line and gives it to others without writing the memory", "A cache deletes a modified line, so that the others read it from the memory", "A cache writes each change to the memory at once, so that it is always correct"], answer: [1],
      why: "The Owned state lets a cache be the authoritative source of a modified datum and share it directly, reducing memory write-backs (used by AMD/NUMA)." },
    { q: "What happens on a cache miss?", points: 2,
      options: ["The CPU calculates the value again, and writes it to all the other caches", "The CPU reads a lower level or the RAM, and may wait for several cycles", "The CPU stops the program, and the system starts it again from the disk", "The CPU uses the old value, and corrects the result when the data arrive"], answer: [1],
      why: "A miss means the data is not cached, so the processor fetches it from a slower level or RAM, losing performance while it waits." }
  ]
});
