RS.chapter("network-attacks", "denial-of-service", {
  lead: "How a service stops answering when nobody has broken into it. You follow one online exam platform through four attacks in one morning.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "What a DoS attack is",
      source: "Chapter 2-4, slides 4 to 6; 2025/2026 exam, questions 1 and 8",
      html: `
<p>A <b>denial-of-service</b> (DoS) attack makes a service slow or unreachable for its real users. Its target is <b>availability</b>, not confidentiality or integrity. Nothing needs to be stolen or changed.</p>
<p>Every service has a limited capacity: bandwidth, memory, CPU time, table entries. The attack creates more demand than this capacity. Real requests are then delayed or dropped.</p>
<p>Three roles appear:</p>
<ul>
<li><b>Attacker</b>: starts the attack, often from a command-and-control (C&amp;C) server.</li>
<li><b>Victim</b>: the service or the network that becomes unavailable.</li>
<li><b>Mediators</b> (optional): hacked machines, often IoT <small>(Internet of Things: everyday objects on the network, such as cameras, sensors and watches)</small> devices, that send or amplify the traffic. Together they form a <b>botnet</b>.</li>
</ul>
<p><b>Exam question:</b> why can these attacks succeed when the software has no vulnerability? Because they use up finite resources and normal protocol behaviour. Correct code still has a limited capacity.</p>
<p><b>A short history.</b> Known cases go back to the <b>Panix</b> attack in 1996 and the <b>Mafiaboy</b> attacks in 2000, which stopped big sites such as Yahoo and CNN for a time. Then came the <b>distributed</b> attack (DDoS<small>, Distributed Denial of Service</small>), sent from many hacked machines together. Today, a DoS is often one part of a larger campaign, with ransomware, extortion or false information.</p>`
    },
    {
      title: "The scenario: four incidents, one morning",
      source: "TD3 exercise 1",
      html: `
<p>A university runs its exams on an online platform: a web front end, an application tier and a database. A hosting company protects it with its edge network, and also runs the name server of the domain. 4,000 students work from 09:00 to 11:00, many of them behind a few shared campus addresses.</p>
<p>All of this is a simulation. These are the records:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Incident</th><th>What was recorded</th><th>Effect</th></tr></thead><tbody>
<tr><td><b>I1</b>, 08:55</td><td>240,000 TCP SYN <small>(synchronise: the TCP flag that asks to open a connection)</small> per minute, about 3,000 source addresses, no connection completed</td><td>Front end unreachable</td></tr>
<tr><td><b>I2</b>, 09:40</td><td>1,100 login requests (HTTP POST) per minute, 12 addresses, all completed normally</td><td>Pages time out</td></tr>
<tr><td><b>I3</b>, 10:05</td><td>320 search requests in one minute, 1 outside address, 40 MB per answer</td><td>Errors</td></tr>
<tr><td><b>I4</b>, 10:30</td><td>120,000 DNS <small>(Domain Name System: it translates names such as example.com into IP addresses)</small> queries per second, through 2,000 public resolvers, each for a different name that does not exist</td><td>Name not found</td></tr>
</tbody></table></div>
<p>For each one, ask the same question: <b>which resource ran out?</b> The answer gives you the category and the defence.</p>`
    },
    {
      title: "Three attack vectors",
      source: "Chapter 2-4, slides 8 to 10",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Vector</th><th>What runs out</th><th>Examples in the lecture</th></tr></thead><tbody>
<tr><td><b>Volume-based</b></td><td>Bandwidth, or the capacity of the routers</td><td>UDP flood, ICMP <small>(Internet Control Message Protocol: the small service messages of IP, used by ping)</small> flood (Ping flood, Smurf)</td></tr>
<tr><td><b>Protocol-based</b></td><td>State kept by a server or a firewall, or a weakness of a protocol</td><td>SYN flood, Ping of Death, ACK <small>(acknowledge: the TCP flag that says “received”)</small> flood</td></tr>
<tr><td><b>Application-layer</b></td><td>Threads, CPU, memory, database of the application</td><td>HTTP flood, Slowloris, DNS amplification</td></tr>
</tbody></table></div>
<ul>
<li><b>UDP flood</b>: many datagrams to random ports.</li>
<li><b>Ping flood</b>: many ICMP echo requests.</li>
<li><b>Ping of Death</b>: a malformed packet, larger than the maximum IP size. It is not a flood: it uses a fault in the way the packet is handled.</li>
<li><b>ACK flood</b>: many ACK packets that belong to no connection. They target firewalls that inspect each packet without keeping connection state.</li>
</ul>
<div class="extra"><p><b>Extra</b> In a Smurf attack, the attacker sends a ping to a broadcast address and writes the victim's address as the source. Every machine of that network then answers the victim.</p></div>
<div class="extra"><p><b>Extra</b> Many books put DNS amplification in the volume-based group, because it fills the bandwidth. The lecture lists it under application-layer, because it uses DNS. In the exam, follow the lecture and explain the effect.</p></div>`
    },
    {
      title: "I1: the SYN flood",
      source: "Chapter 2-4, slides 6 and 9; TD3 exercise 1, question 2",
      html: `
<p>A TCP connection starts with three messages: SYN, SYN-ACK, ACK. After the SYN, the server answers and <b>keeps a record</b> while it waits for the final ACK. This is a <b>half-open connection</b>.</p>
<p>In a SYN flood, the ACK never comes. The records fill the table, and there is no room for the students. The first video shows it.</p>
<h4>Is it volume-based? Do the calculation</h4>
<pre><code>240 000 SYN per minute / 60   = 4 000 per second
4 000 x 60 to 80 bytes x 8    = about 2 to 2.6 Mbit/s</code></pre>
<p>This is very little for a hosting company. The bandwidth was not consumed. The table of half-open connections was. So I1 is <b>protocol-based</b>.</p>
<h4>How many attackers?</h4>
<p>Unknown. A SYN flood does not need the answers, so the 3,000 source addresses can be <b>forged</b>. It looks distributed, but this is not proved. For the same reason, blocking the addresses one by one does not work.</p>
<p><b>SYN cookies</b> are the direct defence: the server stores nothing until the final ACK arrives.</p>`
    },
    {
      title: "I2: the HTTP flood",
      source: "Chapter 2-4, slide 10; TD3 exercise 1, questions 1, 3 and 6",
      html: `
<p>The requests of I2 are complete and correct. Each one looks like a student who logs in. This is an <b>HTTP flood</b>, at the application layer.</p>
<p><b>Why did 1,100 logins per minute succeed?</b> Two reasons together:</p>
<ul>
<li>A login is expensive: check the password, read the database, create a session.</li>
<li>It was exam time. With 4,000 active sessions, the application and the database had little free capacity. At night, the same traffic would do nothing.</li>
</ul>
<p><b>Why is it the hardest one to recognise?</b> Each address sends only about 1.5 requests per second (1,100 / 60 / 12). A shared campus address can send that much. Only the total is strange: 8,800 logins in eight minutes, more than two per student, 40 minutes after the start.</p>
<p>Here the addresses are <b>real</b>, because an HTTP request needs a complete TCP handshake. But one address can hide many machines.</p>
<h4>Slowloris: the opposite method</h4>
<p>Slowloris sends almost nothing. It opens many HTTP connections and sends the headers <b>very slowly, without ever finishing them</b>. The web server keeps each connection open and waits. When all its connections are used, real users wait outside.</p>`
    },
    {
      title: "I3: few requests, huge work",
      source: "TD3 exercise 1, question 4",
      html: `
<p>320 requests were enough, because each answer was 40 MB:</p>
<pre><code>320 x 40 MB = 12.8 GB in one minute = about 1.7 Gbit/s to send</code></pre>
<p>The attacker sends a small request. The server does all the work: search, build the answer, keep it in memory, send it. This difference in cost is called <b>asymmetry</b>, and most application attacks look for it.</p>
<p>The property exploited: the size of the search answer has no limit, or a limit that is much too high. The real correction is in the application: <b>limit the size of an answer</b>.</p>`
    },
    {
      title: "One request is enough: the slow regular expression",
      source: "TP3 exercise 1 (the TP has no official solution; the explanation and the times are ours)",
      html: `
<p>The club service of TP3 checks each username with this regular expression:</p>
<pre><code>^([a-zA-Z0-9]+)+$</code></pre>
<p>There is a <b>+ inside a +</b>. So the engine can cut the same letters into groups in many ways. For <i>n</i> letters there are 2<sup>n-1</sup> ways: 524,288 for 20 letters.</p>
<ul>
<li>Valid name: the first way works, and the engine stops. Even 10,000 letters are fast.</li>
<li>Name that ends with a refused character, such as <code>aaaa-</code>: no way works, but the engine <b>tries them all</b> before it refuses.</li>
</ul>
<p>We measured only the pattern, on our own computer. Your times will differ, but not the growth:</p>
<div class="scroll"><table><thead><tr><th>Letters, then “-”</th><th>Time</th></tr></thead><tbody>
<tr><td>20</td><td>0.05 s</td></tr>
<tr><td>22</td><td>0.2 s</td></tr>
<tr><td>24</td><td>0.8 s</td></tr>
<tr><td>30</td><td>about 1 minute (estimate)</td></tr>
<tr><td>40</td><td>about 15 hours (estimate)</td></tr>
</tbody></table></div>
<p><b>Two more letters, four times longer.</b> One request keeps a processor core busy, and the other users of this Python service wait. It is an application-layer attack. A limit on the number of requests per address does not stop it: one request is enough.</p>
<h4>The correction</h4>
<pre><code>^[a-zA-Z0-9]+$</code></pre>
<p>The same names are accepted, but there is only one way to read them. Add a second protection: refuse a username that is too long <b>before</b> the check. The email pattern has the same fault, in <code>([a-zA-Z0-9]+\\.?)+</code>: the dot is optional, so the letters can again be cut in many ways.</p>
<div class="extra"><p><b>Extra</b> This attack is called <b>ReDoS</b> (Regular expression Denial of Service).</p></div>`
    },
    {
      title: "I4: attacking the name, not the platform",
      source: "TD3 exercise 1, questions 1 and 5",
      html: `
<p>During I4 the platform worked perfectly, but nobody could find it. The victim was the <b>name server</b> of the domain.</p>
<ul>
<li>A resolver keeps the platform's address only during its <b>TTL</b> (time to live), here 60 seconds. Then it must ask the name server again.</li>
<li>The name server was overloaded and did not answer. After one minute, the resolvers had lost the address.</li>
</ul>
<p><b>Why was each name different?</b> Because of the cache. A resolver answers a repeated question by itself. A name that nobody has asked for is in no cache, so every query reaches the name server.</p>
<h4>Do not mix it up with DNS amplification</h4>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>I4: random names</th><th>DNS amplification</th></tr></thead><tbody>
<tr><td>Victim</td><td>The name server</td><td>Any machine, by its address</td></tr>
<tr><td>What reaches it</td><td>Queries</td><td>Large DNS answers it never asked for</td></tr>
<tr><td>Forged source address</td><td>Not needed</td><td>Yes: the victim's address</td></tr>
<tr><td>Traffic made larger</td><td>No</td><td>Yes: small question, large answer</td></tr>
</tbody></table></div>
<p>The closest topology in the lecture is still “reflected/amplified”, because I4 passes through intermediary DNS servers. Say why it is not a classic reflection.</p>`
    },
    {
      title: "Classify by layer and by source",
      source: "Chapter 2-4, slides 11 and 12; TD3 exercise 1, question 1",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>OSI layer <small>(Open Systems Interconnection: the model with seven layers)</small></th><th>Attack</th><th>Mechanism</th></tr></thead><tbody>
<tr><td>Physical</td><td>Jamming</td><td>Disturbs the signal</td></tr>
<tr><td>Data link</td><td>MAC <small>(Media Access Control: the hardware address of a network card)</small> flooding</td><td>Fills the MAC table of the switch</td></tr>
<tr><td>Network</td><td>ICMP flood, IP spoofing</td><td>Abuses addressing and routing</td></tr>
<tr><td>Transport</td><td>SYN flood, UDP flood</td><td>Uses up sessions or ports</td></tr>
<tr><td>Application</td><td>HTTP flood, Slowloris, DNS amplification</td><td>Abuses the meaning of the protocol</td></tr>
</tbody></table></div>
<p>By source, there are three topologies:</p>
<ul>
<li><b>Single-source DoS</b>: one machine, often easy to trace.</li>
<li><b>Distributed DoS</b> (DDoS): many hacked machines, a botnet.</li>
<li><b>Reflected or amplified DDoS</b>: the traffic comes from innocent servers, for example DNS or NTP <small>(Network Time Protocol: it gives the exact time to the machines)</small>.</li>
</ul>
<p>The four incidents:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Incident</th><th>Vector</th><th>Layer</th><th>Source</th></tr></thead><tbody>
<tr><td><b>I1</b></td><td>Protocol-based</td><td>Transport</td><td>Looks distributed; addresses may be forged</td></tr>
<tr><td><b>I2</b></td><td>Application-layer</td><td>Application</td><td>Distributed, 12 real addresses</td></tr>
<tr><td><b>I3</b></td><td>Application-layer</td><td>Application</td><td>Single source</td></tr>
<tr><td><b>I4</b></td><td>Application-layer</td><td>Application</td><td>Closest: reflected; real machines hidden</td></tr>
</tbody></table></div>
<p><b>Rule for the source:</b> no completed connection means that the address can be false. A completed connection means that the address is real.</p>`
    },
    {
      title: "Tools you must recognise",
      source: "Chapter 2-4, slide 13",
      html: `
<p>Know what each one does and where it belongs. Nothing here is a recipe: using them outside your own lab is illegal and stops real services.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Tool</th><th>What it does</th><th>Type in the lecture</th></tr></thead><tbody>
<tr><td><b>LOIC</b> <small>(Low Orbit Ion Cannon)</small></td><td>Floods TCP or UDP, graphical</td><td>Volume-based</td></tr>
<tr><td><b>HOIC</b> <small>(High Orbit Ion Cannon)</small></td><td>HTTP flood with “booster” scripts, passes simple filters</td><td>Application-layer</td></tr>
<tr><td><b>Trinoo</b></td><td>Early distributed attack with C&amp;C</td><td>Protocol-based</td></tr>
<tr><td><b>TFN2K</b> <small>(Tribe Flood Network 2000)</small></td><td>Floods with several protocols, spoofing and encryption</td><td>Mixed</td></tr>
<tr><td><b>hping3</b></td><td>Builds custom packets; also used for network tests</td><td>Protocol-based</td></tr>
<tr><td><b>MHDDoS</b></td><td>Several vectors, amplification, evasion</td><td>Mixed</td></tr>
<tr><td><b>Slowloris</b></td><td>HTTP headers that never end</td><td>Application-layer</td></tr>
</tbody></table></div>`
    },
    {
      title: "Detection",
      source: "Chapter 2-4, slide 14; TD3 exercise 1, questions 1, 6 and 7",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Method</th><th>How it works</th><th>Limit</th></tr></thead><tbody>
<tr><td><b>Signature-based</b></td><td>Compares traffic with known patterns. Snort, Suricata</td><td>Misses new or changing attacks</td></tr>
<tr><td><b>Anomaly-based</b></td><td>Learns what is normal, then reports differences: packet rate, flow duration, entropy of source addresses</td><td>Extra: a real crowd can also look abnormal</td></tr>
<tr><td><b>Hybrid</b></td><td>Uses both, for better precision and recall</td><td>Extra: more work to run</td></tr>
</tbody></table></div>
<p><b>Entropy</b> measures how random something is. If traffic suddenly comes from thousands of new addresses, the entropy of the sources rises. If one address dominates, it falls. Machine learning models can also find abnormal traffic: supervised (SVM, decision trees, CNN) or unsupervised (K-Means, autoencoders). <small><b>SVM</b> is Support Vector Machine, <b>CNN</b> is Convolutional Neural Network: two ways to learn from examples.</small></p>
<h4>On the server of I1</h4>
<div class="extra"><p><b>Extra</b> On Linux, this command lists the half-open connections. The output comes from our fictional lab.</p></div>
<pre><code>$ ss -tan state syn-recv
Recv-Q Send-Q  Local Address:Port   Peer Address:Port
0      0       192.0.2.10:443       198.51.100.7:40211
0      0       192.0.2.10:443       203.0.113.90:1822
0      0       192.0.2.10:443       198.51.100.61:53107
... (thousands of lines)</code></pre>
<p>A few lines are normal. Thousands, with no completed connection, are the sign of a SYN flood. The application log shows nothing, because no connection reaches the application.</p>`
    },
    {
      title: "Defence: match it to the resource",
      source: "Chapter 2-4, slide 15; TD3 exercise 1, questions 2, 4, 7 and 9",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Where</th><th>Defence</th><th>What it does</th></tr></thead><tbody>
<tr><td>Network</td><td><b>Ingress and egress filtering</b> (RFC 2827<small>; an RFC, Request For Comments, is a numbered Internet rule</small>)</td><td>Blocks packets with a forged source address, near their origin</td></tr>
<tr><td>Network</td><td><b>Rate limiting</b></td><td>Limits packets per interface or per source</td></tr>
<tr><td>Network</td><td><b>Blackhole, sinkhole</b></td><td>Sends the traffic to a dead end</td></tr>
<tr><td>Network</td><td><b>Traffic scrubbing</b></td><td>Separates the good traffic from the bad</td></tr>
<tr><td>Application</td><td><b>Load balancing</b></td><td>Shares requests between servers</td></tr>
<tr><td>Application</td><td><b>Reverse proxy, WAF</b> <small>(Web Application Firewall: a filter that reads the web requests before the server)</small></td><td>Filters HTTP requests</td></tr>
<tr><td>Application</td><td><b>CAPTCHA</b> <small>(for example: choose the pictures with a bus)</small></td><td>Slows down programs, not people</td></tr>
<tr><td>Cloud</td><td>Cloudflare, Akamai, AWS <small>(Amazon Web Services)</small> Shield, Google Cloud Armor</td><td>Absorb and clean the traffic in centres around the world</td></tr>
</tbody></table></div>
<div class="extra"><p><b>Extra</b> A blackhole usually drops all the traffic to the victim's address, the good traffic too. It saves the rest of the network, but the victim stays unreachable.</p></div>
<h4>Can the edge of the hosting company stop it?</h4>
<ul>
<li><b>I1: yes.</b> The pattern is clear. Scrubbing, plus SYN cookies. Not a list of blocked addresses.</li>
<li><b>I2: it depends</b> on the 12 addresses. If they are shared, a limit per address also blocks students. A <b>CAPTCHA before the password check</b> works in both cases.</li>
<li><b>I3: yes.</b> One outside address, but the block must be automatic: the attack lasted one minute. The real correction is to limit the answer.</li>
<li><b>I4: not by address.</b> The queries come from public resolvers that also serve students. Filter on names that do not exist, add capacity, and use a <b>longer TTL</b>.</li>
</ul>
<p>The attacker also knew the exam hours. This is <b>reconnaissance</b>, from public information. The effect was only on availability, at the worst moment, so the goal was most likely disruption.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Which resource runs out?</h3><table><tbody>
<tr><td>Volume</td><td>bandwidth: UDP, ICMP flood</td></tr>
<tr><td>Protocol</td><td>state or a protocol weakness: SYN flood, ACK flood, Ping of Death</td></tr>
<tr><td>Application</td><td>CPU, threads: HTTP flood, Slowloris, DNS amplification</td></tr></tbody></table></div>
<div><h3>The four incidents</h3><table><tbody>
<tr><td>SYN flood</td><td>half-open table; SYN cookies</td></tr>
<tr><td>Login flood</td><td>costly requests at exam time; CAPTCHA</td></tr>
<tr><td>Huge answers</td><td>few requests; limit the answer</td></tr>
<tr><td>Random names</td><td>no cache helps; longer TTL</td></tr></tbody></table></div>
<div><h3>Reasoning</h3><ul>
<li>Target: availability. No software fault is needed.</li>
<li>Many packets do not mean volume-based. Calculate the bit rate.</li>
<li>No completed handshake: the address may be forged. Completed: it is real, but may be shared.</li>
<li>Sources: single, distributed, reflected/amplified.</li>
<li><code>(x+)+</code>: two more letters, four times longer.</li></ul></div>
<div><h3>Detection and defence</h3><ul>
<li>Signature: known attacks only. Anomaly: difference from normal. Hybrid: both.</li>
<li>Network: RFC 2827 filtering, rate limiting, blackhole, scrubbing.</li>
<li>Application: load balancing, WAF, CAPTCHA.</li>
<li>A limit per address can block shared campus addresses.</li></ul></div>`,

  quiz: [
    { q: "Which security objective does a DoS attack mainly target?", points: 1,
      options: ["Confidentiality", "Integrity", "Authentication", "Availability"], answer: [3],
      why: "The service becomes slow or unreachable for its real users. Nothing has to be read or changed." },
    { q: "Which attack is volume-based in the lecture?", points: 1,
      options: ["UDP flood", "Slowloris", "SYN flood", "Ping of Death"], answer: [0],
      why: "A UDP flood tries to consume the bandwidth. SYN flood and Ping of Death are protocol-based, and Slowloris is application-layer." },
    { q: "What does a SYN flood use up on the server?", points: 1,
      options: ["The space on the disk for the logs", "The table of half-open connections", "The table of MAC addresses", "The cache of the DNS answers"], answer: [1],
      why: "The server keeps a record for each SYN while it waits for the final ACK, which never comes." },
    { q: "How does Slowloris block a web server?", points: 1,
      options: ["It sends packets larger than the maximum IP size", "It sends thousands of logins per second", "It keeps many connections open with headers that never end", "It fills the MAC table of the switch"], answer: [2],
      why: "The server waits for the end of each request, so its connections stay occupied. Very little traffic is needed." },
    { q: "What is the main limit of signature-based detection?", points: 1,
      options: ["It needs a baseline of normal traffic", "It cannot read packet headers", "It works only on Wi-Fi", "It misses new or changing attack patterns"], answer: [3],
      why: "It recognises only patterns that are already in its rules. The baseline belongs to anomaly-based detection." },
    { q: "What does ingress and egress filtering (RFC 2827) prevent?", points: 1,
      options: ["Packets with a forged source address", "HTTP headers that arrive very slowly", "Searches that have a very large answer", "Logins that are repeated all night"], answer: [0],
      why: "The network checks that the source address is possible for the place where the packet comes from." },
    { q: "In a reflected and amplified attack, where does the traffic that reaches the victim come from?", points: 1,
      options: ["Directly from the attacker's own address", "From the victim's own switch", "From intermediary servers such as DNS or NTP", "From the victim's users"], answer: [2],
      why: "The servers answer requests that seem to come from the victim. Their answers are larger than the requests." },
    { q: "Why can a DoS attack succeed against software that has no vulnerability?", points: 1,
      options: ["Every program has a hidden password that attackers find in the end", "Resources are finite and normal protocol behaviour can use them up", "Encryption always takes more time for the server than for the attacker", "Every firewall stops working when two attacks arrive at the same time"], answer: [1],
      why: "The attack exceeds the capacity or fills the state tables. Correct code still has limited memory, CPU and bandwidth." },
    { q: "A server receives 240,000 SYN packets of about 70 bytes per minute and no connection is completed. The link is 10 Gbit/s. What is the right analysis?", points: 2,
      options: ["Volume-based: 240,000 packets fill the link", "Application-layer: the web pages are too large", "Protocol-based: about 2 Mbit/s, but the half-open table fills", "Not an attack: 4,000 packets per second is always normal"], answer: [2],
      why: "4,000 per second x 70 bytes x 8 is about 2.2 Mbit/s, almost nothing on this link. The state kept for each SYN is what runs out." },
    { q: "Which statements about source addresses are true?", points: 2,
      options: ["In a SYN flood, the source addresses can be forged", "In a completed HTTP request, the source address can easily be forged", "One real address can hide many machines", "3,000 source addresses in a SYN flood prove that there are 3,000 attackers"], answer: [0, 2],
      why: "A SYN flood does not need the answers. An HTTP request needs a full handshake, so the address is real, but it can be shared, as on a campus." },
    { q: "12 addresses send 1,100 correct logins per minute during an exam. They may be shared campus addresses. Which defence works in every case?", points: 2,
      options: ["Blocking the 12 addresses", "A CAPTCHA checked before the password", "A strict limit of requests per address", "A longer DNS TTL"], answer: [1],
      why: "The CAPTCHA separates people from programs, whatever the address. Blocking or limiting shared addresses would also stop real students." },
    { q: "A name server receives 120,000 queries per second, each for a different name that does not exist. Why are the names different?", points: 2,
      options: ["So that each answer is much larger and fills the link of the victim", "So that the address of the platform stays hidden from the analysts", "So that the TCP handshake is complete before each query is sent", "So that no resolver cache can answer, and every query reaches the name server"], answer: [3],
      why: "A repeated name would be answered from the cache. A new name always forces the resolver to ask the name server." },
    { q: "A service checks names with ^([a-zA-Z0-9]+)+$. A name of 24 letters followed by “-” takes 0.8 s. About how long does it take with 28 letters followed by “-”?", points: 2,
      options: ["About 13 s", "About 0.9 s", "About 1.6 s", "About 3.2 s"], answer: [0],
      why: "Each letter doubles the number of ways to try, so two letters multiply the time by 4. Four letters: 0.8 x 16 = 12.8 s." },
    { q: "Each search answer of a site is 40 MB, and 320 requests from one address were enough to cause errors. Which statements are true?", points: 2,
      options: ["It is a SYN flood", "The cost is much higher for the server than for the attacker", "The attack needs a botnet", "The real correction is to limit the size of the answer"], answer: [1, 3],
      why: "A small request causes a lot of work and 12.8 GB of answers. The edge can block the address, but only a limit in the application removes the problem." }
  ]
});
