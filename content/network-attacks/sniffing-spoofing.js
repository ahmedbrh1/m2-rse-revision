RS.chapter("network-attacks", "sniffing-spoofing", {
  lead: "What a machine can hear on a network, and how an attacker lies to hear more. You follow one laptop, one server and one intruder on the same switch.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "Sniffing and the scenario",
      source: "Chapter 2-3, slides 3, 4 and 22",
      html: `
<p><b>Sniffing</b> means capturing network traffic and analysing it. The same tools serve both sides. A defender uses them to find faults, check that no password travels in clear text, and rebuild an incident. An attacker uses them to collect passwords and personal data.</p>
<p>Our fictional company, Sahel Print, has an office segment, <code>10.20.40.0/24</code>, built on one switch. Everything on this page is a simulation.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Address</th><th>Machine</th><th>Short MAC</th></tr></thead><tbody>
<tr><td><code>10.20.40.1</code></td><td>Router. Also the real DHCP <small>(Dynamic Host Configuration Protocol: it gives an IP address to each machine that connects)</small> and DNS <small>(Domain Name System: it translates names such as example.com into IP addresses)</small> server</td><td>01</td></tr>
<tr><td><code>10.20.40.10</code></td><td>Employee's laptop</td><td>AA</td></tr>
<tr><td><code>10.20.40.20</code></td><td>Intranet server, plain HTTP</td><td>BB</td></tr>
<tr><td><code>10.20.40.66</code></td><td>The intruder's machine, plugged into a free wall socket</td><td>EE</td></tr>
</tbody></table></div>
<p>A real MAC address <small>(Media Access Control: the hardware address of a network card)</small> has six bytes. We write only two characters to keep the diagrams readable.</p>`
    },
    {
      title: "What the network card lets through",
      source: "Chapter 2-3, slides 6 and 7",
      html: `
<p>Normally, a network card keeps only the frames addressed to its own MAC address or to the broadcast address. It drops the others.</p>
<ul>
<li><b>Promiscuous mode</b>: the card passes <i>every frame that reaches it</i> to the operating system.</li>
<li><b>Monitor mode</b>: the similar idea for Wi-Fi. The card captures 802.11 frames in the air, even if they are not addressed to it.</li>
</ul>
<p>Read the first definition again: every frame <b>that reaches it</b>. Promiscuous mode does not attract traffic. What arrives depends on where you are plugged in.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Layer</th><th>Unit</th><th>What a capture shows</th></tr></thead><tbody>
<tr><td>Data link</td><td>Frame</td><td>MAC addresses</td></tr>
<tr><td>Network</td><td>Packet</td><td>Source and destination IP addresses</td></tr>
<tr><td>Transport</td><td>Segment or datagram</td><td>Ports and sessions (TCP, UDP)</td></tr>
<tr><td>Application</td><td>Data</td><td>Clear-text passwords, HTTP content</td></tr>
</tbody></table></div>`
    },
    {
      title: "Position decides what you hear",
      source: "Chapter 2-3, slides 13 and 14; TD2 exercise 3, questions 1 and 3; Test 2, question A2",
      html: `
<p>A <b>hub</b> repeats every frame on every port: ideal for sniffing. A <b>switch</b> learns which MAC address is on which port, and sends each unicast frame only to that port.</p>
<p>So the intruder, silent on a switch port, receives only:</p>
<ul>
<li><b>broadcast</b> traffic, such as ARP <small>(Address Resolution Protocol: it finds the hardware address that belongs to an IP address)</small> requests and DHCP messages;</li>
<li>some <b>multicast</b> traffic;</li>
<li><b>flooded unicast</b>: frames for a destination that the switch does not know yet.</li>
</ul>
<p>The intruder does not see the conversation between the laptop and the server.</p>
<p>An administrator can see it legitimately with a <b>mirror port</b>, also called <b>SPAN</b> (Switched Port Analyzer): the switch copies the chosen traffic to an analysis port, for an IDS <small>(Intrusion Detection System: it watches the traffic and gives an alarm)</small>, a performance tool or an audit. It has limits:</p>
<ul>
<li>it copies only the traffic chosen for mirroring;</li>
<li>on a core switch, it does not see two machines that talk through the same floor switch;</li>
<li>if there is too much traffic, it drops frames and the capture is incomplete.</li>
</ul>`
    },
    {
      title: "Capture tools and filters",
      source: "Chapter 2-3, slides 8 to 12; TP1 exercise 1",
      html: `
<ul>
<li><b>tcpdump</b>: command line, uses the libpcap library. Good for scripts and servers with no screen.</li>
<li><b>tshark</b>: Wireshark in a terminal. It can export chosen fields to CSV <small>(Comma-Separated Values: a table saved as simple text)</small> or JSON <small>(JavaScript Object Notation: data written as text, with names and values)</small>.</li>
<li><b>Wireshark</b>: graphical. It decodes thousands of protocols, follows a stream, and gives statistics.</li>
</ul>
<p>Captures are saved as <b>PCAP</b> <small>(packet capture)</small> or <b>PCAPNG</b> <small>(its next generation)</small>. Each record holds a timestamp, the captured length, the actual length, and the bytes of the frame.</p>
<p>Do not mix up the two filter languages:</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Capture filter (BPF)</th><th>Wireshark display filter</th></tr></thead><tbody>
<tr><td>When</td><td>Before saving, in the kernel</td><td>After, on the saved packets</td></tr>
<tr><td>Web traffic</td><td><code>tcp port 80</code></td><td><code>tcp.port == 80</code></td></tr>
<tr><td>One host</td><td><code>host 10.20.40.10</code></td><td><code>ip.addr == 10.20.40.10</code></td></tr>
<tr><td>Not SSH <small>(Secure Shell)</small></td><td><code>not port 22</code></td><td><code>!(tcp.port == 22)</code></td></tr>
</tbody></table></div>
<p>BPF (Berkeley Packet Filter) is fast because it discards useless packets before they reach the application.</p>
<p>In Wireshark, <code>http</code> returns fewer packets than <code>tcp.port == 80</code>. The first shows only HTTP messages. The second also shows the handshake and the acknowledgements.</p>
<h4>The filters of TP1</h4>
<p>The rule of the TP: give the display filter behind every answer. “An answer with no filter behind it is not an answer.”</p>
<div class="scroll"><table class="stack"><thead><tr><th>Display filter</th><th>What it shows</th></tr></thead><tbody>
<tr><td><code>arp.opcode == 2</code></td><td>ARP replies only</td></tr>
<tr><td><code>arp.src.hw_mac == &lt;mac&gt;</code></td><td>ARP packets sent by one MAC address</td></tr>
<tr><td><code>arp.src.proto_ipv4 == &lt;ip&gt;</code></td><td>ARP packets that claim one IP address</td></tr>
<tr><td><code>eth.addr == &lt;mac&gt;</code></td><td>Every frame that one machine sent or received</td></tr>
<tr><td><code>http.request.method == "POST"</code></td><td>The frames that send a form, for example a login</td></tr>
<tr><td><code>http.file_data</code></td><td>The body of a request or a response, without the headers</td></tr>
<tr><td><code>tcp.analysis.flags</code></td><td>What Wireshark noticed, for example a retransmission</td></tr>
<tr><td><code>dhcp.option.dhcp == 1</code>, 2, 3, 5</td><td>DISCOVER, OFFER, REQUEST, ACK</td></tr>
<tr><td><code>dhcp.option.router</code>, <code>dhcp.option.domain_name_server</code></td><td>The gateway and the DNS server that an offer proposes</td></tr>
<tr><td><code>dns.a</code>, <code>dns.qry.name == &lt;name&gt;</code></td><td>Answers that give an address; everything about one name</td></tr>
</tbody></table></div>`
    },
    {
      title: "What encryption hides, and what it does not",
      source: "Chapter 2-3, slide 15; TP1 solution, exercise 1; TD2 exercise 3, question 4; 2025/2026 exam, question 7",
      html: `
<p>FTP <small>(File Transfer Protocol: an old way to send files)</small> sends the user name and the password in clear text. SSH <small>(Secure Shell: an encrypted connection to another machine)</small> agrees on keys first, then encrypts. Capture both, and you read the first password but not the second.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Captured HTTPS traffic</th><th></th></tr></thead><tbody>
<tr><td><b>You learn</b></td><td>Who talks to whom, when, for how long, how much data, and usually the server name (<b>SNI</b>, Server Name Indication)</td></tr>
<tr><td><b>You do not learn</b></td><td>The pages, the passwords, the content</td></tr>
</tbody></table></div>
<p>This information about the communication is called <b>metadata</b>. Encryption protects the content, not the fact that the communication happened. In a hospital, knowing which workstation opened the patient records, and when, is already sensitive.</p>
<p>Wireshark can decrypt TLS <small>(Transport Layer Security: the encryption that protects HTTPS)</small> only if you give it the right key and the capture includes the key exchange.</p>
<div class="extra"><p><b>Extra</b> The slide mentions the private key. With modern TLS (all of TLS 1.3), the server's private key is not enough, because each session uses temporary keys. You need the secrets of that session.</p></div>`
    },
    {
      title: "ARP poisoning",
      source: "Chapter 2-3, slide 17; TD2 exercise 3, question 2; TP1 exercise 2",
      html: `
<p>To send a frame to <code>10.20.40.20</code>, the laptop needs its MAC address. It asks with ARP and keeps the answer in its <b>ARP cache</b>. ARP has no authentication: the laptop believes the replies it receives.</p>
<p>The intruder uses this. It sends <b>forged ARP replies</b>:</p>
<ul>
<li>to the laptop: “10.20.40.20 is at EE”;</li>
<li>to the server: “10.20.40.10 is at EE”.</li>
</ul>
<p>Both machines now send their frames to the intruder, who reads them and forwards them. Nothing breaks, so the victims notice nothing. The intruder is a <b>man in the middle</b>. The first video shows the caches change.</p>
<p>The forged replies are repeated, so that the false entries do not expire.</p>
<h4>What it reaches</h4>
<ul>
<li>Any host of the same VLAN <small>(Virtual Local Area Network: a separate network made inside the same switches)</small>, even on another floor.</li>
<li>If the entry for the router is poisoned: everything the victim sends out of the VLAN.</li>
<li><b>Not</b> the hosts of another VLAN, because ARP does not cross a router.</li>
<li><b>Not</b> the content of encrypted traffic: it can be captured, but not read.</li>
</ul>
<p>Known tools are arpspoof, ettercap and Bettercap. Only use them in your own lab.</p>`
    },
    {
      title: "Proving it from a capture",
      source: "TP1 solution, exercise 2",
      html: `
<p>You capture on a mirror port. In normal traffic, each host claims only its own address. Look at the ARP replies:</p>
<pre><code>arp.opcode == 2

10.20.40.20 is at EE
10.20.40.10 is at EE
10.20.40.20 is at EE
10.20.40.10 is at EE</code></pre>
<p>One MAC address claims two IP addresses that are not its own, without being asked, again and again. That is the proof of poisoning. Wireshark also warns about a <i>duplicate IP address</i>.</p>
<p><b>Why does each HTTP exchange appear twice?</b> The mirror port sees the frame from the laptop to the intruder, and then the same IP packet from the intruder to the server. A capture made on the laptop would show only one.</p>
<h4>Which category of attack is it?</h4>
<p>The name of the technique is not enough. Look at what happens to the traffic:</p>
<div class="scroll"><table class="stack"><thead><tr><th>What the intruder does with the frames</th><th>Category</th></tr></thead><tbody>
<tr><td>Reads and forwards them unchanged</td><td><b>Interception</b></td></tr>
<tr><td>Changes them</td><td><b>Modification</b></td></tr>
<tr><td>Drops them</td><td><b>Interruption</b></td></tr>
</tbody></table></div>`
    },
    {
      title: "DHCP spoofing",
      source: "Chapter 2-3, slides 20 and 21; TP1 solution, exercise 3; TD2 exercise 3, question 8",
      html: `
<p>A machine that joins the network asks for its settings by broadcast. DHCP has <b>no authentication</b>, so any machine can answer. The four messages are <b>DISCOVER, OFFER, REQUEST, ACK</b>.</p>
<p>The intruder runs a <b>rogue DHCP server</b>. Its offer names itself as gateway and as DNS server. The client normally takes the <b>first usable offer</b>. In TP1, the false offer arrived after about 3 ms and the real one after about 40 ms. The intruder did not break the real server; it was only faster.</p>
<p>The client applies the settings as a whole: accepting the address also means accepting the gateway and the DNS server.</p>
<p><b>Proof in a capture:</b> the <b>server identifier (option 54)</b> in the DHCPREQUEST. It names the server that the client chose. The offered address proves nothing.</p>
<pre><code>dhcp.option.dhcp_server_id == 10.20.40.66</code></pre>
<p><b>DHCP starvation</b> can help the attack: many requests with false MAC addresses use up all the addresses of the real server. New clients then have only the rogue server.</p>
<p><b>Limits.</b> It reaches only machines that ask while it is active: those that start, reconnect or reboot. Normal lease renewals go directly to the real server, and machines with a fixed address never ask.</p>
<p><b>Category:</b> the messages are invented, so the attack itself is <b>fabrication</b>. Interception comes after, when the client sends its traffic to the intruder.</p>`
    },
    {
      title: "DNS spoofing",
      source: "Chapter 2-3, slide 18; TP1 solution, exercise 3; TD2 exercise 3, question 8",
      html: `
<p>The user types the right name and gets the <b>wrong address</b>. They reach a copy of the site, controlled by the attacker, which can steal passwords or send malware.</p>
<p>The attacker has three ways to give a false answer:</p>
<ol>
<li>stand between the victim and the DNS server, for example with ARP poisoning;</li>
<li>put a false entry in the resolver's cache: <b>DNS cache poisoning</b>;</li>
<li>become the victim's DNS server, with DHCP spoofing.</li>
</ol>
<p>A poisoned resolver affects everyone who uses it, on every VLAN, but only for the poisoned names. The attacker receives the traffic of these sites only, not the rest.</p>
<p>With HTTPS, the false server cannot show a valid certificate for the name, so the browser shows a warning. That is why users must never learn to ignore this warning.</p>`
    },
    {
      title: "MAC spoofing, and the four compared",
      source: "Chapter 2-3, slide 19; TD2 exercise 3, question 8",
      html: `
<p><b>MAC spoofing</b>: the attacker gives their card the MAC address of a legitimate machine. The switch then believes that this machine is on the attacker's port, and sends its frames there.</p>
<p>It is unstable. Each time the real machine sends a frame, the switch moves the address back to the real port. The real machine also loses its traffic, so the attack is easy to notice.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Technique</th><th>The lie</th><th>What the attacker gets</th><th>How many hosts</th></tr></thead><tbody>
<tr><td><b>ARP</b></td><td>This IP is at my MAC</td><td>The unicast traffic of the victims</td><td>Any number, same VLAN</td></tr>
<tr><td><b>DNS</b></td><td>This name is at my IP</td><td>Users of the poisoned names</td><td>Everyone who uses the resolver</td></tr>
<tr><td><b>MAC</b></td><td>I am this machine</td><td>Frames sent to one machine</td><td>One at a time, unstable</td></tr>
<tr><td><b>DHCP</b></td><td>I am your gateway and DNS</td><td>DNS queries, and traffic that leaves the VLAN</td><td>Hosts that ask for an address, more over time</td></tr>
</tbody></table></div>`
    },
    {
      title: "Detection and defence",
      source: "Chapter 2-3, slides 16 and 17; TD2 exercise 3, questions 5 to 7 and 9; Test 2, question C3",
      html: `
<h4>Finding a sniffer</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Sign</th><th>Seen from</th><th>Why it is not certain</th></tr></thead><tbody>
<tr><td>PROMISC flag, with <code>ip link show</code></td><td>The machine itself only</td><td>Invisible from the network</td></tr>
<tr><td>Many strange reverse DNS queries</td><td>The DNS server</td><td>The attacker can turn off name resolution</td></tr>
<tr><td>Reply to an ICMP <small>(Internet Control Message Protocol: the small service messages of IP, used by ping)</small> echo sent with a wrong MAC address</td><td>The network</td><td>Many systems drop this frame</td></tr>
<tr><td>ARP anomalies</td><td>The network</td><td>Only if the sniffer also sends forged ARP</td></tr>
</tbody></table></div>
<p><b>A sniffer that never sends anything cannot be detected from the network.</b> The switch can only show that a device is plugged in.</p>
<h4>Stopping the attacks</h4>
<ul>
<li><b>Encrypt</b>: HTTPS and SSH instead of HTTP and FTP. The capture then shows only metadata.</li>
<li><b>Dynamic ARP Inspection</b> (DAI) on the switches, to block forged ARP replies.</li>
<li><b>Static ARP entries</b> for critical hosts, and monitoring of <b>gratuitous ARP</b> (ARP messages that nobody asked for).</li>
<li><b>802.1X</b> <small>(no login, no network)</small>, to control who may connect to a wall socket.</li>
<li><b>Separate VLANs</b> with filtering, for machines that cannot encrypt, such as medical devices. ARP poisoning does not cross VLANs.</li>
<li><b>Protect the monitoring machine</b> on the mirror port like your most sensitive server: it already receives everyone's traffic.</li>
</ul>
<div class="extra"><p><b>Extra</b> The usual defence against a rogue DHCP server is <b>DHCP snooping</b>: the switch accepts server messages (OFFER, ACK) only on trusted ports. DAI usually relies on the table that DHCP snooping builds.</p></div>
<h4>On open Wi-Fi</h4>
<p>Client isolation stops the access point from passing traffic between guests. It does nothing about the radio: with no encryption, anyone in range can capture in monitor mode.</p>`
    },
    {
      title: "Modern sniffing",
      source: "Chapter 2-3, slide 23",
      html: `
<ul>
<li><b>Encrypted Traffic Analysis (ETA)</b>: when you cannot see inside, study the behaviour. Flow metadata and machine learning classify encrypted sessions without decrypting them. Example: Cisco ETA.</li>
<li><b>Hardware offloading</b>: the network card captures by itself and saves CPU time. Example: Napatech SmartNICs.</li>
<li><b>Cloud packet mirroring</b>: the mirror port of a virtual network. Example: AWS VPC Traffic Mirroring <small>(Amazon Web Services; a Virtual Private Cloud is a private network inside the cloud)</small> sends a copy to tools such as Zeek or Suricata.</li>
</ul>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>What you can hear</h3><table><tbody>
<tr><td>Hub</td><td>everything</td></tr>
<tr><td>Switch port</td><td>broadcast, some multicast, flooded unicast</td></tr>
<tr><td>Mirror port</td><td>a copy of the chosen traffic; may drop frames</td></tr>
<tr><td>Open Wi-Fi</td><td>everything in range (monitor mode)</td></tr>
<tr><td>HTTPS</td><td>who, when, how much, server name; no content</td></tr></tbody></table></div>
<div><h3>Four lies</h3><table><tbody>
<tr><td>ARP</td><td>“this IP is at my MAC”; same VLAN only</td></tr>
<tr><td>DNS</td><td>“this name is at my IP”; users of the resolver</td></tr>
<tr><td>MAC</td><td>“I am this machine”; one host, unstable</td></tr>
<tr><td>DHCP</td><td>“I am your gateway and DNS”; hosts that ask</td></tr></tbody></table></div>
<div><h3>Reasoning</h3><ul>
<li>Promiscuous mode keeps what arrives. It attracts nothing.</li>
<li>ARP and DHCP have no authentication.</li>
<li>DHCP: DISCOVER, OFFER, REQUEST, ACK. First offer wins. Proof: option 54.</li>
<li>Category: read = interception, change = modification, drop = interruption, invent = fabrication.</li>
<li>BPF: <code>tcp port 80</code>. Wireshark: <code>tcp.port == 80</code>.</li></ul></div>
<div><h3>Detection and defence</h3><ul>
<li>Evidence of ARP poisoning: one MAC claims several IP addresses, repeatedly.</li>
<li>A silent sniffer cannot be detected from the network.</li>
<li>The PROMISC flag is visible only on the machine itself.</li>
<li>DAI, static ARP, 802.1X, VLANs, encryption.</li></ul></div>`,

  quiz: [
    { q: "What does promiscuous mode do?", points: 1,
      options: ["It makes the switch send all traffic to this port", "The card passes every frame that reaches it to the system", "It decrypts captured frames", "It hides the machine from the network"], answer: [1],
      why: "The card stops filtering on its own MAC address. It does not change what the switch sends to this port." },
    { q: "You want to capture Wi-Fi frames that are not addressed to you. Which mode do you need?", points: 1,
      options: ["SPAN mode", "Client isolation", "Broadcast mode", "Monitor mode"], answer: [3],
      why: "Monitor mode is the wireless equivalent of promiscuous mode. It captures 802.11 frames in the air." },
    { q: "A laptop is plugged into a switch port and captures without sending anything. What does it receive?", points: 1,
      options: ["Broadcast, some multicast and flooded unicast", "All the unicast traffic of the VLAN", "Only frames addressed to its own MAC", "The traffic of every VLAN"], answer: [0],
      why: "The switch sends a known unicast frame only to the port of its destination. Broadcast frames and frames for unknown destinations still arrive." },
    { q: "What is a SPAN (mirror) port?", points: 1,
      options: ["A port that drops forged ARP replies before they spread", "A port that encrypts the traffic between two switches", "A port that receives a copy of chosen traffic for analysis", "A port that is reserved for the router of the network"], answer: [2],
      why: "The switch copies the selected traffic to it, for example for an IDS. If there is too much traffic, some frames are lost." },
    { q: "Which one is a BPF capture filter?", points: 1,
      options: ["tcp.port == 80", "http.request.method == \"POST\"", "tcp port 80", "arp.opcode == 2"], answer: [2],
      why: "BPF uses words such as tcp, port and host. The other three are Wireshark display filters, applied after the capture." },
    { q: "What does the attacker send in ARP poisoning?", points: 1,
      options: ["Forged replies that link the name of a site to a false IP address", "Forged replies that link another host's IP address to the attacker's MAC", "Many SYN packets that carry the false address of another host", "DHCP offers that give the attacker's address as the gateway"], answer: [1],
      why: "ARP links an IP address to a MAC address and has no authentication, so the victims believe the reply. Names belong to DNS spoofing." },
    { q: "An attacker captures HTTPS traffic between a workstation and a server. What do they learn?", points: 1,
      options: ["Endpoints, timing, volume and usually the server name", "The pages, but not the passwords", "Nothing at all", "The passwords, sent before the encryption starts"], answer: [0],
      why: "Encryption protects the content, not the metadata. The server name is usually visible in the SNI field at the start of the connection." },
    { q: "Why is DHCP spoofing possible?", points: 1,
      options: ["DHCP uses short passwords, so they are easy to guess", "DHCP crosses the routers, so anybody can send an offer", "The switch learns the wrong MAC address from the client", "DHCP has no authentication, so any machine can answer"], answer: [3],
      why: "The client asks by broadcast and cannot check who answers. It normally accepts the first usable offer." },
    { q: "Two DHCP servers sent an offer. Which element of the capture proves which server the client chose?", points: 2,
      options: ["The IP address that is proposed in the first OFFER", "The source port that the client used in the DISCOVER", "The server identifier (option 54) in the REQUEST", "The name of the client, which appears in the REQUEST"], answer: [2],
      why: "Either server can offer any address. The server identifier in the client's own REQUEST names the server it accepted." },
    { q: "With ARP poisoning, an attacker reads the traffic between two hosts and forwards it unchanged. Which category is this?", points: 2,
      options: ["Interruption", "Interception", "Modification", "Fabrication"], answer: [1],
      why: "The category depends on what happens to the traffic. It is read but not altered and not blocked, so it is interception." },
    { q: "An attacker poisons ARP caches on one VLAN. What stays out of reach?", points: 2,
      options: ["Hosts on another VLAN", "Hosts of the same VLAN on another floor", "The content of HTTPS sessions", "Plain HTTP between two poisoned hosts"], answer: [0, 2],
      why: "ARP does not cross a router, so other VLANs are safe from it. HTTPS frames can be captured but not read. Another floor does not help if the VLAN is the same." },
    { q: "A rogue DHCP server is active for one hour. Which machines are not affected?", points: 2,
      options: ["A laptop that is switched on during this hour", "A server with a fixed address", "A phone that reconnects to the network", "A workstation that renews its lease directly with the real server"], answer: [1, 3],
      why: "The attack reaches only hosts that broadcast a request while it is active. Fixed addresses never ask, and normal renewals go directly to the real server." },
    { q: "On a mirror port, every HTTP exchange of one laptop appears twice, but each one only once in a capture made on the laptop. What is the best explanation?", points: 2,
      options: ["The server sends every page twice, because the first answer was lost", "The mirror port is overloaded, so the switch repeats some of the packets", "The laptop has two network cards, and each one sends the same request", "The traffic passes through a machine that forwards it, as in ARP poisoning"], answer: [3],
      why: "The mirror port sees the frame to the attacker and then the forwarded frame to the server. An overloaded mirror port would lose frames, not double them." },
    { q: "A company wants to detect, from the network, a machine that only listens and never sends anything. What is true?", points: 2,
      options: ["Its sniffing cannot be detected from the network", "Its PROMISC flag is visible to the switch", "It always causes ARP anomalies", "It always answers malformed packets"], answer: [0],
      why: "The PROMISC flag is visible only on the machine itself, ARP anomalies need forged replies, and many systems drop malformed frames. A silent machine gives no sign." }
  ]
});
