RS.chapter("qos", "introduction", {
  lead: "Why a network that treats every packet the same cannot carry voice, video and backups together, and the DiffServ architecture (Differentiated Services) that fixes it by sorting traffic into classes.",

  youtube: "",

  course: [
    {
      title: "Best-Effort and why it fails",
      source: "Chapter 1, slides 4 to 7 and 23 to 25",
      html: `
<p>A traditional IP network is <b>best-effort</b>: it makes no promise about delivery. There is <b>no resource reservation</b>, <b>no traffic differentiation</b> and <b>no performance guarantee</b>. Every packet, voice, video, ERP <small>(Enterprise Resource Planning: the program that runs a company, with its orders, stock and pay)</small>, email, backup, shares <b>one FIFO queue</b> (first in, first out) and competes equally.</p>
<p>Think of one shared road with no priority lane: when it is busy, everyone waits, including the ambulance. The problem appears under <b>congestion</b>:</p>
<ul>
<li>Offered load exceeds the link capacity.</li>
<li>Buffers fill, so <b>queuing delay</b> rises.</li>
<li>Buffers overflow, so new packets are <b>dropped</b>.</li>
</ul>
<p>Best-effort is simple and scales to the whole Internet, but its quality is <b>unpredictable under load</b>, and it cannot offer a differentiated service. That is what <b>QoS (Quality of Service)</b> fixes: it arbitrates between competing applications.</p>`
    },
    {
      title: "The five QoS metrics",
      source: "Chapter 1, slides 8 to 18",
      html: `
<p>QoS is measured on five metrics:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Metric</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>Bandwidth</b></td><td>The link's capacity, in bit/s. Finite, shared by all services.</td></tr>
<tr><td><b>Latency (delay)</b></td><td>End-to-end travel time, in milliseconds. Accumulates at every hop.</td></tr>
<tr><td><b>Jitter</b></td><td>The <b>variation</b> of the delay between packets. Destroys playout timing for voice and video.</td></tr>
<tr><td><b>Packet loss</b></td><td>Packets discarded when queues overflow.</td></tr>
<tr><td><b>Availability</b></td><td>The share of time the service is usable, end to end. The headline figure in an SLA <small>(Service Level Agreement: the contract that says which quality the operator must deliver)</small>.</td></tr>
</tbody></table></div>
<p><b>Delay has four components</b>: <b>processing</b> (header lookup), <b>queuing</b> (waiting in a buffer), <b>serialization</b> (putting bits onto the medium) and <b>propagation</b> (signal travel time). The total is their sum. Only queuing delay is affected by QoS; the others are mostly fixed.</p>
<p><b>Availability</b> is often quoted in "nines": 99% allows ~3.65 days of downtime a year, 99.9% ~8.8 hours, 99.99% ~53 minutes, 99.999% ~5 minutes. Each extra nine costs far more to engineer.</p>`
    },
    {
      title: "Every application wants something different",
      source: "Chapter 1, slides 6, 16 and 19",
      html: `
<p>The core difficulty: applications have <b>conflicting</b> needs, and you cannot optimise bandwidth, delay and loss all at once.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Traffic</th><th>Needs</th></tr></thead><tbody>
<tr><td><b>Voice</b> (real-time)</td><td>Low delay, very low jitter, almost no loss. Low bandwidth.</td></tr>
<tr><td><b>Video</b></td><td>Sustained bandwidth and stable delivery.</td></tr>
<tr><td><b>ERP / business</b></td><td>Reliability and predictable response time.</td></tr>
<tr><td><b>Email</b> (elastic)</td><td>Tolerates delay with no user impact.</td></tr>
<tr><td><b>Backup</b> (bulk)</td><td>Throughput only; delay is irrelevant.</td></tr>
</tbody></table></div>
<p><b>TCP vs UDP under loss</b>: TCP <small>(Transmission Control Protocol)</small> detects a lost segment and <b>retransmits</b> it, but each retransmission adds a full round trip of delay. UDP <small>(User Datagram Protocol)</small> has <b>no recovery</b> at all. Voice uses UDP, and a voice packet that arrives late is already useless, so for voice, retransmission would not help anyway. The right treatment depends entirely on the application.</p>`
    },
    {
      title: "Three QoS models",
      source: "Chapter 1, slides 22 to 25 and 39",
      html: `
<p>Three architectures emerged, differing in how finely they classify traffic and how well they scale.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Model</th><th>Idea</th><th>Trade-off</th></tr></thead><tbody>
<tr><td><b>Best-Effort</b></td><td>No control at all</td><td>Simple, scales to the Internet; no guarantee</td></tr>
<tr><td><b>IntServ</b> <small>(Integrated Services)</small></td><td>Reserve resources <b>per individual flow</b></td><td>Strong per-flow guarantees; scales very poorly</td></tr>
<tr><td><b>DiffServ</b> <small>(Differentiated Services)</small></td><td>Treat traffic as a <b>few aggregated classes</b></td><td>Scalable class-based differentiation; soft (relative) QoS</td></tr>
</tbody></table></div>
<p>Only <b>IntServ</b> performs a real resource reservation. <b>DiffServ</b> is the practical balance of control and scale, and is the industry standard, the focus of this whole module.</p>`
    },
    {
      title: "IntServ and RSVP",
      source: "Chapter 1, slides 26 to 34",
      html: `
<p><b>IntServ (Integrated Services)</b> reserves resources <b>end to end before sending</b>. Every flow is tracked individually, and <b>admission control</b> rejects what cannot be served. Signalling is carried by <b>RSVP (Resource Reservation Protocol)</b>:</p>
<ol>
<li>The sender emits a <b>PATH</b> message downstream.</li>
<li>The receiver works out the resources it needs.</li>
<li>The receiver returns a <b>RESV</b> <small>(reservation)</small> message upstream to reserve.</li>
<li>Each router admits or rejects the reservation.</li>
<li>Routers keep <b>soft state</b>, so reservations must be <b>refreshed</b> periodically or they expire.</li>
</ol>
<p>Its service classes: <b>Guaranteed</b> (firm delay/bandwidth bound), <b>Controlled Load</b> (like a lightly loaded network), and Best-Effort.</p>
<p><b>Why it did not scale</b>: every router keeps state for every flow, and a core router can see hundreds of thousands of flows. State tables and refresh signalling grow faster than router memory and CPU. Like a train where <b>every passenger reserves a numbered seat</b>: predictable, but millions of individual bookings become unmanageable, and reserved-but-unused capacity is wasted.</p>`
    },
    {
      title: "DiffServ: intelligence at the edge, speed in the core",
      source: "Chapter 1, slides 35 to 51",
      html: `
<p><b>DiffServ (Differentiated Services)</b> groups traffic into a small number of <b>classes</b>. Each packet carries a <b>DSCP</b> label in its header <small>(Differentiated Services Code Point: a number from 0 to 63 that says the class of the packet)</small>; core routers act only on that label and keep <b>no per-flow state</b>. There is no end-to-end reservation. Like a train where the <b>ticket class</b> decides your treatment: no seat is reserved, but you get the service you paid for.</p>
<p>A <b>DiffServ domain</b> is an administrative boundary where DSCP values mean the same thing throughout. It has two kinds of node:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Node</th><th>Job</th></tr></thead><tbody>
<tr><td><b>DS edge nodes</b> <small>(DS: Differentiated Services)</small></td><td>Entry/exit. <b>Classify</b> each packet, <b>mark</b> its class, and <b>condition</b> it (police/shape) to the agreed profile <small>(police: drop what is too much; shape: make it wait)</small>. Here individual apps are still visible.</td></tr>
<tr><td><b>DS core nodes</b></td><td>Forward at high speed. They <b>trust</b> the DSCP marking, never re-classify, and <b>schedule</b> between queues during congestion. No per-flow state, so the core scales.</td></tr>
</tbody></table></div>
<p>Classify <b>once, at the edge</b>; trust in the core. A <b>Per-Hop Behaviour (PHB)</b> is the forwarding treatment a class gets, applied independently at each hop with no signalling. It defines <b>relative</b> behaviour, not an absolute bandwidth guarantee. The first video contrasts best-effort with this; the second follows a packet through a domain.</p>
<h4>The QoS processing pipeline</h4>
<p><b>Identify</b> (classify) → <b>Label</b> (mark DSCP) → <b>Condition</b> (policing and shaping) → <b>Manage</b> (queue management, WRED<small>: Weighted Random Early Detection, which drops a few packets before the queue is full, the least important first</small>) → <b>Forward</b> (scheduling). Chapters 2 to 6 of this module are exactly these stages.</p>`
    },
    {
      title: "The per-hop behaviours: EF, AF, BE, CS",
      source: "Chapter 1, slides 52 to 55",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>PHB</th><th>What it gives</th><th>For</th></tr></thead><tbody>
<tr><td><b>EF</b> (Expedited Forwarding)</td><td>The premium class: lowest possible delay and jitter, near-zero loss, served before others</td><td>Voice, critical real-time signalling</td></tr>
<tr><td><b>AF</b> (Assured Forwarding)</td><td>Four classes AF1–AF4, each with <b>drop precedences</b> <small>(they say which packets are dropped first)</small>. Guarantees a <b>minimum share</b>, not strict priority</td><td>Business apps needing reliability more than ultra-low delay</td></tr>
<tr><td><b>BE</b> (Best Effort)</td><td>No assurance; uses whatever is left. DSCP <b>0</b>, the implicit default</td><td>Web, email, file transfer (elastic)</td></tr>
<tr><td><b>CS</b> (Class Selectors)</td><td>CS0–CS7, backward compatible with the old IP Precedence bits <small>(a priority from 0 to 7)</small>. A <b>relative</b> ranking only, no measurable assurance</td><td>CS6/CS7 network control (routing); CS1 scavenger (below best effort)</td></tr>
</tbody></table></div>
<p>The crucial distinction: <b>EF is strict priority</b> (served first); <b>AF guarantees a share, not precedence</b>; <b>CS only ranks</b> classes and promises nothing measurable. Only EF and AF define a real forwarding assurance.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The problem</h3><table><tbody>
<tr><td>Best-effort</td><td>one FIFO queue, no guarantees</td></tr>
<tr><td>Congestion</td><td>load &gt; capacity → delay → drops</td></tr>
<tr><td>Five metrics</td><td>bandwidth, latency, jitter, loss, availability</td></tr>
<tr><td>Delay parts</td><td>processing, queuing, serialization, propagation</td></tr>
<tr><td>Conflict</td><td>apps need different, opposing things</td></tr></tbody></table></div>
<div><h3>Three models</h3><table><tbody>
<tr><td>Best-Effort</td><td>no control; scales; no guarantee</td></tr>
<tr><td>IntServ</td><td>reserve per flow (RSVP); poor scale</td></tr>
<tr><td>DiffServ</td><td>few classes, DSCP label; scales</td></tr>
<tr><td>RSVP</td><td>PATH down, RESV up, soft state, refresh</td></tr></tbody></table></div>
<div><h3>DiffServ</h3><ul>
<li>Edge: classify, mark DSCP, condition. Core: trust label, forward, schedule (stateless).</li>
<li>PHB: a class's per-hop treatment; relative, not an absolute guarantee.</li>
<li>Pipeline: classify → mark → police/shape → queue mgmt/WRED → schedule.</li></ul></div>
<div><h3>PHBs</h3><ul>
<li>EF: premium, strict priority, low delay/jitter/loss → voice.</li>
<li>AF (AF1–AF4, drop precedences): guarantees a share, not priority → business.</li>
<li>BE: default, DSCP 0, no assurance → web/email.</li>
<li>CS (CS0–CS7): legacy ranking only; CS6/7 control, CS1 scavenger.</li></ul></div>`,

  quiz: [
    { q: "How does a best-effort network handle traffic?", points: 1,
      options: ["Each flow reserves its own bandwidth before the first packet", "All packets share one FIFO queue with no differentiation or guarantee", "Real-time packets wait until all the other packets have left", "Each packet is served by its DSCP label, the highest one first"], answer: [1],
      why: "Best-effort offers no reservation, no differentiation and no guarantee: every packet competes in one shared FIFO queue." },
    { q: "What are the five QoS performance metrics?", points: 1,
      options: ["Speed, distance, colour, cost, number of users", "Bandwidth, latency, jitter, packet loss, availability", "Voice, video, data, email, backup of files", "Marking, policing, shaping, queuing, scheduling"], answer: [1],
      why: "The five metrics are bandwidth, latency (delay), jitter, packet loss and availability." },
    { q: "What is jitter?", points: 1,
      options: ["The total delay of one packet", "The variation of the delay between packets", "The share of the lost packets", "The time when a link is available"], answer: [1],
      why: "Jitter is the variation in packet delay; it destabilises playout timing and is critical for voice and interactive video." },
    { q: "Which QoS model reserves resources per individual flow?", points: 1,
      options: ["Best-Effort (one queue)", "IntServ (using RSVP)", "DiffServ (using DSCP)", "None of them"], answer: [1],
      why: "IntServ reserves resources end-to-end per flow, signalled by RSVP, and uses admission control." },
    { q: "In DiffServ, how is a packet's class carried?", points: 1,
      options: ["In a separate reservation message", "In a DSCP label in the packet header", "In the payload", "It is not carried; each router guesses"], answer: [1],
      why: "Each packet carries a DSCP marking; core routers act on that label and keep no per-flow state." },
    { q: "In a DiffServ domain, where is traffic classified in detail?", points: 1,
      options: ["At the core nodes; the edge only forwards the packets", "At the edge (ingress) nodes; the core trusts the marking", "At the last node, just before the packet reaches the receiver", "At every node; each router reads all the fields again"], answer: [1],
      why: "The edge classifies, marks and conditions; the stateless core simply trusts the DSCP label and forwards." },
    { q: "Which per-hop behaviour is the premium class used for voice?", points: 1,
      options: ["Best Effort (BE)", "Expedited Forwarding (EF)", "Class Selector CS1", "Assured Forwarding AF1"], answer: [1],
      why: "EF gives the lowest delay and jitter and near-zero loss, served before other classes, ideal for the voice bearer." },
    { q: "What does a Per-Hop Behaviour (PHB) define?", points: 1,
      options: ["How much bandwidth one flow receives: an absolute value, guaranteed end to end", "How a class is treated at each hop: a relative, local behaviour without signalling", "How a flow reserves its path: a request that travels through all the routers", "How a packet chooses its route: a cost that is calculated at each router"], answer: [1],
      why: "A PHB is the local, stateless forwarding treatment a class receives at each hop; it is relative, not an absolute guarantee." },
    { q: "Which are the four components of end-to-end delay?", points: 2,
      options: ["Processing (header lookup)", "Queuing (buffer waiting)", "Serialization (bits onto the medium)", "Propagation (signal travel)", "Jitter (variation of the delay)"], answer: [0, 1, 2, 3],
      why: "Total delay is the sum of processing, queuing, serialization and propagation delays; QoS mainly affects the queuing part. Jitter is not a part of the delay: it says how much the delay changes." },
    { q: "Why does DiffServ scale where IntServ does not?", points: 2,
      options: ["Its core routers have faster cables; IntServ only works on slow serial links", "Its core routers only read a class label; IntServ keeps a state for every flow", "Its core routers reserve more bandwidth; IntServ shares one reservation", "Its core routers signal each flow with RSVP; IntServ has no signalling at all"], answer: [1],
      why: "IntServ keeps per-flow state and signalling on every hop, which collapses at core scale. DiffServ aggregates into classes and keeps the core stateless." },
    { q: "Match the traffic to its main need. Which statements are correct?", points: 2,
      options: ["Voice needs low delay and very low jitter", "Video needs sustained bandwidth and stable delivery", "Backup needs throughput and tolerates delay", "Email needs the lowest possible latency"], answer: [0, 1, 2],
      why: "Voice is delay/jitter-sensitive, video needs bandwidth, backup just needs throughput. Email is elastic and tolerates delay, so low latency is not its priority." },
    { q: "How do TCP and UDP behave under packet loss, and why does it matter for voice?", points: 2,
      options: ["Both send lost data again, so voice only needs a buffer that is large enough", "TCP sends lost data again; UDP does not, and for voice a late packet is useless", "UDP sends lost data again; TCP does not, so voice must always travel over TCP", "Neither notices the loss, so voice and files suffer in exactly the same way"], answer: [1],
      why: "TCP recovers by retransmission at the cost of delay; UDP has no recovery. Voice runs on UDP and cannot use a late packet, so loss and delay must be prevented, not repaired." },
    { q: "How does Assured Forwarding (AF) differ from Expedited Forwarding (EF)?", points: 2,
      options: ["AF is served first; EF guarantees a minimum share and has drop precedences", "EF is served first; AF guarantees a minimum share and has drop precedences", "EF and AF give the same service; only the number of the DSCP is different", "AF is the default class, with DSCP 0; EF is the class of the large files"], answer: [1],
      why: "EF is the premium strict-priority class; AF (AF1–AF4, with drop precedences) assures a share of resources but not absolute precedence. BE is the DSCP-0 default." },
    { q: "What is the correct order of the QoS processing pipeline?", points: 2,
      options: ["Schedule → mark → classify → police/shape → WRED", "Classify → mark → police/shape → WRED → schedule", "Mark → schedule → WRED → classify → police/shape", "WRED → police/shape → schedule → mark → classify"], answer: [1],
      why: "First identify (classify), then label (mark DSCP), then condition (policing/shaping), then manage congestion (queue management/WRED), then forward (scheduling)." }
  ]
});
