RS.chapter("qos", "scheduling", {
  lead: "When demand beats bandwidth, the scheduler decides who waits and who goes first. From simple FIFO (First In, First Out) to LLQ (Low Latency Queuing), the standard design that gives voice low delay while every class keeps a guarantee.",

  youtube: "",

  course: [
    {
      title: "Queues, the scheduler, and the 8-queue model",
      source: "Chapter 5, slides 3 to 5",
      html: `
<p>Congestion means arrivals exceed what the link can serve. A <b>queue</b> is the buffer where packets wait; the <b>scheduler</b> is the cashier deciding who is served next. With one shared line (FIFO) a voice packet waits behind a bulk transfer; with several lines and a scheduler, the express lane goes first and the bulk waits.</p>
<p>A Huawei interface has <b>8 egress queues</b> <small>(egress: at the exit)</small>, one per service class (from classification): CS7, CS6, EF, AF4…AF1, BE. <small><b>CS</b> is Class Selector (control of the network), <b>EF</b> Expedited Forwarding (voice), <b>AF</b> Assured Forwarding (business data), <b>BE</b> Best Effort (the rest).</small> Each queue is given a discipline (PQ, WFQ or DRR). <small><b>PQ</b> is Priority Queuing: the highest queue always goes first. <b>WFQ</b> is Weighted Fair Queuing: a share for each flow, by weight. <b>DRR</b> is Deficit Round Robin: each queue in turn, counted in bytes.</small> The port scheduler serves the <b>priority queues first</b> (rate-capped), then shares the rest <b>by weight</b>. When a queue overflows, the drop is <b>Tail Drop or WRED</b> (previous chapter<small>; Weighted Random Early Detection drops a few packets early, the least important first</small>).</p>`
    },
    {
      title: "FIFO and Priority Queuing",
      source: "Chapter 5, slides 7 to 12",
      html: `
<p><b>FIFO (First In, First Out)</b>: one queue, packets leave in arrival order, no classification, tail drop when full. Zero config and cheap, but no differentiation, a burst delays everyone and a greedy flow takes the link.</p>
<p><b>PQ (Priority Queuing)</b>: up to four queues (High, Medium, Normal, Low). The scheduler <b>always serves the highest non-empty queue</b>, and <b>re-scans from High after every packet</b>. Strict priority, no sharing.</p>
<ul>
<li><b>Strength</b>: the lowest possible delay and jitter for the High queue, ideal for small, critical flows.</li>
<li><b>Danger: starvation.</b> A busy High queue is served forever, so the lower queues may <b>never</b> be served; their buffers fill and tail-drop. A greedy High flow blocks everyone.</li>
</ul>
<p>The fix is to <b>rate-limit the High queue</b>, which is exactly what LLQ will do. The first video shows PQ starving, then LLQ fixing it.</p>`
    },
    {
      title: "WFQ: weighted fair queuing",
      source: "Chapter 5, slides 13 to 19",
      html: `
<p><b>WFQ (Weighted Fair Queuing)</b> gives <b>every flow</b> its own queue and a <b>weight</b>, and serves them in proportion. No flow starves. Share = <code>W_i / Σ W_active</code>, and only <b>active</b> flows count, an idle flow gives its share away (work-conserving).</p>
<p>How does it pick order? It emulates an ideal bit-by-bit round robin <small>(each one in turn)</small> with a <b>virtual clock</b> and gives each packet a <b>finish time</b>; the <b>smallest finish time is sent first</b>:</p>
<pre><code>F_i = max( F_{i-1}, V(t) ) + L_i / W_i</code></pre>
<p>The start is when the packet can begin (after its predecessor, or now if the flow was idle); the duration <code>L/W</code> is longer for a <b>big packet</b> or a <b>small weight</b>. Weights follow priority: the classic rule is <b>weight factor = IP Precedence + 1</b>, so higher priority gets a bigger share, but BE always keeps one.</p>
<p>Example: A(W=4), B(W=2), C(W=1), all arriving at once with 1000/1000, 1200/600, 700-byte packets. Finish times give the order <b>A1, A2, B1, C1, B2</b>, C is served before B's second packet, so nobody starves. WFQ is automatic and fair, but has <b>no strict delay bound</b> for voice and keeps costly per-flow state.</p>`
    },
    {
      title: "CBWFQ: guaranteed bandwidth per class",
      source: "Chapter 5, slides 21 to 28",
      html: `
<p><b>CBWFQ (Class-Based WFQ)</b> is WFQ on <b>classes</b> instead of flows. Classes come from MQC <small>(Modular QoS Command-Line Interface: classifier, behavior, policy)</small>, one queue per class, and the weight comes from a <b>guaranteed bandwidth</b> you set, WFQ no longer guesses.</p>
<ul>
<li>Each class gets a <b>guaranteed minimum</b> under congestion; unused bandwidth is shared. Guarantees are <b>minimums, not limits</b>.</li>
<li>Bandwidth is set absolute (<code>bandwidth 4000</code> kbit/s) or relative (<code>bandwidth pct 40</code>). The <b>sum of guarantees must fit the link</b>.</li>
<li>Class weight <code>W_i = Bandwidth_i / Total</code>. If only some classes are active, the total is over the active ones (ERP 4000 of {ERP 4000 + Web 2000} = <b>0.67</b>). <small><b>ERP</b> is Enterprise Resource Planning, the program that runs the company.</small></li>
</ul>
<p>The scheduler serves in proportion, e.g. 50:30:20 → per round 5 video, 3 ERP, 2 web packets, no class starves. The second video shows this. <b>The limit</b>: CBWFQ guarantees <b>bandwidth, not delay</b>. Voice still waits for its weighted turn, so its delay varies (jitter). Target: delay &lt; 150 ms, jitter &lt; 30 ms. The fix is a strict-priority queue, LLQ.</p>`
    },
    {
      title: "LLQ: low latency queuing",
      source: "Chapter 5, slides 29 to 35",
      html: `
<p><b>LLQ (Low Latency Queuing) = PQ + CBWFQ.</b> It adds one <b>strict-priority queue</b> for voice (EF) on top of CBWFQ's guaranteed classes, the best of both. For every packet: if an EF packet is waiting <b>and within its rate</b>, send it first; otherwise CBWFQ picks by weight.</p>
<p>The key safety feature: the <b>priority queue is rate-limited (capped)</b>. Within the cap it is strict priority; <b>above the cap the excess is dropped</b>, not queued. This stops voice from starving the other classes, a priority queue <b>without</b> a cap is just PQ again. Rule of thumb: keep priority traffic below about <b>one third</b> of the link.</p>
<p>A 10 Mbit/s design: Voice EF 20% (priority, capped at 2 Mbit/s), Video AF41 30%, ERP AF31 30%, Default 20%. <small><b>AF41</b> is class 4 of Assured Forwarding, <b>AF31</b> is class 3.</small> 2+3+3+2 = 10, every class protected. LLQ is the <b>standard design for converged networks</b> <small>(one network for voice, video and data)</small>: minimal, stable delay for voice; guaranteed bandwidth for the rest.</p>`
    },
    {
      title: "DRR, MDRR, and choosing",
      source: "Chapter 5, slides 36 to 42",
      html: `
<p><b>DRR (Deficit Round Robin)</b> visits the queues in turn and gives each a <b>byte budget (quantum)</b> per turn, so it is <b>fair in bytes</b>, not packets, at <b>O(1)</b> cost (cheap in hardware). A <b>deficit counter (DC)</b> carries unused credit: each turn <code>DC += quantum</code>, send head packets while <code>size ≤ DC</code> (and subtract), keep the leftover for next time, and reset to 0 when the queue empties. So a <b>big packet simply waits one round</b> until it has enough credit, never lost. The quantum should be at least one MTU <small>(Maximum Transmission Unit: the biggest packet that the link can carry)</small>.</p>
<p><b>MDRR (Modified DRR)</b> = DRR + a priority queue: <b>strict mode</b> (priority always first, lowest delay, risk of starvation) or <b>alternate mode</b> (priority between each DRR queue, fairer, slightly more delay).</p>
<h4>Choosing the algorithm, from the strictest requirement</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Requirement</th><th>Use</th></tr></thead><tbody>
<tr><td>Strict delay bound (voice)</td><td><b>LLQ</b> (PQ + CBWFQ)</td></tr>
<tr><td>Guaranteed bandwidth per class</td><td><b>CBWFQ</b></td></tr>
<tr><td>Fair share per flow / per byte</td><td><b>WFQ</b> (routers) / <b>DRR</b> (hardware)</td></tr>
<tr><td>No differentiation needed</td><td><b>FIFO</b></td></tr>
</tbody></table></div>
<p>Real designs combine: <b>PQ for voice, weights for data</b>, which is exactly LLQ.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The algorithms</h3><table><tbody>
<tr><td>FIFO</td><td>1 queue, arrival order, no differentiation</td></tr>
<tr><td>PQ</td><td>strict priority; lowest delay; starvation risk</td></tr>
<tr><td>WFQ</td><td>per-flow weighted share; no starvation</td></tr>
<tr><td>CBWFQ</td><td>per-class guaranteed bandwidth (not delay)</td></tr>
<tr><td>LLQ</td><td>PQ (capped) + CBWFQ: delay + guarantees</td></tr>
<tr><td>DRR / MDRR</td><td>byte-fair round robin (+ priority queue)</td></tr></tbody></table></div>
<div><h3>Key formulas</h3><table><tbody>
<tr><td>WFQ finish</td><td>F = max(F_prev, V) + L / W; smallest first</td></tr>
<tr><td>WFQ weight</td><td>factor = IP Precedence + 1</td></tr>
<tr><td>CBWFQ weight</td><td>W_i = Bandwidth_i / Total (active only)</td></tr>
<tr><td>DRR</td><td>DC += quantum; send while size ≤ DC; keep rest</td></tr></tbody></table></div>
<div><h3>LLQ (the standard)</h3><ul>
<li>Strict priority queue for voice (EF), capped / rate-limited.</li>
<li>Excess EF dropped, so other classes are never starved.</li>
<li>Keep priority below ~1/3 of the link; CBWFQ guarantees the rest.</li></ul></div>
<div><h3>Choosing</h3><ul>
<li>Strict voice delay → LLQ. Bandwidth per class → CBWFQ.</li>
<li>Fair share → WFQ (routers) / DRR (hardware). None → FIFO.</li>
<li>PQ risk = starvation; cap it. 8 queues per Huawei interface.</li>
<li>Avoidance (RED) prevents; management (queuing) schedules.</li></ul></div>`,

  quiz: [
    { q: "How does FIFO schedule packets?", points: 1,
      options: ["By strict priority, with one queue for each level", "In arrival order, with one queue and no differentiation", "By weight, with one queue for each of the classes", "By chance, with one queue that is read at random"], answer: [1],
      why: "FIFO has a single queue and serves packets in the order they arrived; it offers no classification or priority." },
    { q: "What is the main risk of strict Priority Queuing (PQ)?", points: 1,
      options: ["Jitter: a busy low queue can block the higher ones", "Starvation: a busy high queue can block the lower ones", "Cost: each new queue needs its own physical link", "Marking: the high queue erases the DSCP of the packets"], answer: [1],
      why: "PQ always serves the highest non-empty queue, so a continuously busy high queue starves the others. The fix is to rate-limit it." },
    { q: "What does WFQ provide?", points: 1,
      options: ["A strict priority for voice, with a limit on its rate", "A weighted fair share for every flow, with no starvation", "A single queue for all flows, with a very large buffer", "A fixed delay for every flow, with a reservation"], answer: [1],
      why: "WFQ gives each flow a queue and a weight and serves them in proportion, so no flow starves; but it gives no strict delay bound." },
    { q: "What does CBWFQ guarantee?", points: 1,
      options: ["A guaranteed maximum delay per class (but not bandwidth)", "A guaranteed minimum bandwidth per class (but not delay)", "A strict priority for the voice class (but no weights)", "An equal share for every flow (but no classes)"], answer: [1],
      why: "CBWFQ guarantees each class a minimum bandwidth under congestion and shares idle capacity, but it does not bound delay." },
    { q: "What is LLQ?", points: 1,
      options: ["FIFO + WRED: one long queue with an early random drop", "PQ + CBWFQ: a limited priority queue and guaranteed classes", "WFQ + PQ: a fair share for each flow and no limit for voice", "DRR + FIFO: a byte counter for each queue and no classes"], answer: [1],
      why: "LLQ combines a capped strict-priority queue (low delay for voice) with CBWFQ's per-class guarantees." },
    { q: "Why is the priority queue of LLQ rate-limited (capped)?", points: 1,
      options: ["To make voice slower, so that its packets arrive at regular times", "To stop voice from starving the other classes, as in simple PQ", "To save the memory that the other queues need for their packets", "To force the users to choose a codec that needs less bandwidth"], answer: [1],
      why: "Capping the priority queue means excess voice is dropped rather than queued, protecting the other classes from starvation." },
    { q: "In DRR, what does the deficit counter store?", points: 1,
      options: ["The number of packets that wait in the queue since the last turn", "Unused byte credit, kept for the next turn so a large packet can be sent later", "The priority of the queue, which rises by one after each turn", "The probability of a drop, which rises when the queue is full"], answer: [1],
      why: "Each turn adds the quantum to the deficit counter; unused credit is carried over, so a big packet waits one round rather than being lost." },
    { q: "How many egress queues does a Huawei interface have in this model?", points: 1,
      options: ["1, shared by all classes", "4, one per colour and class", "8, one per service class", "64, one per DSCP value"], answer: [2],
      why: "There are 8 queues per interface (CS7, CS6, EF, AF4–AF1, BE), each given a scheduling discipline." },
    { q: "In WFQ, which packet is sent first?", points: 2,
      options: ["The one with the largest size L, whatever its weight", "The one with the smallest finish time F = max(F_prev, V) + L/W", "The one that arrived first at the router, as in FIFO", "The one with the highest DSCP value of all the queues"], answer: [1],
      why: "WFQ computes a finish time per packet and sends the smallest first; a bigger packet or smaller weight means a later finish time." },
    { q: "Which statements about strict Priority Queuing (PQ) are true?", points: 2,
      options: ["It gives the lowest delay and jitter to the top queue", "Lower queues can be starved if the top queue stays busy", "A greedy high-priority flow can block all others", "It automatically shares bandwidth fairly"], answer: [0, 1, 2],
      why: "PQ gives minimal delay to the top queue but can starve lower queues and lets a greedy flow block everyone. It does not share fairly, that is WFQ." },
    { q: "In CBWFQ, ERP is guaranteed 4000 kbit/s of a 10,000 kbit/s link. If only ERP and Web (2000) are active, what is ERP's weight?", points: 2,
      options: ["0.40", "0.67", "1.00", "0.20"], answer: [1],
      why: "Only active classes count: W_ERP = 4000 / (4000 + 2000) = 0.67. Idle classes release their share." },
    { q: "Which statements about LLQ are true?", points: 2,
      options: ["It gives voice minimal, stable delay via a priority queue", "The priority queue is capped, so excess voice is dropped", "The other classes keep their CBWFQ guarantees", "Voice can use the whole link with no limit"], answer: [0, 1, 2],
      why: "LLQ gives voice low delay from a capped priority queue (excess dropped) while CBWFQ guarantees the rest. Uncapped voice would starve the others." },
    { q: "Voice on a WAN needs a strict delay bound, and the other classes need guaranteed bandwidth. Which algorithm fits?", points: 2,
      options: ["PQ alone (voice first, without limit)", "WFQ alone (a fair share for each flow)", "LLQ (PQ for voice + CBWFQ for the rest)", "FIFO (one queue in arrival order)"], answer: [2],
      why: "LLQ is the standard design: a capped priority queue meets voice's delay bound, and CBWFQ guarantees the other classes." },
    { q: "In DRR, what happens to a packet larger than the current deficit counter?", points: 2,
      options: ["It is dropped, and the unused credit goes to the next queue", "It waits for the next round, and the unused credit is kept", "It is cut into two parts, and the first one is sent at once", "It passes before the others, and the credit becomes negative"], answer: [1],
      why: "DRR keeps the unused byte credit; next turn the quantum is added again, so the big packet is sent a round later rather than discarded." }
  ]
});
