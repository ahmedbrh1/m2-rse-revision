RS.chapter("cloud", "vmware-case", {
  lead: "A real project: a university virtualizes its 35 servers with VMware. You follow the objectives, the building blocks of VMware (ESX, HA, DRS and VMotion, explained below), the migration, and the hard-won lessons.",

  youtube: "",

  course: [
    {
      title: "The context and the problem",
      source: "Course, slides 55 and 56",
      html: `
<p>The case: the CRI (computing centre) of INSA Rennes <small>(Institut National des Sciences Appliquées, an engineering school)</small>, serving <b>1600 students and 450 staff</b> with <b>35 servers</b>, run by a small team (11 technicians, 1 director; a <b>2-person</b> systems team).</p>
<p>The problem was <b>growth</b>: strong demand for new services, roughly <b>one major service (plus a minor one or two) per server</b>, which <b>doubled the server estate in three years</b>. With it came more hardware faults, more power and network connections to make, and more warranties to extend. The team could not keep adding physical machines.</p>`
    },
    {
      title: "The objectives and preparation",
      source: "Course, slides 57 and 58",
      html: `
<p>The project's goals:</p>
<ul>
<li><b>Less hardware</b>, and <b>maximise the use</b> of what remained.</li>
<li><b>Simplify administration</b> (installs, upgrades).</li>
<li>A <b>first step toward a disaster-recovery plan</b>.</li>
</ul>
<p>The preparation mattered as much as the tools:</p>
<ul>
<li>An <b>eligibility study</b> (by an outside firm): real resource-use indicators, which services could be virtualized (<b>not everything can</b>), and proposed architectures.</li>
<li><b>Cleaning up the estate</b>: retiring historic servers and grouping minor services.</li>
<li>Writing the <b>specification</b>.</li>
</ul>`
    },
    {
      title: "The architecture: hardware and software",
      source: "Course, slides 62 to 64",
      html: `
<p><b>Hardware</b>: 2 Sun x4200 M2 servers (dual Opteron dual-core, 32 GB RAM, dual-port iSCSI cards), a shared <b>EqualLogic PS100E iSCSI storage array</b>, and 2 Enterasys switches, with separate VLANs <small>(Virtual Local Area Networks: separate networks made inside the same switches)</small> for storage and management. <small><b>iSCSI</b>, Internet Small Computer System Interface, is a disk used through the network.</small></p>
<p><b>Software</b>: the <b>VMware</b> stack, 2 licences of VMware Infrastructure 3 Enterprise plus 1 Virtual Center:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Component</th><th>Role</th></tr></thead><tbody>
<tr><td><b>ESX Server</b></td><td>The hypervisor installed on each physical host (an adapted RedHat Linux) that runs the VMs <small>(Virtual Machine: a computer made of software, inside a real one)</small></td></tr>
<tr><td><b>Virtual Center</b></td><td>Central <b>administration and supervision</b> of the whole infrastructure</td></tr>
<tr><td><b>HA</b> (High Availability)</td><td>Restarts the VMs on another host after an incident</td></tr>
<tr><td><b>DRS</b> <small>(Distributed Resource Scheduler)</small></td><td>Dynamic allocation of resources (balances load across hosts)</td></tr>
<tr><td><b>VMotion</b></td><td>Live (hot) migration of a VM between hosts</td></tr>
</tbody></table></div>
<p>The two ESX hosts share the iSCSI array, which is what lets a VM run on either host. The second video shows HA and DRS at work.</p>`
    },
    {
      title: "The migration",
      source: "Course, slides 65 to 69",
      html: `
<p>The numbers: of 35 servers, 30 were in scope, <b>24 migrations were planned and 23 done</b>. The whole project took about <b>39 person-days</b> (4 for the spec, 6 to build the base, 20 for the migrations, the rest study and follow-up).</p>
<p>The migration ran over a <b>10-day window</b>, 1–4 servers a day, each taking <b>2 to 12 hours</b>, with users told when their service would stop. The first video follows one server through it.</p>
<h4>What the team concluded</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Positive</th><th>Negative</th></tr></thead><tbody>
<tr><td>A scalable platform, genuinely simpler administration, new tools (hot migration, install templates, monitoring, planning), and a cleaned-up estate</td><td>Migration is a <b>low-level copy and adaptation</b>, a <b>very heavy</b> operation; each server had to be <b>stopped</b>; transfer times varied; and there was <b>no rollback once a virtual server went live</b></td></tr>
</tbody></table></div>`
    },
    {
      title: "The lessons",
      source: "Course, slides 70 and 71",
      html: `
<p>The team's practical advice, still relevant today:</p>
<ul>
<li><b>Inventory every service early</b>, and <b>clean up the servers before</b> migrating.</li>
<li>Watch for licences tied to a <b>MAC address</b> <small>(Media Access Control: the hardware address of the network card)</small> (they break when the machine moves).</li>
<li><b>Do not undersize the disks</b> that will hold the VMs.</li>
<li>Plan <b>maximum redundancy</b> and <b>many network ports</b>.</li>
<li><b>DNS is very important</b> <small>(Domain Name System: it translates names into IP addresses)</small> as soon as there is more than one ESX host.</li>
<li><b>DRS and VMotion are indispensable</b> once there is more than one ESX host (to balance and to move VMs for maintenance).</li>
<li><b>Train the administrators before and after</b> the migration, and inform the users.</li>
</ul>
<p>The headline lesson: <b>virtualization is powerful but the migration is the hard part</b>. The ongoing platform is far easier to run than the pile of physical servers it replaced, which is exactly why the effort paid off.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The project</h3><table><tbody>
<tr><td>Context</td><td>35 servers, estate doubling in 3 years</td></tr>
<tr><td>Goals</td><td>less hardware, better use, simpler admin, DR step</td></tr>
<tr><td>Prep</td><td>eligibility study, clean up, specification</td></tr>
<tr><td>Result</td><td>23 of 24 servers migrated, ~39 person-days</td></tr></tbody></table></div>
<div><h3>VMware stack</h3><table><tbody>
<tr><td>ESX</td><td>hypervisor on each physical host</td></tr>
<tr><td>Virtual Center</td><td>central admin and supervision</td></tr>
<tr><td>HA</td><td>restart VMs on another host after a failure</td></tr>
<tr><td>DRS</td><td>dynamic resource balancing across hosts</td></tr>
<tr><td>VMotion</td><td>live (hot) migration between hosts</td></tr></tbody></table></div>
<div><h3>Migration</h3><ul>
<li>Physical → virtual: stop, copy+convert (2–12h), start on ESX.</li>
<li>Heavy, one-way: no rollback once the virtual server is live.</li>
<li>10-day window, 1–4 servers a day, users informed.</li></ul></div>
<div><h3>Lessons</h3><ul>
<li>Inventory and clean up before migrating; beware MAC-tied licences.</li>
<li>Do not undersize the VM disks; plan redundancy and many ports.</li>
<li>DNS matters with more than one ESX; DRS and VMotion are indispensable.</li>
<li>Train admins before and after; inform users.</li></ul></div>`,

  quiz: [
    { q: "In the case study, what is ESX?", points: 1,
      options: ["The storage array that contains the disks of the virtual machines", "The hypervisor installed on each physical host that runs the VMs", "The console that manages all the hosts from one single place", "The switch that connects the hosts to the network of the school"], answer: [1],
      why: "ESX (an adapted RedHat Linux) is VMware's hypervisor, installed on the physical servers to host the virtual machines." },
    { q: "What is Virtual Center for?", points: 1,
      options: ["Running the virtual machines directly on the hardware of each host", "Central administration and supervision of the whole virtual infrastructure", "Storing the disks of the virtual machines on a shared array", "Converting the physical servers into virtual machines"], answer: [1],
      why: "Virtual Center is the management layer that administers and monitors the ESX hosts and their VMs." },
    { q: "What does VMotion do?", points: 1,
      options: ["Automatic restart of a VM after the failure of its host", "Live (hot) migration of a VM from one host to another", "Conversion of a physical server into a virtual machine", "Copy of a VM to a file, to use it after an incident"], answer: [1],
      why: "VMotion moves a running VM between ESX hosts with no downtime, used for maintenance and load balancing." },
    { q: "What does VMware HA (High Availability) provide?", points: 1,
      options: ["Automatic balance of the VMs between two busy hosts", "Automatic restart of a failed host's VMs on another host", "Automatic copy of each VM to a second site at night", "Automatic update of ESX on all the hosts at once"], answer: [1],
      why: "HA detects a host failure and restarts its VMs on a surviving host (using shared storage), shortening the outage." },
    { q: "What does DRS do?", points: 1,
      options: ["Restarts the VMs on another host, when their host has failed", "Balances the VMs across the hosts, according to their load", "Copies the VMs to a disaster recovery site, at a fixed time", "Converts the physical servers to VMs, one after the other"], answer: [1],
      why: "The course defines DRS as the dynamic allocation of resources. In practice it moves VMs, with VMotion, to keep the load balanced across the cluster." },
    { q: "What was the project's main objective?", points: 1,
      options: ["More physical servers, one for each application, and a larger room to install them", "Less hardware, better used, simpler to manage, and a first step to disaster recovery", "A new network for the whole school, and new switches in each of its buildings", "A move of all the services to a public cloud, and no more servers in the school"], answer: [1],
      why: "The goals were consolidation, higher utilisation, simpler admin and the beginning of a disaster-recovery plan." },
    { q: "What was a key risk of the migration itself?", points: 1,
      options: ["Each server kept running, but its data were visible to all the students", "Each server had to be stopped, and there was no rollback once the virtual server went live", "Each server had to be bought twice, once for the test and once for the use", "Each server was moved during the day, but the users could not see the change"], answer: [1],
      why: "The physical-to-virtual migration required an outage per server and could not be undone after go-live, so careful planning was essential." },
    { q: "Why did the two ESX hosts need the shared iSCSI storage array?", points: 1,
      options: ["Each host can use the same IP address: the users never see a change", "Each host can read the disk of any VM: VMotion, HA and DRS need this", "Each host can start without a disk: the servers are then much cheaper", "Each host can save its logs there: the administrator reads one file"], answer: [1],
      why: "Shared storage lets any host run any VM, the prerequisite for moving VMs between hosts and restarting them elsewhere." },
    { q: "Which were objectives of the virtualization project?", points: 2,
      options: ["Reduce the amount of hardware", "Maximise the use of the remaining hardware", "Simplify administration and start a disaster-recovery plan", "Increase the number of physical servers"], answer: [0, 1, 2],
      why: "The project aimed to cut and better use hardware, simplify admin and begin disaster recovery, not to add more servers." },
    { q: "Which VMware components and their roles are correct?", points: 2,
      options: ["ESX = hypervisor on each host", "HA = restart VMs after a host failure", "DRS = dynamic resource balancing", "VMotion = copies the VMs on a tape every night"], answer: [0, 1, 2],
      why: "ESX runs the VMs, HA recovers from failures, DRS balances load, and VMotion moves a running VM to another host. It is not a backup tool." },
    { q: "Why are DRS and VMotion described as indispensable once there is more than one ESX host?", points: 2,
      options: ["DRS restarts the VMs after a failure, and VMotion copies them to another site", "DRS balances the load, and VMotion moves running VMs, for example for maintenance", "DRS stores the disks of the VMs, and VMotion encrypts them on the network", "DRS converts the physical servers, and VMotion deletes the old machines"], answer: [1],
      why: "With several hosts you need to balance them and to move VMs off any host for maintenance without downtime, which DRS and VMotion provide." },
    { q: "What preparation did the project do before migrating?", points: 2,
      options: ["A purchase of the cheapest servers, a quick test, and a migration in one night", "A study of the real use, a cleaning of the servers, and a written specification", "A training of all the users, a new network, and a contract with a public cloud", "A complete copy of the servers, a new building, and a second storage array"], answer: [1],
      why: "A study established real usage and feasibility, the estate was cleaned up (retiring and grouping services), and a specification was written." },
    { q: "Which was a negative observation from the team?", points: 2,
      options: ["Administration became harder, because each server needed its own console", "Migration was a heavy, low-level operation with no rollback once a virtual server went live", "The platform could not grow, because ESX accepts only two virtual servers", "The hardware was used less than before, because each VM has its own host"], answer: [1],
      why: "The platform was a success, but the migration itself was heavy and one-way, needing each server stopped and offering no rollback after go-live." },
    { q: "What lesson did the team give about the disks that hold the VMs?", points: 2,
      options: ["Make them as small as possible", "Do not undersize them", "Encrypt them twice", "Remove them after migration"], answer: [1],
      why: "Undersizing the storage that hosts the VMs was called out as a mistake to avoid; plan enough capacity (and redundancy)." }
  ]
});
