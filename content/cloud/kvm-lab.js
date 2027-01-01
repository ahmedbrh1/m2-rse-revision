RS.chapter("cloud", "kvm-lab", {
  lead: "The lab of the module: your Linux machine becomes a hypervisor. You check the processor, build a network and a disk, start a virtual machine, and learn the commands that manage it.",

  youtube: "",

  course: [
    {
      title: "KVM, libvirt, virsh: who does what",
      source: "Lab 01, page 1",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Name</th><th>What it is</th></tr></thead><tbody>
<tr><td><b>KVM</b> (Kernel-based Virtual Machine)</td><td>An open-source technology inside the Linux kernel. It turns the kernel into a <b>hypervisor</b>: several isolated virtual machines run on one host</td></tr>
<tr><td><b>libvirt</b></td><td>An open-source API <small>(Application Programming Interface: the functions that one program offers to another program)</small>, a service that runs in the background (daemon), and tools. It manages KVM, QEMU <small>(Quick Emulator: it imitates the hardware of a computer)</small> and Xen</td></tr>
<tr><td><b>virsh</b></td><td>The command-line tool of libvirt: virtual machines, networks and storage pools, from the terminal</td></tr>
<tr><td><b>virt-manager</b></td><td>The same work with a graphical window</td></tr>
<tr><td><b>virt-install</b></td><td>The command that creates a virtual machine</td></tr>
</tbody></table></div>
<p>Read it from the bottom to the top: the processor helps KVM, KVM runs the machines, libvirt manages them, and you talk to libvirt with virsh or virt-manager.</p>
<p>The first three commands to know:</p>
<pre><code>virsh list --all          # all the VMs, also the ones that are stopped
virsh start lab-vm        # start a VM
virsh shutdown lab-vm     # stop it properly</code></pre>`
    },
    {
      title: "Check the hardware, install, get the rights",
      source: "Lab 01, pages 2 and 3, steps 1 to 3",
      html: `
<p><b>What you need:</b> a processor with <b>VT-x</b> (Intel<small>, Virtualization Technology</small>) or <b>AMD-V</b> (AMD), at least 8 GB of memory and 40 GB of free disk, Ubuntu or Debian, and an account with <code>sudo</code>. If your Linux is already a virtual machine, it needs <b>nested virtualization</b>.</p>
<h4>1. Does the processor help?</h4>
<pre><code>$ egrep -c '(vmx|svm)' /proc/cpuinfo
8
$ lsmod | grep kvm
kvm_intel     344064  0
kvm           987136  1 kvm_intel</code></pre>
<p><code>vmx</code> is the flag of Intel VT-x, <code>svm</code> the flag of AMD-V. The first command counts the lines that contain one of them: <b>0 means no help from the processor</b>. The second one shows that the KVM modules are loaded.</p>
<div class="extra"><p><b>Extra</b> If the answer is 0 on a recent computer, the function is often only switched off in the BIOS/UEFI <small>(the small program that starts the computer)</small>. This link with the course matters: these are the same VT-x and AMD-V as in the chapter “Inside a VM”.</p></div>
<h4>2. Install</h4>
<pre><code>sudo apt update
sudo apt install -y qemu-kvm libvirt-daemon-system libvirt-clients \\
                    bridge-utils virt-manager virtinst</code></pre>
<h4>3. Get the rights</h4>
<pre><code>sudo usermod -aG libvirt,kvm $USER     # join the two groups
newgrp libvirt                          # use the new group now
virsh list --all                        # works without sudo</code></pre>`
    },
    {
      title: "Two kinds of network: NAT or bridge",
      source: "Lab 01, pages 3 and 4, steps 4 and 5",
      html: `
<p>First look at what already exists: <code>virsh net-list --all</code> (networks), <code>virsh pool-list --all</code> (storage pools), <code>virsh net-dumpxml default</code> (the description of the default network). <small><b>NAT</b> is Network Address Translation: the machines go out through the address of the host. With a bridge, they are directly on the network.</small></p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>NAT network</th><th>Bridge</th></tr></thead><tbody>
<tr><td>In the lab</td><td><code>lab_network</code>, on the virtual bridge <code>virbr1</code></td><td><code>br0</code>, made with <code>nmcli</code></td></tr>
<tr><td>Address of the VM <small>(Virtual Machine)</small></td><td>Private, given by the DHCP <small>(Dynamic Host Configuration Protocol)</small> of libvirt</td><td>In the network of the bridge</td></tr>
<tr><td>Going out</td><td>Through the address of the host</td><td>Directly</td></tr>
<tr><td>Reached from outside</td><td>Not directly</td><td>Like any other machine</td></tr>
</tbody></table></div>
<p>The lab describes the NAT network in an XML <small>(eXtensible Markup Language: a text file with tags, easy to read for a program)</small> file:</p>
<pre><code>&lt;network&gt;
  &lt;name&gt;lab_network&lt;/name&gt;
  &lt;forward mode='nat'/&gt;
  &lt;bridge name='virbr1' stp='on' delay='0'/&gt;
  &lt;ip address='10.0.0.1' netmask='255.255.255.0'&gt;
    &lt;dhcp&gt;
      &lt;range start='10.0.0.100' end='10.0.0.200'/&gt;
    &lt;/dhcp&gt;
  &lt;/ip&gt;
&lt;/network&gt;</code></pre>
<p>10.0.0.1 is the host, the gateway of the machines. The VMs get an address between 10.0.0.100 and 10.0.0.200. Then:</p>
<pre><code>sudo virsh net-define lab_network.xml      # libvirt learns the network
sudo virsh net-start lab_network           # it runs now
sudo virsh net-autostart lab_network       # and after each reboot</code></pre>
<p>The first video compares the two networks.</p>
<div class="extra"><p><b>Extra</b> The lab gives the commands. The comparison in the table (who can reach the VM) is the usual explanation of NAT and bridge.</p></div>`
    },
    {
      title: "The disk, and the first settings",
      source: "Lab 01, pages 4 and 5, steps 6 and 7",
      html: `
<p>The lab does not install Ubuntu by hand. It takes a <b>cloud image</b>: a disk where the system is already installed.</p>
<pre><code>qemu-img create -f qcow2 -F qcow2 \\
         -o backing_file=ubuntu-noble.qcow2 lab-vm-disk.qcow2
qemu-img resize lab-vm-disk.qcow2 20G</code></pre>
<p>The new disk is in the format <b>qcow2</b> and stands on a <b>backing file</b>: the Ubuntu image stays as it is, and the disk of the VM keeps only <b>what changes</b>. So ten machines can share one image.</p>
<h4>cloud-init: who are you?</h4>
<p>All the copies of an image are the same. <b>cloud-init</b> gives each machine its own name, its user and its SSH <small>(Secure Shell: an encrypted connection to the command line of another machine)</small> key at the first start. It reads two small files:</p>
<pre><code># user-data
#cloud-config
hostname: lab-vm
user: student
password: student
ssh_authorized_keys:
  - ssh-ed25519 AAAA... student

# meta-data
instance-id: lab-vm
local-hostname: lab-vm</code></pre>
<p>The lab puts the two files in a small ISO image, <small>the copy of a CD in one file</small> (<code>genisoimage … -volid cidata …</code>). The VM sees it as a CD.</p>
<div class="extra"><p><b>Extra</b> The password <code>student</code> is only for the lab. On a real machine, use the SSH key and no simple password.</p></div>`
    },
    {
      title: "Create the machine and enter it",
      source: "Lab 01, page 5, step 9",
      html: `
<pre><code>virt-install \\
  --name lab-vm --vcpus 1 --ram 1024 \\
  --osinfo ubuntu24.04 \\
  --disk path=/data/vmstorage/lab-vm-disk.qcow2,format=qcow2 \\
  --disk path=/data/vmstorage/lab-vm-cloud-init.iso,device=cdrom \\
  --network network=lab_network \\
  --graphics none --console pty,target_type=serial \\
  --import --noautoconsole</code></pre>
<div class="scroll"><table class="stack"><thead><tr><th>Option</th><th>Meaning</th></tr></thead><tbody>
<tr><td><code>--vcpus 1 --ram 1024</code></td><td>One virtual processor, 1024 MB of memory</td></tr>
<tr><td>first <code>--disk</code></td><td>The disk with the system</td></tr>
<tr><td>second <code>--disk</code></td><td>The CD with the settings of cloud-init</td></tr>
<tr><td><code>--network</code></td><td>The network that you made</td></tr>
<tr><td><code>--graphics none</code></td><td>No screen: a text console is enough for a server</td></tr>
<tr><td><code>--import</code></td><td>Start from the existing disk, without an installation</td></tr>
<tr><td><code>--noautoconsole</code></td><td>Give the terminal back at once</td></tr>
</tbody></table></div>
<h4>Two ways to enter</h4>
<pre><code>virsh console lab-vm                          # the console, like a keyboard on the machine

virsh domifaddr lab-vm                        # which address did it get?
ssh -i id_student student@10.0.0.127          # then a normal SSH login</code></pre>
<p>The console works even if the network of the VM is broken. SSH needs the network.</p>`
    },
    {
      title: "The daily commands",
      source: "Lab 01, pages 1, 3 and 5, step 10",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Command</th><th>What it does</th></tr></thead><tbody>
<tr><td><code>virsh list --all</code></td><td>Lists all the VMs, running or not</td></tr>
<tr><td><code>virsh start lab-vm</code></td><td>Starts the VM</td></tr>
<tr><td><code>virsh shutdown lab-vm</code></td><td>Asks the system of the VM to stop properly</td></tr>
<tr><td><code>virsh suspend lab-vm</code></td><td>Freezes the VM; it stays in memory</td></tr>
<tr><td><code>virsh resume lab-vm</code></td><td>Continues exactly where it stopped</td></tr>
<tr><td><code>virsh net-list --all</code></td><td>The networks</td></tr>
<tr><td><code>virsh pool-list --all</code>, <code>virsh pool-info default</code></td><td>The storage pools, and one of them in detail</td></tr>
</tbody></table></div>
<p>Do not confuse <b>shutdown</b> and <b>suspend</b>. After a shutdown, the VM must boot again. After a suspend, it continues at once, but it still uses the memory of the host.</p>`
    },
    {
      title: "Snapshot, clone, export and import",
      source: "Lab 01, page 6: home exercise. The lab gives the tasks; the commands are ours",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Operation</th><th>Goal</th><th>How to check it</th></tr></thead><tbody>
<tr><td><b>Snapshot</b> (instantané)</td><td>Go back to an earlier state of the <b>same</b> VM</td><td>Change something, go back, and the change is gone</td></tr>
<tr><td><b>Clone</b></td><td>Make a <b>second</b>, independent VM</td><td>Both start, and a change in one does not touch the other</td></tr>
<tr><td><b>Export / import</b></td><td>Move a VM to another host: its configuration and its disk</td><td>It starts with the original settings</td></tr>
</tbody></table></div>
<pre><code># snapshot
virsh snapshot-create-as lab-vm before-change
virsh snapshot-list lab-vm
virsh snapshot-revert lab-vm before-change

# clone (stop the VM first)
virt-clone --original lab-vm --name lab-vm2 --auto-clone

# export: the configuration, and a copy of the disk
virsh dumpxml lab-vm &gt; lab-vm.xml
# import on the other host, after the copy of the disk
virsh define lab-vm.xml</code></pre>
<p>A snapshot is <b>not a backup</b>: it is on the same host as the VM. If the disk of the host fails, both are lost. The second video shows the three operations.</p>
<p>The lab also names an optional step, the <b>live migration</b>: a VM moves to another host while it runs. It is the idea of vMotion, in the chapter on VMware.</p>
<div class="extra"><p><b>Extra</b> The disk of the lab stands on a backing file. To export it, copy the Ubuntu image too, or first join them in one file with <code>qemu-img convert</code>.</p></div>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Who does what</h3><table><tbody>
<tr><td>KVM</td><td>turns the Linux kernel into a hypervisor</td></tr>
<tr><td>libvirt</td><td>API and service that manage KVM, QEMU, Xen</td></tr>
<tr><td>virsh</td><td>command line of libvirt</td></tr>
<tr><td>vmx / svm</td><td>Intel VT-x / AMD-V; 0 lines = no support</td></tr></tbody></table></div>
<div><h3>Build a VM</h3><table><tbody>
<tr><td>Network</td><td>NAT (private, hidden) or bridge (like a real machine)</td></tr>
<tr><td>Disk</td><td>qcow2 with a backing file: only the changes</td></tr>
<tr><td>cloud-init</td><td>name, user, SSH key at the first start</td></tr>
<tr><td>Create</td><td>virt-install … --import</td></tr></tbody></table></div>
<div><h3>Manage it</h3><ul>
<li>list --all, start, shutdown, suspend, resume.</li>
<li>Enter: virsh console, or domifaddr then ssh.</li>
<li>Networks: net-define, net-start, net-autostart, net-list.</li></ul></div>
<div><h3>Three operations</h3><ul>
<li>Snapshot: the same VM goes back in time. Not a backup.</li>
<li>Clone: a second, independent VM.</li>
<li>Export / import: configuration + disk, to another host.</li></ul></div>`,

  quiz: [
    { q: "What does KVM do?", points: 1,
      options: ["It turns the Linux kernel into a hypervisor", "It translates Windows programs for Linux", "It gives a graphical window to manage the containers", "It copies the disk of a server to the cloud"], answer: [0],
      why: "KVM is built into the Linux kernel. With it, one host runs several isolated virtual machines." },
    { q: "What is virsh?", points: 1,
      options: ["The kernel module that runs the VMs", "The command-line tool of libvirt", "The format of the virtual disks", "The network that links the VMs"], answer: [1],
      why: "libvirt manages KVM, QEMU and Xen. virsh is its tool for the terminal; virt-manager is the graphical one." },
    { q: "The command egrep -c '(vmx|svm)' /proc/cpuinfo answers 0. What does it mean?", points: 1,
      options: ["No virtual machine is running at this moment", "The processor offers no hardware virtualization to this system", "The KVM packages are installed, but their service is not started", "The user is not in the group libvirt"], answer: [1],
      why: "vmx (Intel VT-x) and svm (AMD-V) are flags of the processor. No line with a flag means no help from the hardware, or a function switched off." },
    { q: "Why does the lab add the user to the groups libvirt and kvm?", points: 1,
      options: ["To manage the VMs without sudo for each command", "To give the VMs more memory and more processors", "To open the ports of the firewall for the VMs", "To let the user log in to the VM"], answer: [0],
      why: "The members of these groups can talk to libvirt. After that, virsh list --all works with the normal account." },
    { q: "What does virsh net-autostart lab_network do?", points: 1,
      options: ["It starts the network again after each boot of the host", "It starts all the VMs of the network, one after the other", "It gives a new address to each VM", "It repairs the network when a VM fails"], answer: [0],
      why: "net-define teaches the network to libvirt, net-start runs it now, and net-autostart runs it again after a reboot." },
    { q: "What is cloud-init for?", points: 1,
      options: ["To create the network of the VMs, with its range of addresses", "To give a VM its name, user and SSH key at the first start", "To measure the load of the VMs", "To copy the VM to a public cloud"], answer: [1],
      why: "All the copies of a cloud image are the same. cloud-init reads user-data and meta-data, and makes each machine different." },
    { q: "Which command stops a VM properly?", points: 1,
      options: ["virsh suspend lab-vm", "virsh shutdown lab-vm", "virsh resume lab-vm", "virsh console lab-vm"], answer: [1],
      why: "shutdown asks the system of the VM to stop. suspend only freezes the VM: it stays in the memory of the host." },
    { q: "In virt-install, what does --import mean?", points: 1,
      options: ["Start from an existing disk, without an installation", "Copy the VM from another host, with its settings", "Download the image from the Internet, then start it", "Read the settings from an XML file"], answer: [0],
      why: "The cloud image already contains the installed system, so the VM starts directly from the disk." },
    { q: "NAT network or bridge: which sentence is correct?", points: 2,
      options: ["NAT: the VM is hidden behind the host. Bridge: the VM is on the network like a real machine", "NAT: the VM has no way to go out. Bridge: the VM can only talk to the host", "NAT: each VM needs a public address. Bridge: all the VMs share the address of the host", "NAT: only for VMs with Windows inside. Bridge: only for VMs with Linux and a fixed address"], answer: [0],
      why: "With NAT, the VM has a private address and goes out with the address of the host. With a bridge, the other machines can reach it directly." },
    { q: "The disk of the VM is a qcow2 file with a backing file. What does the new file contain?", points: 2,
      options: ["A complete copy of the image of the system", "Only the changes; the image stays as it is", "Only the user files, without the system", "The memory of the VM at the moment of the stop"], answer: [1],
      why: "The base image is only read. Each VM writes its changes in its own small file, so many machines can share one image." },
    { q: "Which pairs are correct for virt-install?", points: 2,
      options: ["--vcpus 1: one virtual processor", "--ram 1024: 1024 MB of memory", "--network network=lab_network: the network of the VM", "--graphics none: a window opens with the screen of the VM"], answer: [0, 1, 2],
      why: "--graphics none means no graphical screen at all. You use the text console or SSH." },
    { q: "What is the difference between a snapshot and a clone?", points: 2,
      options: ["Snapshot: the same VM can go back to an earlier state. Clone: a second, independent VM", "Snapshot: a second, independent VM. Clone: the same VM can go back to an earlier state", "Snapshot: a copy on another host. Clone: a copy in the memory of the host", "Snapshot: only for a stopped VM. Clone: only for a VM that runs"], answer: [0],
      why: "You use a snapshot before a risky change. You use a clone when you need another machine that is the same at the start." },
    { q: "You want to log in to the VM lab-vm. Which ways work?", points: 2,
      options: ["virsh console lab-vm", "virsh domifaddr lab-vm, then ssh with this address", "virsh pool-info default, then ssh with this name", "virsh net-dumpxml default, then the password of the host"], answer: [0, 1],
      why: "The console is like a keyboard on the machine, and works without network. domifaddr gives the address for SSH. The two others show a storage pool and a network." },
    { q: "Why is a snapshot not a backup?", points: 2,
      options: ["Because it is on the same host as the VM: if the disk of the host fails, both are lost", "Because it does not contain the files that were deleted before the snapshot was made", "Because it can be used only one time, and disappears when the VM starts again", "Because it stops the VM for several hours"], answer: [0],
      why: "A snapshot protects from a wrong change, not from the loss of the host. A backup must be in another place." }
  ]
});
