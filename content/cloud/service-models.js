RS.chapter("cloud", "service-models", {
  lead: "What the cloud sells, and how much of the stack the provider runs for you. IaaS, PaaS and SaaS, the public/private/hybrid choice, and the elasticity that makes it all pay off.",

  youtube: "",

  course: [
    {
      title: "What the cloud is",
      source: "Course, slides 4 to 7",
      html: `
<p>Using the cloud means <b>using a service whose hardware you do not manage</b>. An operator (Google Cloud, AWS <small>= Amazon Web Services</small>, OVH…) runs the physical servers and <b>multiplexes many customers onto them</b> with a <b>hypervisor</b> (VMware, KVM <small>= Kernel-based Virtual Machine, inside Linux</small>, VirtualBox): one or more <b>virtual machines</b> per client on each physical machine.</p>
<p>Its defining traits:</p>
<ul>
<li><b>Pay for what you consume</b> (CPU, RAM, network).</li>
<li><b>Easy scaling</b>: a new virtual machine is created quickly, on demand.</li>
<li><b>Remote access</b>, through a web interface or an API <small>(Application Programming Interface: the functions that one program offers to another program)</small>.</li>
</ul>
<p>Three service models say <b>how much the provider runs for you</b>: <b>IaaS</b>, <b>PaaS</b>, <b>SaaS</b>, Infrastructure / Platform / Software as a Service.</p>`
    },
    {
      title: "A cloud service: utility and warranty",
      source: "Solved exam, Part 1 Q1 and Q4",
      html: `
<p>A cloud <b>service</b> is a capability provided <b>on demand</b> over a network. The customer uses a resource without managing the whole infrastructure, and the service creates value by meeting a need at an agreed quality:</p>
<blockquote style="border-left:4px solid var(--module);padding-left:12px;margin:0 0 14px">Service value ≈ <b>Utility + Warranty</b></blockquote>
<ul>
<li><b>Utility</b>: what the service lets the customer <b>do</b>.</li>
<li><b>Warranty</b>: how well it is <b>delivered</b>, availability, capacity, security, continuity.</li>
</ul>
<p>Those promises are written in an <b>SLA (Service Level Agreement)</b>, which goes with <b>SLIs</b> and <b>SLOs</b> (Extra: an SLI<small>, Service Level Indicator,</small> is the indicator that is measured, an SLO<small>, Service Level Objective,</small> is its target). A customer tracks <b>KPIs</b> <small>(Key Performance Indicators: numbers that say if the service is good)</small> such as <b>availability</b> (% of uptime, vs the SLA), <b>latency</b> (response time, by probes), and <b>incident management</b> (<b>MTTA</b> mean time to acknowledge, <b>MTTR</b> mean time to resolve). Each KPI needs a definition, target, measurement, frequency and owner.</p>`
    },
    {
      title: "IaaS, PaaS, SaaS",
      source: "Course, slides 8 to 16; solved exam, Part 1 Q2",
      html: `
<p>The three models differ in <b>who manages which layer</b> of the stack. The first video steps through them.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Model</th><th>You get</th><th>You manage</th></tr></thead><tbody>
<tr><td><b>IaaS</b></td><td>A rented virtual machine, full control, deploy anything</td><td>OS, middleware, runtime, applications, <b>data</b></td></tr>
<tr><td><b>PaaS</b></td><td>A managed platform: push your code, it runs it</td><td>Applications and <b>data</b> only</td></tr>
<tr><td><b>SaaS</b></td><td>Ready software over the web, no updates to run</td><td>Your <b>data</b>, accounts and access settings</td></tr>
</tbody></table></div>
<p>Examples: IaaS = AWS EC2 <small>(Elastic Compute Cloud: the virtual machines of Amazon)</small>; PaaS = Heroku, AWS Elastic Beanstalk, Azure; SaaS = Gmail, Dropbox. Who runs each layer:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Layer</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr></thead><tbody>
<tr><td>Applications, Data</td><td>You</td><td>You</td><td>Provider (data shared)</td></tr>
<tr><td>Runtime, Middleware, OS</td><td>You</td><td>Provider</td><td>Provider</td></tr>
<tr><td>Virtualization, Servers, Storage, Network</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
</tbody></table></div>
<p>Up the ladder IaaS → PaaS → SaaS, the <b>provider manages more</b> and you administer less. <b>Security stays a shared responsibility</b>, especially for identities, access and data.</p>`
    },
    {
      title: "Public, private and hybrid cloud",
      source: "Course, slides 17 to 21",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>Public</b></td><td>The operator's shared infrastructure, used over the network (AWS, Google Cloud)</td></tr>
<tr><td><b>Private</b></td><td>The same cloud techniques used <b>internally</b>: resources treated as one shared pool, VMs <small>(Virtual Machine: a computer made of software, inside a real one)</small> on demand, for a company that wants cloud flexibility but keeps control of its data. Managed by suites like <b>OpenStack</b>; internal PaaS like OpenShift</td></tr>
<tr><td><b>Hybrid</b></td><td>Using <b>local resources and one or more public clouds together</b>, for example bursting into the public cloud when needed</td></tr>
</tbody></table></div>
<h4>Choosing after a risk analysis (exam)</h4>
<p>The risk analysis comes <b>before</b> the choice of the provider. List the <b>assets</b>, the <b>threats</b> and the <b>vulnerabilities</b>; estimate how likely an incident is, and its impact; then look at the <b>residual risk</b>, what is left after the protections. Four points matter:</p>
<ul>
<li><b>Confidentiality</b>: sensitive data, encryption, place of the data, access.</li>
<li><b>Availability</b>: breakdowns, backups, redundancy, recovery plans, SLA.</li>
<li><b>Compliance</b>: the law, the place of the data, how long it is kept.</li>
<li><b>Dependency on the provider</b>: can we take our data back and leave (reversibility, portability, vendor lock-in)?</li>
</ul>
<p>The result decides: public, private or hybrid, the region, the provider, the architecture and the level of control.</p>
<p>The standard for the management of these risks is <b>ISO 27005</b> <small>(ISO, International Organization for Standardization, writes standards for the whole world)</small>.</p>`
    },
    {
      title: "Elasticity and scalability",
      source: "Solved exam, Part 1 Q5",
      html: `
<p><b>Elasticity</b> is the ability to <b>automatically add or remove resources</b> as the workload changes. Two axes:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Direction</th><th>Horizontal (scale out/in)</th><th>Vertical (scale up/down)</th></tr></thead><tbody>
<tr><td>More</td><td><b>Scale-out</b>: add instances</td><td><b>Scale-up</b>: bigger instance (more CPU/RAM)</td></tr>
<tr><td>Less</td><td><b>Scale-in</b>: remove instances</td><td><b>Scale-down</b>: smaller instance</td></tr>
</tbody></table></div>
<p><b>Benefits</b>: adapts to demand, improves utilisation, controls cost, absorbs peaks. The second video shows auto-scaling with load. <b>Limits</b>: starting a new instance <b>takes time</b>; poor configuration causes scaling <b>oscillation</b>, high cost, or a bottleneck elsewhere (database, network). So elasticity must be driven by <b>metrics and thresholds</b>, with minimum and maximum limits, and usually a <b>load balancer</b> in front of the instances.</p>`
    },
    {
      title: "The data centre",
      source: "Course, slides 22 to 28; solved exam, Part 2 Q5",
      html: `
<p>The exam asks for a technical definition: a <b>data centre</b> is a physical facility made to host and run computer systems, networks and data, with the power, the cooling, the security and the connections that they need. Its parts:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>What it contains</th></tr></thead><tbody>
<tr><td><b>IT</b> <small>(Information Technology)</small></td><td>Servers, storage, hypervisors, platforms</td></tr>
<tr><td><b>Network</b></td><td>Switches, routers, firewalls, load balancers, links to the operators; often a leaf-and-spine topology</td></tr>
<tr><td><b>Power</b></td><td>Double supplies, batteries (UPS<small>, Uninterruptible Power Supply</small>), generators</td></tr>
<tr><td><b>Cooling</b></td><td>Precise air conditioning, control of temperature and humidity</td></tr>
<tr><td><b>Security</b></td><td>Physical access, cameras, fire detection, logical protection</td></tr>
<tr><td><b>Operations</b></td><td>Monitoring, incidents, backups, recovery plans, maintenance</td></tr>
</tbody></table></div>
<p>It is the physical home of the cloud. Google or Amazon run thousands of machines; a company's private DC <small>(data centre)</small> may be a few racks, and small does not mean weak: a typical data centre that Nutanix manages for a client has 6 servers, each with 300 GB of RAM and many processors.</p>
<ul>
<li>Servers sit in <b>racks</b>; a high-speed <b>Top-of-Rack (ToR) switch</b> serves 40–80 servers, each hosting dozens of VMs.</li>
<li><b>How many VMs per server?</b> With P processors × C cores × 2 (hyper-threading) simultaneous processes, you get P×C×2 VMs. A rack of 40 quad-processor quad-core servers ≈ 40×4×4×2 = <b>1280 VMs</b>, a heavy network demand.</li>
<li>The interconnect must give <b>the same throughput between any two servers</b>. A tree fails (hops depend on position); the answer is a <b>Clos / leaf-and-spine</b> fabric with many equal-length paths (used by Google).</li>
</ul>
<p>Design challenges: 24/7 availability, security, performance, scalability, energy efficiency (<b>PUE</b><small>, Power Usage Effectiveness: the total energy divided by the energy of the servers</small>), and the Tier I–IV reliability levels, with redundant power (<b>UPS</b>) and cooling.</p>`
    },
    {
      title: "Securing the exchanges with a provider",
      source: "Solved exam, Part 1 Q6",
      html: `
<p>The exam asks how to protect the data that you exchange with your provider, with the right cryptography and certificates.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Where</th><th>What to do</th></tr></thead><tbody>
<tr><td><b>In transit (on the network)</b></td><td><b>TLS 1.2 at least, TLS 1.3 if possible</b> <small>(Transport Layer Security: the encryption of HTTPS)</small>, and check the certificate of the server. Between two sensitive systems, use <b>mutual TLS (mTLS)</b>: both sides show a certificate</td></tr>
<tr><td><b>At rest (stored)</b></td><td>Encrypt with a strong <b>symmetric</b> algorithm such as <b>AES-256</b> <small>(Advanced Encryption Standard, with a key of 256 bits)</small></td></tr>
<tr><td><b>Keys</b></td><td>Keep them in a <b>KMS</b> <small>(Key Management Service)</small> or an <b>HSM</b> <small>(Hardware Security Module: a special box that never shows the keys)</small>, limit who can use them, change them regularly, and never store them next to the encrypted data. <b>Asymmetric</b> cryptography serves to exchange or protect the keys, and to sign</td></tr>
<tr><td><b>Certificates</b></td><td>A <b>certificate authority (CA)</b> issues an <b>X.509</b> certificate, which links an identity to a public key. The client checks the chain of trust, the dates and the revocation</td></tr>
<tr><td><b>Integrity and proof</b></td><td>A <b>digital signature</b> proves the origin and the integrity; a <b>hash</b> shows a modification</td></tr>
</tbody></table></div>
<p>Add the usual rules: least privilege, access logs, backups, and responsibilities written in the contract.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The cloud</h3><table><tbody>
<tr><td>Idea</td><td>use hardware you don't manage; pay per use</td></tr>
<tr><td>How</td><td>operator multiplexes clients with a hypervisor</td></tr>
<tr><td>Value</td><td>Utility (what) + Warranty (how well)</td></tr>
<tr><td>SLA</td><td>commitments; SLI measured, SLO target</td></tr>
<tr><td>KPIs</td><td>availability, latency, MTTA/MTTR</td></tr></tbody></table></div>
<div><h3>Three models</h3><table><tbody>
<tr><td>IaaS</td><td>rent a VM; you manage OS + apps + data</td></tr>
<tr><td>PaaS</td><td>push code; you manage apps + data</td></tr>
<tr><td>SaaS</td><td>use software; you manage your data/accounts</td></tr>
<tr><td>Up the ladder</td><td>provider manages more; security stays shared</td></tr></tbody></table></div>
<div><h3>Deployment and scaling</h3><ul>
<li>Public (shared operator), private (internal pool, OpenStack), hybrid (local + public).</li>
<li>Choose by risk: confidentiality, availability, compliance, lock-in.</li>
<li>Elasticity: scale-out/in (instances), scale-up/down (instance size).</li>
<li>Driven by metrics + thresholds; a load balancer in front.</li></ul></div>
<div><h3>Data centre</h3><ul>
<li>Racks + ToR switch; dozens of VMs per server.</li>
<li>VMs per server ≈ P × C × 2 (hyper-threading).</li>
<li>Leaf-and-spine (Clos) fabric: equal throughput between any pair.</li>
<li>Power (UPS), cooling, Tier I–IV, PUE.</li></ul></div>
<div><h3>Secure exchanges</h3><table><tbody>
<tr><td>In transit</td><td>TLS 1.2 or 1.3; mTLS between systems</td></tr>
<tr><td>At rest</td><td>AES-256; keys in a KMS or HSM</td></tr>
<tr><td>Certificate</td><td>X.509 from a CA: identity + public key</td></tr>
<tr><td>Signature / hash</td><td>origin and integrity / modification</td></tr></tbody></table></div>`,

  quiz: [
    { q: "What does using the public cloud mean?", points: 1,
      options: ["Buying your own servers, and paying the operator to install them in your building", "Using a service on hardware that the operator manages, and paying for what you consume", "Installing software on each computer, and working without a connection to the Internet", "Sharing your own servers with other companies, and receiving money for the storage"], answer: [1],
      why: "The operator owns and runs the physical servers and shares them between customers via virtual machines; you pay per use." },
    { q: "What do 'utility' and 'warranty' mean for a cloud service?", points: 1,
      options: ["Utility: how much the service costs. Warranty: how the money is paid back", "Utility: what the service lets you do. Warranty: how well it is delivered", "Utility: the hardware of the service. Warranty: the software of the service", "Utility: what the client must install. Warranty: how long the client must stay"], answer: [1],
      why: "Service value ≈ Utility + Warranty: utility is the capability, warranty is the quality of delivery, set out in the SLA." },
    { q: "What is an SLA?", points: 1,
      options: ["A Security Level Assessment: the audit of the provider's data centre", "A Service Level Agreement: the provider's commitments on service levels", "A Shared Local Account: the login that all the employees use", "A Service Launch Announcement: the date when the service opens"], answer: [1],
      why: "The SLA states the agreed service levels, for example the availability. The customer measures the service and compares it with the SLA." },
    { q: "In IaaS, what does the customer manage?", points: 1,
      options: ["Servers, storage, network and virtualization", "OS, middleware, runtime, applications and data", "Only the data, the accounts and the access settings", "Only the applications and the data, not the OS"], answer: [1],
      why: "IaaS gives a virtual machine: the provider runs the infrastructure, the customer runs everything from the OS upward." },
    { q: "In SaaS, what does the customer still manage?", points: 1,
      options: ["The operating system, the runtime and the application", "Essentially their own data, accounts and access settings", "The hypervisor, the storage and the virtual network", "The servers, the electricity and the cooling system"], answer: [1],
      why: "SaaS delivers ready software; the provider manages the stack and the app, the customer governs its data and access." },
    { q: "You exchange data with a cloud provider. What does an X.509 certificate do?", points: 1,
      options: ["It encrypts the files on the disk, and the hypervisor keeps the key", "It links an identity to a public key, and a certificate authority guarantees it", "It fixes the level of service, and the provider pays if it is not reached", "It stores the encryption keys, and an administrator can change them"], answer: [1],
      why: "A certificate authority issues it. The client checks the chain of trust, the dates and the revocation before it trusts the server. Files at rest are encrypted with AES, and the keys stay in a KMS or an HSM." },
    { q: "What is a hybrid cloud?", points: 1,
      options: ["Using two public clouds of two different providers together", "Using local (on-premises) resources and one or more public clouds together", "Using a private cloud that is reserved for one single company", "Using a public cloud that several companies of one sector share"], answer: [1],
      why: "Hybrid combines the company's own resources with public cloud, for example bursting to the public cloud when needed." },
    { q: "What is cloud elasticity?", points: 1,
      options: ["Always keeping the same resources, even when nobody uses them", "Automatically adding or removing resources as the workload changes", "Copying the data every night to a second place far away", "Moving the application from one provider to another in one day"], answer: [1],
      why: "Elasticity scales resources up/down and out/in automatically to match demand, controlling cost and absorbing peaks." },
    { q: "Under the shared responsibility model, which statements about IaaS are true?", points: 2,
      options: ["The provider manages virtualization, servers, storage and network", "The customer manages the OS, runtime, applications and data", "Security of identities, access and data remains shared", "The provider manages the customer's application code"], answer: [0, 1, 2],
      why: "In IaaS the provider runs the infrastructure and the customer runs the OS and above; security of data and identities is always shared. The provider does not manage your app code in IaaS." },
    { q: "What is the difference between scaling out and scaling up?", points: 2,
      options: ["Scale-out: one instance with more resources. Scale-up: more instances", "Scale-out: more instances. Scale-up: one instance with more resources", "Scale-out: more storage. Scale-up: more bandwidth between the instances", "Scale-out: fewer instances at night. Scale-up: fewer resources at night"], answer: [1],
      why: "Horizontal scaling (out/in) changes the number of instances; vertical scaling (up/down) changes the size of a single instance." },
    { q: "Which statements about elasticity are true?", points: 2,
      options: ["It adapts to demand and helps control cost", "It can absorb workload peaks", "Starting a new instance takes time, and poor configuration can cause oscillation", "It makes new instances available instantly with no limits needed"], answer: [0, 1, 2],
      why: "Elasticity adapts to demand and absorbs peaks, but instance startup is not instant and bad rules cause oscillation; it needs metrics, thresholds and min/max limits." },
    { q: "A company wants to use email without administering any mail server. Which model fits?", points: 2,
      options: ["IaaS", "PaaS", "SaaS", "Private cloud only"], answer: [2],
      why: "SaaS delivers ready-to-use software (like Gmail) over the web, with no server or updates to manage." },
    { q: "Which of these is a set of cloud KPIs a customer should monitor?", points: 2,
      options: ["Number of employees of the provider, size of the offices, year of creation", "Availability compared with the SLA, latency, incident times (MTTA/MTTR)", "Number of lines of code, programming language, name of the developers", "Brand of the hypervisor, model of the servers, colour of the cables", "Price of the contract, date of the last invoice, name of the salesperson"], answer: [1],
      why: "Availability, latency and incident response (mean time to acknowledge / resolve) are the KPIs tracked against the SLA; the others are not performance indicators." },
    { q: "How does a private cloud differ from a public cloud?", points: 2,
      options: ["It uses no virtualization, so that each application has its own server", "It uses cloud techniques inside the company, which keeps control of its data", "It is sold to several companies, which share the price of the hardware", "It is a public cloud with a password, so that only the clients can enter"], answer: [1],
      why: "A private cloud reuses public-cloud techniques for internal use, treating resources as one shared pool while the company keeps control of its data (e.g. with OpenStack)." }
  ]
});
