RS.chapter("cloud", "vm-internals", {
  lead: "How the hypervisor fakes a whole computer: sharing the CPU with special timers, translating memory twice, and funnelling slow I/O through special drivers, with the help of the processor (Intel VT, EPT) and of the network card (SR-IOV).",

  youtube: "",

  course: [
    {
      title: "The hypervisor's job",
      source: "Course, slides 73 and 74",
      html: `
<p>The hypervisor must give each <b>guest OS</b> a virtual environment in which it runs <b>without modification</b>, and make an <b>efficient mapping</b> between the virtual CPU, RAM and devices and the real ones.</p>
<p>The x86 architecture (common to Intel and AMD) is described by its <b>ISA (Instruction Set Architecture)</b>. Its instructions split into:</p>
<ul>
<li><b>Kernel-mode</b> instructions (access RAM, devices), reserved for the host OS or the hypervisor.</li>
<li><b>User-mode</b> instructions: operations on a program's data.</li>
</ul>
<p>Low-level hardware support, <b>Intel VT</b> <small>(Virtualization Technology)</small> and <b>AMD-V</b> (introduced 2006, enriched since), <b>helps the hypervisor manage the VMs</b> <small>(Virtual Machine: a computer made of software, inside a real one)</small>. The three things it must virtualize are the CPU, the memory and the I/O.</p>`
    },
    {
      title: "Virtualizing the CPU",
      source: "Course, slides 75 and 76",
      html: `
<p>The processor <b>time-multiplexes</b> processes: only one runs at a time, the hypervisor, or a guest OS, or a guest program. That raises two questions: how does the <b>guest OS</b> regain control from its program, and how does the <b>hypervisor</b> regain control from a guest OS?</p>
<p>On a normal (non-virtualized) system, the OS sets a <b>timer</b> in a system register that puts the CPU back into kernel mode. But now there is a <b>conflict</b>: the guest OS wants that timer for its programs, and the hypervisor wants it for its guest OSes.</p>
<p><b>Intel-VT and AMD-V solve it with two timers</b>, one for the VM and one for the hypervisor, plus special instructions: <b>VMXON/VMXOFF</b> to turn VM mode on and off, and <b>VM launch/resume</b> to hand control to a VM. The first video shows control passing between the layers.</p>`
    },
    {
      title: "Virtualizing memory",
      source: "Course, slide 77",
      html: `
<p>Without virtualization, each program has <b>virtual pages</b>, the OS sees <b>real pages</b>, and a mapping table in RAM (cached by the processor's <b>TLB</b><small>, Translation Lookaside Buffer</small>) translates between them, one level of translation.</p>
<p>With virtualization there are <b>two levels</b>:</p>
<ol>
<li>Guest program → guest OS (guest-virtual to guest-physical).</li>
<li>Guest OS → hypervisor (guest-physical to host-physical).</li>
</ol>
<p>Doing both in software is slow, so the hardware helps: <b>Intel EPT (Extended Page Tables)</b>, known as <b>SLAT (Second-Level Address Translation)</b> on AMD, performs the second translation in hardware (Intel since the Core i3). The second video walks a memory access through both levels.</p>`
    },
    {
      title: "Virtualizing I/O, and device types",
      source: "Course, slides 78 to 80",
      html: `
<p>I/O is <b>slow</b> and, with the <b>proliferation of devices</b>, one of the hardest things to virtualize. The general technique is to <b>offer the guest OS a virtualized interface</b>. (Standard speed-ups still apply: offloading the checksum to the network card, and <b>DMA</b> <small>(Direct Memory Access)</small>, where the OS tells a device controller a physical memory zone to write into.)</p>
<p>Devices fall into types, which decide how they are shared:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Dedicated</b></td><td>Screen, keyboard</td></tr>
<tr><td><b>Partitioned</b></td><td>Disk (split between VMs)</td></tr>
<tr><td><b>Shared</b></td><td>Network card</td></tr>
<tr><td><b>Spooled</b></td><td>Printer (shared via a spooler of files)</td></tr>
<tr><td><b>Non-existent</b></td><td>A virtual switch, invented to let VMs talk to each other</td></tr>
</tbody></table></div>`
    },
    {
      title: "Intercepting I/O: drivers and Xen",
      source: "Course, slides 81 to 83",
      html: `
<p>At what level should the hypervisor intercept I/O?</p>
<ul>
<li>At <b>system calls</b>: complicated.</li>
<li>At the processor's <b>I/O instructions</b>: complicated, though some Intel technologies allow it.</li>
<li>At the <b>driver</b>: the common choice. You give the VM a <b>special driver</b> that talks directly to the hypervisor. Examples: VirtualBox Guest Additions, VMware Tools, Xen.</li>
</ul>
<h4>The Xen example</h4>
<p>The special driver has a <b>front-end in the VM</b> and a <b>back-end in Dom0</b>. <b>Dom0</b> is a special VM that is allowed to talk to the physical devices. It is <b>kept separate from the hypervisor</b> so that the frequent bugs in device drivers cannot crash or expose the hypervisor. </p>
<div class="extra"><p><b>Extra:</b> when the guest OS uses a driver that knows about the hypervisor, people speak of <b>paravirtualization</b>. The word is not in the course.</p></div>`
    },
    {
      title: "Hardware I/O acceleration",
      source: "Course, slides 84 and 85",
      html: `
<p>The fastest path is to give the guest OS <b>direct access to a device</b>, with no hypervisor in the middle:</p>
<ul>
<li><b>Intel VT-d</b> (Virtualization Technology for Directed I/O).</li>
<li><b>VMDQ</b> (Virtual Machine Device Queues) and <b>SR-IOV</b> (Single Root I/O Virtualization, a PCI-SIG standard<small>; PCI is the connector of the cards inside a computer</small>). Extra: with SR-IOV, one physical card presents itself as several virtual cards, one per VM.</li>
<li>Intel <b>DDIO</b> enhancements <small>(Data Direct I/O: the network card writes directly in the cache of the processor)</small>.</li>
</ul>
<h4>The DMA problem, and the IOMMU</h4>
<p>DMA is awkward in a VM: the <b>guest OS does not see the physical pages</b> (only the hypervisor does), so it cannot hand a device a real address. The fix is an <b>I/O MMU (IOMMU)</b> <small>(Input/Output Memory Management Unit)</small> on the processor, which maps the addresses the guest uses to the real host-physical addresses, so a device can DMA safely on the VM's behalf.</p>
<p>The theme: software can fake the CPU, memory and I/O, but <b>hardware support</b> (Intel-VT, EPT/SLAT, VT-d, SR-IOV, IOMMU) is what makes virtualization fast enough to be practical.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The hypervisor</h3><table><tbody>
<tr><td>Job</td><td>run the guest OS unmodified; map virtual↔real</td></tr>
<tr><td>Virtualizes</td><td>CPU, memory, I/O</td></tr>
<tr><td>HW help</td><td>Intel-VT / AMD-V (2006)</td></tr>
<tr><td>CPU modes</td><td>kernel (devices/RAM) vs user (data)</td></tr></tbody></table></div>
<div><h3>CPU and memory</h3><table><tbody>
<tr><td>CPU</td><td>one runs at a time; two timers (VM + hypervisor)</td></tr>
<tr><td>Instructions</td><td>VMXON/OFF, VM launch/resume</td></tr>
<tr><td>Memory</td><td>2 translations: prog→guest OS→hypervisor</td></tr>
<tr><td>HW</td><td>EPT (Intel) / SLAT (AMD); TLB cache</td></tr></tbody></table></div>
<div><h3>I/O</h3><ul>
<li>Slow; virtualized by offering a virtual interface.</li>
<li>Device types: dedicated, partitioned, shared, spooled, non-existent (virtual switch).</li>
<li>Intercept at the driver (VirtualBox additions, VMware Tools, Xen): a special driver that talks to the hypervisor.</li>
<li>Xen Dom0: special VM that talks to hardware; separate from the hypervisor to contain driver bugs.</li></ul></div>
<div><h3>HW acceleration</h3><ul>
<li>Direct device access, without the hypervisor in the middle: VT-d, VMDQ, SR-IOV, DDIO.</li>
<li>DMA in a VM needs an IOMMU to map guest addresses to real ones.</li>
<li>Software can fake it; hardware makes it fast.</li></ul></div>`,

  quiz: [
    { q: "What is the hypervisor's core job?", points: 1,
      options: ["Compile the guest OS again, so that it can run on another processor", "Run an unmodified guest OS, and map its virtual devices to the real ones", "Store the guest OS on a disk, and copy it when the server is too slow", "Connect the guest OS to the network, and give it a public address"], answer: [1],
      why: "The hypervisor provides each guest OS a virtual environment it runs on without changes, mapping virtual resources to physical ones." },
    { q: "Which instructions are reserved for the host OS or hypervisor?", points: 1,
      options: ["User-mode instructions, which only use the data of a program", "Kernel-mode instructions, which access RAM and devices", "All the instructions, because a guest OS may execute nothing itself", "None of them, because the processor makes no difference between them"], answer: [1],
      why: "Kernel-mode instructions touch RAM and devices and are privileged; user-mode instructions operate on program data." },
    { q: "What are Intel-VT and AMD-V?", points: 1,
      options: ["Operating systems (from 2006) that are made to run only as guests", "Hardware virtualization support (from 2006) that helps the hypervisor manage VMs", "Hypervisors (from 2006) that are sold together with a processor", "Storage protocols (from 2006) that connect the VMs to a shared array"], answer: [1],
      why: "They are CPU features that assist virtualization, for example providing separate timers and VM-control instructions." },
    { q: "How many levels of address translation does memory need inside a VM?", points: 1,
      options: ["One: by the guest OS, as on a real machine", "Two: by the guest OS, then by the hypervisor", "Three: by the program, the guest OS and the BIOS", "None: a VM uses the physical addresses directly"], answer: [1],
      why: "A guest-virtual address is translated to guest-physical by the guest OS, then guest-physical to host-physical by the hypervisor." },
    { q: "What do Intel EPT and AMD SLAT do?", points: 1,
      options: ["Encrypt the pages of each VM, so that the other VMs cannot read them", "Perform the second level of address translation (guest-physical to host-physical) in hardware", "Divide the time of the processor between the VMs (in turns of equal length)", "Copy the memory of a VM to another host (during a live migration)"], answer: [1],
      why: "EPT (Extended Page Tables) / SLAT (Second-Level Address Translation) accelerate the guest-physical to host-physical mapping in hardware." },
    { q: "Why is I/O one of the hardest things to virtualize?", points: 1,
      options: ["Devices are fast, and the processor cannot follow them", "Devices are slow, and there are very many different types", "Devices have no memory, so a VM cannot send them any data", "Devices speak only to user mode, and a guest OS never uses it"], answer: [1],
      why: "I/O is inherently slow and the variety of devices makes offering a single virtualized interface complex." },
    { q: "In the device typology, what kind of device is a network card?", points: 1,
      options: ["Dedicated", "Shared", "Spooled", "Non-existent"], answer: [1],
      why: "A NIC is a shared device. A screen/keyboard is dedicated, a disk partitioned, a printer spooled, and a virtual switch is 'non-existent' (invented)." },
    { q: "What is Xen's Dom0?", points: 1,
      options: ["The hypervisor itself, which runs directly on the hardware below all the VMs", "A special VM allowed to talk to the physical devices, holding the back-end of the split drivers", "The storage array, which contains the disks of all the virtual machines", "The first guest of the user, with the same rights as all the other VMs"], answer: [1],
      why: "Dom0 is a privileged VM that drives the real hardware; it is kept separate from the hypervisor so driver bugs cannot crash it." },
    { q: "Which statements about CPU virtualization are true?", points: 2,
      options: ["Only one thing runs on the CPU at a time (hypervisor, guest OS, or guest program)", "Intel-VT/AMD-V provide two timers, one for the VM and one for the hypervisor", "Instructions like VMXON and VM launch/resume control VM mode", "Every VM runs on its own physical CPU core permanently"], answer: [0, 1, 2],
      why: "The CPU is time-multiplexed; two timers remove the control conflict; VM-control instructions switch into and out of VMs. VMs are scheduled, not pinned to a core forever." },
    { q: "What is the correct order of the two memory translations in a VM?", points: 2,
      options: ["Guest-physical → guest-virtual, then guest-virtual → host-physical", "Guest-virtual → guest-physical, then guest-physical → host-physical", "Host-physical → guest-physical, then guest-physical → guest-virtual", "Guest-virtual → host-virtual, then host-virtual → guest-physical"], answer: [1],
      why: "The guest OS maps the program's virtual address to a guest-physical one; the hypervisor (EPT/SLAT) then maps that to the real host-physical address." },
    { q: "Where can the hypervisor intercept a VM's I/O, and which is the common choice?", points: 2,
      options: ["At system calls (complicated)", "At the CPU's I/O instructions (complicated)", "At the driver, with a special driver given to the VM: this is the common choice", "In the device itself, after the end of the request"], answer: [0, 1, 2],
      why: "Interception is possible at system calls or I/O instructions (both hard), but the usual way is a special driver (VMware Tools, Xen) that talks to the hypervisor. When the device has finished, it is too late." },
    { q: "What do VT-d and SR-IOV enable?", points: 2,
      options: ["Direct access to the memory of another VM, without a copy on the disk", "Direct access to the device for the guest OS, without the hypervisor in the middle", "Direct migration of a VM to another host, without shared storage", "Direct start of a container in the processor, without an operating system"], answer: [1],
      why: "The idea of the course: give the guest OS direct access to the device, without mediation by the hypervisor. VT-d, VMDQ and SR-IOV are the hardware that makes it possible." },
    { q: "Why is Dom0 kept separate from the hypervisor in Xen?", points: 2,
      options: ["So that the hypervisor can use the drivers of the guest systems", "So that the frequent bugs of the drivers cannot stop the hypervisor", "So that the first VM is faster than the others and starts before them", "So that the hypervisor needs no memory and no processor time"], answer: [1],
      why: "Device drivers are a common source of bugs; isolating them in Dom0 protects the small, trusted hypervisor." },
    { q: "Why is plain DMA a problem inside a VM, and how is it solved?", points: 2,
      options: ["The guest has no access to a disk; the hypervisor copies each byte with the processor", "The guest does not know the real pages; an IOMMU translates its addresses for the device", "The guest uses only one translation; EPT removes the addresses that are not needed", "The guest shares its pages with Dom0; namespaces hide them from the other machines"], answer: [1],
      why: "Only the hypervisor sees host-physical memory, so an IOMMU translates the addresses a device is given, letting it DMA safely for the VM." }
  ]
});
