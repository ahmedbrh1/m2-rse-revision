RS.chapter("network-attacks", "iot-ot", {
  lead: "Small devices and industrial controllers put software in charge of physical things. You follow a cheap camera found on the Internet, then one night at a water treatment plant.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "IoT and OT: software meets the physical world",
      source: "Chapter 2-6, slides 35, 43 and 45",
      html: `
<p>Both fields connect computers to physical things, but they are not the same.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>IoT (Internet of Things)</th><th>OT (Operational Technology)</th></tr></thead><tbody>
<tr><td>Devices</td><td>Everyday embedded things: cameras, thermostats, wearables, sensors</td><td>Industrial control: PLCs, SCADA, HMIs <small>(the small computers that command the machines, the system that watches everything, the screens of the operators)</small></td></tr>
<tr><td>Job</td><td>Collect data, allow remote control</td><td>Run critical processes: power, water, factories</td></tr>
<tr><td>Comes first</td><td>Low cost</td><td>Availability: the process must never stop</td></tr>
</tbody></table></div>
<p>What they share is the danger: devices that were never meant to face the Internet now have IP addresses, often with no way to update them and few security controls. Everything on this page is a simulation.</p>
<p><b>Abbreviations:</b> <b>ICS</b> industrial control system <small>(all the computers that command an industry)</small>; <b>SCADA</b> supervisory control and data acquisition <small>(the system that watches a whole installation)</small>; <b>PLC</b> programmable logic controller <small>(the small computer that commands one machine)</small>; <b>RTU</b> remote terminal unit <small>(a box far away that reads the sensors)</small>; <b>HMI</b> human–machine interface <small>(the screen of the operator)</small>.</p>`
    },
    {
      title: "How an IoT system is built",
      source: "Chapter 2-6, slides 37 and 41",
      html: `
<p>An IoT system has three layers. A weakness in any of them is a weakness of the whole.</p>
<ol>
<li><b>Device layer</b>: the sensors and actuators at the edge. Low power, one task, often too small for encryption, logging or real authentication.</li>
<li><b>Gateway or fog layer</b>: nodes between the devices and the cloud. They gather and pre-process data, and send only summaries up.</li>
<li><b>Cloud or application layer</b>: the servers that store data, run analytics and give the user interface.</li>
</ol>
<p>Many devices depend on a cloud controller, so the security of the whole system depends on both the device firmware and that remote service.</p>
<div class="extra"><p><b>Extra: fog computing.</b> A fog node is a trusted middle point near the devices. It lowers delay and localises failures, which helps. But a single compromised fog node can affect hundreds of devices below it.</p></div>`
    },
    {
      title: "Finding exposed devices",
      source: "Chapter 2-6, slide 38",
      html: `
<p>IoT devices are easy to find, by active or passive scanning.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Tool</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>Nmap</b></td><td>Finds hosts, open ports and operating-system fingerprints (chapter on scanning)</td></tr>
<tr><td><b>Shodan.io</b>, <b>Censys.io</b></td><td>Search engines that already index devices reachable from the Internet</td></tr>
<tr><td><b>OUI</b> of the MAC address <small>(Organizationally Unique Identifier; Media Access Control)</small></td><td>Its first three bytes name the manufacturer, which helps match known weaknesses</td></tr>
</tbody></table></div>
<p>The key idea: an attacker does not have to scan the whole Internet. <b>Shodan has already done it.</b> A search returns devices with an open web interface or an open API <small>(Application Programming Interface: the functions that one program offers to another program)</small>, ready to try. The first video follows one such camera.</p>`
    },
    {
      title: "Why IoT devices fall",
      source: "Chapter 2-6, slides 39 and 40",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Weakness</th><th>Why it matters</th></tr></thead><tbody>
<tr><td><b>Default credentials</b></td><td>Factory username and password, the same for a whole model, often never changed</td></tr>
<tr><td><b>Insecure web interface</b></td><td>Unchecked inputs and old HTTP servers allow injection or privilege escalation</td></tr>
<tr><td><b>Unencrypted communication</b></td><td>Plain MQTT <small>(Message Queuing Telemetry Transport: small messages between sensors and a server)</small> or HTTP can be read and replayed</td></tr>
<tr><td><b>Rare patching</b></td><td>Firmware updates are hard to get or to apply, so holes stay open for years</td></tr>
<tr><td><b>Cloud dependence</b></td><td>One compromised cloud API can control thousands of devices at once</td></tr>
</tbody></table></div>
<h4>Hardening</h4>
<ul>
<li>A <b>unique</b> password per device, and mutual authentication.</li>
<li><b>TLS</b> <small>(Transport Layer Security: the encryption that protects HTTPS)</small> on every data flow.</li>
<li>Keep management off the public Internet: firewalls and <b>network segmentation</b>.</li>
<li><b>Secure boot and signed firmware</b>, so tampered code will not run.</li>
</ul>
<p>Testing mirrors ordinary penetration testing, adapted to small devices: API fuzzing, firmware extraction to read configuration files, and traffic sniffing.</p>`
    },
    {
      title: "OT: industrial control systems",
      source: "Chapter 2-6, slides 43 and 44",
      html: `
<p>OT runs the machines of power stations, factories and water plants. The control system has three levels of its own:</p>
<ul>
<li><b>Field devices</b>: sensors and actuators that measure and move things.</li>
<li><b>PLCs and RTUs</b>: controllers that read the sensors and apply the logic.</li>
<li><b>Supervisory computers</b>: they collect data from the PLCs and show it to operators on an <b>HMI</b> dashboard.</li>
</ul>
<p>They talk with <b>Modbus</b>, <b>DNP3</b> or <b>OPC UA</b> <small>(the languages of the machines: Distributed Network Protocol 3, Open Platform Communications Unified Architecture)</small>. Most of these were made for old serial networks, then moved onto TCP/IP <b>without adding security</b>. So authentication, encryption and access control are often simply missing. A controller does what it is told, and cannot tell who told it.</p>`
    },
    {
      title: "Why OT is hard to secure",
      source: "Chapter 2-6, slide 45",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Challenge</th><th>Effect</th></tr></thead><tbody>
<tr><td><b>Legacy equipment</b></td><td>Old hardware, little or no patch support</td></tr>
<tr><td><b>Flat networks</b></td><td>No segmentation, so an attacker can move from IT <small>(Information Technology: the ordinary office network)</small> to OT</td></tr>
<tr><td><b>Weak access control</b></td><td>Shared or default passwords on PLCs and HMIs</td></tr>
<tr><td><b>Availability first</b></td><td>Uptime matters more than confidentiality, which limits patching and change</td></tr>
<tr><td><b>Proprietary protocols</b></td><td>Secret designs are hard to assess with standard tools</td></tr>
</tbody></table></div>
<p>Notice the reversal from IT. On a business system, a data leak is the worst case. On a controller that runs a pump, a <b>stop</b> or a <b>wrong value</b> is the worst case. The order of the security goals changes, and the defences change with it.</p>`
    },
    {
      title: "The Purdue model",
      source: "Chapter 2-6, slide 46",
      html: `
<p>The <b>Purdue model</b> (PERA<small>, Purdue Enterprise Reference Architecture</small>) is a map that separates IT from OT in levels. Each level should talk only to its neighbours, ideally through firewalls or a DMZ <small>(Demilitarised Zone: a small separate network between the inside and the Internet)</small>. Perfect air-gapping is rare now, but this logical separation is the main defence.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Level</th><th>Zone</th><th>What is there</th></tr></thead><tbody>
<tr><td><b>5</b></td><td>Enterprise network</td><td>Business systems, the Internet</td></tr>
<tr><td><b>4</b></td><td>Enterprise IT</td><td>Corporate data, planning, analytics</td></tr>
<tr><td><b>3</b></td><td>Site operations</td><td>Operations systems, the historian, remote maintenance</td></tr>
<tr><td><b>2</b></td><td>Supervisory control</td><td>SCADA and HMIs: where operators watch and command</td></tr>
<tr><td><b>1</b></td><td>Controllers</td><td>PLCs and RTUs</td></tr>
<tr><td><b>0</b></td><td>Field devices</td><td>Sensors and actuators</td></tr>
</tbody></table></div>
<p>Read it as a ladder. Danger comes from the top (Internet, level 5); the physical process is at the bottom (level 0). A command should come down one rung at a time. When traffic <b>skips</b> a rung, something is wrong. The second video shows exactly that.</p>`
    },
    {
      title: "The scenario: one night at the plant",
      source: "TD3 exercise 3",
      html: `
<p>A water treatment plant is built on the Purdue model. Its controllers use <b>Modbus TCP</b>, which has no authentication. A <b>historian</b> at level 3 reads the controllers every five seconds and keeps the record. A supplier maintains the plant from far away, through a <b>jump host</b>, also at level 3. An industrial IDS <small>(Intrusion Detection System: it watches the traffic and gives an alarm)</small> records every Modbus write. No change was authorised that night.</p>
<pre><code>02:41  jump host: session opened, account svc-vendor
02:52  IDS: Modbus write, jump host -> controller 2
       register 40021, 0 becomes 1
02:52  operator station: no operator logged in
02:52  historian: no data from controller 2 until 03:14
03:14  IDS: Modbus write, jump host -> controller 2
       register 40021, 1 becomes 0</code></pre>
<p>Two writes, 22 minutes apart, both from the jump host. Read the log slowly: it tells almost the whole story, and it also shows what a log like this <b>cannot</b> tell you.</p>`
    },
    {
      title: "Reading the incident",
      source: "TD3 exercise 3, questions 1 to 5",
      html: `
<h4>The path, and the skipped rung</h4>
<p>The writes came from <b>level 3</b> (the jump host) and reached <b>level 1</b> (controller 2). <b>Level 2 was bypassed.</b> Normally the controllers are commanded from the operator station at level 2, where people watch the process. Here the command skipped them, so no operator saw it.</p>
<h4>Set, then restored</h4>
<p>The register went to 1 at 02:52 and back to 0 at 03:14. Setting it and then putting it back suggests a precise intention: an effect on the process for 22 minutes, with <b>no lasting change</b> left behind. Anyone who inspects the controller afterwards finds register 40021 at 0, as before, and sees nothing wrong. The sequence was built to defeat a later check of the controller's state.</p>
<h4>What the operator log proves</h4>
<p>“No operator logged in at 02:52” proves that the first write did <b>not</b> come from an operator at the station. It does <b>not</b> prove who did send it: it only rules out one source. The jump host is a machine, not a person.</p>
<h4>The missing record</h4>
<p>The historian has no data from controller 2 for exactly the attack window. That is not only an availability problem: the <b>evidence of what the process did is gone</b>. It may be deliberate, to hide the effect, or a side effect of the jump host taking the controller's few Modbus connections. Either way it must be investigated as possible tampering, not treated as a simple fault.</p>`
    },
    {
      title: "What the plant cannot prove, and why",
      source: "TD3 exercise 3, questions 4, 6, 7, 8 and 9",
      html: `
<h4>Non-repudiation</h4>
<p>Suppose the supplier denies that its staff sent the writes. Can the plant prove the opposite? <b>No.</b> Modbus TCP has no authentication, so the write carries no identity. The IDS shows the write came from the jump host's address, and the jump host log shows the account <code>svc-vendor</code>. But an account is not a person, and nothing shows the logs are signed or protected from change. This goal, making sure a party cannot deny an action, is <b>non-repudiation</b>. Its means are digital signatures, secure logging, cryptographic timestamps, none of them present here.</p>
<h4>Accountability</h4>
<p>If all the supplier's engineers share the account <code>svc-vendor</code>, the log names the account, not the person. Even if nobody stole it, the plant cannot hold one person responsible. This goal is <b>accountability</b>: each action linked to one identified person. The fix is a personal account per engineer, ideally with multi-factor authentication.</p>
<h4>The order of goals changes with the level</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Where</th><th>Comes first</th><th>Why</th></tr></thead><tbody>
<tr><td>Level 4, business systems</td><td>Confidentiality</td><td>A data leak cannot be undone; a short outage can be tolerated</td></tr>
<tr><td>Levels 0 and 1, the process</td><td>Availability and integrity</td><td>The plant must keep treating water, and act on correct values; a physical effect cannot be undone</td></tr>
</tbody></table></div>
<p>The priority flips because what is at risk flips: information at the top, a physical process at the bottom. This incident attacked <b>integrity</b>.</p>`
    },
    {
      title: "Defence in OT",
      source: "Chapter 2-6, slide 47; TD3 exercise 3, questions 6 and 7",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Measure</th><th>What it stops</th></tr></thead><tbody>
<tr><td><b>Segmentation and firewall rules</b> between IT and OT</td><td>Movement from the enterprise network down to the controllers</td></tr>
<tr><td><b>A Modbus-aware firewall</b> on each path</td><td>Here: allow only the historian's address, and only <b>reads</b>, not writes</td></tr>
<tr><td><b>Unidirectional gateway (data diode)</b></td><td>Lets data leave a zone but nothing come back in</td></tr>
<tr><td><b>Role-based access control and MFA</b> <small>(Multi-Factor Authentication: two different proofs)</small> on operator consoles</td><td>Shared accounts and stolen passwords</td></tr>
<tr><td><b>Industrial IDS</b> tuned for Modbus</td><td>Records and flags unusual writes, as in this scenario</td></tr>
</tbody></table></div>
<h4>Protecting level 0</h4>
<p>Field devices have no network stack of their own: they cannot check a password, encrypt, or record who acted on them. So their protection is placed <b>around</b> them: the level 1 controllers, the segmentation that limits who reaches those controllers, and physical security. Monitoring must watch the <b>process values</b> themselves, for example a reading that is physically impossible, because the devices report nothing about who acted on them.</p>
<h4>Threats to remember</h4>
<p>Unauthorised control commands, telemetry tampering to hide sabotage, ransomware spreading from IT into OT, and supply-chain compromise through infected firmware updates.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>IoT</h3><table><tbody>
<tr><td>Three layers</td><td>device, fog/gateway, cloud</td></tr>
<tr><td>Found by</td><td>Shodan, Censys, Nmap, OUI</td></tr>
<tr><td>Falls to</td><td>default password, old firmware, plain traffic</td></tr>
<tr><td>Cloud risk</td><td>one API controls thousands</td></tr>
<tr><td>Hardening</td><td>unique password, TLS, segmentation, signed firmware</td></tr></tbody></table></div>
<div><h3>OT and Purdue</h3><table><tbody>
<tr><td>0 / 1</td><td>field devices / controllers (PLC)</td></tr>
<tr><td>2 / 3</td><td>SCADA, HMI / site ops, historian</td></tr>
<tr><td>4 / 5</td><td>enterprise IT / Internet</td></tr>
<tr><td>Modbus</td><td>no authentication; controller obeys anyone</td></tr>
<tr><td>Rule</td><td>a command that skips a level is wrong</td></tr></tbody></table></div>
<div><h3>Reading the incident</h3><ul>
<li>Write from L3 to L1: level 2 and its operators were bypassed.</li>
<li>Set then restored: an effect with no trace left in the controller.</li>
<li>No operator logged in: rules out the station, not the person.</li>
<li>Historian gap: lost evidence, not just lost availability.</li></ul></div>
<div><h3>Goals and defence</h3><ul>
<li>Non-repudiation: cannot prove who wrote (no auth, shared account, unsigned logs).</li>
<li>Accountability: a shared account hides the person; use personal accounts + MFA.</li>
<li>L4: confidentiality first. L0/L1: availability and integrity first.</li>
<li>Defence: segmentation, Modbus-aware firewall (reads only), data diode, IDS.</li></ul></div>`,

  quiz: [
    { q: "What does Operational Technology (OT) control?", points: 1,
      options: ["Office work such as documents, email and printing", "Industrial processes such as power, water and manufacturing", "Public services such as web sites and forums", "Personal devices such as phones and tablets"], answer: [1],
      why: "OT is the hardware and software that monitors or controls physical industrial processes, through ICS, SCADA, PLCs and HMIs." },
    { q: "In the Purdue model, which level holds the field devices (sensors and actuators)?", points: 1,
      options: ["Level 0", "Level 2", "Level 3", "Level 5"], answer: [0],
      why: "Level 0 is the field devices. Controllers are level 1, supervisory control (SCADA, HMI) is level 2, and the Internet is level 5." },
    { q: "Why are many IoT devices insecure by design?", points: 1,
      options: ["They use so much encryption that their keys must be stored on a public server", "They have little power, and often no room for encryption, logs or real authentication", "They have no connection to a network, so nobody can send them a correction", "They change their firmware so often that nobody can test the new version"], answer: [1],
      why: "They are built cheap and for one task, so they frequently cannot run proper security functions." },
    { q: "What are Shodan.io and Censys.io used for?", points: 1,
      options: ["Services that encrypt the traffic of connected devices", "Tools that install new firmware on old devices", "Search engines that index devices reachable from the Internet", "Lists of the ports that a firewall must block"], answer: [2],
      why: "They continuously index Internet-facing devices, so an attacker can find exposed cameras, interfaces or APIs without scanning themselves." },
    { q: "What is true of Modbus TCP, as used in the plant?", points: 1,
      options: ["It encrypts each message, but the key is the same in every controller", "It has no authentication, so the controller obeys any write it receives", "It asks for a password and a code before each write", "It signs each command, so the controller knows who sent it"], answer: [1],
      why: "Modbus and similar protocols were adapted to TCP/IP without security, so a controller cannot tell who sent a command." },
    { q: "Which is a common IoT vulnerability from the lecture?", points: 1,
      options: ["Updates that arrive too often", "Default credentials left unchanged", "Encryption that is too strong", "Networks that are cut off from the Internet"], answer: [1],
      why: "Factory usernames and passwords, shared across a whole model and rarely changed, are one of the most common ways in." },
    { q: "What does a unidirectional gateway (data diode) do?", points: 1,
      options: ["Lets data move faster in the two directions", "Lets data leave a zone but nothing come back in", "Encrypts the Modbus messages between two zones", "Keeps a copy of the data for the historian"], answer: [1],
      why: "A data diode allows traffic in one direction only, so a monitored zone can send data out while nothing can be sent back into it." },
    { q: "Why is patching often avoided in OT?", points: 1,
      options: ["The devices install their patches alone, so nobody has to plan them", "Only confidentiality matters there, and patches do not improve it", "Production must not stop, and much of the equipment is old and has few patches", "Patches are free and instant, so everybody waits for the last minute"], answer: [2],
      why: "OT puts availability first and runs legacy equipment, so changes that risk an interruption, including patches, are often postponed." },
    { q: "The writes came from the jump host at level 3 and reached controller 2 at level 1. Why does the bypass of level 2 matter?", points: 2,
      options: ["Level 2 is the zone where the plant is connected to the Internet, so it was open", "Level 2 is the supervisory level, where operators watch and command, so they were skipped", "Level 2 is where the firmware is stored, so a copy was changed", "Level 2 contains the sensors and the valves, so they were damaged"], answer: [1],
      why: "Commands normally pass through level 2, where operators see them. Skipping it means the change happened with nobody watching." },
    { q: "The register was set to 1 at 02:52 and restored to 0 at 03:14. What does this most suggest?", points: 2,
      options: ["A random fault: the register changes alone when the network is busy", "A precise intention: an effect for 22 minutes, leaving no lasting change in the controller", "A normal maintenance: the technicians always test the valves at night", "A power failure: the controller lost its values and read them again"], answer: [1],
      why: "Setting a value then restoring it leaves the controller looking untouched afterwards, defeating a later check of its state." },
    { q: "The supplier denies that its staff sent the writes. Can the plant prove otherwise, and which goal is this?", points: 2,
      options: ["Yes; Modbus signs each write with the key of the supplier: integrity", "No; Modbus has no authentication, the account is shared, the logs are unsigned: non-repudiation", "Yes; the historian recorded the address of the jump host: availability", "No; the content of the writes was not encrypted on the network: confidentiality"], answer: [1],
      why: "Non-repudiation needs signatures, secure logging or timestamps. None is present, so the plant cannot prove who sent the writes." },
    { q: "Field devices at level 0 have no network stack of their own. Where must their protection be placed?", points: 2,
      options: ["Inside each sensor: a strong password, changed every month by the technicians", "Around them: controllers, segmentation, physical security, monitoring of the values", "Only in the cloud: the platform checks each value before the plant uses it", "Nowhere: without a network stack, nobody can change what they measure"], answer: [1],
      why: "They cannot authenticate or log anything, so protection goes around them, and monitoring watches the physical values they produce." },
    { q: "A shared account (svc-vendor) is used by all the supplier's engineers. Which statements are true?", points: 2,
      options: ["The plant cannot hold one person responsible", "This concerns the goal of accountability", "A personal account per engineer, with MFA, would fix it", "The log still names the person, because it stores the time of each session"], answer: [0, 1, 2],
      why: "A shared account names the account, not the person, so accountability is lost. The time of a session says when, not who. Personal accounts with MFA tie each action to one identity." },
    { q: "How does the priority of security goals compare between a level 4 business system and the level 0/1 process?", points: 2,
      options: ["Confidentiality comes first at level 4", "Availability and integrity come first at levels 0 and 1", "Confidentiality comes first at levels 0 and 1", "The order is the same everywhere"], answer: [0, 1],
      why: "At level 4 a data leak cannot be undone, so confidentiality leads. At levels 0 and 1 a stopped or wrongly-acting process has a physical effect, so availability and integrity lead." }
  ]
});
