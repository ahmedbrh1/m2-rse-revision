RS.chapter("network-attacks", "reconnaissance", {
  lead: "The first phase of an attack: learning everything about a target from public sources, before touching it. You follow the footprinting of one fictional company, Medina Textiles.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "What reconnaissance is",
      source: "Chapter 2-1, slides 3 and 4; Chapter 1 attack phases",
      html: `
<p><b>Reconnaissance</b>, also called <b>footprinting</b>, is the first phase of an attack. The attacker builds a factual picture of the target's size, structure and visible assets <b>before any intrusion</b>. Skilled attackers spend a lot of effort here, because good preparation makes every later phase easier.</p>
<p>An ethical hacker does the same work, but under authorisation and within the limits of the engagement.</p>
<ul>
<li><b>With a scope document</b>: the client may give an IP range, a list of domains, rules of engagement.</li>
<li><b>Red-team, no prior knowledge</b>: the tester must discover everything from public sources alone.</li>
</ul>
<p>The aim is a reliable, evidence-based map of the <b>attack surface</b>: every way in that exists. Our fictional target is <b>Medina Textiles</b> (<code>medina-textiles.dz</code>). Everything on this page is a simulation and uses only public kinds of source.</p>`
    },
    {
      title: "Passive and active",
      source: "Chapter 2-1, slide 6; 2025/2026 exam, questions 2, 3 and 5",
      html: `
<p>The single most important distinction, and a favourite exam question.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Passive</th><th>Active</th></tr></thead><tbody>
<tr><td>Contact with the target</td><td>None: only observes public data</td><td>Yes: requests pages, queries services as a normal user would</td></tr>
<tr><td>Detection</td><td>Very hard: nothing touches the target</td><td>Possible: the target's logs record it</td></tr>
<tr><td>What it reveals</td><td>Limited: public exposure only</td><td>More technical detail: live service state, versions</td></tr>
</tbody></table></div>
<p><b>The exam line:</b> passive reconnaissance is <i>harder to detect but more limited</i>. It cannot show the real-time state of a service or an internal configuration; for that you must interact, and interaction can be seen. It also <b>reduces the attacker's uncertainty</b> and raises the success of later phases. The first video shows exactly what the target sees in each mode.</p>`
    },
    {
      title: "OSINT: open-source intelligence",
      source: "Chapter 2-1, slides 5 and 9 to 12",
      html: `
<p><b>OSINT</b> <small>(Open-Source Intelligence)</small> is information freely available from public channels. It is the main class of source for footprinting:</p>
<ul>
<li>Corporate websites, blogs, job boards;</li>
<li>DNS records <small>(Domain Name System: it translates names into IP addresses)</small>, WHOIS data <small>(a public register: who owns a domain name or an IP address)</small>, certificate transparency logs;</li>
<li>Social media, code repositories, government registries.</li>
</ul>
<p>OSINT maps two things: <b>exposed assets</b> (domains, services, infrastructure) and, often more valuable, <b>human targets</b> (employee names, roles, contact details) for social engineering.</p>
<p><b>The ethical line is sharp.</b> OSINT gathers only information that is legitimately public. Physical intrusion, unauthorised access and buying stolen data are illegal and excluded, even in a real engagement. A systematic OSINT review is also a <b>defensive</b> tool: it shows a company what it is leaking, so it can remove exposed documents and train staff.</p>`
    },
    {
      title: "Profiling the company",
      source: "Chapter 2-1, slides 13 to 19",
      html: `
<p>A logical first step is to profile the organisation itself. Useful intelligence falls into two groups:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>What it is</th><th>Why it helps</th></tr></thead><tbody>
<tr><td><b>Organisational / governance</b></td><td>Legal status, owners, board, officers, subsidiaries, contacts</td><td>Finds high-value people for social engineering</td></tr>
<tr><td><b>Network / infrastructure</b></td><td>Domain ownership, IP allocations, mail servers</td><td>Expands the technical attack surface</td></tr>
</tbody></table></div>
<h4>Where to look</h4>
<ul>
<li><b>EDGAR</b> (the US SEC's filing system<small>; the SEC, Securities and Exchange Commission, watches the stock market</small>): for <b>publicly traded</b> companies, mandatory filings (10-K annual, 10-Q quarterly) list executives, governance and subsidiaries. Private companies like Medina Textiles are not there.</li>
<li><b>Domain registrars</b>: for any company, registration records may reveal contacts, name servers and dates. Two cautions: the data <b>may be false</b> (registrants can lie), and it is often <b>redacted</b> for privacy. Always corroborate across several sources before trusting it.</li>
</ul>`
    },
    {
      title: "Who governs names and numbers",
      source: "Chapter 2-1, slides 20 to 24",
      html: `
<p>To read registration data you need the hierarchy behind it:</p>
<ul>
<li><b>ICANN</b> <small>(Internet Corporation for Assigned Names and Numbers)</small> coordinates domain-name policy and the DNS root.</li>
<li><b>IANA</b> (under ICANN<small>; Internet Assigned Numbers Authority</small>) holds the master allocations of IP blocks, protocol and port numbers.</li>
<li><b>Registrars</b> (GoDaddy and others) register domains, working with the <b>registries</b> that run each top-level domain (TLD).</li>
<li><b>RIRs</b> (Regional Internet Registries) manage IP allocations per region, and expose them through <b>WHOIS</b> or <b>RDAP</b> <small>(Registration Data Access Protocol: the modern version of WHOIS)</small>.</li>
</ul>
<div class="scroll"><table class="stack"><thead><tr><th>RIR</th><th>Region</th></tr></thead><tbody>
<tr><td>AfriNIC</td><td>Africa</td></tr>
<tr><td>ARIN</td><td>North America</td></tr>
<tr><td>APNIC</td><td>Asia-Pacific</td></tr>
<tr><td>LACNIC</td><td>Latin America</td></tr>
<tr><td>RIPE NCC</td><td>Europe, Russia, Middle East</td></tr>
</tbody></table></div>
<p>The classic tool is <code>whois</code>. You query a <b>registrar</b> to learn who owns a <b>domain</b>, and an <b>RIR</b> to learn who owns an <b>IP address</b>.</p>
<pre><code>$ whois medina-textiles.dz      # the domain: owner, name servers, dates
$ whois 41.200.14.6             # the address: which organisation holds it</code></pre>`
    },
    {
      title: "DNS: the target's own map",
      source: "Chapter 2-1, slides 7 and 36 to 39",
      html: `
<p>DNS turns names into addresses, and in doing so it exposes much of a network. Reading its records often expands the footprint quickly.</p>
<h4>The structure of a name</h4>
<p>Read a <b>fully qualified domain name (FQDN)</b> right to left:</p>
<pre><code>www . labs . medina-textiles . dz
host   subdomain      SLD        TLD</code></pre>
<p>TLD = top-level domain (<code>.dz</code>); SLD = second-level domain (<code>medina-textiles</code>).</p>
<h4>Record types, and what each reveals</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Record</th><th>Answers</th><th>Reveals</th></tr></thead><tbody>
<tr><td><b>A</b> / AAAA</td><td>The IPv4 / IPv6 address of a host</td><td>Where a server lives</td></tr>
<tr><td><b>MX</b> <small>(Mail Exchanger)</small></td><td>The mail servers</td><td>A target, and often the mail provider</td></tr>
<tr><td><b>NS</b> <small>(Name Server)</small></td><td>The authoritative name servers</td><td>Who runs the DNS, the hosting provider</td></tr>
<tr><td><b>TXT</b></td><td>Text records such as SPF <small>(Sender Policy Framework: the list of servers that may send the mail of a domain)</small></td><td>Which cloud services the company uses</td></tr>
</tbody></table></div>
<p>Tools: <code>host</code> (fast lookups), <code>nslookup</code> (<code>set type=ns</code>), <code>dig</code> (flexible, scriptable). The second video reads these records one by one.</p>`
    },
    {
      title: "Certificate Transparency and subdomains",
      source: "Chapter 2-1, slide 44",
      html: `
<p>Every public HTTPS certificate is written into public <b>Certificate Transparency</b> logs. These logs are a gift to reconnaissance: when a company gets a certificate for <code>vpn.medina-textiles.dz</code> or <code>dev.medina-textiles.dz</code>, the name appears in the logs, even if that host is not meant to be found.</p>
<p>The log is searchable at <b>crt.sh</b>. One query can reveal <b>subdomains you could not guess</b>, including short-lived or internal-sounding hosts. You then correlate those names with DNS to find their addresses.</p>
<p>Two tools named in Chapter 1, <b>amass</b> and <b>subfinder</b>, collect the subdomains of a domain automatically.</p>
<div class="extra"><p><b>Extra: zone transfer.</b> The slides note that DNS <b>zone data</b> exposes subdomains. The direct way to dump a whole zone is a <b>zone transfer</b> (an <code>AXFR</code> query). A well-configured server refuses it to strangers; a misconfigured one hands over every record at once. When it is refused, CT logs and guessing are the alternative.</p></div>`
    },
    {
      title: "Finding people",
      source: "Chapter 2-1, slides 8 and 25 to 35",
      html: `
<p>Human targets often beat technical ones: phishing and pretexting succeed where exploits fail. So personnel discovery is a core part of reconnaissance.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Source / tool</th><th>What it gives</th></tr></thead><tbody>
<tr><td><b>theHarvester</b></td><td>Aggregates emails, usernames and hostnames for a domain</td></tr>
<tr><td><b>LinkedIn</b> (and crosslinked)</td><td>Job titles, reporting lines, technologies, vendors, certifications</td></tr>
<tr><td><b>Sherlock</b>, PeekYou</td><td>Finds where a username appears across many sites</td></tr>
<tr><td><b>Maltego</b></td><td>Links and draws relationships between people, domains and infrastructure</td></tr>
<tr><td>People-search services: <b>Spokeo</b>, BeenVerified, Pipl, Wink, Intelius</td><td>Contact data from many sources. They cost money, and the data can be old or wrong</td></tr>
</tbody></table></div>
<p>Two rules run through all of this. A result is a <b>lead, not a fact</b>: usernames are reused, profiles go stale, names collide. Corroborate across independent sources before acting. And a small piece of true context, an approximate job title or a department, sharply narrows later searches and cuts false positives.</p>
<p>Guessing the <b>email format</b> is a classic win: find that one employee is <code>a.khaled@medina-textiles.dz</code>, and you can address the whole company.</p>`
    },
    {
      title: "Technology fingerprinting",
      source: "Chapter 2-1, slides 40 to 43",
      html: `
<p>Finally, identify the software behind the services, to prioritise which weaknesses to look for.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Tool</th><th>What it finds</th></tr></thead><tbody>
<tr><td><b>Wappalyzer</b>, <b>WhatWeb</b></td><td>Web frameworks, CMS <small>(Content Management System: a tool to write a site without code)</small>, server software, JS <small>(JavaScript)</small> libraries and versions</td></tr>
<tr><td><b>BuiltWith</b>, <b>Netcraft</b></td><td>Hosting provider, CDN <small>(Content Delivery Network: servers close to the users that keep copies of a site)</small>, analytics, historical technology changes</td></tr>
<tr><td><b>Shodan</b>, <b>Censys</b></td><td>Internet-wide index of devices and services: ports, banners, certificates</td></tr>
<tr><td><b>Google dorking</b> (GHDB<small>, Google Hacking Database</small>)</td><td>Crafted searches that surface leaked files, login portals, exposed directories</td></tr>
</tbody></table></div>
<p>A result like “WordPress 5.2 + PHP 7.1 on nginx” <small>(PHP is the programming language of many web servers)</small> immediately points to known weaknesses (CVEs<small>, Common Vulnerabilities and Exposures: the public list of known flaws</small>) for those exact versions. A Google dork such as <code>site:medina-textiles.dz filetype:pdf</code> can surface documents the company forgot were public. High yield, and high ethical risk if misused: only within an authorised engagement.</p>`
    },
    {
      title: "From reconnaissance to attack, and defence",
      source: "Chapter 2-1, slides 8 and 10; and the module as a whole",
      html: `
<p>Reconnaissance feeds the next phases. MITRE ATT&CK <small>(a public catalogue of the methods of attackers)</small> treats it as the <b>initial tactic</b>. The map it produces says where to scan (chapter on scanning), whom to phish, and which versions to target.</p>
<h4>Defending against reconnaissance</h4>
<p>You cannot stop people reading public data, but you can reduce what is there to read:</p>
<ul>
<li><b>Minimise public disclosure</b>: publish only what regulation or business needs.</li>
<li><b>WHOIS privacy / redaction</b> on domains, so contacts are not handed out.</li>
<li><b>Restrict DNS zone transfers</b> to authorised servers only.</li>
<li><b>Review your own OSINT</b> regularly: find leaked documents and exposed services before an attacker does.</li>
<li><b>Train staff</b>: the point of most personnel OSINT is a later phishing message, so awareness is the real defence.</li>
</ul>
<p>Detection is hard for the passive part, by definition. The active part, a flood of DNS queries or a web crawl, can show in logs, which is why an attacker stays passive as long as possible.</p>`
    },
    {
      title: "Exercise: a bank that you may not contact",
      source: "TD2 exercise 1, with its solution",
      html: `
<p>You may assess <b>Banque Atlas</b>, a fictional bank (<code>banqueatlas.example</code>), with one condition: public information only, and never any contact with the bank's systems. For each document, separate what it <b>proves</b> from what it only <b>suggests</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Document</th><th>It proves</th><th>It only suggests</th></tr></thead><tbody>
<tr><td><b>WHOIS</b>: owner hidden by a privacy service, technical contact at <code>velorix-hosting.example</code></td><td>What this record says. A record can be wrong</td><td>Velorix, a hosting company, is a supplier of the bank</td></tr>
<tr><td><b>DNS</b>: the site is 198.51.100.20, <code>mail</code> is 198.51.100.22, no record for <code>vpn</code> and <code>test-ib</code></td><td>These addresses, and that the two other names have no public address</td><td><code>mail</code> is a mail server. The two hosts can still exist without a public name</td></tr>
<tr><td><b>Certificate log</b>: an old certificate, valid until 31 January 2026, also names <code>vpn</code> and <code>test-ib</code></td><td>That a certificate was issued for these names</td><td>Two hosts with these names existed at the end of 2025</td></tr>
<tr><td><b>Scan index</b>: on 12 September 2026, 203.0.113.90 showed a certificate for <code>test-ib</code></td><td>Exactly that, on that day</td><td>The host still runs, at another address. Not that the bank owns this address</td></tr>
<tr><td><b>Commit message</b>: “remove hardcoded staging token before release”, by <code>s.hamdi</code></td><td>That someone wrote these words</td><td>An older version of the code still contains the token</td></tr>
<tr><td><b>Conference programme</b>: S. Hamdi, Banque Atlas, “Securing a core banking migration”</td><td>That the talk was announced</td><td>The main system of the bank moves to a hosted platform</td></tr>
</tbody></table></div>
<h4>The answers to remember</h4>
<ul>
<li><b>Two documents together say more than each one alone.</b> The contact and the talk suggest that Velorix hosts the main system. For an attacker, this changes three things: the bank's own addresses are not the right place to look, the supplier becomes a target, and a part of the systems is in another address range.</li>
<li><b>The certificate of September was not valid for a browser.</b> The only public certificate with this name expired in January. So the server showed an old certificate, or one that no public authority issued. Who controls the address is not proven; the record of the RIR would say it.</li>
<li><b>Deleting a secret in a new commit does not delete it.</b> The history keeps the old version. Next step: read the public history, do <b>not</b> use the token (that would contact the bank's systems), and tell the bank at once, so that it can cancel the token.</li>
<li><b>A privacy service only hides the owner, and the contact details of the owner, in WHOIS.</b> The technical contact and the dates stay visible, and it changes nothing for DNS, the certificate log or the scan index.</li>
<li><b>One problem needs no attacker.</b> The certificate of the site and of the mail expired on 30 August 2026. The users see a warning, and learn to ignore warnings.</li>
<li><b>s.hamdi and S. Hamdi may be the same person</b>: a good target for phishing, and a model for the user names of the others. It is a lead, not a proof.</li>
</ul>
<p><b>Could the bank notice this work?</b> Almost not: it is passive reconnaissance. The exception is <b>DNS</b>. Chapter 1 calls DNS queries active, because they reach the name servers of the domain, which may belong to the bank.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The idea</h3><table><tbody>
<tr><td>Reconnaissance</td><td>footprint the target before intruding</td></tr>
<tr><td>Passive</td><td>no contact; hard to detect; limited</td></tr>
<tr><td>Active</td><td>touches target; more detail; logged</td></tr>
<tr><td>OSINT</td><td>only legitimately public information</td></tr>
<tr><td>Feeds</td><td>scanning, phishing, exploitation</td></tr></tbody></table></div>
<div><h3>Sources</h3><table><tbody>
<tr><td>EDGAR</td><td>public companies: execs, structure</td></tr>
<tr><td>WHOIS</td><td>domain (registrar) and IP (RIR) owners</td></tr>
<tr><td>DNS</td><td>A host, MX mail, NS dns, TXT cloud</td></tr>
<tr><td>crt.sh</td><td>certificates reveal hidden subdomains</td></tr>
<tr><td>Shodan / dorking</td><td>exposed devices and leaked files</td></tr></tbody></table></div>
<div><h3>People</h3><ul>
<li>Human targets often beat technical ones: phishing, pretexting.</li>
<li>theHarvester (emails), LinkedIn (roles, tech), Sherlock (usernames), Maltego (links).</li>
<li>Every result is a lead, not a fact: corroborate across sources.</li>
<li>The email format lets you address the whole company.</li></ul></div>
<div><h3>Governance and defence</h3><ul>
<li>ICANN / IANA policy; registrars for domains; RIRs for IP (AfriNIC, ARIN, APNIC, LACNIC, RIPE).</li>
<li>WHOIS data can be false or redacted: corroborate.</li>
<li>Defence: minimise disclosure, WHOIS privacy, restrict zone transfers, review your own OSINT, train staff.</li></ul></div>`,

  quiz: [
    { q: "What is reconnaissance (footprinting)?", points: 1,
      options: ["Breaking into a system with a password that was found in an old leak", "Building a picture of a target from available information before any intrusion", "Deleting the logs of a target before the security team can read them", "Encrypting the files of a target and asking for money to open them"], answer: [1],
      why: "It is the first phase: mapping the target's size, structure and visible assets before touching it." },
    { q: "What does OSINT mean?", points: 1,
      options: ["Information freely available from public channels", "Data stolen from the target", "Traffic captured on the target's network", "A type of exploit"], answer: [0],
      why: "Open-source intelligence is public information: websites, DNS, WHOIS, certificate logs, social media. It excludes illegal acquisition." },
    { q: "Why is passive reconnaissance generally harder to detect than active?", points: 1,
      options: ["It uses encryption, so the sensors of the target cannot read the packets", "It does not interact with the target's systems, so it leaves no trace there", "It runs with administrator rights, so the logs can be switched off", "It is much faster, so it ends before an analyst looks at the screen"], answer: [1],
      why: "Passive methods only observe public data. Nothing reaches the target, so its logs record nothing." },
    { q: "What is the WHOIS tool used to find?", points: 1,
      options: ["Service data: which ports are open on a host", "Registration data: who owns a domain or an IP address", "Account data: the password hash of a user", "Banner data: the exact version of a web server"], answer: [1],
      why: "You query a registrar for a domain's owner and name servers, and an RIR for who holds an IP address." },
    { q: "Which DNS record names a domain's mail servers?", points: 1,
      options: ["A", "NS", "MX", "TXT"], answer: [2],
      why: "MX (mail exchange) records point to the mail servers. A gives a host's address, NS the name servers, TXT holds text such as SPF." },
    { q: "What do Certificate Transparency logs (crt.sh) reveal?", points: 1,
      options: ["Passwords that protect the certificates of a site", "Issued certificates, and the subdomains named in them", "Private keys of the servers that use TLS", "The map of the internal network of the company"], answer: [1],
      why: "Every public certificate is logged, so the names in them expose subdomains an attacker could not otherwise guess." },
    { q: "EDGAR is most useful for reconnaissance of which kind of company?", points: 1,
      options: ["Private family companies, through their tax papers", "Publicly traded companies, through their mandatory filings", "Foreign companies, through their customs papers", "Very young start-ups, through their investor pages"], answer: [1],
      why: "EDGAR holds the SEC filings of public companies (10-K, 10-Q), which list executives, governance and subsidiaries." },
    { q: "What does theHarvester do in reconnaissance?", points: 1,
      options: ["Cracks WPA2 passwords from a handshake that was captured near the target's office", "Aggregates emails, usernames and hostnames for a target domain from public sources", "Scans the ports of each host of a domain and lists the services that answer", "Sends phishing emails to the employees whose address was found on the web"], answer: [1],
      why: "It is an OSINT aggregator for personnel discovery; its results are leads that must be validated." },
    { q: "A tester gathers data only from WHOIS, crt.sh, LinkedIn and Google, never contacting the target's own servers. Which statements are true?", points: 2,
      options: ["This is passive reconnaissance", "It leaves no trace in the target's logs", "It can reveal the live version of the target's running web service", "It can still reveal subdomains and employee names"], answer: [0, 1, 3],
      why: "Using only third-party public sources is passive and leaves no log on the target. It can reveal subdomains and people, but not the live state of the target's services, which needs active interaction." },
    { q: "Why should registrar / WHOIS data not be trusted on its own?", points: 2,
      options: ["It is always encrypted, so nobody can read it without the order of a judge", "Owners can give false details and much data is hidden, so compare several sources", "Only governments can open it, so a tester never sees the complete record", "It changes every second, so the copy of this morning is already useless"], answer: [1],
      why: "Registration records may be inaccurate or hidden by privacy rules, so several sources are needed before treating them as authoritative." },
    { q: "Compared with active reconnaissance, passive reconnaissance is:", points: 2,
      options: ["Harder to detect but more limited in what it reveals", "Easier to detect but more complete in what it reveals", "Harder to detect and always more complete", "Illegal in all cases, even on public web pages"], answer: [0],
      why: "Passive methods avoid interaction, so they are hard to detect, but they cannot show real-time service state or internal configuration." },
    { q: "In the name www.labs.medina-textiles.dz, which part is the top-level domain (TLD) and which is the second-level domain (SLD)?", points: 2,
      options: ["TLD = www, SLD = labs", "TLD = .dz, SLD = medina-textiles", "TLD = medina-textiles, SLD = .dz", "TLD = labs, SLD = www"], answer: [1],
      why: "Read a name right to left: .dz is the TLD, medina-textiles is the SLD, labs is a subdomain and www is the host." },
    { q: "Human-focused reconnaissance (names, roles, email formats) mainly supports which later activity?", points: 2,
      options: ["Jamming, such as cutting the Wi-Fi of the building", "Social engineering such as phishing and pretexting", "Ransomware, such as encrypting the shared disk", "Flooding, such as filling the table of half-open connections"], answer: [1],
      why: "Contact details and roles let an attacker craft credible phishing and pretext attacks, which often succeed where technical exploits fail." },
    { q: "A company wants to reduce what reconnaissance can find about it. Which measures help?", points: 2,
      options: ["Minimise public disclosure and use WHOIS privacy", "Restrict DNS zone transfers to authorised servers", "Review its own OSINT and train staff against phishing", "Block ping at the firewall, so that WHOIS and crt.sh answer nothing"], answer: [0, 1, 2],
      why: "Less disclosure, closed zone transfers and trained staff reduce the exposure. A firewall changes nothing for WHOIS or crt.sh: other organisations keep these records." }
  ]
});
