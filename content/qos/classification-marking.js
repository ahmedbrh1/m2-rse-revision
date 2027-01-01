RS.chapter("qos", "classification-marking", {
  lead: "Where every QoS (Quality of Service) policy begins: first identify what each packet is (classification), then write a priority label on it (marking). No identity, no QoS.",

  youtube: "",

  course: [
    {
      title: "Classify, then mark",
      source: "Chapter 2, slides 2 and 3",
      html: `
<p>In a best-effort network every packet looks the same, so congestion hits all flows equally. QoS has to start by giving each packet an identity. Two distinct steps:</p>
<ul>
<li><b>Classification</b> = <b>identify</b> which traffic a packet belongs to. The packet is <b>not changed</b>.</li>
<li><b>Marking</b> = <b>write a priority label</b> into the packet so later devices can act on it.</li>
</ul>
<p><b>Classification always comes before marking.</b> The guiding rule for the whole architecture: <b>classify at the edge, trust in the core</b>, like a post office that stamps a letter once, then everyone downstream just reads the stamp. Policing, queuing and WRED <small>(Weighted Random Early Detection: a few packets are dropped before the queue is full, the least important first)</small> all need classes to work; <b>without classification there is no QoS</b>.</p>`
    },
    {
      title: "BA classification: trust the existing label",
      source: "Chapter 2, slides 4 to 6",
      html: `
<p><b>BA (Behavior Aggregate)</b> classification reads a priority <b>already in the packet</b> and trusts the sender's marking. A mapping table turns that external priority into an internal one. It is fast and scalable, but depends on the upstream device <small>(the one before it)</small> being trustworthy. BA reads <b>one</b> of three fields, depending on the network:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Field</th><th>Bits</th><th>Layer / note</th></tr></thead><tbody>
<tr><td><b>802.1p</b> <small>(the Ethernet standard for priorities)</small></td><td>3 (0–7)</td><td>Layer 2, in a VLAN tag <small>(Virtual Local Area Network: a separate network made inside the same switches; the tag is a few bytes added to the frame)</small>; <b>lost when the packet is routed</b></td></tr>
<tr><td><b>MPLS EXP</b> (TC) <small>Experimental bits, now called Traffic Class</small></td><td>3 (0–7)</td><td>MPLS backbones <small>(Multiprotocol Label Switching: in the network of an operator, the routers read a short label instead of the IP address)</small></td></tr>
<tr><td><b>DSCP</b> <small>(Differentiated Services Code Point: the class of the packet, as a number)</small></td><td>6 (0–63)</td><td>Layer 3, in the IP header; <b>survives routing</b></td></tr>
</tbody></table></div>
<h4>The DSCP field</h4>
<p>The old IP <b>ToS</b> <small>(Type of Service)</small> byte was redefined as the <b>DS field</b> <small>(Differentiated Services)</small>: <b>6 bits of DSCP</b> (64 values) plus <b>2 bits of ECN</b> <small>(Explicit Congestion Notification: a router can say “I am almost full” without dropping the packet)</small>. Inside the 6 bits, the <b>top 3</b> are the old IP Precedence (class) and the <b>next 3</b> hold the drop precedence. For example <b>EF = 101110 = 46</b> <small>(Expedited Forwarding: the class of the voice, always served first)</small>, which is IP Precedence 5.</p>`
    },
    {
      title: "The standard DSCP values",
      source: "Chapter 2, slides 7 and 8",
      html: `
<p>You should recognise the standard code points and how they are built:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Class</th><th>DSCP</th><th>Rule</th></tr></thead><tbody>
<tr><td><b>BE</b> <small>(Best Effort)</small></td><td>0</td><td>The default; gets the leftover</td></tr>
<tr><td><b>CS1–CS7</b> <small>(Class Selector: the old priority levels)</small></td><td>8, 16, 24, 32, 40, 48, 56</td><td><b>CS = IP Precedence × 8</b></td></tr>
<tr><td><b>AFxy</b> <small>(Assured Forwarding: business data, with a guaranteed share)</small></td><td>e.g. AF11=10, AF41=34</td><td><b>DSCP = 8x + 2y</b> (x = class 1–4, y = drop 1–3)</td></tr>
<tr><td><b>EF</b></td><td>46</td><td>Strict priority, always rate-limited</td></tr>
</tbody></table></div>
<p>Within an AF class, a <b>higher y is dropped first</b> (AF13 before AF11). The numbers worth memorising: <b>EF = 46 = priority 5</b>, <b>BE = 0</b>, <b>AF41 = 34</b>. The DSCP range of an IP-Precedence class <small>(IPP)</small> is <code>IPP×8</code> to <code>IPP×8+7</code>.</p>`
    },
    {
      title: "Service class and colour",
      source: "Chapter 2, slide 9",
      html: `
<p>Inside a router the external label is mapped to two internal things:</p>
<ul>
<li><b>Service Class (SC)</b>: which of the internal <b>queues</b> (up to 8: CS7, CS6, EF, AF4…AF1, BE) the packet joins.</li>
<li><b>Colour</b>: the <b>drop order</b> in a congested queue, <b>green</b> (dropped last), <b>yellow</b> (next), <b>red</b> (dropped first).</li>
</ul>
<p>So an ingress mapping might be <code>DSCP 34 → AF4 / green</code>; on egress <code>AF4 / yellow → DSCP 36</code>. Service class decides <b>which</b> queue, colour decides <b>who is dropped first</b> inside it. These are internal only, and the mapping tables are configurable.</p>`
    },
    {
      title: "MF classification: look at the packet itself",
      source: "Chapter 2, slides 10 to 13",
      html: `
<p>BA trusts a label, but a label is not always there or trustworthy: many applications share port 80, and traffic from users often arrives <b>unmarked</b>. <b>MF (Multi-Field)</b> classification combines <b>several fields</b> to decide, finely and without trusting anyone.</p>
<p>The classic match is the <b>5-tuple</b>: source IP, destination IP, source port, destination port, protocol. Same 5-tuple = same flow = same class. MF can also match:</p>
<ul>
<li><b>Layer 2</b>: VLAN ID, 802.1p, MAC <small>(Media Access Control: the hardware address of a network card)</small>.</li>
<li><b>Layer 3/4</b>: DSCP, an ACL <small>(Access Control List: a numbered list of rules that describes which packets we mean)</small>, TCP flags.</li>
<li><b>Device</b>: the inbound interface, the packet length.</li>
</ul>
<p>An <b>ACL</b> (advanced, numbers 3000–3999) describes the 5-tuple, and the classifier references it with <code>if-match acl</code>. Important: in a classifier, <code>permit</code> = <b>match</b> (joins the class), and <code>deny</code> = <b>no match</b>, it does <b>not</b> drop the packet. Matching by <b>IP prefix</b> (subnet) classifies by <i>who</i>, not only <i>what</i>: one class per site or device.</p>`
    },
    {
      title: "BA or MF, and the MQC steps",
      source: "Chapter 2, slides 14 to 16 and 21",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th></th><th>BA</th><th>MF</th></tr></thead><tbody>
<tr><td>Fields</td><td>1 (802.1p / EXP / DSCP)</td><td>Several (5-tuple, VLAN, ACL…)</td></tr>
<tr><td>Granularity</td><td>Coarse</td><td>Fine</td></tr>
<tr><td>Trust</td><td>Required</td><td>Not required</td></tr>
<tr><td>Speed</td><td>High</td><td>Lower</td></tr>
<tr><td>Where</td><td>Core / trusted ports</td><td>Edge, inbound</td></tr>
</tbody></table></div>
<p>The deciding question: <b>is the incoming marking trusted?</b> Yes → BA; no → MF then re-mark. So the edge does MF, the core does BA. The first video shows exactly this.</p>
<h4>MQC: the four steps</h4>
<p>On a Huawei device, QoS is built with <b>MQC (Modular QoS Command-line)</b>, in a fixed order:</p>
<ol>
<li><b>Classifier</b> (<code>traffic classifier</code>): <b>what</b> to match (<code>if-match</code>). Logic is <code>operator or</code> (one rule is enough) or <code>and</code> (all required).</li>
<li><b>Behavior</b> (<code>traffic behavior</code>): <b>what to do</b> (remark, policing/CAR, queue). <small><b>CAR</b> is Committed Access Rate: what is above the agreed rate is dropped or marked again.</small> Every action applies, in sequence.</li>
<li><b>Policy</b> (<code>traffic policy</code>): binds classifier–behavior pairs, evaluated in order.</li>
<li><b>Apply</b> on an interface, inbound or outbound.</li>
</ol>`
    },
    {
      title: "Marking, re-marking and the trust boundary",
      source: "Chapter 2, slides 17 to 23",
      html: `
<p><b>External marking</b> is written in the header (802.1p/EXP/DSCP) for downstream devices to read; <b>internal marking</b> is the SC + colour, invisible outside, which selects the queue and drop order. Both are set with <code>remark</code> and mapping tables.</p>
<h4>Why re-mark?</h4>
<p>Because <b>the network decides, not the sender</b>:</p>
<ul>
<li>A <b>cheating PC</b> marks everything EF to jump the queue → the edge resets it to BE.</li>
<li><b>Two ISPs</b> <small>(Internet Service Providers: the companies that sell the Internet access)</small> with different schemes → map between them.</li>
<li>A <b>policer</b> downgrades excess traffic (AF11 → AF13, so it is dropped first under congestion).</li>
<li>An <b>SLA</b> <small>(Service Level Agreement: the contract with the customer)</small>: a paying customer's traffic is marked EF.</li>
</ul>
<h4>The trust boundary</h4>
<p>The <b>trust boundary</b> is the border where a marking becomes trusted. On the untrusted side you ignore or overwrite the label; on the trusted side you read it (BA). Put it <b>as close to the source as possible</b>: a <b>PC</b> → MF + re-mark (don't trust), an <b>IP phone</b> → trust, <b>another domain</b> → trust or remap. The second video shows the boundary at work.</p>
<p>Trust choice by link: <b>trust 802.1p</b> on a switch access/trunk port (Layer 2, lost when routed); <b>trust dscp</b> on a routed/WAN link (Layer 3, survives routing<small>; WAN is Wide Area Network, the link to the other sites</small>). A typical edge config: <code>traffic classifier</code> matches an ACL, <code>traffic behavior</code> does <code>remark dscp ef</code>, a <code>traffic policy</code> binds them, applied inbound on the LAN port <small>(Local Area Network: the network inside the building)</small>.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Two steps</h3><table><tbody>
<tr><td>Classification</td><td>identify; packet unchanged; comes first</td></tr>
<tr><td>Marking</td><td>write a priority label</td></tr>
<tr><td>Rule</td><td>classify at the edge, trust in the core</td></tr></tbody></table></div>
<div><h3>BA vs MF</h3><table><tbody>
<tr><td>BA</td><td>reads one existing label (trust); core; fast</td></tr>
<tr><td>Fields</td><td>802.1p (L2), MPLS EXP, DSCP (L3)</td></tr>
<tr><td>MF</td><td>many fields (5-tuple, ACL); edge; no trust</td></tr>
<tr><td>Decide</td><td>marking trusted? yes→BA, no→MF+remark</td></tr></tbody></table></div>
<div><h3>DSCP values</h3><ul>
<li>DSCP = 6 bits (64 values) + 2 ECN; top 3 = IP Precedence.</li>
<li>EF = 46 (priority 5); BE = 0; CS = IPP×8; AFxy = 8x+2y (AF41 = 34).</li>
<li>Higher drop precedence (y) dropped first.</li>
<li>Service class = queue; colour (green/yellow/red) = drop order.</li></ul></div>
<div><h3>Marking and trust</h3><ul>
<li>Re-mark: cheating PC→BE, ISP maps, policer downgrade, SLA→EF.</li>
<li>Trust boundary: close to the source; PC→MF+remark, IP phone→trust.</li>
<li>trust 802.1p (L2, lost when routed) vs trust dscp (L3, survives).</li>
<li>MQC: classifier → behavior → policy → apply (inbound at edge).</li></ul></div>`,

  quiz: [
    { q: "What is the difference between classification and marking?", points: 1,
      options: ["Marking comes first and writes a label; classification then removes it from the packet", "Classification comes first and identifies; marking then writes a label in the packet", "Classification changes the DSCP of the packet; marking only counts the packets", "Classification drops the unknown packets; marking sends the others to a queue"], answer: [1],
      why: "Classification identifies without changing the packet; marking then writes the label. Classification always precedes marking." },
    { q: "What does BA (Behavior Aggregate) classification do?", points: 1,
      options: ["Reads the addresses, the ports and the protocol, and compares them with an ACL", "Reads a priority label already in the packet and trusts the sender's marking", "Drops the packets that have no label, because their sender is not known", "Counts the packets of each flow, and gives the largest ones a low priority"], answer: [1],
      why: "BA reads one existing field (802.1p, MPLS EXP or DSCP) and trusts it; it is fast and used in the core." },
    { q: "What does MF (Multi-Field) classification use to decide a packet's class?", points: 1,
      options: ["One field: the DSCP that the previous router already wrote", "Several fields: the 5-tuple (addresses, ports, protocol) and ACLs", "The colour: green, yellow or red, given by the token bucket", "The time: the packets that arrive first get the best class"], answer: [1],
      why: "MF combines many fields to classify finely, without trusting any existing marking; it is used at the edge." },
    { q: "How large is the DSCP field?", points: 1,
      options: ["3 bits (8 values), plus 5 bits of ToS", "6 bits (64 values), plus 2 bits of ECN", "8 bits (256 values), without any ECN", "16 bits (65,536 values), like a port"], answer: [1],
      why: "The DS field holds 6 DSCP bits (64 code points) and 2 ECN bits; the top 3 DSCP bits are the old IP Precedence." },
    { q: "What is the DSCP value of EF (Expedited Forwarding)?", points: 1,
      options: ["0", "34", "46", "63"], answer: [2],
      why: "EF = 101110 = 46, which corresponds to IP Precedence 5. Worth memorising." },
    { q: "What is the DSCP value of Best Effort (BE)?", points: 1,
      options: ["0", "8", "46", "48"], answer: [0],
      why: "BE is DSCP 0, the implicit default that gets whatever capacity is left over." },
    { q: "Where is MF classification typically performed?", points: 1,
      options: ["In the core, on the trusted links between the large routers", "At the edge, inbound; the core uses BA", "At the exit of the last router, just before the server", "On every router of the path, for each packet that arrives"], answer: [1],
      why: "The edge does fine-grained MF classification and marking; the core trusts the label with BA." },
    { q: "What does a packet's colour (green / yellow / red) represent?", points: 1,
      options: ["Its place in the queue: green at the end, red in front", "Its drop order in a full queue: red first, green last", "Its encryption: green is open, red is protected", "Its size: green is small, yellow medium, red large"], answer: [1],
      why: "Colour is the internal drop priority: green is kept longest, yellow next, red is dropped first under congestion." },
    { q: "Which fields can BA classification read?", points: 2,
      options: ["802.1p (Layer 2)", "MPLS EXP / TC", "DSCP (Layer 3)", "The TCP and UDP ports (Layer 4)"], answer: [0, 1, 2],
      why: "BA reads one of 802.1p (L2, lost when routed), MPLS EXP, or DSCP (L3, survives routing). Ports and addresses are read by MF classification." },
    { q: "What is the key question that decides between BA and MF classification?", points: 2,
      options: ["Is the link faster than 1 Gbit/s? Yes → MF; no → BA then shaping", "Is the incoming marking trusted? Yes → BA; no → MF then re-mark", "Is the packet encrypted? Yes → BA; no → MF then encryption", "Is it a voice packet? Yes → MF; no → BA then the default class"], answer: [1],
      why: "If you can trust the existing marking, use fast BA; if not (e.g. user traffic), use MF to classify and then re-mark." },
    { q: "Which are valid reasons to re-mark traffic?", points: 2,
      options: ["A cheating PC marked everything EF, so reset it to BE", "Two ISPs use different DSCP schemes, so map between them", "A policer downgrades excess traffic (AF11 → AF13)", "A user chooses a higher class for faster downloads, and the network keeps it"], answer: [0, 1, 2],
      why: "Re-marking handles dishonest markings, inter-domain mapping and policer downgrades. The network decides the priority, not the sender." },
    { q: "Using DSCP = 8x + 2y for AFxy, what is AF41?", points: 2,
      options: ["10", "26", "34", "46"], answer: [2],
      why: "AF41: x=4, y=1 → 8×4 + 2×1 = 34. (EF is 46, AF11 is 10.)" },
    { q: "How do trusting 802.1p and trusting DSCP differ?", points: 2,
      options: ["802.1p is in the IP header and stays; DSCP is in the VLAN tag and is lost by routing", "802.1p is in the VLAN tag and is lost by routing; DSCP is in the IP header and stays", "802.1p has 6 bits and is used by routers; DSCP has 3 bits and is used by switches", "802.1p and DSCP are two names of the same field, one for Huawei and one for Cisco"], answer: [1],
      why: "802.1p (3 bits, L2) is used on switch ports and is lost at a router; DSCP (6 bits, L3) is used on routed/WAN links and survives routing." },
    { q: "What is the correct order of the MQC configuration steps?", points: 2,
      options: ["Policy → classifier → behavior → apply on an interface", "Classifier → behavior → policy → apply on an interface", "Behavior → policy → classifier → apply on a VLAN", "Apply on an interface → policy → classifier → behavior"], answer: [1],
      why: "Define the classifier (what to match), the behavior (what to do), bind them in a policy, then apply the policy on an interface." }
  ]
});
