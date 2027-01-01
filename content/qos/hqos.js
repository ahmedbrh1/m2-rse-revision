RS.chapter("qos", "hqos", {
  lead: "Eight queues per port cannot promise each customer a rate. Hierarchical QoS stacks the policy in levels, port, subscriber, service, so every family and every service gets its own guarantee.",

  youtube: "",

  course: [
    {
      title: "Why 8 queues are not enough",
      source: "Chapter 6, slides 3 to 5",
      html: `
<p>Ordinary QoS gives an interface <b>8 queues</b> (Q0–Q7), one per <b>class</b> (BE, AF, EF, CS). <small><b>BE</b> is Best Effort (the default), <b>AF</b> Assured Forwarding (business data), <b>EF</b> Expedited Forwarding (voice), <b>CS</b> Class Selector (control of the network).</small> But those queues are <b>shared by all users</b>, so the view is <b>class-level, not user-level</b>. Three limitations follow:</p>
<ol>
<li><b>No user distinction</b>: everyone's packets share one queue per class.</li>
<li><b>No service per user</b>: one user's VoIP <small>(Voice over IP: telephone calls)</small> competes with another user's flows, A's VoIP = B's VoIP.</li>
<li><b>No multi-tenant isolation</b>: tenants <small>(several customers on the same equipment)</small> on one port cannot be separated.</li>
</ol>
<p>So you cannot promise a <b>rate per customer</b>. Example: three families share one access device and one uplink <small>(the link to the Internet)</small>, and you must guarantee <b>10 / 20 / 30 Mbit/s at the same time</b>, while family C's big download must not hurt family A's voice. Traditional QoS sees classes, not families. The fix is to add <b>user levels above the queues</b>: <b>HQoS</b> <small>(Hierarchical Quality of Service)</small>.</p>`
    },
    {
      title: "The three levels of HQoS",
      source: "Chapter 6, slides 6 to 11",
      html: `
<p><b>Hierarchical QoS</b> stacks QoS policies on several levels; each level has its own queues, shaper and scheduler. Traffic is scheduled bottom-up, from the flow to the port, and a rate is enforced at <b>every</b> level:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Level</th><th>Name</th><th>Scope</th></tr></thead><tbody>
<tr><td><b>1</b></td><td><b>Port Queue (PQ)</b></td><td>The root: one per interface. A global shaper caps the whole port (e.g. 100 Mbit/s) and schedules the subscribers. <small>Careful: here <b>PQ</b> is Port Queue. In the chapter on scheduling, <b>PQ</b> is Priority Queuing.</small></td></tr>
<tr><td><b>2</b></td><td><b>Subscriber Queue (SQ)</b></td><td>One per subscriber (a user, VLAN or family). <small>A <b>VLAN</b> (Virtual Local Area Network) is a separate network made inside the same switches.</small> Its own contract shaping (CIR/PIR) <b>isolates</b> that user from the others. <small><b>CIR</b> is Committed Information Rate, the guaranteed rate. <b>PIR</b> is Peak Information Rate, the maximum.</small></td></tr>
<tr><td><b>3</b></td><td><b>Flow Queue (FQ)</b></td><td>The leaves: one per service (VoIP, IPTV, HSI), mapped from EF/AF41/BE, with its own scheduling and WRED. Where the packet actually waits. <small><b>IPTV</b> is Internet Protocol Television, <b>HSI</b> is High-Speed Internet (the web and the downloads), <b>WRED</b> is Weighted Random Early Detection (early drops, the least important packets first).</small></td></tr>
</tbody></table></div>
<p>So the tree is <b>Port → Subscribers → Flows</b>: one port of 100 Mbit/s, three families (10, 20, 30 Mbit/s), six flow leaves. The contracts sum to 60 ≤ 100 Mbit/s. The first video follows a packet up the three levels.</p>`
    },
    {
      title: "Parent and child policies",
      source: "Chapter 6, slides 12 and 19 to 23",
      html: `
<p>HQoS is built with <b>nested MQC</b> <small>(Modular QoS Command-Line Interface)</small>, two policies that fit one inside the other:</p>
<ul>
<li>The <b>child policy</b> is the treatment of each <b>service</b>: a classifier per service (by DSCP<small>, the class label in the IP header: Differentiated Services Code Point</small>) and a behavior that sets the queue, shaping and WRED (EF → LLQ capped, AF41 → guaranteed, BE → WFQ remainder). <small><b>LLQ</b> is Low Latency Queuing, a priority queue with a limit. <b>WFQ</b> is Weighted Fair Queuing, a share by weight.</small></li>
<li>The <b>parent policy</b> is the contract of each <b>subscriber</b>: a classifier that identifies the subscriber (by VLAN), and a behavior that <b>shapes the whole subscriber</b> (<code>gts cir</code>) and <b>calls the child policy</b>.</li>
</ul>
<p>So the <b>parent shapes the aggregate</b>, the <b>child shares it</b>. You apply the parent on the interface, outbound. <b>Build order matters: the child must exist before the parent can call it.</b> The port itself is shaped separately (<code>qos gts any cir 100000</code>).</p>`
    },
    {
      title: "Scheduling, shaping and dropping at every level",
      source: "Chapter 6, slides 13 to 15 and 18",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Port (PQ)</th><th>Subscriber (SQ)</th><th>Flow (FQ)</th></tr></thead><tbody>
<tr><td><b>Shaping</b></td><td>Port rate (100 Mbit/s)</td><td>Contract (10/20/30)</td><td>Service cap (VoIP 1 Mbit/s)</td></tr>
<tr><td><b>Scheduling</b></td><td>WFQ across subscribers</td><td>PQ + WFQ across services <small>(PQ is Priority Queuing here: the voice first)</small></td><td>FIFO inside the queue <small>(First In, First Out)</small></td></tr>
<tr><td><b>Dropping</b></td><td>Tail drop / WRED on the port buffer</td><td>WRED per subscriber</td><td>WRED per colour</td></tr>
</tbody></table></div>
<p><b>Hierarchical scheduling</b>: the decision goes top-down (pick a subscriber, then a service), while packets flow bottom-up. <b>Hierarchical shaping</b>: one shaper per level in series, so the <b>effective rate = min(flow, subscriber, port)</b>, the <b>strictest ceiling on the path wins</b>. If a flow is capped at 6 Mbit/s inside a 10 Mbit/s subscriber on a 100 Mbit/s port, it gets <b>6 Mbit/s</b>. The second video shows this.</p>`
    },
    {
      title: "Two helper queues, and the design",
      source: "Chapter 6, slides 16, 17, 26 and 27",
      html: `
<p>Two extra nodes keep the tree workable:</p>
<ul>
<li><b>Dummy Queue (DQ)</b>: an <b>empty placeholder</b> that keeps a subscriber's node in the tree when they have <b>no active service</b>. It uses no bandwidth, and is replaced by a real flow when traffic starts, so the tree shape is fixed in advance.</li>
<li><b>Group Queue (GQ)</b>: groups several subscribers under <b>one policy</b> (typically a whole <b>building</b>). It sits between the port and the SQs, with its own group shaping, while each SQ keeps its own contract. A fourth control point.</li>
</ul>
<h4>The residential ISP design</h4>
<p><small>An <b>ISP</b> (Internet Service Provider) is the company that sells the Internet access.</small> One 100 Mbit/s uplink, three families, six services. VoIP (EF) → LLQ, IPTV (AF41) → AF, HSI (BE) → WFQ. Contracts 10 + 20 + 30 = 60 Mbit/s, leaving 40 Mbit/s spare. One parent policy lists the three subscribers; three child policies (CHILD-A/B/C) hold their services. The result: every family and every service honoured at once, voice always first, nobody able to starve a neighbour.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The problem</h3><table><tbody>
<tr><td>8 queues</td><td>per interface, one per class, shared by all</td></tr>
<tr><td>Limit 1</td><td>no user distinction</td></tr>
<tr><td>Limit 2</td><td>no service per user (A's VoIP = B's VoIP)</td></tr>
<tr><td>Limit 3</td><td>no multi-tenant isolation</td></tr></tbody></table></div>
<div><h3>The three levels</h3><table><tbody>
<tr><td>Port (PQ)</td><td>root; shapes the whole port; WFQ over subscribers</td></tr>
<tr><td>Subscriber (SQ)</td><td>one per user/VLAN; contract shaping; isolates</td></tr>
<tr><td>Flow (FQ)</td><td>one per service (VoIP/IPTV/HSI); PQ/WFQ + WRED</td></tr></tbody></table></div>
<div><h3>Policies and mechanisms</h3><ul>
<li>Parent policy = subscriber contract (shaping) + nested child policy.</li>
<li>Child policy = per-service queue, shaping, WRED. Build child before parent.</li>
<li>Each level shapes (ceiling), schedules (PQ/WFQ), drops (WRED).</li>
<li>Effective rate = min(flow, subscriber, port): the strictest ceiling wins.</li></ul></div>
<div><h3>Helper queues</h3><ul>
<li>Dummy Queue (DQ): empty placeholder, keeps a node with no active service.</li>
<li>Group Queue (GQ): groups several SQs (a building) under one shaping policy.</li>
<li>Design: 100M port → 3 subscribers (10/20/30) → 6 services; voice first.</li></ul></div>`,

  quiz: [
    { q: "Why can 8 per-interface queues not guarantee a rate per user?", points: 1,
      options: ["All the users have their own eight queues, but the port is too fast for them", "All the users share them, one per class: QoS works by class, not by user", "The users are not in any class, so all their packets go to the last queue", "The queues only work at the entrance, and the users are at the exit"], answer: [1],
      why: "With one queue per class shared by everyone, there is no way to give each user or service its own guarantee." },
    { q: "What are the three levels of HQoS, from root to leaf?", points: 1,
      options: ["Flow Queue (FQ), Subscriber Queue (SQ), Port Queue (PQ)", "Port Queue (PQ), Subscriber Queue (SQ), Flow Queue (FQ)", "Class Queue (CQ), VLAN Queue (VQ), Group Queue (GQ)", "Priority Queue (EF), Assured Queue (AF), Default Queue (BE)"], answer: [1],
      why: "Level 1 is the Port Queue (root), level 2 the Subscriber Queue (per user), level 3 the Flow Queue (per service)." },
    { q: "What is the Subscriber Queue (SQ) level for?", points: 1,
      options: ["One queue per service, where the packets really wait", "One node per subscriber, with the rate of the contract", "One shaper for the port, with the rate of the link", "One class for the voice of all the subscribers"], answer: [1],
      why: "Each SQ represents one subscriber (user/VLAN/family), shaped to its contract, which isolates it from other users." },
    { q: "What does the Flow Queue (FQ) level hold?", points: 1,
      options: ["One node per subscriber (Ali, Sara), with the rate of the contract", "One queue per service (VoIP, IPTV, HSI), where the packet actually waits", "One shaper for the port, which limits the total of all the users", "One rule per building (group), which limits several subscribers"], answer: [1],
      why: "The FQ leaves hold one queue per service, mapped from classes like EF/AF41/BE, each with its own scheduling and WRED." },
    { q: "What does a parent policy contain in HQoS?", points: 1,
      options: ["The routing table of the subscriber, its address, and its DNS server", "The subscriber's classifier, its contract shaping, and a nested child policy", "Only the shaping of the physical port, without any other policy inside", "Only the DSCP values of the services, without any limit on the rate"], answer: [1],
      why: "The parent identifies the subscriber (VLAN), shapes the whole subscriber, and calls the child policy that handles the services." },
    { q: "What does a child policy define?", points: 1,
      options: ["The total rate of the physical port: for all users and all services", "The per-service treatment: queue, shaping and WRED for VoIP, IPTV, HSI", "The VLAN and the address of one subscriber: to find its contract", "The route of each packet: next hop, cost and outgoing interface"], answer: [1],
      why: "The child policy sets each service's queue (e.g. EF→LLQ), shaping and WRED; the parent shapes the aggregate and calls it." },
    { q: "In hierarchical shaping, what is a flow's effective rate?", points: 1,
      options: ["The sum of the flow, subscriber and port ceilings (they are added)", "The minimum of the flow, subscriber and port ceilings (the strictest wins)", "The ceiling of the port, because it is the last level (the root)", "The average of the flow, subscriber and port ceilings"], answer: [1],
      why: "Shapers are in series, so the tightest ceiling on the path limits the flow: effective rate = min(flow, subscriber, port)." },
    { q: "How is traffic scheduled in HQoS?", points: 1,
      options: ["Only at the port, where one rate is enforced for all", "Bottom-up, from the flow to the port, with a rate enforced at every level", "Top-down, from the port to the flow, without any rate", "At random, between the queues that contain a packet"], answer: [1],
      why: "Traffic aggregates upward from flow to subscriber to port, and each level shapes and schedules its children." },
    { q: "A flow is capped at 6 Mbit/s, inside a subscriber shaped to 10 Mbit/s, on a 100 Mbit/s port. What rate does the flow get?", points: 2,
      options: ["100 Mbit/s", "10 Mbit/s", "6 Mbit/s", "116 Mbit/s"], answer: [2],
      why: "Effective rate = min(6, 10, 100) = 6 Mbit/s. The strictest ceiling on the path wins." },
    { q: "Which are the limitations of traditional (non-hierarchical) QoS?", points: 2,
      options: ["It cannot distinguish one user from another", "One user's VoIP competes with another user's flows", "Tenants on a shared port cannot be isolated", "It cannot mark DSCP"], answer: [0, 1, 2],
      why: "Traditional QoS is class-level: no user distinction, no per-user service, no multi-tenant isolation. It can still mark DSCP; that is not a limitation here." },
    { q: "What is a Dummy Queue (DQ)?", points: 2,
      options: ["A queue that drops every packet of a subscriber who has not paid the contract", "An empty place that keeps an inactive subscriber in the tree, without bandwidth", "A second priority queue that is used only when the first one is already full", "A copy of the port queue that takes its place when the interface goes down"], answer: [1],
      why: "A DQ holds a subscriber's place in the hierarchy while it is idle, consuming no bandwidth, and is replaced by a real flow when traffic starts." },
    { q: "What is a Group Queue (GQ) used for?", points: 2,
      options: ["To put several services in one queue, when a subscriber has only one contract", "To put several subscribers under one limit, while each keeps its own contract", "To drop the red packets of a whole building before they reach their queue", "To mark all the packets of a building with the same DSCP value"], answer: [1],
      why: "A GQ sits between the port and the SQs, shaping a group (such as a building) as a whole, while each subscriber keeps its individual rate." },
    { q: "At each HQoS level, which three mechanisms are applied?", points: 2,
      options: ["Shaping (a rate ceiling)", "Scheduling (PQ / WFQ choosing who is served)", "Dropping (a WRED profile)", "Marking (a new DSCP at every level)"], answer: [0, 1, 2],
      why: "Every level shapes (a ceiling), schedules (PQ/WFQ) and drops (WRED). Nothing is marked again: the classifiers read the DSCP that the packet already has." },
    { q: "What is the correct build order for HQoS policies?", points: 2,
      options: ["First the parent, then the child that calls it, then apply the child inbound", "First the child, then the parent that calls it, then apply the parent outbound", "First apply both on the interface, then create the child and the parent", "First the classifiers of the core, then the child, then remove the parent"], answer: [1],
      why: "Build bottom-up: create the child (per-service) policy first, then the parent (per-subscriber) that nests it, and apply the parent outbound." }
  ]
});
