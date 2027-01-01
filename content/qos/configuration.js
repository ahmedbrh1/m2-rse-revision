RS.chapter("qos", "configuration", {
  lead: "How the ideas of the other chapters become commands on a Huawei router. You learn to write the configuration, to check it, to read the counters, and to solve the case studies of the course.",

  youtube: "",

  course: [
    {
      title: "The same four steps every time",
      source: "Chapter 2, slides 12, 16 and 20 to 23",
      html: `
<p>Almost every configuration of the course has the same shape, <b>MQC</b> <small>(Modular QoS Command-Line Interface)</small>: <b>classifier</b> (what?), <b>behavior</b> (do what?), <b>policy</b> (join them), <b>interface</b> (where?). Here is the complete example of the course. Voice gets EF <small>(Expedited Forwarding: always served first)</small>, the database gets AF21 <small>(Assured Forwarding, class 2: a guaranteed share)</small>, and the rest stays Best Effort. <small>In the code, <code>acl</code> is an <b>ACL</b> (Access Control List): a numbered list of rules that describes which packets we mean.</small></p>
<pre><code># Who is voice? Who is the database?
acl number 3001
 rule 5 permit udp source 10.10.10.0 0.0.0.255 destination-port range 16384 32767
acl number 3002
 rule 5 permit tcp destination-port eq 1521

# 1. Classifier: what to match
traffic classifier c_voice
 if-match acl 3001
traffic classifier c_data
 if-match acl 3002

# 2. Behavior: what to do
traffic behavior b_voice
 remark dscp ef
traffic behavior b_data
 remark dscp af21

# 3. Policy: who gets which treatment
traffic policy p_edge
 classifier c_voice behavior b_voice
 classifier c_data behavior b_data

# 4. Apply it on the LAN port, on the packets that enter
interface GigabitEthernet 0/0/1
 traffic-policy p_edge inbound</code></pre>
<ul>
<li>The order is <b>mandatory</b>: you can only join what already exists.</li>
<li><code>traffic policy</code> (space) <b>creates</b> the policy. <code>traffic-policy</code> (hyphen), on the interface, <b>applies</b> it.</li>
<li>In a classifier, <code>operator or</code> = one rule is enough, <code>operator and</code> = all the rules. In a behavior, <b>every</b> action applies, one after the other: remark, then CAR <small>(Committed Access Rate: what is above the agreed rate is dropped or marked again)</small>, then queue.</li>
</ul>
<div class="scroll"><table class="stack"><thead><tr><th>Command</th><th>Result</th></tr></thead><tbody>
<tr><td><code>remark dscp ef</code></td><td>DSCP 46, voice <small>(Differentiated Services Code Point: the class label in the IP header)</small></td></tr>
<tr><td><code>remark dscp af41</code></td><td>DSCP 34, video</td></tr>
<tr><td><code>remark dscp af21</code></td><td>DSCP 18, business data</td></tr>
<tr><td><code>remark dscp default</code></td><td>DSCP 0, Best Effort (for example, a PC that cheats)</td></tr>
<tr><td><code>remark 8021p 5</code></td><td>Priority 5 in the VLAN tag <small>(Virtual Local Area Network: a separate network made inside the same switches)</small></td></tr>
<tr><td><code>remark mpls-exp 5</code></td><td>EXP 5 in an MPLS network <small>(Multiprotocol Label Switching: the routers of an operator read a short label; EXP is its 3 priority bits)</small></td></tr>
<tr><td><code>trust 8021p</code> / <code>trust dscp</code></td><td>On a port: believe the label that arrives (switch port / routed link)</td></tr>
</tbody></table></div>`
    },
    {
      title: "Check it: the five display commands",
      source: "Chapter 2, slide 24",
      html: `
<p>Check in the order in which you built it: the three objects, then the interface.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Command</th><th>What it shows</th></tr></thead><tbody>
<tr><td><code>display traffic classifier user-defined</code></td><td>The classifiers</td></tr>
<tr><td><code>display traffic behavior user-defined</code></td><td>The behaviors</td></tr>
<tr><td><code>display traffic policy user-defined</code></td><td>The policies, with their pairs</td></tr>
<tr><td><b><code>display traffic-policy applied-record</code></b></td><td>On which interface, and in which direction, the policy is applied</td></tr>
<tr><td><code>display qos map-table</code></td><td>The translation tables of the BA classification <small>(Behavior Aggregate: trust the label that is already in the packet)</small></td></tr>
</tbody></table></div>
<p>The most common mistake is in the fourth line: a perfect policy that nobody applied. The second video shows it.</p>
<p><b>The final proof is a capture.</b> The DSCP field must show <code>0x2E</code>. In decimal: 2 × 16 + 14 = <b>46 = EF</b>.</p>`
    },
    {
      title: "Policing: qos car",
      source: "Chapter 3, slides 14 to 16",
      html: `
<p>Three ways, from the simplest to the most precise:</p>
<pre><code># a) Everything that enters the port
interface GigabitEthernet0/0/1
 qos car inbound cir 2000 cbs 25000 pbs 50000 green pass yellow pass red discard

# b) Only one network
acl number 3001
 rule 5 permit ip source 10.1.10.0 0.0.0.255
interface GigabitEthernet0/0/1
 qos car inbound acl 3001 cir 1000 cbs 12500 pbs 25000 green pass red discard

# c) By class, with MQC
traffic classifier C_VOIP operator or
 if-match dscp ef
traffic classifier C_DATA operator or
 if-match dscp af21
traffic behavior B_VOIP
 car cir 500 cbs 6250 pbs 12500 green pass red discard
traffic behavior B_DATA
 car cir 1200 cbs 15000 pbs 30000 green pass yellow pass red discard
traffic policy P_ACCESS
 classifier C_VOIP behavior B_VOIP
 classifier C_DATA behavior B_DATA
interface GigabitEthernet0/0/1
 traffic-policy P_ACCESS inbound</code></pre>
<p><b>Units:</b> <code>cir</code> in kbit/s (2000 = 2 Mbit/s), <code>cbs</code> and <code>pbs</code> in <b>bytes</b>. <small><b>CIR</b> is Committed Information Rate, the average rate. <b>CBS</b> is Committed Burst Size, the burst accepted at once. <b>PBS</b> is Peak Burst Size, the largest burst, for the yellow packets.</small> The CBS of the example is about 100 ms of traffic at the CIR: 2,000,000 / 8 × 0.1 = 25,000 bytes.</p>
<h4>Read the counters</h4>
<pre><code>&lt;R1&gt; display qos car statistics interface GigabitEthernet0/0/1 inbound
Green  (pass)    pkts: 1,284,330
Yellow (pass)    pkts:    41,872
Red    (discard) pkts:    93,517</code></pre>
<p>Rejection rate = red / total = 93,517 / 1,419,719 ≈ <b>6.6%</b> of the packets.</p>
<div class="scroll"><table class="stack"><thead><tr><th>You see</th><th>It means</th></tr></thead><tbody>
<tr><td>Green only</td><td>The traffic respects the contract</td></tr>
<tr><td>Much yellow</td><td>Bursts larger than the CBS</td></tr>
<tr><td>Much red</td><td>The CIR is too low, or somebody abuses the link</td></tr>
<tr><td>Everything at 0</td><td>The policy is missing, or in the wrong direction</td></tr>
</tbody></table></div>`
    },
    {
      title: "Shaping: qos gts",
      source: "Chapter 3, slides 18 to 21",
      html: `
<pre><code># a) Everything that leaves the port
interface GigabitEthernet0/0/2
 qos gts cir 2000 cbs 25000 queue-length 64

# b) Only the class AF21, with MQC
traffic classifier C_DATA operator or
 if-match dscp af21
traffic behavior B_SHAPE
 gts cir 1500 cbs 18750 queue-length 64
traffic policy P_WAN_OUT
 classifier C_DATA behavior B_SHAPE
interface GigabitEthernet0/0/2
 traffic-policy P_WAN_OUT outbound</code></pre>
<p><code>queue-length</code> is the size of the buffer, in <b>packets</b>. A third mode shapes one queue only (<code>qos queue … gts</code>). GTS <small>(Generic Traffic Shaping: what is above the rate waits in a buffer)</small> is always <b>outbound</b>, and voice stays outside of it.</p>
<h4>A calculation that you can be asked</h4>
<p>CIR = 2 Mbit/s, CBS = 3,000 bytes. Twelve packets of 1,500 bytes arrive together from the fast LAN <small>(Local Area Network: the network inside the building)</small>.</p>
<ul>
<li>3,000 / 1,500 = <b>2 packets</b> leave at once.</li>
<li>2 Mbit/s = 250,000 bytes/s, so one packet needs 1,500 / 250,000 = <b>6 ms</b>.</li>
<li>The 10 others leave one by one: the last one waits 10 × 6 = <b>60 ms</b>. Without shaping, the operator would drop them.</li>
</ul>
<h4>Read the counters</h4>
<pre><code>&lt;R1&gt; display qos gts statistics interface GigabitEthernet0/0/2 outbound
Passed:               pkts: 2,904,115
Queued:               pkts:   318,442  (peak depth: 61)
Dropped (queue full): pkts:     7,206</code></pre>
<p>Queued / passed ≈ <b>11%</b> of the packets were smoothed. Dropped / (passed + dropped) ≈ <b>0.25%</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>You see</th><th>It means</th></tr></thead><tbody>
<tr><td>Queued goes up</td><td>The shaper works: it smooths the bursts</td></tr>
<tr><td>Peak depth close to <code>queue-length</code></td><td>The buffer is almost full (here 61 of 64)</td></tr>
<tr><td>Dropped above 0</td><td>The traffic is above the CIR for a long time</td></tr>
<tr><td>Everything at 0</td><td>The policy is missing, or in the wrong direction</td></tr>
</tbody></table></div>`
    },
    {
      title: "RED and WRED: the drop-profile",
      source: "Chapter 4, slides 18 and 20 to 25",
      html: `
<p>A <b>drop-profile</b> holds the thresholds of one class. With one profile for everybody, it is RED <small>(Random Early Detection: a few packets are dropped at random before the queue is full)</small>. With one profile per class, it is WRED <small>(Weighted RED: the least important packets first)</small>.</p>
<pre><code># RED: one curve for all the classes
drop-profile DP_RED
 wred dscp
 weighting-constant 9          # w = 1/2^9 = 1/512
 low-limit 40                  # min: the drops start at 40% of the queue
 high-limit 80                 # max: everything is dropped from 80%
 discard-percentage 10         # maxp

# WRED: one curve per class
drop-profile DP_VOIP
 wred dscp
 dscp ef low-limit 90 high-limit 100 discard-percentage 2
drop-profile DP_ERP
 wred dscp
 dscp af31 low-limit 60 high-limit 90 discard-percentage 10
drop-profile DP_BE
 wred dscp
 dscp default low-limit 30 high-limit 60 discard-percentage 40

# The profile is called in the behavior, with the queue
traffic behavior B_VOIP
 queue ef bandwidth pct 20
 drop-profile DP_VOIP
traffic behavior B_ERP
 queue af bandwidth pct 40
 drop-profile DP_ERP
traffic behavior B_BE
 queue af bandwidth pct 40
 drop-profile DP_BE</code></pre>
<p>Then the policy joins the classifiers and these behaviors, and goes on the WAN <small>(Wide Area Network: the link to the other sites)</small> interface, <b>outbound</b>.</p>
<p><b>Check:</b> <code>display drop-profile DP_VOIP</code> shows the thresholds, and <code>display qos queue statistics interface GE0/0/1</code> shows the drops of each queue. A healthy result: many <b>red</b> drops, some <b>yellow</b>, almost no <b>green</b>. If green packets are dropped, the thresholds are too low or the link is too small.</p>
<p><b>The link with the policer.</b> If the policer drops the red packets, WRED never sees them. If the policer only re-marks them (for example AF11 becomes AF13), they stay in the network, and WRED drops them first, but only when there is congestion.</p>`
    },
    {
      title: "Queues: PQ, WFQ, DRR, CBWFQ and LLQ",
      source: "Chapter 5, slides 11, 20, 23, 27, 31, 32, 35 and 41",
      html: `
<p>The five names of this part:</p>
<ul>
<li><b>PQ</b> <small>(Priority Queuing)</small>: the highest queue that is not empty is always served first.</li>
<li><b>WFQ</b> <small>(Weighted Fair Queuing)</small>: each flow gets a share, by weight.</li>
<li><b>DRR</b> <small>(Deficit Round Robin)</small>: each queue in turn, with a credit counted in bytes.</li>
<li><b>CBWFQ</b> <small>(Class-Based Weighted Fair Queuing)</small>: one queue per class, with a guaranteed bandwidth.</li>
<li><b>LLQ</b> <small>(Low Latency Queuing)</small>: CBWFQ and, for the voice, a priority queue with a limit.</li>
</ul>
<h4>With a queue profile (the port itself)</h4>
<pre><code># PQ for the voice queues, WFQ for the others (WAN interface)
qos queue-profile QP-VOIP
 schedule pq 5 to 7
 schedule wfq 0 to 4

# DRR, usual on the ports of a switch
qos queue-profile QP-DRR
 schedule pq 5 to 7 drr 0 to 4
 queue 0 drr weight 10
 queue 1 drr weight 20
 queue 2 drr weight 30

interface GigabitEthernet 0/0/1
 qos queue-profile QP-VOIP</code></pre>
<p>Voice (EF) is in queue 5. The weights 10 : 20 : 30 share the bytes 1 : 2 : 3. WFQ is the default mode of a WAN interface. Check with <code>display qos queue-profile QP-VOIP</code>.</p>
<h4>With MQC (by class)</h4>
<pre><code>traffic classifier C-VOICE
 if-match dscp ef
traffic classifier C-VIDEO
 if-match dscp af41
traffic classifier C-ERP
 if-match dscp af31

traffic behavior B-VOICE
 queue ef bandwidth pct 20       # LLQ: strict priority, and also the ceiling
traffic behavior B-VIDEO
 queue af bandwidth pct 30       # CBWFQ: a guaranteed minimum
traffic behavior B-ERP
 queue af bandwidth pct 30

traffic policy P-LLQ
 classifier C-VOICE behavior B-VOICE
 classifier C-VIDEO behavior B-VIDEO
 classifier C-ERP behavior B-ERP
interface GigabitEthernet 0/0/1
 traffic-policy P-LLQ outbound</code></pre>
<p>One word makes the difference. <code>queue <b>af</b></code> is a <b>minimum</b>: the class can take more if the link is free. <code>queue <b>ef</b></code> is the <b>priority</b> queue, and its rate is also its <b>ceiling</b>: the excess is dropped. Without the line of the voice, the same policy is CBWFQ.</p>
<p>The bandwidth is absolute (<code>queue af bandwidth 4000</code>, in kbit/s) or relative (<code>queue af bandwidth pct 40</code>). Keep one unit in a policy.</p>
<h4>Size and check the voice queue</h4>
<ul>
<li>Size = number of calls × rate of one call. With the codec G.711 <small>(codec: the program that turns the voice into bytes)</small>, one call needs about <b>87 kbit/s</b>. Our example: 20 calls = 1,740 kbit/s, which fits in 2 Mbit/s.</li>
<li>Keep the priority traffic below about 33% of the link.</li>
<li>Drops in <b>EF</b>: the ceiling is too low. Drops in <b>AF</b>: too much traffic for the link.</li>
<li>Look again when calls or links are added.</li>
</ul>`
    },
    {
      title: "HQoS: child, parent, interface",
      source: "Chapter 6, slides 19 to 25",
      html: `
<p>Family A pays for 10 Mbit/s and is in VLAN 100. Build from the bottom to the top. <small><b>HQoS</b> is Hierarchical Quality of Service: queues in levels. In the code, <b>VOIP</b> is the telephone (Voice over IP), <b>IPTV</b> the television over IP, and <b>HSI</b> the High-Speed Internet: the web and the downloads.</small></p>
<pre><code># 1. The child: the services of the family
traffic classifier C-VOIP operator or
 if-match dscp ef
traffic classifier C-IPTV operator or
 if-match dscp af41
traffic classifier C-HSI operator or
 if-match dscp default
traffic behavior B-VOIP
 queue llq bandwidth 1000        # priority, ceiling 1 Mbit/s
traffic behavior B-IPTV
 queue af bandwidth 5000         # 5 Mbit/s guaranteed
 wred DP-AF
traffic behavior B-HSI
 queue wfq                       # the rest: 4 Mbit/s
traffic policy CHILD-A
 classifier C-VOIP behavior B-VOIP
 classifier C-IPTV behavior B-IPTV
 classifier C-HSI behavior B-HSI

# 2. The parent: the contract of the family
traffic classifier C-FAM-A operator or
 if-match vlan-id 100
traffic behavior B-FAM-A
 gts cir 10000                   # 10 Mbit/s
 traffic-policy CHILD-A          # the child is called here
traffic policy PARENT
 classifier C-FAM-A behavior B-FAM-A

# 3. The interface
interface GigabitEthernet0/0/1
 qos gts any cir 100000          # the port: 100 Mbit/s
 traffic-policy PARENT outbound</code></pre>
<p>Families B (20 Mbit/s, VLAN 200) and C (30 Mbit/s, VLAN 300) follow the same model, each with its child. <b>One</b> parent policy lists the three pairs.</p>
<h4>Check each level</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Level</th><th>Command</th><th>Look at</th></tr></thead><tbody>
<tr><td>Policy</td><td><code>display traffic policy user-defined PARENT</code></td><td>The child is in each behavior</td></tr>
<tr><td>Port</td><td><code>display qos queue statistics interface …</code></td><td>Passed and dropped, for the port</td></tr>
<tr><td>Subscriber</td><td><code>display traffic-policy statistics interface … outbound</code></td><td>The counters of each family</td></tr>
<tr><td>Flow</td><td>The same command, with <code>verbose</code></td><td>The counters of EF, AF41 and BE</td></tr>
</tbody></table></div>
<p>Drops are normal only in the class that passes its own rate.</p>
<h4>Three classic errors</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Error</th><th>Symptom</th><th>Correction</th></tr></thead><tbody>
<tr><td>The child is not called</td><td>VoIP has no priority; one queue per family</td><td>Create the child first, then call it in the behavior</td></tr>
<tr><td>A pair is missing in the parent</td><td>One family has no limit and hurts the others</td><td>List every pair in PARENT; check the VLAN</td></tr>
<tr><td>A wrong rate</td><td>Drops on a correct flow, or a contract that is not respected</td><td>Check the units (kbit/s): guarantees ≤ family ≤ port</td></tr>
</tbody></table></div>
<p>The method: <b>applied? nested? rates?</b> In this order.</p>`
    },
    {
      title: "Case study 1: a full 2 Mbit/s link",
      source: "Chapter 3, slides 22 and 23",
      html: `
<p><b>The problem.</b> VoIP (EF, about 400 kbit/s), an ERP <small>(Enterprise Resource Planning: the program that runs the company)</small> (AF21, about 1.2 Mbit/s) and a backup (BE, <small>Best Effort,</small> up to 90 Mbit/s) share a WAN link of 2 Mbit/s. The voice is cut (MOS below 3<small>; Mean Opinion Score: a mark from 1 to 5 for the quality of a call</small>), the ERP is slow because of TCP retransmissions, the link is at 100% during the backup, and the operator drops packets.</p>
<p><b>The solution: police at the entrance, shape at the exit.</b> The first video shows it.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Class</th><th>Entrance: CAR</th><th>Exit to the WAN</th></tr></thead><tbody>
<tr><td>Voice (EF)</td><td>CIR 500, red dropped</td><td>No GTS: 500 kbit/s are kept for it</td></tr>
<tr><td>Data (AF21)</td><td>CIR 1200, red dropped</td><td>GTS with CIR 1500, shared with the backup</td></tr>
<tr><td>Backup (BE)</td><td>CIR 300, red dropped</td><td>The same GTS, shared with the data</td></tr>
</tbody></table></div>
<p>Check the sums: at the entrance 500 + 1200 + 300 = 2000, at the exit 500 + 1500 = 2000 kbit/s. The contract is respected, so the operator drops nothing, and the voice never waits in a buffer.</p>`
    },
    {
      title: "Case study 2: Tail Drop on every queue",
      source: "Chapter 4, slides 26 to 28",
      html: `
<p><b>The problem.</b> A WAN link of 100 Mbit/s is full at peak hours. VoIP (EF), ERP (AF31) and backup (BE) all have Tail Drop. The voice is cut, the ERP is slow, the backup goes up and down.</p>
<p><b>The solution:</b> WRED, with one profile per class.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Class</th><th>min / max / maxp</th><th>Drops before</th><th>Drops after</th></tr></thead><tbody>
<tr><td>VoIP (EF)</td><td>90 / 100 / 2%</td><td>6%</td><td><b>0.3%</b></td></tr>
<tr><td>ERP (AF31)</td><td>60 / 90 / 10%</td><td>4%</td><td><b>1.2%</b></td></tr>
<tr><td>Backup (BE)</td><td>30 / 60 / 40%</td><td>15%</td><td><b>18%</b></td></tr>
</tbody></table></div>
<p>The backup loses <b>more</b> than before, and that is the goal: its TCP slows down early and leaves the place to the important classes. The link is also better used, because the TCP flows no longer slow down all together. (The course gives these numbers as an illustration.)</p>`
    },
    {
      title: "Case study 3: a branch office",
      source: "Chapter 2, slide 25; Chapter 5, slide 43",
      html: `
<p>A branch has a WAN link of 10 Mbit/s. Two questions: which label for each traffic, and which queue?</p>
<h4>The labels (at the entrance of the edge router)</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Traffic</th><th>Recognised by</th><th>DSCP</th><th>802.1p <small>(priority in the VLAN tag)</small></th></tr></thead><tbody>
<tr><td>Voice</td><td>ACL 3001</td><td>EF (46)</td><td>5</td></tr>
<tr><td>Video</td><td>ACL 3002</td><td>AF41 (34)</td><td>4</td></tr>
<tr><td>ERP</td><td>ACL 3003</td><td>AF31 (26)</td><td>3</td></tr>
<tr><td>E-mail, FTP <small>(File Transfer Protocol)</small></td><td>ACL 3004</td><td>AF11 (10)</td><td>1</td></tr>
<tr><td>Web</td><td>The default class</td><td>BE (0)</td><td>0</td></tr>
</tbody></table></div>
<p>The edge does the MF classification <small>(Multi-Field: it looks at the addresses, the ports and the protocol)</small>. The routers in the core only trust the DSCP (BA).</p>
<h4>The queues (at the exit to the WAN)</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Traffic</th><th>Queue</th><th>Bandwidth</th></tr></thead><tbody>
<tr><td>Voice (EF)</td><td>Priority queue (LLQ)</td><td>20%, with a ceiling</td></tr>
<tr><td>Video conference (AF41)</td><td>CBWFQ</td><td>30% guaranteed</td></tr>
<tr><td>ERP (AF31)</td><td>CBWFQ</td><td>30% guaranteed</td></tr>
<tr><td>Web and e-mail (BE)</td><td>Default class</td><td>20%, what is left</td></tr>
</tbody></table></div>
<p>The check of the design: the delay of the voice is below 150 ms, the ERP has at least 3 Mbit/s, and nobody starves, because the priority has a ceiling.</p>`
    },
    {
      title: "The method: QoS in a company",
      source: "Chapter 1, slides 20 and 56 to 59",
      html: `
<p>Why a policy at all? Bandwidth, delay and loss cannot all be perfect together, the applications want different things, and congestion is normal. A backup without control can starve the voice. So the company decides <b>before</b> the problem, and gives the scarce bandwidth to its priorities.</p>
<ol>
<li><b>Identify</b> the applications that are really on the network.</li>
<li><b>Define</b> a small number of classes that follow the priorities of the company.</li>
<li><b>Set a goal that you can measure</b> for each class: delay, jitter, loss, rate.</li>
<li><b>Deploy</b> the same policy on every device of the domain.</li>
<li><b>Measure</b> all the time, and adapt the design when the traffic changes.</li>
</ol>`
    },
    {
      title: "The review questions of the teacher, with the answers",
      source: "Chapter 1, slide 60 (these answers are ours, from the course); Chapter 3, slides 25 and 26; Chapter 4, slides 29 and 30; Chapter 5, slide 44; Chapter 6, slide 28",
      html: `
<p>Hide the right column and answer alone first.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Question</th><th>Answer</th></tr></thead><tbody>
<tr><td>What causes congestion, and why do larger buffers not solve it?</td><td>More traffic arrives than the link can send. A larger buffer keeps the packets longer: less loss for a moment, but more delay and jitter</td></tr>
<tr><td>Which model uses RSVP <small>(Resource Reservation Protocol)</small>, and what does it reserve?</td><td>IntServ <small>(Integrated Services)</small>. Resources for each flow, on the whole path</td></tr>
<tr><td>What does a per-hop behaviour define, and what not?</td><td>The treatment of a class in one router. Not a guarantee from end to end</td></tr>
<tr><td>CIR = 800 kbit/s: how many bytes of tokens per second? What limits the green burst?</td><td>800,000 / 8 = 100,000 bytes/s. The CBS</td></tr>
<tr><td>The three actions of the CAR? What is remark for?</td><td>pass, discard, remark. Remark: send the packet with a lower priority</td></tr>
<tr><td>What happens above the CIR with GTS? In which direction?</td><td>The packet waits in the buffer and leaves at the CIR; if the buffer is full, it is dropped. Outbound only</td></tr>
<tr><td>Which mechanism causes TCP retransmissions, and why?</td><td>Policing. A drop is a sign of congestion for TCP: it sends again and reduces its window</td></tr>
<tr><td>Which line applies the policy P1 at the exit of an interface?</td><td><code>traffic-policy P1 outbound</code></td></tr>
<tr><td>Why does RED use an average (EWMA<small>, Exponentially Weighted Moving Average</small>)?</td><td>Short bursts are accepted; only a lasting congestion starts the drops</td></tr>
<tr><td>P for min = 40, max = 80, maxp = 10%, avg = 70?</td><td>10% × (70 − 40) / (80 − 40) = 7.5%</td></tr>
<tr><td>Why does UDP react badly to RED?</td><td>It has no congestion control: it does not slow down after a drop</td></tr>
<tr><td>Which algorithm guarantees bandwidth per class, but no delay?</td><td>CBWFQ</td></tr>
<tr><td>In WFQ, which packet leaves first?</td><td>The one with the smallest finish time F</td></tr>
<tr><td>What does the deficit counter of DRR keep?</td><td>The bytes that were not used, for the next turn</td></tr>
<tr><td>Why can 8 queues not guarantee a rate to a user?</td><td>They are shared by all the users, one queue per class</td></tr>
<tr><td>What does a parent policy contain?</td><td>The classifier of the subscriber, the shaping of the contract, and the child policy</td></tr>
</tbody></table></div>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>MQC and checks</h3><table><tbody>
<tr><td>4 steps</td><td>classifier, behavior, policy, interface</td></tr>
<tr><td>traffic policy</td><td>creates (space)</td></tr>
<tr><td>traffic-policy</td><td>applies (hyphen), inbound or outbound</td></tr>
<tr><td>applied-record</td><td>is the policy really applied?</td></tr>
<tr><td>0x2E</td><td>46 = EF in a capture</td></tr></tbody></table></div>
<div><h3>Commands by tool</h3><table><tbody>
<tr><td>CAR</td><td>qos car inbound cir … cbs … red discard</td></tr>
<tr><td>GTS</td><td>qos gts cir … cbs … queue-length …</td></tr>
<tr><td>WRED</td><td>drop-profile: low-limit, high-limit, discard-percentage</td></tr>
<tr><td>LLQ</td><td>queue ef bandwidth: priority and ceiling</td></tr>
<tr><td>CBWFQ</td><td>queue af bandwidth: guaranteed minimum</td></tr>
<tr><td>HQoS</td><td>gts + traffic-policy CHILD in the parent's behavior</td></tr></tbody></table></div>
<div><h3>Read the counters</h3><ul>
<li>CAR: much red = CIR too low or abuse. GTS: dropped above 0 = above the CIR for too long.</li>
<li>WRED: many red drops, almost no green. Green drops = thresholds too low or link too small.</li>
<li>LLQ: drops in EF = ceiling too low. Everything at 0 = policy missing or wrong direction.</li>
<li>Units: CIR in kbit/s, CBS in bytes, queue-length in packets.</li></ul></div>
<div><h3>Case studies</h3><ul>
<li>2 Mbit/s link: CAR 500 / 1200 / 300 at the entrance, GTS 1500 at the exit, voice outside the GTS.</li>
<li>Tail Drop everywhere: WRED per class. Voice 6% to 0.3%, backup 15% to 18% on purpose.</li>
<li>Branch 10 Mbit/s: voice LLQ 20%, video 30%, ERP 30%, the rest 20%.</li>
<li>Method: identify, define classes, set goals, deploy, measure.</li></ul></div>`,

  quiz: [
    { q: "On an interface, what does the line “traffic-policy p_edge inbound” do?", points: 1,
      options: ["It creates an empty policy with the name p_edge", "It applies the policy p_edge to the packets that enter", "It shows the counters of the policy p_edge", "It deletes the marking of the packets that enter"], answer: [1],
      why: "“traffic policy” with a space creates the policy. “traffic-policy” with a hyphen, on an interface, applies it, inbound or outbound." },
    { q: "Which command shows on which interfaces a policy is really applied?", points: 1,
      options: ["display traffic classifier user-defined", "display traffic-policy applied-record", "display qos map-table", "display drop-profile"], answer: [1],
      why: "A policy that exists but is applied nowhere is the most common mistake. The applied-record shows the interface and the direction." },
    { q: "In “qos car inbound cir 2000 cbs 25000”, what are the units?", points: 1,
      options: ["cir in bytes per second, cbs in packets", "cir in kbit/s, cbs in bytes", "cir in Mbit/s, cbs in milliseconds", "cir in packets per second, cbs in kbit/s"], answer: [1],
      why: "2000 kbit/s = 2 Mbit/s. The burst of 25,000 bytes is about 100 ms of traffic at this rate." },
    { q: "In “qos gts cir 2000 cbs 25000 queue-length 64”, what is 64?", points: 1,
      options: ["The size of the buffer, in packets", "The longest delay, in milliseconds", "The number of queues of the port", "The DSCP of the packets that wait"], answer: [0],
      why: "The shaper keeps the excess in a buffer. When its 64 places are full, the next packets are dropped." },
    { q: "Which line gives a class the strict priority of LLQ, with a ceiling?", points: 1,
      options: ["queue af bandwidth pct 20", "queue ef bandwidth pct 20", "queue wfq", "remark dscp ef"], answer: [1],
      why: "queue ef is the priority queue, and its rate is also its maximum. queue af is only a guaranteed minimum. remark changes the label, not the queue." },
    { q: "Traffic passes, but all the counters of the CAR are at 0. What is the most likely reason?", points: 1,
      options: ["The CIR is very high, so every packet is green", "The policy is missing, or in the wrong direction", "The bucket is full, so no packet is counted", "The packets are too small for the CBS"], answer: [1],
      why: "Even a green packet is counted. If nothing is counted, no packet meets the policy." },
    { q: "With DRR, the weights of queues 0, 1 and 2 are 10, 20 and 30. All three are busy. How do they share the bandwidth between them?", points: 1,
      options: ["In equal parts: one third each", "In bytes, 1 : 2 : 3", "In packets, 3 : 2 : 1", "Queue 2 takes everything, like a priority queue"], answer: [1],
      why: "The weight sets the quantum of each queue, so the bytes are shared 1 : 2 : 3. Only a queue in PQ mode has a strict priority." },
    { q: "In the example of the course, which ACL rule describes the voice?", points: 1,
      options: ["permit tcp destination-port eq 1521", "permit udp destination-port range 16384 32767", "permit tcp destination-port eq 21", "permit ip source 10.20.0.0 0.0.0.255"], answer: [1],
      why: "The voice uses UDP ports 16384 to 32767. Port 1521 is the database, port 21 is FTP, and the last rule describes the network of the servers." },
    { q: "In a capture, the DSCP field of a packet is 0x2E. What does it mean?", points: 2,
      options: ["46: the packet is marked EF", "34: the packet is marked AF41", "26: the packet is marked AF31", "18: the packet is marked AF21"], answer: [0],
      why: "0x2E = 2 × 16 + 14 = 46 = EF. The capture is the final proof that the marking works." },
    { q: "HQoS: the VoIP of a family has no priority, and the family has only one queue. What is wrong?", points: 2,
      options: ["The child policy is not called in the behavior of this family", "The port is faster than the sum of all the contracts", "The VLAN of the family is not known in the core network", "The drop-profile of the voice has a maxp of 2%"], answer: [0],
      why: "Without the child, the parent only shapes the family as one block. Create the child policy first, then call it in the behavior of the parent." },
    { q: "WRED: the counters show many green drops. What do you check?", points: 2,
      options: ["The thresholds of the profile: they can be too low", "The capacity of the link: it can be too small", "The red drops: they must be at zero before the green ones", "The weight w: it must be 1 for the voice"], answer: [0, 1],
      why: "In a healthy profile, red is dropped first and often, green almost never. Green drops mean that the thresholds are too low, or that the link is too small." },
    { q: "On a 2 Mbit/s link, the voice is cut when the backup runs. Which design does the course choose?", points: 2,
      options: ["CAR per class at the entrance, GTS for data and backup at the exit, voice outside the GTS", "GTS for all the classes at the entrance, and CAR only for the voice at the exit", "A larger CBS for the backup at the exit, and no limit at the entrance", "WRED on the queue of the voice, and Tail Drop on the two other queues"], answer: [0],
      why: "Police at the entrance, shape at the exit to the contract. The voice never waits in a buffer: 500 kbit/s are kept for it, and the GTS gives 1500 to the rest." },
    { q: "CIR = 2 Mbit/s, CBS = 3,000 bytes. Twelve packets of 1,500 bytes arrive together in the shaper. What happens?", points: 2,
      options: ["2 leave at once, then one every 6 ms", "12 leave at once, then the link waits for 60 ms", "2 leave at once, and the 10 others are dropped", "One leaves every 60 ms, from the first to the last"], answer: [0],
      why: "3,000 bytes are 2 packets. Then 250,000 bytes/s means 6 ms for 1,500 bytes. The last of the 10 others waits 60 ms." },
    { q: "Which steps belong to the method to deploy QoS in a company?", points: 2,
      options: ["Identify the applications that are really on the network", "Define a few classes, with a goal that you can measure", "Measure all the time, and adapt the design", "Give the class EF to every application that somebody asks for"], answer: [0, 1, 2],
      why: "If everything is EF, nothing has priority. The method has five steps: identify, define the classes, set the goals, deploy everywhere, measure." }
  ]
});
