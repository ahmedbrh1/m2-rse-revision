RS.chapter("network-attacks", "foundations", {
  lead: "The ideas the whole module rests on: the goals security tries to reach, the four ways an attacker breaks a conversation, and the seven steps of an attack. The surprise is that the goals pull against each other.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "The goals of security",
      source: "Chapter 1, slides 2 to 4",
      html: `
<p>Cybersecurity protects systems, networks and data from digital threats, with people, processes and technology. Everything it does serves a short list of <b>goals</b>. Name the goal first, and the attack and the defence follow.</p>
<p>The core three are the <b>CIA triad</b> <small>(Confidentiality, Integrity, Availability)</small>:</p>
<ul>
<li><b>Confidentiality</b>: only authorised people can read the information.</li>
<li><b>Integrity</b>: the information stays accurate, and any change is detectable.</li>
<li><b>Availability</b>: authorised people can use the information when they need it.</li>
</ul>
<p>Three more extend the list:</p>
<ul>
<li><b>Authentication</b>: proving who someone is.</li>
<li><b>Non-repudiation</b>: a party cannot later deny an action it did.</li>
<li><b>Accountability</b>: each action is tied to one identified person.</li>
</ul>
<p>Every example on this page comes back to one of these six.</p>
<p><b>Why it matters.</b> The lecture starts with one number: cybercrime was expected to cost <b>10.5 trillion dollars a year</b> by 2025 (CompTIA). It hits the financial sector (fraud, theft), health care (data of patients) and governments (espionage, attacks on infrastructure).</p>`
    },
    {
      title: "Confidentiality, integrity, availability",
      source: "Chapter 1, slides 5 to 7",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Goal</th><th>Methods</th><th>Threats</th></tr></thead><tbody>
<tr><td><b>Confidentiality</b></td><td>Encryption, access control, authentication</td><td>Eavesdropping, phishing, insider leaks</td></tr>
<tr><td><b>Integrity</b></td><td>Checksums, hashing, digital signatures, access control</td><td>Malware, unauthorised changes, transmission errors</td></tr>
<tr><td><b>Availability</b></td><td>Redundancy, backups, fault tolerance, disaster recovery</td><td>DoS <small>(Denial of Service: an attack that makes a service slow or unreachable)</small>, ransomware, hardware failure, disasters</td></tr>
</tbody></table></div>
<p>Keep <b>hashing</b> and <b>encryption</b> apart. Encryption hides content, for confidentiality. Hashing makes a fingerprint that changes if the data changes, for integrity; it hides nothing. A <b>digital signature</b> does both jobs at once: it proves who wrote a message (authentication) and that it was not changed (integrity).</p>`
    },
    {
      title: "Authentication: proving who you are",
      source: "Chapter 1, slide 8",
      html: `
<p>Authentication is the first line of defence: without it, an attacker could read confidential data or change critical data at will. It rests on three kinds of proof, called <b>factors</b>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Factor</th><th>Examples</th></tr></thead><tbody>
<tr><td><b>Something you know</b></td><td>Password, PIN, security question</td></tr>
<tr><td><b>Something you have</b></td><td>Smart card, security token, phone</td></tr>
<tr><td><b>Something you are</b></td><td>Fingerprint, iris, face (biometrics)</td></tr>
</tbody></table></div>
<p><b>Multi-factor authentication</b> (MFA) combines two or more <i>different</i> kinds. Two passwords are not MFA; a password plus a code on your phone is. Threats: password guessing and brute force, phishing, credential theft by malware, and biometric spoofing (a fake fingerprint or a photo).</p>`
    },
    {
      title: "Access control: four models",
      source: "Chapter 1, slide 9; TD1 exercise 3",
      html: `
<p>Authentication proves who you are. <b>Access control</b> then decides what you may do, so that even a real user cannot exceed their rights. Four models decide differently, and the exam asks you to pick the right one for a rule.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Model</th><th>Who decides</th><th>Fits a rule like</th></tr></thead><tbody>
<tr><td><b>DAC</b> (discretionary<small>: Discretionary Access Control</small>)</td><td>The owner of the resource</td><td>“I share my file with whom I choose, and can pass that on”</td></tr>
<tr><td><b>MAC</b> (mandatory<small>: Mandatory Access Control</small>)</td><td>A central policy, with labels; users cannot change it</td><td>“An embargo nobody, not even the owner, may lift”</td></tr>
<tr><td><b>RBAC</b> (role-based<small>: Role-Based Access Control</small>)</td><td>Permissions attach to a role</td><td>“The Payroll Clerk role may read salaries”</td></tr>
<tr><td><b>ABAC</b> (attribute-based<small>: Attribute-Based Access Control</small>)</td><td>Attributes of user, resource, action and context</td><td>“Only the supervisor <i>recorded on this draft</i> may read it”</td></tr>
</tbody></table></div>
<p>The trap: a rule about a <b>relationship</b> between a person and one specific file needs ABAC. RBAC gives a permission over a whole class of files, so it can say “supervisors may read drafts”, but not “<i>this</i> supervisor may read <i>this</i> draft”.</p>
<h4>Combining models: “no” wins</h4>
<p>When several layers apply, a request passes only if <b>every</b> layer allows it. One refusal stops it. If instead the first “yes” ended the decision, a student could share an embargoed file: the owner's “yes” (DAC) would pass before the embargo (MAC) was even checked. One consequence: once “no” wins, the order you check the layers in no longer matters.</p>`
    },
    {
      title: "Non-repudiation and accountability",
      source: "Chapter 1, slides 10 and 11; TD1 exercise 2",
      html: `
<p>These two are often confused. Both need you to know <i>who</i> acted.</p>
<ul>
<li><b>Accountability</b>: the system can tie each action to one identified person. Methods: audit logs (user, time, operation), monitoring, and a <b>unique identity</b> per person.</li>
<li><b>Non-repudiation</b>: the person cannot later deny it, because there is proof out of their reach. Methods: digital signatures, <b>secure (tamper-proof) logging</b>, cryptographic timestamps.</li>
</ul>
<p>Accountability is also a duty: rules such as <b>GDPR</b> <small>(General Data Protection Regulation: the European law that protects personal data)</small> and <b>ISO 27001</b> <small>(the international standard for the security of information)</small> ask for it, and an investigation after an incident needs it. Three things weaken it: shared accounts, logs that someone can change or delete, and too little monitoring.</p>
<p><b>Why a shared account breaks both.</b> Four administrators share one <code>root</code> account; a table is deleted; the log says the actor was <code>root</code>. Authentication failed first: the system never established which person was present. Accountability failed: one recorded actor, four possible people. And if the log sits on storage those same people control, its integrity fails, so non-repudiation fails too, there is no identity to tie the action to, and no evidence out of reach of the person it would accuse.</p>
<p><b>More detail does not help.</b> The missing fact, which of the four acted, was never captured at login, and extra records written to the same place the attacker controls prove nothing new. The fix is structural: a personal account per person, privilege through a command that records who used it (such as <code>sudo</code>), and logs sent to a separate collector the administrators cannot change.</p>`
    },
    {
      title: "Four ways to break a conversation",
      source: "Chapter 1, slides 12 to 16",
      html: `
<p>Normally information goes from a <b>source</b> to a <b>destination</b>. An attacker can disrupt this in exactly four ways. You have met all four in the other chapters; here is the clean picture. The first video shows them one after another.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Category</th><th>What the attacker does</th><th>Goal attacked</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Interruption</b></td><td>Stops the information reaching the destination</td><td>Availability</td><td>DoS, cut link, jamming</td></tr>
<tr><td><b>Interception</b></td><td>Reads it on the way, but lets it pass</td><td>Confidentiality</td><td>Sniffing, passive tapping</td></tr>
<tr><td><b>Modification</b></td><td>Changes it, then sends it on</td><td>Integrity</td><td>Man in the middle, replay with changes</td></tr>
<tr><td><b>Fabrication</b></td><td>Invents a message that pretends to come from the source</td><td>Authentication</td><td>Spoofed email, forged packet, fake command</td></tr>
</tbody></table></div>
<p>To decide the category, do not look at the technique's name. Look at what happens to the traffic: read, changed, stopped, or invented.</p>`
    },
    {
      title: "The seven attack phases",
      source: "Chapter 1, slides 17 to 24",
      html: `
<p>A full attack moves through up to seven phases. Not every attack uses them all, but knowing the order lets you place any step and plan where to watch. The second video follows them.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Phase</th><th>What happens</th></tr></thead><tbody>
<tr><td>1. <b>Reconnaissance</b></td><td>Gather information. Passive (WHOIS, GitHub, crt.sh, Shodan) or active (DNS queries). <small><b>WHOIS</b> is a public register: who owns a domain name or an IP address? <b>DNS</b>, the Domain Name System, translates names into IP addresses.</small></td></tr>
<tr><td>2. <b>Scanning / enumeration</b></td><td>Probe hosts and services for versions, users, directories, open APIs <small>(Application Programming Interface: the functions that one program offers to another program)</small></td></tr>
<tr><td>3. <b>Gaining access</b></td><td>Use a weakness to get a first foothold: a shell, a session, a key</td></tr>
<tr><td>4. <b>Maintaining access</b></td><td>Persistence: a way back in after reboot or a password change</td></tr>
<tr><td>5. <b>Privilege escalation / lateral movement</b></td><td>Become admin, and reach other hosts toward the valuable ones</td></tr>
<tr><td>6. <b>Actions on objectives</b></td><td>The real goal: steal data, disrupt, destroy, spy</td></tr>
<tr><td>7. <b>Covering tracks</b></td><td>Delete or alter logs and evidence to delay detection</td></tr>
</tbody></table></div>
<h4>What each phase gives the attacker</h4>
<ul>
<li><b>Reconnaissance</b>: a list of domains and subdomains, IP ranges, names of people and the format of their e-mail addresses.</li>
<li><b>Scanning</b>: which service and version runs on each host, open directories, exposed APIs, user names, and a sorted list of targets.</li>
<li><b>Gaining access</b>: a shell, a remote desktop, passwords, API keys, session cookies.</li>
<li><b>Maintaining access</b>: new accounts, services or scheduled tasks, and keys or tokens that live for a long time.</li>
<li><b>Escalation</b>: administrator, root or SYSTEM rights.</li>
</ul>
<p>Tools named in the lecture: <b>amass</b> and <b>subfinder</b> find subdomains. <b>nmap</b> and <b>openssl</b> question the services. <b>gobuster</b> and <b>dirb</b> look for hidden directories. Other scanners list the plugins and themes of a WordPress site. An <b>OpenAPI/Swagger</b> file lists the functions of an API.</p>
<p>Reconnaissance is split: <b>passive</b> only reads public sources and is very hard to detect; <b>active</b> touches the target and can be seen. This is why passive reconnaissance is “harder to detect but more limited”, a favourite exam line.</p>`
    },
    {
      title: "The goals are not independent",
      source: "TD1 exercise 1",
      html: `
<p>The deepest idea of the chapter: you cannot improve one goal without spending an assumption another goal relied on. Four controls, each sensible, each with a cost. In every case <b>the control works exactly as designed</b>; the weakness is in the guarantee itself.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Control</th><th>Strengthens</th><th>Weakens</th><th>The attack it opens</th></tr></thead><tbody>
<tr><td>Lock an account after 3 wrong logins; helpdesk closed at the weekend</td><td>Authentication</td><td>Availability</td><td>Lock any account by failing 3 times (interruption). To break a password you must succeed; to lock the account you only have to fail</td></tr>
<tr><td>Copy every share nightly into storage that cannot be changed for 7 years</td><td>Integrity, availability</td><td>Confidentiality</td><td>One read of the archive yields years of history (interception). You can no longer delete data to reduce exposure</td></tr>
<tr><td>Single sign-on: one strong login for every application</td><td>Authentication</td><td>Availability, confidentiality</td><td>One stolen session opens everything (fabrication). The session is taken after the login, so a strong login does not protect it</td></tr>
<tr><td>Automatic firmware/software updates to patch fast</td><td>Integrity, availability</td><td>The same, deeper</td><td>A malicious update, signed with the vendor's key, installs everywhere (fabrication). Verification succeeds while the attack proceeds</td></tr>
</tbody></table></div>
<p>The lesson for the exam: when a question praises a control, ask what it costs. Strengthening one goal nearly always spends another.</p>`
    },
    {
      title: "When the phase model does not fit",
      source: "TD1 exercise 4",
      html: `
<p>A long-lived cloud key with too many rights sat in a <b>public</b> code repository for eleven months. An attacker read it and copied customer records in twenty minutes.</p>
<p>Walk the phases. Only <b>four</b> happen, and not one involves defeating a defence:</p>
<ul>
<li><b>Reconnaissance</b> (passive): reading the public repository.</li>
<li><b>Scanning / enumeration</b>: listing the storage containers through the provider's interface.</li>
<li><b>Gaining access</b>: the key itself gives credentialed access, no exploit needed.</li>
<li><b>Actions on objectives</b>: the records are copied.</li>
</ul>
<p>Persistence, escalation and covering tracks do <b>not</b> happen: the key was already there, already had the rights, and nothing had to be hidden.</p>
<p><b>Why detection failed.</b> Detection built on the phase sequence watches the crossings between phases, expecting each to break a control. Here <b>zero</b> controls were broken, so there was nothing to watch, and the eleven months the key sat exposed fall outside the model entirely. Rotation and logging were both “in place”: the old key was never revoked, and the committing of the key had scrolled out of the 90-day logs. The real fix is to limit what the credential can do, not to watch harder.</p>`
    },
    {
      title: "Testing approaches",
      source: "Chapter 1, slides 26 to 28",
      html: `
<p>How much does the tester know before they start? Three levels:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Approach</th><th>Knowledge</th><th>Emulates</th></tr></thead><tbody>
<tr><td><b>Black-box</b></td><td>None; external view only</td><td>An outside attacker with only public information</td></tr>
<tr><td><b>Gray-box</b></td><td>Partial: a user account, some diagrams</td><td>An attacker with a foothold, or an insider</td></tr>
<tr><td><b>White-box</b></td><td>Full: source code, architecture, credentials</td><td>A code review or a trusted insider</td></tr>
</tbody></table></div>
<p>More knowledge finds more, in less time, but is less like a surprise attack from outside. Black-box is the most realistic of an opportunist; white-box is the most thorough.</p>`
    },
    {
      title: "How the module fits together",
      source: "Chapter 1, and the other chapters of this module",
      html: `
<p>This chapter is the frame for the rest. Each later chapter is one phase or one category made concrete:</p>
<ul>
<li><b>Reconnaissance, scanning</b> are phases 1 and 2.</li>
<li><b>Sniffing</b> is interception; <b>spoofing</b> is fabrication; a man in the middle that alters traffic is modification.</li>
<li><b>Denial of service</b> is interruption, an attack on availability.</li>
<li><b>Wi-Fi</b> and <b>IoT/OT</b> <small>(Internet of Things: objects connected to the network. Operational Technology: the computers that control the machines of a factory)</small> show the same goals on radio and on industrial systems, where the <b>order of the goals changes</b>: a factory puts availability and integrity before confidentiality.</li>
</ul>
<p>When a later question feels new, name the goal and the category first. The specific attack is usually a familiar idea in a new place.</p>`
    },
    {
      title: "Two questions of last year's exam",
      source: "2025/2026 exam, questions 4 and 6, with the official correction",
      html: `
<h4>Why is authentication alone not enough to guarantee confidentiality?</h4>
<p>Authentication only checks an identity <b>at one moment</b>. It does not say what this person may read, and it does not protect the data after the login. Confidentiality also needs:</p>
<ul>
<li><b>authorization</b>: what each person may access;</li>
<li><b>encryption</b>: the data cannot be read on the network or on the disk;</li>
<li><b>protection of the session</b>: a stolen session gives access without any login.</li>
</ul>
<p>Without them, a user who is logged in, or an attacker with a stolen password, can still read or leak confidential data.</p>
<h4>Why is covering tracks more than a last step?</h4>
<p>Because the attacker thinks about the traces <b>from the start</b>. The techniques, the tools and the path are chosen because they leave few traces, or traces that the attacker can control. The wish to avoid the logs shapes the reconnaissance (passive first), the exploitation and the persistence. Covering tracks is the last phase in the list, but it influences the decisions of all the others.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Six goals</h3><table><tbody>
<tr><td>Confidentiality</td><td>only authorised can read; encryption</td></tr>
<tr><td>Integrity</td><td>unchanged / change detectable; hashing, signatures</td></tr>
<tr><td>Availability</td><td>usable when needed; redundancy, backups</td></tr>
<tr><td>Authentication</td><td>who you are; know / have / are, MFA</td></tr>
<tr><td>Non-repudiation</td><td>cannot deny; signatures, secure logs</td></tr>
<tr><td>Accountability</td><td>action tied to one person; unique identity</td></tr></tbody></table></div>
<div><h3>Four categories</h3><table><tbody>
<tr><td>Interruption</td><td>stopped → availability</td></tr>
<tr><td>Interception</td><td>read → confidentiality</td></tr>
<tr><td>Modification</td><td>changed → integrity</td></tr>
<tr><td>Fabrication</td><td>invented → authentication</td></tr></tbody></table></div>
<div><h3>Seven phases</h3><ul>
<li>Recon (passive/active), scanning, gaining access, persistence, escalation + lateral, objectives, covering tracks.</li>
<li>Passive recon: hard to detect, more limited.</li>
<li>Access control: DAC owner, MAC central label, RBAC role, ABAC attributes/relationship. Combined: "no" wins.</li></ul></div>
<div><h3>Key lessons</h3><ul>
<li>The goals are not independent: a control that helps one often costs another.</li>
<li>Shared account + logs you control: breaks authentication, accountability, non-repudiation.</li>
<li>Category by what happens to the traffic, not the technique's name.</li>
<li>Testing: black (none), gray (partial), white (full knowledge).</li></ul></div>`,

  quiz: [
    { q: "What are the three goals of the CIA triad?", points: 1,
      options: ["Control, Identity, Access", "Confidentiality, Integrity, Availability", "Cryptography, Integrity, Authentication", "Confidentiality, Identity, Authorisation"], answer: [1],
      why: "The core three are Confidentiality, Integrity and Availability. Authentication, non-repudiation and accountability are extended goals." },
    { q: "Which goal does encryption mainly protect?", points: 1,
      options: ["Confidentiality", "Availability", "Non-repudiation", "Accountability"], answer: [0],
      why: "Encryption turns data unreadable for anyone without the key, so it protects confidentiality. Integrity uses hashing and signatures." },
    { q: "Which of these is NOT one of the three authentication factors?", points: 1,
      options: ["Something you know", "Something you have", "Something you are", "Somewhere you were"], answer: [3],
      why: "The three factors are something you know, something you have, and something you are. MFA combines two or more different kinds." },
    { q: "Hashing and digital signatures mainly protect which goal?", points: 1,
      options: ["Availability", "Confidentiality", "Integrity", "Anonymity"], answer: [2],
      why: "A hash is a fingerprint that changes if the data changes, so a change is detectable. That is integrity. Hashing hides nothing." },
    { q: "Which methods achieve non-repudiation?", points: 1,
      options: ["Redundant servers, daily backups and a second power supply", "Digital signatures, secure logging and cryptographic timestamps", "Strong encryption, firewalls and network segmentation", "Load balancing, rate limiting and traffic filtering"], answer: [1],
      why: "Non-repudiation needs proof out of the actor's reach: signatures, tamper-proof logs and trusted timestamps." },
    { q: "An attacker stops information from reaching its destination. Which category is this?", points: 1,
      options: ["Interception", "Modification", "Interruption", "Fabrication"], answer: [2],
      why: "Stopping the delivery is interruption, an attack on availability: DoS, a cut link, jamming." },
    { q: "What is the first phase of an attack?", points: 1,
      options: ["Gaining access to a machine", "Reconnaissance (footprinting)", "Covering the tracks", "Privilege escalation on a host"], answer: [1],
      why: "Reconnaissance gathers information first. It can be passive (public sources) or active (probing the target directly)." },
    { q: "What does a black-box test assume about the tester's knowledge?", points: 1,
      options: ["Full knowledge: source code, diagrams and credentials", "Partial knowledge: a user account and some diagrams", "No internal knowledge; only the external, public view", "Knowledge of the audit logs, but not of the network"], answer: [2],
      why: "Black-box emulates an outside attacker with only public information. Gray-box has partial knowledge; white-box has full access." },
    { q: "A system locks an account after three wrong logins, and the helpdesk that unlocks it is closed all weekend. Which goal is strengthened, which is weakened, and what attack does it open?", points: 2,
      options: ["Confidentiality up, integrity down; a leak of the list of locked accounts", "Authentication up, availability down; a denial of service by locking accounts", "Availability up, authentication down; a brute-force attack on the helpdesk", "Integrity up, availability down; a replay of old login requests"], answer: [1],
      why: "Anyone can lock any account by failing three times, and it stays locked all weekend. The control reverses the attacker's task: to lock the account they only have to fail." },
    { q: "Four administrators share one root account, a table is deleted, and the log (stored where they all have root) names the actor as 'root'. Which goals fail?", points: 2,
      options: ["Authentication", "Accountability", "Non-repudiation", "Confidentiality"], answer: [0, 1, 2],
      why: "The system never established which person was present (authentication), one actor hides four people (accountability), and a log the suspects can rewrite gives no proof out of their reach (non-repudiation). For the same reason, the integrity of the log fails too. Nothing shows that secret data were read, so confidentiality is not the issue here." },
    { q: "Single sign-on gives one strong login for every application. An attacker steals a user's session afterwards. Which category is the attack, and why does the strong login not help?", points: 2,
      options: ["Interception; the login was sniffed, so a longer password would have been enough", "Interruption; the identity provider is down, so nobody can check the login any more", "Fabrication; somebody else presents the identity, with a session taken after the login", "Modification; the session was altered in transit, so its signature is no longer valid"], answer: [2],
      why: "A stolen session is an identity claim not from its owner, so fabrication. Because the session is taken after the login, making the login strong does not protect it." },
    { q: "A rule says: only the supervisor recorded on this particular draft may read it. Which access-control model fits, and why not RBAC?", points: 2,
      options: ["RBAC, because all the supervisors of the department share the same role", "ABAC, because the rule links one person to one file, and a role covers a whole class", "MAC, because each draft has a label and each reader has a clearance", "DAC, because the student owns the draft and chooses who may read it"], answer: [1],
      why: "A role grants a permission over a whole class of drafts, not 'this supervisor for this draft'. The relationship between attributes of the person and the file needs ABAC." },
    { q: "Several access-control layers apply to one request. Which rule is safe, and what happens otherwise?", points: 2,
      options: ["First 'yes' wins: the next layers are not read, and this only makes the system faster", "'No' wins: every layer must allow the request, or an early 'yes' could skip an embargo", "The owner wins: a 'yes' from the owner of the file replaces the answer of the others", "The majority wins: two layers that say 'yes' are stronger than one layer that says 'no'"], answer: [1],
      why: "If any layer refuses, the request is stopped. If the first 'yes' ended it, a student's share (DAC yes) could pass before the embargo (MAC no) was ever checked. Once 'no' wins, the check order no longer matters." },
    { q: "A leaked cloud key with excess rights sat in a public repo for 11 months; an attacker used it to copy records in 20 minutes. Which statements are true?", points: 2,
      options: ["Reconnaissance, scanning, gaining access and actions on objectives are the phases that happen", "No defence was broken; every request was permitted", "Phase-based detection fails here because there is no control-crossing to watch", "The key sitting exposed for 11 months fits neatly inside the phase model"], answer: [0, 1, 2],
      why: "Only four phases happen, none defeats a control, so detection built on the stage crossings has nothing to see. The 11 months of exposure fall outside the model, and the fix is to limit the credential, not to watch harder." }
  ]
});
