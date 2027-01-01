RS.chapter("qos", "policing-shaping", {
  lead: "How a network enforces a rate limit. Policing throws the excess away; shaping buffers and smooths it. Both measure the rate with a token bucket.",

  youtube: "",

  course: [
    {
      title: "Why limit the rate, and the two tools",
      source: "Chapter 3, slides 3 and 4",
      html: `
<p>Rate limiting enforces a <b>bandwidth envelope</b> per flow, class or interface. Three reasons:</p>
<ul>
<li><b>Congestion</b>: a LAN-to-WAN bottleneck (1 Gbit/s in, 10 Mbit/s out) saturates queues and degrades voice. <small><b>LAN</b> is Local Area Network, the network inside the building. <b>WAN</b> is Wide Area Network, the slower link to the other sites.</small></li>
<li><b>Abuse</b>: a backup or P2P <small>(Peer-to-Peer: the users send files directly to each other)</small> flow eats 80% of the link, starving everything else.</li>
<li><b>SLA</b> <small>(Service Level Agreement)</small>: a contract guarantees a rate (CIR<small>, Committed Information Rate</small>); the operator caps the excess, so the customer must stay under it.</li>
</ul>
<p>Two mechanisms, with a memorable contrast, <b>the tap or the tank</b>: <small><b>CAR</b> (Committed Access Rate) is the tool for policing, <b>GTS</b> (Generic Traffic Shaping) is the tool for shaping.</small></p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Policing (CAR)</th><th>Shaping (GTS)</th></tr></thead><tbody>
<tr><td>Excess is…</td><td>Dropped or re-marked (the tap)</td><td>Buffered and released smoothly (the tank)</td></tr>
<tr><td>Buffer</td><td>None</td><td>Yes (adds delay and memory)</td></tr>
<tr><td>TCP impact</td><td>Drops → retransmissions, sawtooth <small>(the rate goes up and down, like the teeth of a saw)</small></td><td>Smoothed, no loss, delay rises</td></tr>
<tr><td>Direction</td><td>Inbound <b>and</b> outbound</td><td><b>Outbound only</b></td></tr>
</tbody></table></div>`
    },
    {
      title: "The token bucket",
      source: "Chapter 3, slides 5 and 6",
      html: `
<p>Both tools measure the rate with a <b>token bucket</b>:</p>
<ul>
<li>Tokens are added at a constant rate of <b>CIR/8 bytes per second</b>.</li>
<li>The bucket holds at most <b>CBS</b> <small>(Committed Burst Size)</small> bytes of tokens; a full bucket discards extra tokens.</li>
<li>A packet of <b>B</b> bytes costs <b>B tokens</b>. If there are enough (<code>tokens ≥ B</code>) the packet is <b>green</b> and B tokens are removed; otherwise it is <b>red</b>.</li>
</ul>
<p>So <b>CIR</b> is the long-term average rate, and <b>CBS</b> is the largest burst tolerated. The first video shows a burst draining the bucket. Key parameters:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Name</th><th>Meaning</th><th>Unit</th></tr></thead><tbody>
<tr><td><b>CIR</b></td><td>Committed Information Rate (average)</td><td>kbit/s</td></tr>
<tr><td><b>CBS</b></td><td>Committed Burst Size (bucket depth C)</td><td>bytes</td></tr>
<tr><td><b>EBS</b></td><td>Excess Burst Size (second bucket E, fed by C's overflow)</td><td>bytes</td></tr>
<tr><td><b>PIR</b> / <b>PBS</b></td><td>Peak Information Rate / Peak Burst Size</td><td>kbit/s / bytes</td></tr>
</tbody></table></div>
<p>Rule to remember: <b>CBS must be ≥ the MTU</b> <small>(Maximum Transmission Unit: the biggest packet that the link can carry, 1500 bytes on Ethernet)</small>, or a full-size packet can never be green.</p>`
    },
    {
      title: "One, two or two-rate buckets",
      source: "Chapter 3, slides 7 to 10",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Model</th><th>Buckets</th><th>Colours</th><th>For</th></tr></thead><tbody>
<tr><td><b>SR1B</b> (single-rate, single-bucket)</td><td>1 (CIR, CBS)</td><td>Green / Red (all or nothing)</td><td>Voice (EF<small>, Expedited Forwarding</small>): strict</td></tr>
<tr><td><b>SR2B</b> (single-rate, two-bucket)</td><td>2 cascading (C overflows into E)</td><td>Green / Yellow / Red</td><td>AF data <small>(Assured Forwarding)</small>: tolerated bursts</td></tr>
<tr><td><b>TR2B</b> (two-rate, two-bucket)</td><td>2 independent (CIR and PIR)</td><td>Green / Yellow / Red</td><td>CIR + PIR operator SLA</td></tr>
</tbody></table></div>
<p>In <b>SR2B</b>, green uses bucket C, yellow uses the overflow bucket E, red has neither. In <b>TR2B</b>, the P (peak) bucket is tested first: red if above PIR, yellow between CIR and PIR, green if within both.</p>
<h4>A quick calculation</h4>
<p>CIR = 1 Mbit/s, CBS = 10 KB, packet = 1500 bytes:</p>
<ul>
<li>Token rate = 1,000,000 / 8 = <b>125,000 bytes/s</b>.</li>
<li>Sustained green ≈ 125,000 / 1,500 ≈ <b>83 packets/s</b>.</li>
<li>A full bucket (10,000 bytes) ≈ 6 packets, so an idle-then-burst of 5 packets (7,500 bytes) is all green.</li>
</ul>`
    },
    {
      title: "Policing with CAR",
      source: "Chapter 3, slides 11 to 13",
      html: `
<p><b>CAR (Committed Access Rate)</b> is the policing tool. It measures each packet with a token bucket, assigns it a colour, and takes <b>one action per colour</b>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Action</th><th>Effect</th></tr></thead><tbody>
<tr><td><b>Pass</b></td><td>Transmitted as is</td></tr>
<tr><td><b>Remark</b></td><td>Transmitted with a changed DSCP/802.1p (degraded). <small>These are the two priority labels: <b>DSCP</b> (Differentiated Services Code Point) in the IP header, 802.1p in the VLAN tag of Ethernet.</small></td></tr>
<tr><td><b>Discard</b></td><td>Dropped</td></tr>
</tbody></table></div>
<p>A typical policy: <b>green → pass, yellow → pass or remark, red → discard</b>.</p>
<h4>Colour-blind vs colour-aware</h4>
<ul>
<li><b>Colour-blind</b>: ignores any incoming colour, everything starts green. Used at the <b>edge / client input</b>, where you don't trust the marking.</li>
<li><b>Colour-aware</b>: respects the upstream colour, a packet already yellow cannot become green. Used in the <b>core / between domains</b>, where the upstream marking is reliable.</li>
</ul>
<p><b>Inbound</b> CAR protects, cap a client before routing, stop abuse early. <b>Outbound</b> CAR respects a link, an unbuffered alternative to shaping (for voice, drop rather than delay).</p>`
    },
    {
      title: "Shaping with GTS",
      source: "Chapter 3, slides 17 to 20",
      html: `
<p><b>GTS (Generic Traffic Shaping)</b> does not drop the excess; it <b>queues</b> it and releases it at <b>≤ CIR</b>, turning an irregular input into a smooth output. The cost is <b>added latency and jitter</b>, and the buffer's memory; if the queue fills, the overflow is <b>tail-dropped</b> <small>(the last packets to arrive are refused)</small>. GTS is <b>outbound only</b>. The second video contrasts it with policing.</p>
<p>Three configuration modes: on the whole <b>interface</b> (<code>qos gts</code>), on one <b>queue</b>, or by class in <b>MQC</b> (the most flexible, recommended<small>; Modular QoS Command-Line Interface: classifier, behavior, policy</small>). Parameters: CIR (smoothed output rate), CBS (immediate burst), <code>queue-length</code> (buffer size in packets).</p>
<h4>Why shape at all?</h4>
<p>To match a <b>contracted downstream link</b>. If your WAN link is sold at 2 Mbit/s and you send faster, the operator's policer drops your excess, hurting TCP. Shaping to 2 Mbit/s on your side turns those drops into a small, controlled delay instead. <b>Voice (EF) is kept out of the shaper</b>, because for voice a delay is worse than a drop.</p>`
    },
    {
      title: "Choosing, and combining them",
      source: "Chapter 3, slides 22 to 24",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Policing (CAR)</th><th>Shaping (GTS)</th></tr></thead><tbody>
<tr><td>Goal</td><td>Protect: enforce a hard limit</td><td>Respect: adapt to a downstream link</td></tr>
<tr><td>Ideal traffic</td><td>Voice, real-time, abusive streams</td><td>TCP data, backups, bursts</td></tr>
<tr><td>Added latency</td><td>None</td><td>Variable (the queue)</td></tr>
<tr><td>Re-marking</td><td>Yes</td><td>No</td></tr>
<tr><td>Position</td><td>Entry / customer edge</td><td>Outbound to a contracted link</td></tr>
<tr><td>If exceeded</td><td>Drops → TCP retransmissions</td><td>Delay, then tail-drop if full</td></tr>
</tbody></table></div>
<p><b>Golden rule:</b> <b>police at the entrance</b> of your network, <b>shape at the exit</b> to a contractual link. A combined design on a saturated 2 Mbit/s WAN: classify and <b>CAR inbound</b> per class (voice CIR 500, drop red), then <b>GTS outbound</b> on the data and best-effort classes, while <b>voice bypasses the shaper</b>. Police to protect, shape to meet the contract, never buffer voice.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Policing vs shaping</h3><table><tbody>
<tr><td>Policing (CAR)</td><td>drop/remark excess; no buffer; in+out</td></tr>
<tr><td>Shaping (GTS)</td><td>buffer + smooth; outbound only; adds delay</td></tr>
<tr><td>TCP</td><td>policing → retransmits; shaping → smoothed</td></tr>
<tr><td>Rule</td><td>police at entry, shape at exit to a link</td></tr>
<tr><td>Voice</td><td>police (drop); never shape (no delay)</td></tr></tbody></table></div>
<div><h3>Token bucket</h3><table><tbody>
<tr><td>Token rate</td><td>CIR/8 bytes/s</td></tr>
<tr><td>CIR / CBS</td><td>average rate / max burst (bucket depth)</td></tr>
<tr><td>Packet B bytes</td><td>green if tokens ≥ B, then −B; else red</td></tr>
<tr><td>CBS ≥ MTU</td><td>or a full packet is never green</td></tr>
<tr><td>Modes</td><td>SR1B (G/R), SR2B, TR2B (add yellow)</td></tr></tbody></table></div>
<div><h3>CAR and GTS</h3><ul>
<li>CAR actions: pass, remark, discard (green pass, yellow pass/remark, red discard).</li>
<li>Colour-blind (edge, ignore colour) vs colour-aware (core, respect it).</li>
<li>GTS: queue excess, release ≤ CIR; modes interface / queue / MQC.</li></ul></div>
<div><h3>Calculations</h3><ul>
<li>Token rate = CIR(bit/s) / 8. CIR 800 kbit/s → 100,000 bytes/s.</li>
<li>CBS limits the green burst.</li>
<li>Policing drops cause the TCP retransmissions.</li></ul></div>`,

  quiz: [
    { q: "What does policing do with traffic above the limit, compared with shaping?", points: 1,
      options: ["Policing buffers and smooths the excess; shaping drops or re-marks it", "Policing drops or re-marks the excess; shaping buffers and smooths it", "Policing and shaping both buffer the excess, but on different interfaces", "Policing and shaping both drop the excess, but shaping does it earlier"], answer: [1],
      why: "Policing (the tap) discards or re-marks excess with no buffer; shaping (the tank) queues and releases it at the rate." },
    { q: "In which direction can shaping (GTS) be applied?", points: 1,
      options: ["Inbound only", "Outbound only", "Both directions", "Neither"], answer: [1],
      why: "Shaping needs a buffer to delay traffic, so it works only outbound. Policing works inbound and outbound." },
    { q: "At what rate does a token bucket add tokens?", points: 1,
      options: ["CIR × 8 bytes/s", "CIR / 8 bytes/s", "CBS bytes/s", "PIR bytes/s always"], answer: [1],
      why: "Tokens are added at CIR/8 bytes per second (CIR is in bits/s, so divide by 8 for bytes)." },
    { q: "What does CBS (Committed Burst Size) represent, and what is its rule of thumb?", points: 1,
      options: ["The average rate (filling speed); it must be at most the MTU", "The maximum burst (bucket depth); it must be at least the MTU", "The number of queues (bucket count); it must be at least 8", "The longest delay (waiting time); it must be under 150 ms"], answer: [1],
      why: "CBS is the bucket's depth, the largest tolerated burst. If CBS < MTU, a full-size packet can never be green." },
    { q: "What are the three possible actions of CAR (policing)?", points: 1,
      options: ["Pass, remark, discard", "Buffer, delay, drop", "Encrypt, route, forward", "Green, yellow, red"], answer: [0],
      why: "CAR assigns a colour and acts: pass (as is), remark (degrade the DSCP), or discard (drop)." },
    { q: "How many tokens does a packet of B bytes cost, and when is it green?", points: 1,
      options: ["1 token; green if the bucket holds at least one token", "B tokens; green if the bucket holds at least B tokens", "B tokens; green if the bucket is completely full", "CIR tokens; green if the packet is smaller than the MTU"], answer: [1],
      why: "A B-byte packet needs B tokens; if tokens ≥ B it is green and B tokens are removed, otherwise it is red." },
    { q: "What is the golden rule for where to police and where to shape?", points: 1,
      options: ["Shape at the entrance of your network; police at the exit toward a contracted link", "Police at the entrance of your network; shape at the exit toward a contracted link", "Shape and police on every router of the core, but never at the edge of the network", "Police only the voice at the exit; shape only the voice at the entrance"], answer: [1],
      why: "Police inbound to protect against abuse; shape outbound to fit a downstream contracted rate without causing operator drops." },
    { q: "Which mechanism causes TCP retransmissions, and why?", points: 1,
      options: ["Shaping, because a delayed packet makes TCP send again and open its window", "Policing, because a dropped packet makes TCP send again and cut its window", "Marking, because a changed DSCP makes TCP believe that the packet is lost", "Classification, because a new class makes TCP open a second connection"], answer: [1],
      why: "Policing drops the excess; TCP interprets the loss as congestion, retransmits and shrinks its window (the sawtooth)." },
    { q: "Which statements about policing (CAR) are true?", points: 2,
      options: ["It drops or re-marks excess traffic", "It does not buffer and adds no delay", "It can be applied inbound and outbound", "It always smooths the output with no loss"], answer: [0, 1, 2],
      why: "Policing drops/re-marks, has no buffer (no added delay) and works both directions. Smoothing with no loss is shaping, not policing." },
    { q: "A policer has CIR = 800 kbit/s. What is its token rate in bytes/s?", points: 2,
      options: ["6,400,000", "100,000", "800,000", "12,500"], answer: [1],
      why: "800,000 bits/s ÷ 8 = 100,000 bytes/s." },
    { q: "Which statements about shaping (GTS) are true?", points: 2,
      options: ["It buffers excess and releases it at ≤ CIR", "It applies outbound only", "It adds latency and jitter", "It re-marks the DSCP of excess packets"], answer: [0, 1, 2],
      why: "Shaping queues the excess, works outbound, and adds delay/jitter. Re-marking the DSCP is a policing (CAR) action, not shaping." },
    { q: "How do the SR1B, SR2B and TR2B bucket models differ in colours?", points: 2,
      options: ["SR1B gives green, yellow or red; SR2B and TR2B only give green or red", "SR1B gives green or red; SR2B and TR2B add yellow, a level that is tolerated", "SR1B and SR2B only give green; TR2B is the only one that gives red", "SR1B, SR2B and TR2B give the same three colours, at different speeds"], answer: [1],
      why: "A single bucket (SR1B) is all-or-nothing; the two-bucket models (SR2B cascading, TR2B two-rate) add a yellow level for tolerated bursts." },
    { q: "What is the difference between colour-blind and colour-aware policing?", points: 2,
      options: ["Colour-blind keeps the earlier colour; colour-aware ignores it, so every packet starts green", "Colour-blind ignores the earlier colour; colour-aware keeps it, so yellow never becomes green", "Colour-blind works without tokens; colour-aware needs one more bucket for each of the colours", "Colour-blind is made for voice; colour-aware is made for files, because they can be delayed"], answer: [1],
      why: "Colour-blind (edge) treats everything as green; colour-aware (core) honours the upstream verdict, used where the upstream marking is trusted." },
    { q: "Why should voice (EF) be policed rather than shaped?", points: 2,
      options: ["The buffer of a shaper is too small for voice; the packets are lost before they are sent", "The buffer of a shaper adds delay and jitter; for voice, a loss is better than a delay", "The buffer of a shaper removes the marking; the voice then goes to the default class", "The buffer of a shaper costs more; the voice would be too expensive for the operator"], answer: [1],
      why: "Shaping trades loss for delay. Voice cannot use a late packet, so it is kept out of the shaper and policed (drop rather than delay)." }
  ]
});
