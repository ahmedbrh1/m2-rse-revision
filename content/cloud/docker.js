RS.chapter("cloud", "docker", {
  lead: "Light virtualization. A container is just an isolated group of processes sharing the host kernel, built from Linux namespaces and cgroups, and packaged, shipped and scaled by Docker.",

  youtube: "",

  course: [
    {
      title: "Containers versus virtual machines",
      source: "Course, slides 89 to 92",
      html: `
<p>Containers promise two things: application libraries that <b>do not clash</b> with each other, and <b>portability</b>, deploy the same container on varied architectures. Compared with a VM <small>(Virtual Machine: a computer made of software, inside a real one)</small>:</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Virtual machine</th><th>Container</th></tr></thead><tbody>
<tr><td>Contains</td><td>A full OS + the app</td><td>Just the application</td></tr>
<tr><td>Isolation</td><td>"Perfect" (own kernel)</td><td>Shares the host kernel</td></tr>
<tr><td>Disk / performance</td><td>Large disk; a performance cost</td><td>Small disk; near-zero CPU/network/I/O cost</td></tr>
<tr><td>Weakness</td><td>Heavy</td><td>Tightly tied to the host kernel; security</td></tr>
<tr><td>Per server</td><td>10–100 VMs</td><td>100–1000 containers</td></tr>
</tbody></table></div>
<p>The first video contrasts the two. A <b>Linux container</b> is a group of processes <b>isolated from the other processes</b> on the machine, built from two kernel features: <b>namespaces</b> and <b>cgroups</b>.</p>
<p>Three container engines are named in the course (slide 46): <b>OpenVZ</b> (2005), <b>LXC</b> (2008<small>, Linux Containers</small>) and <b>Docker</b> (2013). Seen from inside, a container looks like a VM. Seen from outside, it is only a group of normal processes.</p>`
    },
    {
      title: "Namespaces: what a process can see",
      source: "Course, slides 94 to 98",
      html: `
<p><b>Namespaces</b> (in the kernel since 2002, really usable from 2013) <b>limit what a process can see</b> of the system. There are <b>six</b>, and every process is in one of each type, even with no container, every process has 6 default namespaces:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Namespace</th><th>Isolates</th></tr></thead><tbody>
<tr><td><b>net</b></td><td>The network stack: interfaces, routing table, iptables <small>(the firewall of Linux)</small>, sockets</td></tr>
<tr><td><b>pid</b></td><td>Process IDs: the process sees only its namespace's processes, numbered from 1 (if PID 1 dies, the namespace is destroyed)</td></tr>
<tr><td><b>mnt</b></td><td>Mounts: its own rootfs (like a chroot), its own /proc, /sys, /tmp</td></tr>
<tr><td><b>uts</b></td><td>The hostname</td></tr>
<tr><td><b>ipc</b></td><td>Inter-process communication: its own semaphores, message queues, shared memory</td></tr>
<tr><td><b>user</b></td><td>Maps uid/gid to different host users (uid 0 in a container ≠ root on the host)</td></tr>
</tbody></table></div>
<p>So a container looks like a VM from the inside, but like ordinary processes from the outside.</p>`
    },
    {
      title: "Cgroups, and Docker",
      source: "Course, slides 99 to 101",
      html: `
<p><b>Cgroups (control groups)</b> (kernel 2008) control the <b>resources</b> a group of processes may consume: CPU, memory, network, I/O. The distinction to remember:</p>
<blockquote style="border-left:4px solid var(--module);padding-left:12px;margin:0 0 14px"><b>Namespaces</b> give a <b>logical separation</b> (what you can see); <b>cgroups</b> set the <b>physical resources</b> (how much you can use).</blockquote>
<p><b>Docker</b> uses the six namespaces and cgroups to build containers; it is a <b>container management engine</b>. Some basic commands:</p>
<pre><code>docker run debian /bin/echo "Salut"     # run a one-off command
docker run -it debian /bin/bash         # interactive shell
docker exec -it &lt;name&gt; /bin/bash        # a command in a running container
docker ps        # running containers    docker ps -a  # all, incl. stopped
docker logs &lt;name&gt;                       # a container's output
docker top &lt;name&gt;                        # its processes
Ctrl-P Ctrl-Q                             # leave a container without stopping it
docker attach &lt;name&gt;                     # come back to it</code></pre>
<p>A container's life cycle: <b>started → stopped</b> (on exit, like a suspended VM) → <b>restarted or destroyed</b>. A stopped container is hidden by <code>docker ps</code> but shown by <code>docker ps -a</code>, and restarted with <code>docker start</code>.</p>`
    },
    {
      title: "Images",
      source: "Course, slides 107 to 110",
      html: `
<p>An <b>image</b> is the set of files a container is built from. Images are <b>composed of layers</b>, and different images can <b>share layers</b> to save space. You download them from <b>Docker Hub</b> (a private hub is possible):</p>
<pre><code>docker pull ubuntu            # an official image
docker image ls               # list local images</code></pre>
<p>Image names: a simple name (<code>ubuntu</code>, <code>nginx</code>) is an <b>official</b> image; <code>user/name</code> (e.g. <code>benedetti/nginx</code>) is a user's; a <b>tag</b> is the version (<code>debian:8.6</code>). You build your own from a <b>Dockerfile</b>:</p>
<pre><code>FROM debian                 # start from the debian image
RUN apt-get update          # run commands to build the image
RUN apt-get install -y nginx
CMD nginx -v                # default command when the container starts</code></pre>
<pre><code>docker build -t benedetti/nginx:0.2 .</code></pre>
<p>The second video runs an image as a container.</p>`
    },
    {
      title: "Networks and volumes",
      source: "Course, slides 112 to 115",
      html: `
<p><b>Networks.</b> All of a container's ports are <b>private by default</b>; you must expose them explicitly, mapped to a port of the host. The container's IP is <b>never exposed</b>, you expose an <b>application</b>, not the container:</p>
<pre><code>docker run -d -p 8080:80 nginx    # host port 8080 → container port 80</code></pre>
<p><b>Volumes.</b> A container's own files vanish when it is removed, so for data that must survive you use a <b>volume</b>. You can mount a host directory, or create a <b>named volume</b>; <b>volumes are persistent</b>:</p>
<pre><code>docker run -d -v $(pwd):/usr/share/nginx/html nginx   # mount a host folder
docker volume create --name=logs                      # a named volume
docker run -v logs:/var/log/nginx -d benedetti/nginx  # use it</code></pre>`
    },
    {
      title: "Docker Swarm",
      source: "Course, slides 117 to 121",
      html: `
<p>When you have several Docker hosts and want to use them as a <b>cluster</b>, running containers across them transparently, you use <b>Docker Swarm</b> (built into Docker Engine). A swarm has one or more <b>managers</b> that deploy the work.</p>
<p>At swarm level you talk about a <b>service</b>, not a container: a <b>service contains one or more containers</b>, run on the cluster's nodes. Two execution modes:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Mode</th><th>Means</th></tr></thead><tbody>
<tr><td><b>Replicated</b></td><td>A chosen number of containers of the service, spread over the cluster</td></tr>
<tr><td><b>Global</b></td><td>One container of the service on every node</td></tr>
</tbody></table></div>
<div class="extra"><p><b>Careful, slide 118 says the opposite.</b> It gives "one container per node" for replicated and "N containers spread over the cluster" for global. The table above follows the documentation of Docker, and the command below agrees with it: <code>--replicas</code> chooses the number. If you are asked in the exam, give the definitions and say which one you follow.</p></div>
<pre><code>docker swarm init --advertise-addr &lt;MANAGER-IP&gt;   # create the swarm
docker swarm join --token ... &lt;MANAGER-IP&gt;:2377   # on each node
docker service create --replicas 1 --name web nginx</code></pre>
<p>Orchestrators go further: <b>Kubernetes</b>, Swarm, Mesos. For many hosts of VMs, equivalents are <b>OpenStack</b> and <b>Vagrant</b> (from the earlier chapters).</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Container vs VM</h3><table><tbody>
<tr><td>VM</td><td>full OS; strong isolation; heavy; 10–100/server</td></tr>
<tr><td>Container</td><td>app only; shares host kernel; light; 100–1000</td></tr>
<tr><td>Container weakness</td><td>tied to host kernel; weaker security</td></tr></tbody></table></div>
<div><h3>Built from</h3><table><tbody>
<tr><td>Namespaces (6)</td><td>pid, net, mnt, uts, ipc, user — what you see</td></tr>
<tr><td>Cgroups</td><td>CPU/memory/I/O limits — how much you use</td></tr>
<tr><td>Docker</td><td>engine using namespaces + cgroups</td></tr>
<tr><td>Lifecycle</td><td>started → stopped (like suspended) → restart/destroy</td></tr></tbody></table></div>
<div><h3>Images, net, volumes</h3><ul>
<li>Image = layers, shareable; from Docker Hub; built with a Dockerfile (FROM/RUN/CMD).</li>
<li>Ports private by default: -p 8080:80 exposes the app, not the container IP.</li>
<li>Volumes are persistent: mount a host dir or a named volume.</li></ul></div>
<div><h3>Swarm</h3><ul>
<li>Cluster of Docker hosts; managers deploy the work.</li>
<li>A service = one or more containers; modes replicated or global.</li>
<li>Beyond Swarm: Kubernetes, Mesos (containers); OpenStack, Vagrant (VMs).</li></ul></div>`,

  quiz: [
    { q: "How does a container differ from a virtual machine?", points: 1,
      options: ["It contains a complete OS with its own kernel: safer, but much heavier", "It contains only the application and shares the host kernel: much lighter", "It contains a hypervisor and several small VMs: heavier, but more flexible", "It contains only the kernel, and the application stays on the host: lighter"], answer: [1],
      why: "A VM bundles a whole OS; a container shares the host kernel and carries only the app, giving small size and near-zero overhead." },
    { q: "What is a Linux container, technically?", points: 1,
      options: ["A complete operating system that starts on top of a Type 2 hypervisor", "A group of processes isolated from the others using namespaces and cgroups", "A virtual machine whose disk is smaller and whose memory is shared", "A folder on the host that is compressed and mounted as a volume"], answer: [1],
      why: "A container is an isolated process group built on the kernel's namespaces (isolation) and cgroups (resource limits)." },
    { q: "What do namespaces do?", points: 1,
      options: ["Limit how much CPU, memory and disk a process can use (quotas)", "Limit what a process can see of the system (network, PIDs, mounts, etc.)", "Encrypt what a process writes (files, network, memory, etc.)", "Store what a process needs to start (libraries, settings, etc.)"], answer: [1],
      why: "Namespaces give a process its own view of resources; there are six: pid, net, mnt, uts, ipc, user." },
    { q: "What do cgroups do?", points: 1,
      options: ["Hide the processes, the network and the files of the other groups", "Control the resources (CPU, memory, I/O) a group of processes may consume", "Build the layers of an image from the lines of a text file", "Give a name and an address to each group on the network"], answer: [1],
      why: "Cgroups cap the physical resources a process group can use, while namespaces handle what it can see." },
    { q: "What is the difference between namespaces and cgroups?", points: 1,
      options: ["Namespaces: how much a process can use. Cgroups: what it can see", "Namespaces: what a process can see. Cgroups: how much it can use", "Namespaces: for virtual machines. Cgroups: for containers only", "Namespaces: for the images. Cgroups: for the volumes and the network"], answer: [1],
      why: "Namespaces = visibility/isolation; cgroups = resource quotas. Docker uses both to build a container." },
    { q: "What is Docker?", points: 1,
      options: ["A Type 1 hypervisor that uses the VT-x instructions of the processor", "A container management engine that uses the kernel's namespaces and cgroups", "A small Linux distribution that replaces the system of the host", "A shared storage that keeps the disks of the virtual machines"], answer: [1],
      why: "Docker builds and manages containers on top of Linux namespaces and cgroups." },
    { q: "What is a Docker image?", points: 1,
      options: ["The state of a running container, with its processes and its memory", "The set of files a container is built from, composed of layers that images can share", "The folder of the host that a container reads and writes while it runs", "The network of a container, composed of an address and a list of ports"], answer: [1],
      why: "An image is the read-only template (in layers) from which containers are created; layers can be shared between images." },
    { q: "What does docker run -p 8080:80 do?", points: 1,
      options: ["Sends the traffic of port 80 of the host to port 8080 of the container", "Sends the traffic of port 8080 of the host to port 80 of the container", "Starts containers with the numbers 80 to 8080 on the same host", "Limits the container to 80 MB of memory and 8080 processes"], answer: [1],
      why: "Container ports are private by default; -p maps host 8080 to container 80 so the app is reachable, without exposing the container's IP." },
    { q: "Which statements comparing containers and VMs are true?", points: 2,
      options: ["A container uses little disk and has near-zero CPU/network/I/O overhead", "A container is tightly tied to the host kernel", "A VM provides stronger isolation (its own kernel) but is heavier", "A container always isolates better than a VM"], answer: [0, 1, 2],
      why: "Containers are light but share the host kernel (weaker isolation); VMs are heavier but isolate more strongly. A container does not isolate better than a VM." },
    { q: "Which of these are Linux namespaces used to isolate a container?", points: 2,
      options: ["pid (process IDs) and net (network stack)", "mnt (mounts) and uts (hostname)", "ipc and user (uid/gid mapping)", "cpu and memory limits"], answer: [0, 1, 2],
      why: "The six namespaces are pid, net, mnt, uts, ipc and user. CPU and memory are resources controlled by cgroups, not namespaces." },
    { q: "What is a Dockerfile used for?", points: 2,
      options: ["Starting a container, with -d, -p, -v…", "Building an image, with FROM, RUN, CMD…", "Joining several nodes, with init, join…", "Keeping the data, with create, inspect…"], answer: [1],
      why: "A Dockerfile describes how to build an image (FROM a base, RUN build commands, CMD the default command), then docker build creates it." },
    { q: "What is true of Docker volumes?", points: 2,
      options: ["They disappear with the container, because they are its last layer", "They are persistent, and can mount a host directory or a named volume", "They contain the layers of the image, and are read-only", "They connect two containers, and give a name to each one"], answer: [1],
      why: "A container's own files are lost when it is removed; a volume persists data, mounting a host folder or a named volume." },
    { q: "In Docker Swarm, what is a service?", points: 2,
      options: ["The node that manages the cluster and gives the work to the others", "Containers that run on the nodes of the cluster, replicated or global", "The virtual network that connects the containers of all the nodes", "The file that describes how the image of a container is built"], answer: [1],
      why: "At swarm level you deploy a service, which comprises one or more containers spread over the nodes (replicated = a set count, global = one per node)." },
    { q: "What is a stopped container like, and how do you see it?", points: 2,
      options: ["docker ps shows it, docker ps -a hides it, and docker run restarts it", "docker ps hides it, docker ps -a shows it, and docker start restarts it", "It is deleted with its data, so docker build must create it once more", "It becomes an image, so docker images shows it and docker pull restarts it"], answer: [1],
      why: "A stopped (exited) container is suspended, not deleted; docker ps -a lists it and docker start brings it back, until it is destroyed." }
  ]
});
