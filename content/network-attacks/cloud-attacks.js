RS.chapter("network-attacks", "cloud-attacks", {
  lead: "Who is responsible for cloud security, and why one leaked key or one careless feature can expose everything. You watch a ticket website hand over the keys to its own virtual machine.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "The shared responsibility model",
      source: "Chapter 3, slide 58",
      html: `
<p>Cloud computing gives elastic, on-demand resources, but it splits security between two parties. Who secures what is set by the <b>shared responsibility model</b>:</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Secured by</th></tr></thead><tbody>
<tr><td>The underlying <b>infrastructure</b> (hardware, hypervisor, data centres)</td><td>The <b>provider</b></td></tr>
<tr><td><b>Configurations, identities, workloads</b>, data</td><td>The <b>customer</b></td></tr>
</tbody></table></div>
<p>The crucial exam point: <b>most cloud breaches are customer-side failures</b>, not provider failures. The provider's hardware is rarely the way in. A public storage bucket, an over-powerful key, a careless feature, these are the customer's responsibility, and they are where attacks land.</p>
<p>Our fictional target is the ticket site <b>tickets.club.example</b>, running on one virtual machine of a cloud provider. Everything here is a simulation.</p>`
    },
    {
      title: "Why cloud risk is different",
      source: "Chapter 3, slide 59",
      html: `
<p>Traditional systems are boxes you can point at. A cloud is <b>run through APIs</b> <small>(Application Programming Interfaces: functions that programs can call)</small>: resources are created, changed and destroyed by programmatic calls. Three consequences follow.</p>
<ul>
<li><b>Credentials are everything.</b> Compromise a key or a token, and you can manipulate cloud assets <b>immediately and at large scale</b>, there is no server to break into afterwards.</li>
<li><b>Speed.</b> An attacker with API access automates destruction far faster than in a traditional data centre.</li>
<li><b>Multi-tenancy.</b> Many customers share physical hardware, isolated by hypervisors and container runtimes. A flaw in that isolation can mean cross-tenant attacks.</li>
</ul>
<p>So in the cloud the fight is mostly over <b>identities and configuration</b>, not over breaking an operating system. A stolen credential <i>is</i> the breach.</p>`
    },
    {
      title: "Misconfiguration and exposure",
      source: "Chapter 3, slide 60",
      html: `
<p>The single most common cause of cloud breaches is a <b>misconfigured resource</b> left open to the Internet:</p>
<ul>
<li><b>Public storage buckets</b> holding private data.</li>
<li>Virtual machines, databases or container registries exposed by mistake.</li>
<li><b>Default security-group rules</b> that allow unrestricted inbound traffic on sensitive ports.</li>
</ul>
<p>In many documented breaches, attackers did not exploit anything clever: they <b>simply scanned for publicly accessible resources</b> (with Shodan, Censys, or the provider's own addressing) and found them open. The lesson from the lecture: cloud complexity often exceeds the administrator's oversight. The resources were not hacked; they were advertised.</p>
<p>This connects to the reconnaissance chapter: an exposed bucket is found the same way an exposed camera is.</p>`
    },
    {
      title: "Identity is the new perimeter",
      source: "Chapter 3, slide 61; and the Foundations chapter",
      html: `
<p><b>Identity and Access Management (IAM)</b> is the backbone of cloud security: it decides which identity may do what. Its flexibility is also its danger. Common failures:</p>
<ul>
<li><b>Excessive privileges</b>: roles and keys that can do far more than their job needs.</li>
<li><b>Unused administrative accounts</b> left active.</li>
<li><b>Long-lived access keys</b> embedded in code repositories, the leaked-key story from the Foundations chapter.</li>
</ul>
<p>Attackers obtain these credentials through phishing, a compromised endpoint, <b>SSRF</b> (next part<small>; Server-Side Request Forgery: the server visits an address chosen by the attacker</small>), or public-repository leaks. Once they have one, they look to <b>escalate</b>: a poorly written IAM policy may let a low-privilege identity <b>assume a more powerful role</b> or chain permissions up to administrator. The second video shows how one small key becomes the whole account.</p>`
    },
    {
      title: "The scenario: SSRF to the metadata service",
      source: "Chapter 3, slides 61 and 62; TD4 question 10",
      html: `
<p>Every cloud virtual machine can read its own settings from a <b>metadata service</b> at a fixed local address, <code>169.254.169.254</code>. Crucially, this includes the <b>temporary keys of the machine's role</b>. The service answers any request from the machine, with no password, because it assumes a local request is trusted.</p>
<p>The ticket site has a helpful feature: upload your profile picture <b>from a URL</b>. The server fetches whatever address you give:</p>
<pre><code>POST /api/photo-from-url     body: { "url": "..." }
// the server does: fetch(url), then saves the result as your avatar</code></pre>
<p>The attacker does not give a picture. They give the metadata address:</p>
<pre><code>http://169.254.169.254/latest/meta-data/iam/security-credentials/</code></pre>
<p>The <b>server</b>, on the VM <small>(Virtual Machine: a computer made of software, inside a real one)</small>, fetches it, and saves the answer, the role name, as the attacker's avatar. The attacker reads it at <code>/avatars/4410.jpg</code>. A second request, with the role name appended, returns the <b>keys</b>. This is <b>Server-Side Request Forgery (SSRF)</b>: making the server send a request it should not. The first video walks through it.</p>
<div class="extra"><p><b>Why the log misses it:</b> the two addresses are in the <b>body</b> of the POST request, and the WAF <small>(Web Application Firewall: a filter that reads the web requests before the server)</small> log keeps only the request line (<code>POST /api/photo-from-url</code>), not the body.</p></div>`
    },
    {
      title: "What the stolen keys give, and how to stop SSRF",
      source: "TD4 question 10",
      html: `
<p>With the machine's role keys, the attacker <b>calls the cloud provider directly</b>, with the rights of the virtual machine, <b>bypassing the website entirely</b>. They can read the storage that holds every ticket and invoice, copy whole disks, or more, none of which the website ever offered. The feature was a photo uploader; the role was the keys to the kingdom.</p>
<h4>The fix: IMDSv2</h4>
<p>The provider offers a second version of the metadata service <small>(IMDSv2: Instance Metadata Service, version 2)</small>. To read it, a client must <b>first get a token with a PUT request that carries a special header</b>, then send that token with the GET. An SSRF through a simple URL fetch controls only a <b>GET</b>, so it cannot perform the PUT to obtain the token. The attack fails.</p>
<h4>And defending the feature itself</h4>
<ul>
<li><b>Do not fetch arbitrary URLs</b> on behalf of users. If you must, use an <b>allowlist</b> of permitted hosts.</li>
<li><b>Block the link-local range</b> (169.254.0.0/16) and internal addresses.</li>
<li>Remember an attacker can disguise the address (<code>http://169.254.169.254</code> can be written as one decimal number), so block by resolved address, not by string.</li>
<li>Give the VM's role <b>least privilege</b>, so even stolen keys do little.</li>
</ul>`
    },
    {
      title: "Workloads and containers",
      source: "Chapter 3, slide 62",
      html: `
<p>The machines inside the cloud, virtual machines and containers, have the ordinary weaknesses too: <b>unpatched operating systems</b>, outdated libraries, insecure application code.</p>
<p>Containers add their own risks:</p>
<ul>
<li><b>Image tampering</b> and <b>supply-chain attacks</b>: a poisoned base image runs everywhere it is deployed.</li>
<li><b>Lateral movement</b> inside the orchestration platform (such as Kubernetes).</li>
</ul>
<p>The danger is the <b>pivot</b>: a single compromised workload is an entry point to the whole cloud environment, <b>especially when the role or the metadata service is reachable from inside it</b>, exactly the path the first video takes. A web bug on one VM becomes a cloud-wide compromise through the credentials that VM holds.</p>`
    },
    {
      title: "API abuse and automation",
      source: "Chapter 3, slide 63",
      html: `
<p>Because nearly every cloud operation is an API call, the APIs are themselves a target. Weaknesses:</p>
<ul>
<li><b>Weak authentication</b> on an endpoint.</li>
<li><b>Missing rate limits.</b></li>
<li><b>Flawed logic</b> that allows an unauthorised operation.</li>
</ul>
<p>Once inside, an attacker <b>automates destructive actions at machine speed</b>: deleting snapshots and backups, launching expensive resource-heavy workloads (for example to mine cryptocurrency on the victim's bill), or exfiltrating data, all far faster than any human operator could react. The second video ends here: one key, used through the API, does damage in seconds that would take a person hours.</p>`
    },
    {
      title: "Governance, monitoring and defence",
      source: "Chapter 3, slide 64; TD1 exercise 4 (Foundations)",
      html: `
<p>Cloud defence is not a wall around a perimeter; it is <b>continuous, policy-driven governance</b>. The pieces:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Measure</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>Least-privilege IAM</b></td><td>A stolen key or role can do little; no assumable admin</td></tr>
<tr><td><b>Short-lived credentials</b></td><td>Replace long-lived keys, so a leaked one soon expires</td></tr>
<tr><td><b>Continuous config auditing</b></td><td>Finds public buckets and open security groups before attackers do</td></tr>
<tr><td><b>Audit logs</b> (CloudTrail, CloudWatch, Azure Monitor, GCP Audit<small>; GCP is Google Cloud Platform</small>)</td><td>Record every API call; feed a central SIEM <small>(Security Information and Event Management: one place that collects all the logs and looks for attacks)</small></td></tr>
<tr><td><b>Segmentation (VPCs), encryption</b> <small>(Virtual Private Cloud: a private network inside the cloud)</small></td><td>Limit blast radius, protect data at rest</td></tr>
</tbody></table></div>
<p>One warning carries over from the Foundations chapter: <b>recording is not detecting</b>. In the leaked-key case, logging was on and the key was rotated, yet nobody read the logs during the twenty minutes of the breach, and the old key was never revoked. Logs must feed <b>alerts that fire</b>, and least privilege must make a single credential worth little in the first place.</p>
<p>The theme of the chapter: in the cloud you do not defend a building, you defend <b>identities and configuration</b>. The provider guards the floor; everything above it is yours.</p>`
    },
    {
      title: "How the pieces connect",
      source: "This module",
      html: `
<p>Cloud attacks reuse everything earlier in the module, aimed at a new kind of target:</p>
<ul>
<li><b>Reconnaissance</b> finds the exposed bucket or VM (Shodan, the same as any exposed device).</li>
<li>A <b>web-application flaw</b> (SSRF, from the web chapter's family) steals the credentials.</li>
<li>The <b>leaked key</b> and the <b>goals</b> (least privilege, accountability) come straight from the Foundations chapter.</li>
<li>The lesson of <b>IoT/OT</b> <small>(connected objects and industrial machines)</small> returns: a device or a workload that holds powerful credentials is only as safe as those credentials.</li>
</ul>
<p>When a cloud question looks new, ask the old questions: what identity is acting, what may it do, and what did a careless configuration expose? The attack is usually a familiar one, reaching a programmable target.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The cloud shift</h3><table><tbody>
<tr><td>Responsibility</td><td>provider: infrastructure; you: config, identity</td></tr>
<tr><td>Most breaches</td><td>customer-side misconfiguration</td></tr>
<tr><td>API-driven</td><td>a stolen credential is the breach</td></tr>
<tr><td>Exposure</td><td>public buckets, open security groups</td></tr>
<tr><td>Found by</td><td>scanning (Shodan), not clever exploits</td></tr></tbody></table></div>
<div><h3>The attacks</h3><table><tbody>
<tr><td>SSRF</td><td>server fetches 169.254.169.254 → role keys</td></tr>
<tr><td>Stolen keys</td><td>call the cloud directly, bypass the app</td></tr>
<tr><td>IAM escalation</td><td>assume an over-permissive role → admin</td></tr>
<tr><td>Containers</td><td>image tampering, supply chain, pivot</td></tr>
<tr><td>API abuse</td><td>mass delete / exfiltrate at machine speed</td></tr></tbody></table></div>
<div><h3>Key points</h3><ul>
<li>IMDSv2: a token via PUT first, so a GET-only SSRF fails.</li>
<li>Stolen VM role keys give the machine's rights, not the website's.</li>
<li>Everything programmatic → one credential can do large-scale damage.</li>
<li>Recording is not detecting: alerts must fire (Foundations).</li></ul></div>
<div><h3>Defence</h3><ul>
<li>Least-privilege IAM; no assumable admin.</li>
<li>Short-lived credentials, not long-lived keys.</li>
<li>Continuous config auditing; block link-local in URL fetches.</li>
<li>CloudTrail → SIEM with alerts; VPC segmentation; encryption.</li></ul></div>`,

  quiz: [
    { q: "In the shared responsibility model, what does the cloud provider secure?", points: 1,
      options: ["The data, the identities and the settings of the customer", "The underlying infrastructure (hardware, hypervisor, data centres)", "The code of the applications that the customer installs", "The passwords and the devices of the customer's users"], answer: [1],
      why: "The provider secures the infrastructure; the customer secures configurations, identities, workloads and data. Most breaches are customer-side." },
    { q: "Where do most cloud breaches originate?", points: 1,
      options: ["Faults in the provider's hardware", "Customer-side misconfiguration and failures", "Old versions of the TLS protocol", "Mistakes of the provider's own staff"], answer: [1],
      why: "The provider's infrastructure is rarely the way in. Public buckets, over-powerful keys and careless features are the customer's responsibility." },
    { q: "Why is a stolen cloud credential so dangerous?", points: 1,
      options: ["Cloud passwords are short, so the other accounts can be guessed quickly", "Everything is controlled by an API, so one key can change many assets at once", "The key switches off the firewall of the provider for all the customers", "A key cannot be cancelled, so the customer has to close the account"], answer: [1],
      why: "Cloud resources are created and destroyed through APIs, so a credential is direct control, with no server left to break into." },
    { q: "What does an SSRF attack against the cloud metadata service steal?", points: 1,
      options: ["The personal password of the administrator", "The virtual machine's role credentials (keys)", "The certificate that the web site shows", "The list of the tables of the database"], answer: [1],
      why: "The metadata service at 169.254.169.254 returns the VM's temporary role keys to any local request; SSRF makes the server fetch them." },
    { q: "Which is a commonly misconfigured, exposed cloud resource?", points: 1,
      options: ["A public storage bucket holding private data", "An encrypted backup in a second region", "A virtual machine with the last patches", "A role that only has the rights it needs"], answer: [0],
      why: "Public buckets, exposed databases and default security-group rules are classic misconfigurations attackers simply scan for." },
    { q: "What does IMDSv2 (the token-based metadata service) require?", points: 1,
      options: ["A password that is changed every ninety days", "A token obtained first with a PUT request carrying a special header", "A VPN between the machine and the provider", "A second person who accepts each request"], answer: [1],
      why: "Because a URL-fetch SSRF controls only a GET, it cannot perform the PUT to get the token, so the metadata request fails." },
    { q: "What is IAM in cloud security?", points: 1,
      options: ["Internet Access Monitor, which records who visits which page", "Identity and Access Management, which decides which identity may do what", "Internal Address Map, which gives an address to each machine", "Image and Application Manager, which installs the containers"], answer: [1],
      why: "IAM is the backbone of cloud security; its misconfigurations (excess privileges, assumable roles) are a main path to compromise." },
    { q: "Which service records cloud API activity for later analysis?", points: 1,
      options: ["CloudTrail, and similar audit logs", "The metadata service of the machine", "The load balancer of the web site", "The storage bucket of the backups"], answer: [0],
      why: "Audit logs such as CloudTrail, CloudWatch, Azure Monitor and GCP Audit record API calls and feed a central SIEM." },
    { q: "A feature lets users set their avatar from any URL; the server fetches it, and the app runs on a cloud VM. Which statements are true?", points: 2,
      options: ["The attacker can point it at 169.254.169.254 to read the VM's role keys", "The metadata service answers because it trusts a request coming from the machine", "With the keys, the attacker can call the cloud provider directly, bypassing the website", "The feature is safe because it only handles images"], answer: [0, 1, 2],
      why: "Server-side fetch of the metadata address returns the role keys (the service trusts local requests), and those keys give the machine's cloud rights directly. Handling 'images' does not make the fetch safe." },
    { q: "With the stolen VM role keys, what can the attacker do that the website never allowed?", points: 2,
      options: ["Change the page of their own profile, but nothing that belongs to other users", "Call the provider directly with the rights of the machine: read storage, copy disks", "Read the pages that are already public, but faster than with a browser", "Enter the web site as the administrator, because the password is the same"], answer: [1],
      why: "The keys act as the virtual machine, not as a website user, so the attacker reaches cloud resources the application never exposed." },
    { q: "Why does IMDSv2 stop the SSRF when IMDSv1 did not?", points: 2,
      options: ["It encrypts the keys, so the attacker receives a text that nobody can read", "It requires a PUT with a token header first, which a GET-only SSRF cannot send", "It closes the metadata service, so the machine must keep its keys in a file", "It asks for the password of the administrator, which the site does not know"], answer: [1],
      why: "The extra PUT-for-a-token step is outside what a simple URL-fetch SSRF controls, so the attack cannot complete." },
    { q: "A leaked key has only read-only rights. How can it still lead to full control?", points: 2,
      options: ["By brute force: a read-only key can try all the passwords of the root account", "By privilege escalation: a policy that is too wide lets the key take a stronger role", "By waiting: a read-only key becomes an administrator key after some days", "By flooding: a read-only key can stop the service that checks the rights"], answer: [1],
      why: "If a low-privilege identity may assume an over-permissive role, it chains up to administrator, a common IAM misconfiguration." },
    { q: "Which measures harden a cloud account?", points: 2,
      options: ["Least-privilege IAM, with no key able to assume an admin role", "Short-lived credentials instead of long-lived access keys", "Continuous configuration auditing and audit-log alerts that actually fire", "Long-lived access keys, kept in a private code repository"], answer: [0, 1, 2],
      why: "Least privilege, short-lived credentials and monitored configuration limit what a stolen credential can do. A key in a repository, even a private one, is copied to every developer and stays valid." },
    { q: "Many cloud breaches happen because \"attackers merely scanned for publicly accessible resources.\" What does this show?", points: 2,
      options: ["Attackers use very advanced tools, so a small company can do nothing against them", "The cloud is hard to watch, so wrong settings cause many breaches, not clever attacks", "The hardware of the provider was faulty, so the customer has no responsibility", "Scanning is forbidden by law, so it cannot be the start of a real breach"], answer: [1],
      why: "The resources were exposed by configuration, not hacked. Finding them took only a scan, which is why configuration auditing matters so much." }
  ]
});
