RS.chapter("network-attacks", "network-scanning", {
  lead: "Which machines are up, which ports answer, and what each silence means. You follow one authorised test from the first ping to the report.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "The scenario and the rules",
      source: "Chapter 2-2, slides 3 to 7",
      html: `
<p>Sahel Print is a small, fictional company. It gives you <b>written permission</b> to test one network segment, <code>10.20.30.0/24</code>. You work from a machine already on that segment, <code>10.20.30.5</code>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Address</th><th>Machine</th><th>What we will discover</th></tr></thead><tbody>
<tr><td><code>10.20.30.1</code></td><td>Router</td><td>Answers ping</td></tr>
<tr><td><code>10.20.30.20</code></td><td>web-01</td><td>Web server. Ignores ping. Its firewall reacts to fast scans</td></tr>
<tr><td><code>10.20.30.30</code></td><td>backup-01</td><td>Ignores ping. Hides its database port</td></tr>
<tr><td><code>10.20.30.40</code></td><td>Printer</td><td>Answers ping</td></tr>
</tbody></table></div>
<p>Reconnaissance used public sources and barely touched the target. <b>Scanning is active</b>: you send packets to the target itself. It is the bridge between reconnaissance and exploitation. Every probe can be logged, can raise an alert, and can even slow down or crash a fragile machine such as an industrial controller or a medical device.</p>
<p>So the agreement with the client must fix four things before the first packet:</p>
<ul><li>the authorised IP ranges and domains;</li><li>the permitted methods (ICMP, TCP SYN, UDP, banner grabbing); <small><b>ICMP</b>, Internet Control Message Protocol, is the protocol of ping, and <b>SYN</b> is the TCP flag that asks to open a connection;</small></li><li>the time window;</li><li>an emergency contact and the conditions for stopping.</li></ul>
<p>Two principles: <b>do no harm</b>, and <b>operate under consent</b>.</p>`
    },
    {
      title: "The six stages of a scan",
      source: "Chapter 2-2, slide 8",
      html: `
<ol>
<li><b>Host discovery</b>: which machines are alive?</li>
<li><b>Port and service discovery</b>: which ports are open?</li>
<li><b>Version and banner identification</b>: which software, which version?</li>
<li><b>Operating system fingerprinting</b>: which OS?</li>
<li><b>Vulnerability assessment</b>: do these versions match known flaws (CVEs<small>, Common Vulnerabilities and Exposures: the public list of known flaws</small>)?</li>
<li><b>Verification</b>: check by hand, to remove false positives.</li>
</ol>
<p>Each stage reduces the work of the next one. You do not test 65,535 ports on 254 addresses when only four machines exist.</p>`
    },
    {
      title: "Finding live hosts: ping or ARP?",
      source: "Chapter 2-2, slides 10 to 15; TD2 exercise 2; TP2 exercise 1",
      html: `
<p>A <b>ping sweep</b> sends an ICMP Echo Request to every address. The tool <code>fping</code> does this for many hosts at the same time.</p>
<pre><code>$ fping -a -e -g 10.20.30.0/24
10.20.30.1 (0.41 ms)
10.20.30.40 (1.12 ms)</code></pre>
<p><code>-a</code> shows only the hosts that are alive, <code>-e</code> shows the round-trip time, and <code>-g</code> builds the list of addresses. (Our own address is left out of the output.)</p>
<p>Two machines answered. Now the same segment with ARP <small>(Address Resolution Protocol: it asks who has an IP address, and the answer is a MAC address)</small>:</p>
<pre><code>$ sudo nmap -sn -PR 10.20.30.0/24
Nmap scan report for 10.20.30.1    Host is up.
Nmap scan report for 10.20.30.20   Host is up.
Nmap scan report for 10.20.30.30   Host is up.
Nmap scan report for 10.20.30.40   Host is up.</code></pre>
<p>(Shortened output.) Four machines. The two results do not contradict each other. A firewall can block ICMP, so <b>no answer to ping does not mean that the host is down</b>. But a machine must answer ARP, or nobody on the segment can send it anything. On a local network, ARP is the most reliable method. Its limit: it does not cross a router.</p>
<p>ARP also gives the MAC address <small>(Media Access Control: the hardware address of a network card)</small>. Its first three bytes (the OUI<small>, Organizationally Unique Identifier</small>) name the manufacturer.</p>
<p>Two other tools of the lecture: <code>sudo arp-scan --localnet</code> does the same ARP scan on Linux. <b>MegaPing</b> is a graphical scanner for Windows: you give a range of addresses, and it lists the hosts with their names and MAC addresses.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Method</th><th>Layer</th><th>Use it for</th><th>Limit</th></tr></thead><tbody>
<tr><td>ICMP Echo</td><td>3, network</td><td>Basic reachability</td><td>Often blocked</td></tr>
<tr><td>ARP scan</td><td>2, data link</td><td>The local segment</td><td>Works only locally</td></tr>
<tr><td>TCP SYN ping</td><td>4, transport</td><td>Networks that block ICMP</td><td>May trigger firewalls</td></tr>
<tr><td>UDP ping</td><td>4, transport</td><td>UDP services</td><td>Slow and unreliable</td></tr>
</tbody></table></div>
<p>Other things can hide hosts: NAT <small>(Network Address Translation)</small> and proxies put many machines behind one address, load balancers answer for several servers, and rate limiting cuts ICMP replies.</p>`
    },
    {
      title: "Open, closed, filtered",
      source: "Chapter 2-2, slides 16 to 18; TP2 solution, exercises 1 and 2",
      html: `
<p>TCP opens a connection with a <b>three-way handshake</b>: SYN, then SYN/ACK, then ACK. <small><b>SYN</b> (synchronise) asks to open the connection, <b>ACK</b> (acknowledge) says: received.</small> The replies are predictable, so a scanner can read the state of a port from them.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Reply to a SYN</th><th>State</th><th>Meaning</th></tr></thead><tbody>
<tr><td>SYN/ACK</td><td><span class="open">open</span></td><td>A program is listening</td></tr>
<tr><td>RST <small>(reset)</small></td><td><span class="closed">closed</span></td><td>The machine answers, but no program listens on this port</td></tr>
<tr><td>Nothing, or ICMP unreachable</td><td><span class="filtered">filtered</span></td><td>Something, usually a firewall, blocks the probe</td></tr>
</tbody></table></div>
<p>A common mistake is to mix up <b>closed</b> and <b>filtered</b>. Closed is an answer. Filtered is (usually) silence. If a service crashes, its port becomes closed, not filtered, because the system still answers with RST.</p>
<p>The flags to know: <b>SYN</b> opens, <b>ACK</b> acknowledges, <b>RST</b> aborts, <b>FIN</b> finishes, <b>PSH</b> asks to push the data to the application, <b>URG</b> marks urgent data.</p>`
    },
    {
      title: "SYN scan and connect scan",
      source: "Chapter 2-2, slides 19 and 20; TP2 solution, exercise 1",
      html: `
<p>You scan three ports of backup-01:</p>
<pre><code>$ sudo nmap -sS -p 22,23,3306 10.20.30.30
PORT     STATE    SERVICE
22/tcp   open     ssh
23/tcp   closed   telnet
3306/tcp filtered mysql</code></pre>
<p>This is a <b>SYN scan</b>, also called <b>half-open</b>. When the port answers SYN/ACK, the scanner sends RST instead of ACK. The connection is never completed, so the SSH <small>(Secure Shell: an encrypted connection to the command line of another machine)</small> program never sees it. The first video shows every packet.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>SYN scan, -sS</th><th>Connect scan, -sT</th></tr></thead><tbody>
<tr><td>Packets on an open port</td><td>SYN, SYN/ACK, RST</td><td>SYN, SYN/ACK, ACK, then close</td></tr>
<tr><td>Needs root</td><td>Yes, it builds raw packets</td><td>No, it uses the normal OS functions</td></tr>
<tr><td>Speed</td><td>Faster</td><td>Slower</td></tr>
<tr><td>Trace on the target</td><td>No full connection, so the applications log nothing</td><td>Connections appear in the service logs</td></tr>
</tbody></table></div>
<p>Half-open is <b>not invisible</b>. A firewall or an IDS <small>(Intrusion Detection System: it watches the traffic and gives an alarm)</small> still sees many SYN packets from one address.</p>
<p>How many ports? With no <code>-p</code> option, nmap tests the 1,000 most common TCP ports. <code>-p-</code> tests all 65,535.</p>`
    },
    {
      title: "Special probes: Xmas, FIN, Null, ACK",
      source: "Chapter 2-2, slides 21 to 23; 2025/2026 exam, exercise 1",
      html: `
<p>These scans send flags that do not belong to a normal opening. The TCP rules say that a <b>closed</b> port answers RST and an <b>open</b> port stays silent. This is the opposite of a SYN scan, where silence means filtered.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Scan</th><th>Flags sent</th><th>RST means</th><th>No reply means</th></tr></thead><tbody>
<tr><td>Xmas, <code>-sX</code></td><td>FIN + PSH + URG</td><td>closed</td><td>open|filtered</td></tr>
<tr><td>FIN, <code>-sF</code></td><td>FIN</td><td>closed</td><td>open|filtered</td></tr>
<tr><td>Null, <code>-sN</code></td><td>none</td><td>closed</td><td>open|filtered</td></tr>
<tr><td>ACK, <code>-sA</code></td><td>ACK</td><td>unfiltered</td><td>filtered</td></tr>
</tbody></table></div>
<p><code>open|filtered</code> means that nmap cannot decide: an open port and a firewall can both be silent. These scans are unreliable on Windows, which tends to answer RST in all cases, and an IDS often recognises them.</p>
<p>The <b>ACK scan</b> does not look for open ports. It <b>maps the firewall rules</b>: which ports are filtered, and which are not.</p>
<p><b>How the exam uses this.</b> An IDS sees bursts of TCP packets with strange flags, almost no complete handshake, and many targets. That is stealth scanning. Reading the <i>application</i> logs is then a poor first action: no handshake was completed, so the applications saw nothing. Look at packet captures and firewall logs. The attacker loses detail (no banner, no version) but still learns which hosts and ports exist, with less risk of being noticed.</p>`
    },
    {
      title: "UDP scanning",
      source: "Chapter 2-2, slide 24; TD2 exercise 2, question 4",
      html: `
<p>UDP has no handshake, so there is no SYN/ACK to wait for.</p>
<pre><code>$ sudo nmap -sU -p 53,123,161 10.20.30.30
PORT    STATE         SERVICE
53/udp  open|filtered domain
123/udp closed        ntp
161/udp open|filtered snmp</code></pre>
<ul>
<li><b>ICMP port unreachable</b>: <span class="closed">closed</span>.</li>
<li><b>Another ICMP unreachable</b>, such as admin-prohibited: <span class="filtered">filtered</span>.</li>
<li><b>No reply</b>: <span class="filtered">open|filtered</span>. The service may have ignored the probe, or a firewall may have dropped it, or the packet was lost.</li>
<li><b>A UDP reply from the service</b>: <span class="open">open</span>.</li>
</ul>
<p>Silence is ambiguous, so the scanner sends again and waits longer. That is why UDP scans are slow. To get a clear answer you need a reply from the service itself, or information from the host, such as its list of listening ports.</p>`
    },
    {
      title: "Versions, OS, scripts and speed",
      source: "Chapter 2-2, slides 25 to 31; TP2 solution, exercise 1",
      html: `
<ul>
<li><code>-sV</code> <b>version detection</b>: connects to the open ports and sends protocol questions to get a banner.</li>
<li><code>-O</code> <b>OS fingerprinting</b>: studies details of the TCP/IP stack (IP ID, TTL, window size, flags). <small><b>TTL</b>, Time To Live, is the number of routers that the packet may still cross.</small> It works best with at least one open and one closed port.</li>
<li><code>--script</code> <b>NSE</b>, the Nmap Scripting Engine: Lua scripts in categories such as discovery, safe, vuln, intrusive, auth and exploit. <code>-sC</code> runs the default scripts.</li>
<li><code>-oX file.xml</code>: saves the result in XML <small>(eXtensible Markup Language: a text file with tags, easy to read for a program)</small>.</li>
</ul>
<pre><code>$ sudo nmap -sV -p 22,80 10.20.30.20
PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 9.6p1 Ubuntu
80/tcp open  http    Apache httpd 2.4.58 ((Ubuntu))</code></pre>
<p>A port number is only a convention. Port 8080 open proves that <i>something</i> accepts connections, not that it is a web server. Only the service's replies can show that.</p>
<h4>Timing templates</h4>
<div class="scroll"><table><thead><tr><th>Template</th><th>Name</th><th>Wait between probes</th></tr></thead><tbody>
<tr><td><code>-T0</code></td><td>Paranoid</td><td>5 minutes</td></tr>
<tr><td><code>-T1</code></td><td>Sneaky</td><td>15 seconds</td></tr>
<tr><td><code>-T2</code></td><td>Polite</td><td>0.4 seconds</td></tr>
<tr><td><code>-T3</code></td><td>Normal (default)</td><td>0</td></tr>
<tr><td><code>-T4</code></td><td>Aggressive</td><td>0</td></tr>
<tr><td><code>-T5</code></td><td>Insane</td><td>0</td></tr>
</tbody></table></div>
<p>With <code>-T2</code>, 100 ports take about 100 × 0.4 = 40 seconds, because nmap sends one probe at a time. A slow scan stays under the limits of an IDS.</p>
<h4>Two other tools</h4>
<p><b>Masscan</b> sends raw SYN packets at a very high rate. It is good for finding candidates in a large range, but gives little detail. The usual pattern is masscan first, then nmap on the few hosts found. <b>Zenmap</b> is the official graphical interface of nmap, with scan profiles and comparison of results.</p>`
    },
    {
      title: "When two scans disagree",
      source: "TD2 exercise 2, questions 2 and 7; Test 2, question C1",
      html: `
<p>You scan web-01 three times from the same machine.</p>
<div class="scroll"><table><thead><tr><th>Port</th><th>09:20 fast</th><th>09:31 fast</th><th>10:40 slow</th></tr></thead><tbody>
<tr><td>22</td><td><span class="open">open</span></td><td><span class="open">open</span></td><td><span class="open">open</span></td></tr>
<tr><td>80</td><td><span class="open">open</span></td><td><span class="open">open</span></td><td><span class="open">open</span></td></tr>
<tr><td>5432</td><td><span class="open">open</span></td><td><span class="filtered">filtered</span></td><td><span class="open">open</span></td></tr>
<tr><td>8080</td><td><span class="open">open</span></td><td><span class="filtered">filtered</span></td><td><span class="open">open</span></td></tr>
<tr><td>others</td><td><span class="closed">closed</span></td><td><span class="closed">closed</span></td><td>not tested</td></tr>
</tbody></table></div>
<p>Reason step by step:</p>
<ol>
<li><b>Did the services crash?</b> No. A crashed service gives closed (RST), not filtered.</li>
<li><b>Is the scanner blocked completely?</b> No. Ports 22 and 80 are still open and the others still answer closed. Only two ports are protected.</li>
<li><b>What changed?</b> The first fast scan itself triggered a defence. The block was temporary, and the slow scan of four ports did not trigger it again.</li>
<li><b>Which device?</b> The intrusion prevention system is behind the router. Your machine and web-01 are on the same segment, so this traffic never passed through it. The defence is <b>web-01's own firewall</b>.</li>
</ol>
<p>The second video shows this from inside the firewall.</p>`
    },
    {
      title: "Vulnerability scanning",
      source: "Chapter 2-2, slides 32 to 37; TD2 exercise 2, questions 5, 6 and 9",
      html: `
<p>A vulnerability scanner such as <b>OpenVAS</b> or <b>Nessus</b> finds the open ports and services, then compares them with a database of known flaws. It <b>detects</b>; it does not exploit. Its results are never final.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>The flaw exists</th><th>The flaw does not exist</th></tr></thead><tbody>
<tr><td><b>Reported</b></td><td>True positive</td><td><b>False positive</b></td></tr>
<tr><td><b>Not reported</b></td><td><b>False negative</b></td><td>True negative</td></tr>
</tbody></table></div>
<p><b>False positive.</b> The scanner reports a flaw in Samba file sharing with 30% confidence. Samba listens on TCP 139 and 445, and your scan of all ports found neither open. The finding is almost certainly wrong.</p>
<p><b>Risk of a false negative.</b> The scanner reports nothing for port 8080. Perhaps it could not identify the service, or the firewall blocked its tests. No report does not mean safe: check by hand.</p>
<p><b>A version number is weak proof.</b> Ubuntu often installs a security fix without changing the version that the program announces. This is a <b>backport</b>. Compare the exact version of the installed package, not the banner.</p>
<ul>
<li><b>OpenVAS</b>: gives a severity and a <b>QoD</b> (Quality of Detection), which is the confidence of the scanner.</li>
<li><b>Nessus</b>: tests written in <b>NASL</b> <small>(the script language of Nessus; the course says Network Attack Scripting Language)</small>. It can also log in to the host (authenticated scanning), which shows the real patch level.</li>
<li><b>Metasploit</b>: has scanner modules too. Here scanning and exploitation meet, so validate before you report.</li>
</ul>
<div class="extra"><p><b>Extra</b> The slides call Nessus “the commercial descendant of OpenVAS”. Historically it is the other way round: OpenVAS started in 2005 as a free copy (fork) of Nessus, when Nessus became closed source. In the exam, be careful with this point and follow your teacher.</p></div>`
    },
    {
      title: "Detection and defence",
      source: "Chapter 2-2, slide 9; TP2 exercise 2 and solution; TD2 exercise 2, question 8",
      html: `
<p>Now change sides: you defend web-01.</p>
<h4>Where a scan leaves traces</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Scan</th><th>Who can see it</th></tr></thead><tbody>
<tr><td>ARP discovery</td><td>Almost nobody. ARP is normal traffic and hosts do not log it. Only a tool that watches ARP notices one machine asking for every address</td></tr>
<tr><td>SYN scan</td><td>Firewall, IDS, packet capture. Not the applications</td></tr>
<tr><td>Connect scan, <code>-sV</code></td><td>The same, plus the logs of the services (SSH, web server)</td></tr>
</tbody></table></div>
<p>The typical sign is <b>one source address, many ports, in a few seconds</b>. A firewall that drops everything by default can log it:</p>
<pre><code>$ sudo iptables -A INPUT -j LOG --log-prefix "DROP "
$ sudo dmesg | grep DROP
DROP IN=eth0 SRC=10.20.30.5 DST=10.20.30.20 PROTO=TCP DPT=21 SYN
DROP IN=eth0 SRC=10.20.30.5 DST=10.20.30.20 PROTO=TCP DPT=23 SYN
DROP IN=eth0 SRC=10.20.30.5 DST=10.20.30.20 PROTO=TCP DPT=25 SYN</code></pre>
<p>(Shortened output.) On a real server, add <code>-m limit</code> so that a large scan does not fill the log.</p>
<h4>A default-deny policy</h4>
<pre><code>iptables -A INPUT -i lo -j ACCEPT
iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
iptables -A INPUT -p tcp -s 10.20.30.5 --dport 22 -j ACCEPT
iptables -P INPUT DROP</code></pre>
<p>Set the default policy <b>last</b>. If it comes first, it drops everything, including your own SSH session, before the accept rules exist. With this policy, unused ports look filtered instead of closed.</p>
<h4>DROP or REJECT?</h4>
<ul>
<li><b>DROP</b> says nothing: the port looks <span class="filtered">filtered</span>, the scan is slower and the attacker learns less. It is the usual choice against outsiders.</li>
<li><b>REJECT with tcp-reset</b> answers RST: the port looks <span class="closed">closed</span>. Legitimate users get an error at once instead of waiting.</li>
</ul>
<h4>What else to do</h4>
<ul>
<li>Limit the connection rate per source, as web-01 does.</li>
<li>Know what evasion looks like: fragmented packets, random port order and slow timing are used to pass simple rules.</li>
<li>Remember position: an IPS <small>(Intrusion Prevention System: it watches the traffic and also blocks it)</small> sees only the traffic that <b>crosses</b> it. It is blind to a scan inside one segment.</li>
<li>Scan your own network, with permission, to find exposed services and decide what to patch first.</li>
</ul>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Port states</h3><table><tbody>
<tr><td>SYN/ACK</td><td><span class="open">open</span></td></tr>
<tr><td>RST</td><td><span class="closed">closed</span></td></tr>
<tr><td>silence or ICMP unreachable</td><td><span class="filtered">filtered</span></td></tr>
<tr><td>UDP: ICMP port unreachable</td><td><span class="closed">closed</span></td></tr>
<tr><td>UDP, Xmas, FIN, Null: silence</td><td><span class="filtered">open|filtered</span></td></tr></tbody></table></div>
<div><h3>nmap options</h3><table><tbody>
<tr><td><code>-sn</code></td><td>host discovery only</td></tr>
<tr><td><code>-sS</code> / <code>-sT</code></td><td>half-open (root) / full connect</td></tr>
<tr><td><code>-sX -sF -sN</code></td><td>strange flags; unreliable on Windows</td></tr>
<tr><td><code>-sA</code></td><td>maps firewall rules, not open ports</td></tr>
<tr><td><code>-sU</code></td><td>UDP, slow</td></tr>
<tr><td><code>-sV -O -sC</code></td><td>versions, OS, default scripts</td></tr>
<tr><td><code>-p-</code>, <code>-T0</code> to <code>-T5</code></td><td>all ports, slow to fast</td></tr></tbody></table></div>
<div><h3>Reasoning</h3><ul>
<li>No ping reply is not “down”. On a LAN, trust ARP.</li>
<li>Crashed service: closed. Firewall: filtered.</li>
<li>Half-open: no application log, but firewall and IDS see it.</li>
<li>Same segment: the IPS behind the router sees nothing.</li>
<li>A port number or a banner is a clue, not a proof (backports).</li></ul></div>
<div><h3>Rules, errors, defence</h3><ul>
<li>Permission first: scope, methods, time, emergency contact.</li>
<li>False positive: reported, not there. False negative: there, not reported.</li>
<li>Sign of a scan: one source, many ports, a few seconds.</li>
<li>DROP looks filtered, REJECT with reset looks closed.</li>
<li>Default DROP policy, set last. Limit rates, log, patch.</li></ul></div>`,

  quiz: [
    { q: "What is the main difference between passive reconnaissance and scanning?", points: 1,
      options: ["Scanning exploits the flaws it finds", "Scanning uses only public sources", "Scanning sends packets to the target, which can log them", "Scanning needs no permission, because it is not an attack"], answer: [2],
      why: "Scanning is the first phase that interacts directly with the target. It is active, can be logged, and needs authorisation. It observes; it does not exploit." },
    { q: "A machine on your own segment does not answer ping, but answers ARP. What do you conclude?", points: 1,
      options: ["It is up, and something blocks or ignores ICMP echo", "It is down, and the switch answered in its place", "It is behind a router, which answered the ARP request", "It is down, and an old ARP reply came back late"], answer: [0],
      why: "A host must answer ARP to communicate on the LAN, even when its firewall blocks ICMP. ARP does not cross a router, so the host is on your segment." },
    { q: "In a SYN scan, a port answers with RST. What is its state?", points: 1,
      options: ["Open", "Filtered", "Open|filtered", "Closed"], answer: [3],
      why: "RST means that the machine is reachable but no program listens on this port. Filtered would be silence or an ICMP unreachable message." },
    { q: "In a SYN scan, the scanner receives SYN/ACK. What does it send next?", points: 1,
      options: ["ACK, to finish the handshake normally", "RST, to avoid finishing the handshake", "FIN, to close the connection politely", "SYN, to open a second connection"], answer: [1],
      why: "This is why the scan is called half-open. Sending ACK would be a connect scan (-sT)." },
    { q: "You have no root privileges. Which TCP scan can you still run?", points: 1,
      options: ["-sS", "-sX", "-sT", "-sA"], answer: [2],
      why: "The connect scan uses the normal connection function of the operating system. The others build raw packets, which needs root." },
    { q: "What is the ACK scan (-sA) used for?", points: 1,
      options: ["Finding open ports quietly", "Finding which ports a firewall filters", "Detecting the version of a service", "Completing handshakes faster"], answer: [1],
      why: "Open and closed ports both answer an ACK with RST, so it cannot separate them. It separates filtered from unfiltered." },
    { q: "A UDP probe gets an ICMP port unreachable message. What is the state of the port?", points: 1,
      options: ["Closed", "Open", "Open|filtered", "Filtered"], answer: [0],
      why: "The host itself says that nothing uses this port. Silence would give open|filtered, and other ICMP unreachable messages give filtered." },
    { q: "When does OS fingerprinting (-O) work best?", points: 1,
      options: ["When every port is filtered by a firewall", "When ICMP is blocked and nothing else answers", "When the only ports that answer are UDP ports", "When it finds at least one open and one closed port"], answer: [3],
      why: "nmap compares how the TCP/IP stack reacts to different probes, so it needs both an open and a closed port for the best result." },
    { q: "You send a Xmas probe to port 5000 of a system that follows the TCP rules. You get no reply. Which statements are true?", points: 2,
      options: ["The port may be open", "The port is closed", "A firewall may have dropped the probe", "A connection was completed"], answer: [0, 2],
      why: "With Xmas, FIN and Null scans, a closed port answers RST and an open port is silent. A firewall can also cause silence, so nmap reports open|filtered. No handshake takes place." },
    { q: "Two fast scans of one host, ten minutes apart, on the same segment. The first finds 22, 80, 5432 and 8080 open. In the second, 5432 and 8080 are filtered and nothing else changed. An IPS is behind the router. What most likely happened?", points: 2,
      options: ["The IPS blocked the scanner", "The target blocked the scanner completely", "The target's own firewall reacted to the first scan", "The services on 5432 and 8080 crashed"], answer: [2],
      why: "The traffic never crossed the router, so the IPS did not see it. Ports 22 and 80 still answer, so the block is partial. Crashed services would show as closed." },
    { q: "An IDS reports many TCP packets with unusual flags and almost no complete handshakes. An analyst wants to start with the application logs. What do you say?", points: 2,
      options: ["Good idea: every probe reaches the application, so its log contains the whole scan", "Poor choice: take packet captures and firewall logs, the applications saw almost nothing", "Good idea: the log of the application keeps the TCP flags of each packet it receives", "Not needed: without a complete handshake, this traffic cannot be a scan at all"], answer: [1],
      why: "Without a complete handshake the application is never involved, so its log stays almost empty. The evidence is at network level." },
    { q: "A vulnerability scanner reports a flaw in Samba (TCP 139 and 445) with 30% confidence. A scan of all TCP ports found neither port open. What is this finding?", points: 2,
      options: ["A false negative", "A true positive", "A true negative", "A false positive"], answer: [3],
      why: "A flaw is reported, but the service is not reachable at all. Reported and not present is a false positive. A false negative is a real flaw that is not reported." },
    { q: "Port 9000 was blocked with DROP. You replace the rule with REJECT --reject-with tcp-reset. What changes for the scanner?", points: 2,
      options: ["The port now appears closed", "The port now appears open", "The port still appears filtered", "The answer comes faster"], answer: [0, 3],
      why: "The firewall now sends RST, exactly like a port with no program, so nmap says closed and does not have to wait and retry." },
    { q: "Which scan is most likely to leave a line in the log of the SSH service itself?", points: 2,
      options: ["ARP discovery of the local segment", "SYN scan (half-open) of port 22", "Version detection (-sV) on port 22", "Ping sweep of the whole subnet"], answer: [2],
      why: "Version detection opens a full connection and talks to the service. ARP and ping never reach SSH, and a SYN scan stops before the handshake is complete." }
  ]
});
