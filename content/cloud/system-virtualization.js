RS.chapter("cloud", "system-virtualization", {
  lead: "How one physical server pretends to be many. The hypervisor de-privileges each guest OS, which lets you pack dozens of underused servers onto one box, and move them while they run.",

  youtube: "",

  course: [
    {
      title: "Two types of virtualization, and privilege",
      source: "Course, slides 32 to 34",
      html: `
<p>There are two kinds of virtualization:</p>
<ul>
<li><b>Heavy</b> virtualization: a full <b>OS + applications</b> in a virtual machine (what you do in VirtualBox).</li>
<li><b>Light</b> virtualization: <b>containers</b>, the application alone (the Docker chapter).</li>
</ul>
<p>A processor classically has <b>two modes</b>: <b>kernel mode</b> (privileged, can touch RAM and devices) and <b>user mode</b> (ordinary program operations). Normally the OS runs in kernel mode.</p>
<p>To virtualize is to <b>de-privilege the guest OS</b>: a <b>hypervisor</b> is inserted below it and takes the privileged kernel mode, so the guest OS runs a notch lower and believes it still owns the machine. The hypervisor's job is to give each guest OS a virtual environment it runs on <b>without modification</b>, mapping its virtual CPU, RAM and devices to the real ones.</p>`
    },
    {
      title: "Hypervisors: Type 1 and Type 2",
      source: "Course, slide 35; solved exam, Part 2 Q3",
      html: `
<p>A <b>hypervisor</b> (hyperviseur) runs multiple VMs on one physical host. Two families:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>Runs on</th></tr></thead><tbody>
<tr><td><b>Type 1 (bare-metal)</b></td><td>Directly on the hardware</td></tr>
<tr><td><b>Type 2 (hosted)</b></td><td>On top of a host operating system</td></tr>
</tbody></table></div>
<p>The market given by the course (slides of 2018): <b>VMware vSphere 60%</b>, <b>Microsoft Hyper-V 20%</b>, <b>Citrix Xen Server 4%</b>, then Oracle VirtualBox, QEMU/KVM <small>(Quick Emulator and Kernel-based Virtual Machine, on Linux)</small> and others.</p>
<div class="extra"><p><b>Extra: which product is which type?</b> The course does not sort them. Usually vSphere/ESXi, Hyper-V, Xen and KVM are called Type 1, the choice of data centres, and VirtualBox is called Type 2, what you run on a laptop.</p></div>`
    },
    {
      title: "Why virtualize",
      source: "Course, slides 36 to 38",
      html: `
<p>In the 1990s–2000s, servers got cheap, and software vendors recommended <b>one application per OS</b>: one machine for DNS <small>(Domain Name System)</small>, one for mail, one for NFS <small>(Network File System: shared files)</small>… The result was <b>server sprawl</b>:</p>
<ul>
<li>Many servers, <b>80% of them under 10% utilisation</b>.</li>
<li>Operating and maintenance costs rising with the number of servers.</li>
<li>Growing costs in <b>space, cooling and electricity</b>, which must never be ignored.</li>
</ul>
<p>Meanwhile servers became so powerful (64-bit, multi-core; a 2009 server ≈ 10–12× a 2004 one) that one application each was no longer justifiable, and replacing servers one-for-one was impossible. The answer: run <b>many virtual machines on one powerful host</b>. The first video shows this consolidation.</p>`
    },
    {
      title: "The advantages",
      source: "Course, slides 40 to 43",
      html: `
<p>Once virtualized (having bought big servers, a tool like VMware, and training):</p>
<ul>
<li><b>Cost reduction</b>: typically 20–40%, plus saved space.</li>
<li><b>Migration</b> of a VM from one physical host to another, useful on a failure (<b>availability</b>) and, above all, for <b>maintenance</b> of the physical servers. The second video shows live migration.</li>
<li><b>Near-instant provisioning</b> of a new machine: pick CPU, memory, disk, network and OS, point to the ISO <small>(the file with the copy of the installation disc)</small>, start. Better still, start from a <b>template</b>, a near-finished machine, in a minute.</li>
<li><b>Snapshots</b>: photograph a machine, try a risky change or update, and if it fails, <b>go back in time</b> to the snapshot. (A snapshot is not a backup.)</li>
</ul>`
    },
    {
      title: "The types of virtualization",
      source: "Solved exam, Part 2 Q1 and Q3",
      html: `
<p>Beyond servers, many things are virtualized:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>What it virtualizes</th></tr></thead><tbody>
<tr><td><b>Server / hardware</b></td><td>Many isolated VMs on one host, via a Type 1 or Type 2 hypervisor</td></tr>
<tr><td><b>OS-level (containers)</b></td><td>Containers share the host kernel (Docker, LXC<small>, Linux Containers</small>): lighter than VMs, different isolation</td></tr>
<tr><td><b>Storage</b></td><td>Physical storage combined into logical volumes and pools</td></tr>
<tr><td><b>Network</b></td><td>Logical networks independent of the cabling (VLAN, VXLAN, SDN, virtual switches). <small><b>VLAN</b> is Virtual Local Area Network, a separate network in the same switches; VXLAN extends it over several data centres; <b>SDN</b> is Software-Defined Networking.</small></td></tr>
<tr><td><b>Desktop (VDI)</b> <small>(Virtual Desktop Infrastructure)</small></td><td>Desktops hosted centrally, accessed remotely</td></tr>
<tr><td><b>Application</b></td><td>An app runs in an isolated environment without a full local install</td></tr>
</tbody></table></div>
<h4>LVM, asked in the exam</h4>
<p><b>LVM (Logical Volume Manager)</b> is storage virtualization on Linux. It adds an abstraction layer: <b>PV</b> (physical volume: a disk/partition) → <b>VG</b> (volume group: a pool of PVs) → <b>LV</b> (logical volume: where a file system lives). Benefits: extend or shrink volumes online, add a disk to the pool, take snapshots, and reduce service interruption during maintenance.</p>`
    },
    {
      title: "Availability and risks",
      source: "Solved exam, Part 2 Q2 and Q4",
      html: `
<p><b>Virtualization helps availability</b>: live migration, restart on another host, <b>clustering</b>, replication and flexible resource allocation all make backup, migration and disaster recovery easier.</p>
<p>But it also concentrates risk:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Risk</th><th>Why</th></tr></thead><tbody>
<tr><td><b>Host failure</b></td><td>One physical host (or hypervisor) failing stops <b>many VMs at once</b>, a single point of failure</td></tr>
<tr><td><b>VM escape</b></td><td>A flaw lets an attacker break <b>out of the VM</b> onto the host/hypervisor</td></tr>
<tr><td><b>Overcommitment</b></td><td>Too little real CPU/RAM/storage for the VMs degrades performance</td></tr>
<tr><td><b>Misconfiguration / propagation</b></td><td>Exposed management interfaces; a compromised hypervisor affects every VM</td></tr>
<tr><td><b>Unprotected snapshots/images</b></td><td>Data leakage, retained vulnerabilities, no reliable backup</td></tr>
</tbody></table></div>
<p>Controls: redundant hosts and storage, monitoring, tested and isolated backups, access control and MFA <small>(Multi-Factor Authentication: two different proofs, for example a password and a code on the phone)</small>, hypervisor hardening, patching, and a disaster-recovery / business-continuity plan.</p>
<div class="extra"><p><b>Note.</b> <b>ISO/IEC 27001</b> is an information-security management (ISMS<small>, Information Security Management System</small>) standard, <b>not</b> a virtualization technology and <b>not</b> an automatic guarantee of availability. It requires you to identify risks and apply suitable controls.</p></div>
<p>VMs are managed by suites like <b>OpenStack</b> (Nova = compute/hypervisors, Cinder = volumes, Neutron = networks, talking over a REST API<small>: functions that are called through HTTP</small>), by VMware vSphere or Citrix Xen for a few servers, or described in one file with <b>Vagrant</b>.</p>
<p>Vagrant works with ready images, called <b>boxes</b>, and can configure the VMs with <b>Puppet</b>, <b>Chef</b> or <b>Ansible</b> (slide 48).</p>
<p><b>Also named in the course (slide 52).</b> <b>SDN</b> (Software Defined Network): one central controller commands the network devices. <b>NFV</b> (virtualization of network functions): the NAT <small>(Network Address Translation: many private addresses go out through one public address)</small>, the load balancer or the firewall run in VMs. In mobile networks, the same idea gives the <b>CloudRAN</b> (RAN = Radio Access Network).</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The idea</h3><table><tbody>
<tr><td>Two modes</td><td>kernel (privileged) and user</td></tr>
<tr><td>Virtualize</td><td>de-privilege the guest OS; hypervisor takes over</td></tr>
<tr><td>Hypervisor</td><td>maps virtual CPU/RAM/devices to real ones</td></tr>
<tr><td>Type 1 / Type 2</td><td>on the hardware (bare-metal) / on a host OS (hosted)</td></tr>
<tr><td>Heavy / light</td><td>full-OS VM / container (shared kernel)</td></tr></tbody></table></div>
<div><h3>Why and the wins</h3><table><tbody>
<tr><td>Why</td><td>servers ~10% used; cut hardware/power/cooling</td></tr>
<tr><td>Cost</td><td>20–40% saved</td></tr>
<tr><td>Migration</td><td>move a running VM: availability + maintenance</td></tr>
<tr><td>Provisioning</td><td>new VM in minutes; templates</td></tr>
<tr><td>Snapshots</td><td>revert after a bad change (not a backup)</td></tr></tbody></table></div>
<div><h3>Types</h3><ul>
<li>Server/hardware, OS/container, storage (LVM: PV→VG→LV), network (VLAN/SDN), desktop (VDI), application.</li>
<li>LVM benefits: online extend/shrink, add a disk, snapshots.</li></ul></div>
<div><h3>Availability and risk</h3><ul>
<li>Helps: live migration, clustering, replication, DR/BC.</li>
<li>Risks: host failure = single point of failure (many VMs down), VM escape, overcommitment.</li>
<li>ISO 27001 is an ISMS standard, not a virtualization tech or an availability guarantee.</li>
<li>Managed by OpenStack (Nova/Cinder/Neutron), vSphere, Vagrant.</li></ul></div>`,

  quiz: [
    { q: "What are the two classic processor modes?", points: 1,
      options: ["Real mode (physical) and virtual mode", "Kernel mode (privileged) and user mode", "Read mode (safe) and write mode", "Guest mode (slow) and host mode"], answer: [1],
      why: "Kernel mode can access RAM and devices; user mode runs ordinary program operations. The OS normally runs in kernel mode." },
    { q: "What does it mean to virtualize an operating system?", points: 1,
      options: ["Put a second kernel inside the guest OS, and give it the privileged mode", "Put a hypervisor below the guest OS, and take the privileged mode from it", "Install the guest OS on a disk that is read-only, so it cannot be damaged", "Install the guest OS twice, so that the second copy replaces the first one"], answer: [1],
      why: "The hypervisor takes kernel mode and the guest OS runs a level lower, believing it still owns the machine." },
    { q: "What is the difference between a Type 1 and Type 2 hypervisor?", points: 1,
      options: ["Type 1 runs on top of a host OS; Type 2 runs directly on the hardware (bare-metal)", "Type 1 runs directly on the hardware (bare-metal); Type 2 runs on top of a host OS", "Type 1 runs containers only; Type 2 runs complete virtual machines with their own OS", "Type 1 runs one VM at a time; Type 2 runs several VMs on the same physical machine"], answer: [1],
      why: "Type 1 is called bare-metal, because nothing is between it and the hardware. Type 2 is called hosted, because it is a program on a host operating system." },
    { q: "What is the hypervisor's main job?", points: 1,
      options: ["Store the files of several users, and copy them to a second disk every night", "Run several VMs on one host, and map their virtual devices to the real ones", "Route the packets between several networks, and drop the dangerous ones", "Compile the code of several applications, and install them on each machine"], answer: [1],
      why: "It lets each guest OS run unmodified on a virtual machine, mapping its resources onto the physical hardware." },
    { q: "Why did organisations start to virtualize?", points: 1,
      options: ["Each server ran at 100% of its power all day, so the applications were too slow", "Each server ran one application at about 10% of its power: a waste of money and space", "Each application had to be written again, because the old servers had no network", "Each company had to use the cloud, because the law no longer allowed its own servers"], answer: [1],
      why: "One-app-per-server led to sprawl with ~80% of servers under 10% use; consolidating onto powerful hosts cut cost." },
    { q: "What is a snapshot used for?", points: 1,
      options: ["A complete backup on another site, to use after a fire", "A copy of a VM at one moment, to go back if an update fails", "A recording of the network traffic, to look for an attack", "A model of a VM, to create a hundred identical machines"], answer: [1],
      why: "A snapshot lets you try a risky change and 'go back in time' if it fails. It is not a replacement for a backup." },
    { q: "What is live migration?", points: 1,
      options: ["Moving a stopped VM to a newer version of its operating system", "Moving a running VM from one physical host to another with no downtime", "Moving the files of a VM to the public cloud during the night", "Moving a physical server into another room without a new address"], answer: [1],
      why: "Live migration moves a running VM between hosts, used for maintenance or to escape a failing host, keeping the service up." },
    { q: "How does heavy virtualization differ from light virtualization?", points: 1,
      options: ["Heavy: a container that shares the host kernel. Light: a VM with a full OS", "Heavy: a VM with a full OS. Light: a container that shares the host kernel", "Heavy: a VM that uses a lot of memory. Light: a VM that uses less memory", "Heavy: a hypervisor of Type 1. Light: a hypervisor of Type 2, on a host OS"], answer: [1],
      why: "A VM carries a whole OS; a container shares the host kernel and ships only the application, so it is much lighter." },
    { q: "Which are advantages of virtualization?", points: 2,
      options: ["Cost reduction (typically 20–40%)", "Migrating a running VM for availability and maintenance", "Fast provisioning of new machines, from templates", "No more need for backups, because a snapshot replaces them"], answer: [0, 1, 2],
      why: "Virtualization cuts cost, makes migration possible and creates machines quickly. Snapshots let you go back after a failed change, but the exam says it clearly: snapshots do not replace backups." },
    { q: "Which are recognised types of virtualization?", points: 2,
      options: ["Server / hardware virtualization", "OS-level (containers)", "Storage and network virtualization", "Encryption of the disks (unreadable without a key)"], answer: [0, 1, 2],
      why: "Virtualization applies to servers, OS-level containers, storage, network, desktop (VDI) and applications. Encryption protects the data, but it does not share one machine between several systems." },
    { q: "What is a 'VM escape'?", points: 2,
      options: ["A VM leaves its host during a failure and starts again on another host", "An attacker leaves the isolated VM and reaches the host or the hypervisor", "An administrator leaves a snapshot open, and it fills the whole disk", "A user leaves the session open, and another person uses the same VM"], answer: [1],
      why: "VM escape defeats the isolation, giving the attacker access to the host and potentially every other VM on it." },
    { q: "Why is a physical host a single point of failure in virtualization?", points: 2,
      options: ["If one VM fails, the hypervisor stops the other VMs to protect them", "If the host or hypervisor fails, all the VMs it runs go down at once", "If the network is slow, only one of the VMs can use the hardware", "If the host is full, the oldest VM is deleted without any warning"], answer: [1],
      why: "Many VMs share one host, so its failure stops them all; the defence is redundant hosts, clustering and tested backups." },
    { q: "What is resource overcommitment, and why is it a risk?", points: 2,
      options: ["Promising more CPU, RAM or storage than the host has; under load, everything slows down", "Keeping half of the CPU, RAM and storage free; the company pays for hardware it never uses", "Copying each VM to a second host every hour; the network is full and the backup is late", "Giving each VM its own physical host; one single failure then stops all the applications"], answer: [0],
      why: "Overcommitment promises the VMs more CPU/RAM/storage than exists; under load this degrades performance for everyone." },
    { q: "What is ISO/IEC 27001 in relation to virtualization availability?", points: 2,
      options: ["A virtualization product (Type 1); it restarts the VMs when a host stops working", "A security management standard (ISMS); it does not guarantee availability by itself", "A backup method (3-2-1 rule); it keeps three copies of each virtual machine", "A cloud contract (SLA); it says how many hours a service can be stopped each year"], answer: [1],
      why: "ISO 27001 is a management-system standard: it requires identifying risks and applying controls, but guarantees nothing by itself." }
  ]
});
