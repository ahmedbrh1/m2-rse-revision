RS.chapter("qos", "congestion-avoidance", {
  lead: "Stopping a queue from ever filling up. Tail Drop punishes everyone at once; RED (Random Early Detection) drops a few packets early as a warning, and WRED (Weighted Random Early Detection) does it per class so the important traffic is protected.",

  youtube: "",

  course: [
    {
      title: "Avoidance versus management",
      source: "Chapter 4, slides 3 and 4",
      html: `
<p>Congestion happens from a <b>speed mismatch</b> (1 Gbit/s LAN → 100 Mbit/s WAN), <b>aggregation</b> (many inputs into one output), or a <b>burst</b>. <small><b>LAN</b> is Local Area Network, the network inside the building. <b>WAN</b> is Wide Area Network, the slower link to the other sites.</small> A buffer absorbs a transient but does not create capacity, so latency, jitter and loss all rise.</p>
<p>There are two complementary responses:</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Avoidance (this chapter)</th><th>Management (next chapter)</th></tr></thead><tbody>
<tr><td>When</td><td><b>Before</b> saturation</td><td><b>During</b> saturation</td></tr>
<tr><td>Action</td><td>Drop early (RED / WRED)</td><td>Schedule the queues (FIFO, PQ, WFQ…). <small><b>FIFO</b>: First In, First Out. <b>PQ</b>: Priority Queuing. <b>WFQ</b>: Weighted Fair Queuing.</small></td></tr>
<tr><td>Target</td><td>TCP flows</td><td>All classes</td></tr>
</tbody></table></div>
<p>Like a <b>progressive speed limit</b> (avoidance) versus a <b>red light</b> (management). This chapter is avoidance.</p>`
    },
    {
      title: "Why Tail Drop is bad for TCP",
      source: "Chapter 4, slides 5 to 9",
      html: `
<p>TCP grows its window (<b>cwnd</b><small>, congestion window: how much TCP sends before it waits for an answer</small>) until it loses a packet, then halves it, the <b>sawtooth</b>. <b>Tail Drop</b> means: when the queue is full, every new packet is rejected. That creates four problems:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Problem</th><th>Why</th></tr></thead><tbody>
<tr><td><b>P1 Global synchronisation</b></td><td>Many TCP flows lose at the same instant, all cut cwnd together, then all rise together → the link is <b>underused</b></td></tr>
<tr><td><b>P2 Indiscriminate drop</b></td><td>Tail Drop is blind to class: a voice packet is discarded exactly like a backup packet</td></tr>
<tr><td><b>P3 Bursty bias</b></td><td>Bursty flows more often meet a full queue and are penalised</td></tr>
<tr><td><b>P4 Throughput collapse</b></td><td>Massive simultaneous retransmissions crash overall throughput</td></tr>
</tbody></table></div>
<p>The conclusion is the whole idea of this chapter: <b>drop a few packets before the queue is full</b>, so flows are warned one at a time instead of all together.</p>`
    },
    {
      title: "RED: the principle and the three zones",
      source: "Chapter 4, slides 10 to 12",
      html: `
<p><b>RED (Random Early Detection)</b> drops packets <b>randomly, before the queue is full</b>. The victim is chosen at random among the active flows, so TCP reads the loss as an early congestion signal and <b>only a few streams slow down</b>, at different times. The decision uses the <b>average</b> queue length (<code>avg</code>), not the instantaneous one, with two thresholds <code>min</code> and <code>max</code>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Zone</th><th>Condition</th><th>Action</th></tr></thead><tbody>
<tr><td>Zone 1</td><td><code>avg &lt; min</code></td><td>No drop (healthy queue)</td></tr>
<tr><td>Zone 2</td><td><code>min ≤ avg &lt; max</code></td><td>Random drop, probability rising with avg</td></tr>
<tr><td>Zone 3</td><td><code>avg ≥ max</code></td><td>Systematic drop (an early Tail Drop)</td></tr>
</tbody></table></div>
<p>The first video moves the queue through the three zones.</p>`
    },
    {
      title: "The drop probability, and why an average",
      source: "Chapter 4, slides 13 to 16",
      html: `
<p>In Zone 2 the drop probability ramps linearly from 0 (at <code>min</code>) to <b>maxp</b> (just before <code>max</code>):</p>
<pre><code>P = maxp × (avg − min) / (max − min)</code></pre>
<p>Example: <code>min=40, max=80, maxp=10%, avg=60</code> → <code>P = 10% × (60−40)/(80−40) = 5%</code>, about 1 packet in 20. At <code>avg=70</code>: <code>P = 10% × 30/40 = 7.5%</code>.</p>
<h4>Why the average, not the instant?</h4>
<p>The instantaneous queue jumps with every packet; reacting to it would punish short, harmless bursts (problem P3). RED smooths it with an <b>EWMA (Exponentially Weighted Moving Average)</b>:</p>
<pre><code>avg = (1 − w) × avg + w × current</code></pre>
<p>with a small weight <b>w</b>, typically <b>1/512</b> (Huawei <code>weighting-constant 9</code>, since 2<sup>9</sup>=512). A spike to 70 barely moves the average, so brief bursts do not trigger drops; only <b>sustained</b> congestion does.</p>`
    },
    {
      title: "WRED: a curve per class",
      source: "Chapter 4, slides 17 to 22",
      html: `
<p>Plain RED has one flaw: <b>one curve for all traffic</b>, so it still cannot protect voice over backup (problem P2 remains), and it does nothing for UDP. <b>WRED (Weighted RED)</b> adds priority: <b>one curve per colour / DSCP / class</b> <small>(DSCP, Differentiated Services Code Point: the class label in the IP header)</small>.</p>
<ul>
<li><b>Green</b> (important): high thresholds, low maxp → <b>protected</b>, dropped last.</li>
<li><b>Yellow</b>: intermediate.</li>
<li><b>Red</b> (out-of-profile<small>, above the contract</small>): low thresholds, high maxp → <b>sacrificed first</b>.</li>
</ul>
<p>The colours come from the marking/policing of the previous chapters: <b>AFx1 = green, AFx2 = yellow, AFx3 = red</b> <small>(AF, Assured Forwarding: the business data; the last number is the drop level)</small>, and <b>EF</b> <small>(Expedited Forwarding: the voice)</small> gets a very low drop probability. The second video shows the three curves at work.</p>
<p>On a Huawei device, a <b>drop-profile</b> holds one class's thresholds (<code>min / max / maxp</code>), referenced in the <code>traffic behavior</code> (MQC<small>, Modular QoS Command-Line Interface</small>). Example profiles: VoIP <small>(Voice over IP: telephone calls)</small> 90/100/2%, ERP <small>(Enterprise Resource Planning: the program that runs the company)</small> 60/90/10%, Best-Effort 30/60/40%. The backup is dropped early and hard, so it slows down first and gives bandwidth to the critical classes.</p>
<div class="extra"><p><b>Note.</b> RED and WRED only help <b>TCP</b>, which slows down after a loss. <b>UDP has no congestion control</b>, so an early drop just loses a packet without reducing the load, which is why voice (UDP) is protected with a near-zero drop curve, not disciplined by RED.</p></div>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The problem</h3><table><tbody>
<tr><td>Tail Drop</td><td>drops only when full, all at once</td></tr>
<tr><td>P1 sync</td><td>flows lose together → underused link</td></tr>
<tr><td>P2 indiscriminate</td><td>voice dropped like backup</td></tr>
<tr><td>Avoidance</td><td>before saturation; management = during</td></tr></tbody></table></div>
<div><h3>RED</h3><table><tbody>
<tr><td>Idea</td><td>random early drop as a signal</td></tr>
<tr><td>Based on</td><td>average queue length (EWMA), not instant</td></tr>
<tr><td>Zones</td><td>&lt;min none · min–max ramp · ≥max all</td></tr>
<tr><td>Formula</td><td>P = maxp × (avg−min)/(max−min)</td></tr>
<tr><td>EWMA</td><td>avg = (1−w)·avg + w·current, w≈1/512</td></tr></tbody></table></div>
<div><h3>WRED</h3><ul>
<li>One curve per colour/DSCP: green protected, red sacrificed first.</li>
<li>AFx1 green, AFx2 yellow, AFx3 red; EF near-zero drop.</li>
<li>Huawei: a drop-profile (min/max/maxp) per class, in traffic behavior.</li></ul></div>
<div><h3>Key points</h3><ul>
<li>Average smooths bursts (fixes P3); only sustained congestion drops.</li>
<li>Example: min40 max80 maxp10% avg70 → P = 7.5%.</li>
<li>UDP responds poorly to RED: no congestion control, so it won't slow down.</li></ul></div>`,

  quiz: [
    { q: "What is the problem with Tail Drop?", points: 1,
      options: ["It drops packets too early, when the queue is still almost empty", "It drops nothing until the queue is full, then rejects every new packet at once", "It drops only the voice, because its packets are the smallest ones", "It never drops anything, so the delay of the queue grows without end"], answer: [1],
      why: "Tail Drop is all-or-nothing: 0% loss up to a full queue, then 100%, which hits many flows at the same moment." },
    { q: "What is TCP global synchronisation?", points: 1,
      options: ["Many TCP flows send at different times: the link is always used at the same level", "Many TCP flows lose packets, slow down and speed up together: the link is underused", "Many TCP flows use the same clock: the packets arrive in the right order", "Many TCP flows share one window: each new flow makes the others slower"], answer: [1],
      why: "When all flows lose at once (Tail Drop), their windows fall and rise in phase, leaving average link use well below 100%." },
    { q: "How does RED drop packets?", points: 1,
      options: ["All at once, when the queue is full and cannot take more", "Randomly, before the queue is full, as an early congestion signal", "By size, the largest packets first, to free more memory", "By age, the oldest packets first, as they are already late"], answer: [1],
      why: "RED drops a few random packets early so individual flows slow down at different times, avoiding synchronisation." },
    { q: "On what does RED base its decision?", points: 1,
      options: ["The instantaneous queue length", "The average queue length (an EWMA)", "The packet's DSCP only", "The number of flows in the queue"], answer: [1],
      why: "RED uses the average (smoothed) queue length, so short bursts do not trigger drops; only sustained congestion does." },
    { q: "Why does RED use an average instead of the instantaneous queue length?", points: 1,
      options: ["To react at once to each short peak, even when it is harmless", "To tolerate short harmless bursts and respond only to sustained congestion", "To replace the instant value, which a router cannot measure", "To save memory, because an average is stored in fewer bits"], answer: [1],
      why: "The instantaneous size spikes with each burst; the smoothed average ignores brief bursts and reacts to real trends (fixing the bursty-bias problem)." },
    { q: "What is the RED drop-probability formula in the ramp zone?", points: 1,
      options: ["P = maxp × (max − avg) / (max + min)", "P = maxp × (avg − min) / (max − min)", "P = (avg + min) / (max × maxp)", "P = maxp × avg / (max × min)"], answer: [1],
      why: "Between min and max the probability rises linearly from 0 to maxp: P = maxp × (avg − min) / (max − min)." },
    { q: "What is the difference between RED and WRED?", points: 1,
      options: ["RED has one curve per class; WRED has one for all, so every flow is equal", "RED has one curve for all; WRED has one per class, so it can protect some flows", "RED works before the queue is full; WRED works after it, when all is lost", "RED drops packets by chance; WRED drops the packets with the largest size"], answer: [1],
      why: "WRED adds per-class differentiation: green is protected, red (out-of-profile) is dropped first, which plain RED cannot do." },
    { q: "Congestion avoidance (RED/WRED) acts…", points: 1,
      options: ["During saturation, by choosing the next queue; scheduling acts before it", "Before saturation, by dropping early; queue scheduling (management) acts during it", "After saturation, by sending lost packets again; scheduling acts during it", "At any time, by reserving bandwidth; queue scheduling is then not needed"], answer: [1],
      why: "Avoidance drops early to prevent congestion; congestion management (queuing/scheduling, next chapter) acts once queues are already full." },
    { q: "Compute the RED drop probability for min=40, max=80, maxp=10%, avg=70.", points: 2,
      options: ["5%", "7.5%", "10%", "2.5%"], answer: [1],
      why: "P = 10% × (70 − 40) / (80 − 40) = 10% × 30/40 = 7.5%." },
    { q: "Which are the problems Tail Drop causes?", points: 2,
      options: ["Global synchronisation of TCP flows", "Indiscriminate dropping (no class distinction)", "Penalising bursty flows and collapsing throughput", "Dropping packets at random before the queue is full"], answer: [0, 1, 2],
      why: "Tail Drop causes synchronisation, indiscriminate drops, bursty bias and throughput collapse. The early random drop is the work of RED." },
    { q: "In WRED, how are the colours treated?", points: 2,
      options: ["Green has high thresholds and low maxp, so it is protected", "Red has low thresholds and high maxp, so it is dropped first", "AFx3 is red and dropped before AFx1 (green)", "EF is dropped first of all"], answer: [0, 1, 2],
      why: "WRED protects green (high thresholds, low maxp) and sacrifices red first (low thresholds, high maxp). AFx1=green, AFx3=red. EF gets a near-zero drop curve, not the first to go." },
    { q: "Why does UDP traffic respond poorly to RED?", points: 2,
      options: ["UDP has larger packets: they do not fit in the queue that RED controls", "UDP has no congestion control: after a loss, it continues at the same speed", "UDP is faster than TCP: its packets pass before RED can choose them", "UDP has no port numbers: RED cannot know to which flow a packet belongs"], answer: [1],
      why: "RED relies on senders reacting to loss. UDP does not, so dropping it early only harms it; voice (UDP) is instead protected with a near-zero drop curve." },
    { q: "In RED, what happens in each of the three zones (avg < min, min ≤ avg < max, avg ≥ max)?", points: 2,
      options: ["Systematic drop, then random drop with falling probability, then no drop", "No drop, then random drop with rising probability, then systematic drop", "Random drop, then no drop because the queue is watched, then random drop", "No drop, then systematic drop of the large packets, then random drop"], answer: [1],
      why: "Below min: no drop. Between min and max: random drops ramping to maxp. Above max: drop everything, like an early Tail Drop." },
    { q: "Which Huawei object holds a class's RED/WRED thresholds (min/max/maxp)?", points: 2,
      options: ["The traffic classifier, applied on the interface (MQC)", "The drop-profile, referenced in the traffic behavior (MQC)", "The access list, referenced in the traffic classifier", "The scheduler, configured on the physical interface"], answer: [1],
      why: "A drop-profile stores the min/max/maxp (per colour) for a class, and is applied inside the traffic behavior in MQC." }
  ]
});
