RS.chapter("network-attacks", "evasion-web-servers", {
  lead: "Two jobs an attacker must do at the web layer: slip a payload past the firewall, and break the server behind it. You finish the audit of the ticket site, past its web firewall (WAF) and into a shell.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "Two jobs: slip past, then break in",
      source: "Chapter 3, slides 18, 19 and 40",
      html: `
<p>This chapter has two halves. First, <b>evasion</b>: getting a malicious request past the defenders, a <b>Web Application Firewall</b> (WAF), a network IDS <small>(Intrusion Detection System: it watches the traffic and gives an alarm)</small> tuned for HTTP, a reverse proxy, a honeypot. Second, <b>attacking the web server itself</b>, the software that accepts every request before any application logic runs.</p>
<p>They meet in one idea: the web server has a huge attack surface because it must <b>accept, process and answer untrusted requests from anyone</b>. Each module and feature adds more surface, and the server sits in front of databases, files and other systems, so a foothold on it is a place to <b>pivot</b> from.</p>
<p>We finish the audit of <b>tickets.club.example</b>, now reaching past its WAF and into the server. Everything here is a simulation.</p>`
    },
    {
      title: "What evasion really is",
      source: "Chapter 3, slide 19",
      html: `
<p>A WAF or IDS inspects traffic and decides what to block. But it is not the machine that finally runs the request. <b>Evasion works when the protective device parses the traffic differently from the origin server.</b></p>
<blockquote style="border-left:4px solid var(--module);padding-left:12px;margin:0 0 14px">The attacker crafts a request the WAF reads as harmless and the server reads as an attack.</blockquote>
<p>Everything in the evasion toolkit is a variation on that gap: different encodings, duplicated headers, split requests, hidden channels. The single defensive principle, repeated through the lecture, is <b>canonicalization parity</b>: the WAF must normalise and parse a request <b>exactly</b> as the backend will, and inspect the same final form. Add <b>end-to-end telemetry</b> and <b>layered inspection</b> (at the edge and at the origin).</p>`
    },
    {
      title: "Encoding and obfuscation",
      source: "Chapter 3, slide 23; TD4 question 8",
      html: `
<p>The commonest evasion is to <b>encode the payload</b> so a signature does not match, then let a later stage decode it. Nested and double encodings, unusual character sets (UTF-7, <small>an old way to write characters,</small> unicode look-alikes), and percent-encoding all hide a known-bad string.</p>
<h4>The ticket site: double-encoding past the WAF</h4>
<p>The WAF blocks a request if a parameter, after <b>one</b> URL-decode, contains <code>../</code> (a path traversal). The attacker double-encodes the dots and slashes:</p>
<pre><code>Attacker sends:   f=%252e%252e%252f.env
WAF decodes once: f=%2e%2e%2f.env     -> no "../", allowed
Server decodes:   f=../.env           -> traversal happens</code></pre>
<p>The WAF and the server each decode, but a <b>different number of times</b>, so they see different strings. The exam name for the technique is <b>double-encoding</b>. The first video shows it, with the <code>403</code> then <code>200</code> you would see in the log.</p>`
    },
    {
      title: "Parameter pollution and path tricks",
      source: "Chapter 3, slide 24; TD4 question 8",
      html: `
<p>Another gap: when a parameter appears <b>twice</b>, the WAF and the server may pick a different copy. On the ticket site, the WAF checks only the <b>first</b> value of a repeated parameter:</p>
<pre><code>?f=harmless.pdf&f=../.env</code></pre>
<p>The WAF inspects <code>harmless.pdf</code> and allows the request; the server uses the <b>last</b> value, <code>../.env</code>. This is <b>HTTP parameter pollution (HPP)</b>.</p>
<p>Path obfuscation is the same idea aimed at the path: encoded slashes, <code>..;/</code>, mixed separators, so a filter that looks for a literal <code>../</code> misses the effective target. The defence is always the same: <b>canonicalise and resolve the path server-side</b>, then validate against an allowlist, before any check.</p>`
    },
    {
      title: "HTTP request smuggling",
      source: "Chapter 3, slide 21",
      html: `
<p>The most powerful desync attack. A front-end (the WAF or proxy) and the back-end origin can disagree about <b>where one request ends and the next begins</b>, if the request carries conflicting length headers (<code>Content-Length</code> versus <code>Transfer-Encoding</code>).</p>
<p>The attacker crafts the mismatch so that part of their data, which the front-end treated as the <b>body</b> of a harmless request, is read by the back-end as the <b>start of a new request</b>, one the WAF never inspected. That smuggled request can poison the next user's response or reach a forbidden path.</p>
<p>Defence: <b>uniform parsing rules</b> across proxy and origin, reject ambiguous <code>Transfer-Encoding</code> combinations, and use smuggling-aware detection. It is the clearest example of the whole chapter's lesson: when two parsers disagree, the attacker lives in the gap.</p>`
    },
    {
      title: "The rest of the evasion toolkit",
      source: "Chapter 3, slides 22 and 25 to 32",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Technique</th><th>How it hides the payload</th></tr></thead><tbody>
<tr><td><b>Header ambiguity</b></td><td>Duplicated headers, odd whitespace, embedded nulls, mixed-case names parsed differently by each device</td></tr>
<tr><td><b>Chunked / fragmentation</b></td><td>Split the payload across chunks or pipelined requests, so no single piece matches a signature</td></tr>
<tr><td><b>TLS / domain fronting</b> <small>(Transport Layer Security: the encryption of HTTPS)</small></td><td>End-to-end encryption, or routing through a trusted CDN <small>(Content Delivery Network: servers close to the users that keep copies of a site)</small>, so an inspector that does not terminate TLS sees nothing</td></tr>
<tr><td><b>Slow / low-and-slow</b></td><td>Slow HTTP or rare, low-volume beaconing to stay under rate-based detection</td></tr>
<tr><td><b>Polymorphic payloads</b></td><td>Automatically mutate the payload (comments, spacing, concatenation) to defeat fixed signatures</td></tr>
<tr><td><b>Tunnelling / blending</b></td><td>Hide other traffic inside HTTP(S), WebSockets or HTTP/2, or abuse allowed cloud services as covert channels</td></tr>
</tbody></table></div>
<p>The pattern is constant: either <b>two parsers differ</b>, or the inspector <b>cannot see</b> the payload. The matching defences (slide 37): canonicalization parity, full reassembly with <b>semantic</b> (grammar-aware) inspection rather than byte signatures, TLS visibility where policy allows, egress and hostname control, and cross-layer telemetry.</p>`
    },
    {
      title: "Evading honeypots",
      source: "Chapter 3, slides 33 to 35",
      html: `
<p>Defenders also set traps: a <b>honeypot</b> is a decoy server that exists to be attacked, so the defender can detect and study the attacker. Skilled attackers try to <b>spot the decoy</b> and avoid it.</p>
<ul>
<li><b>Fingerprinting</b>: a decoy often lacks the messy variety of a real site, has an unrealistic history, or returns predictable error messages.</li>
<li><b>Behaviour checks</b>: the attacker waits for human-like activity, or requires a real user action (a filled multi-step form, a solved CAPTCHA<small>, the test that tells people from programs</small>) before delivering the payload, because a bare honeypot will not produce it.</li>
</ul>
<p>Defence: build <b>high-fidelity</b> honeypots that mimic production content and randomise responses, and weave deception into the real application so it cannot be told apart.</p>`
    },
    {
      title: "Attacking the web server",
      source: "Chapter 3, slides 40, 42 and 43",
      html: `
<p>Past the WAF, the server itself is the target. First the attacker <b>enumerates</b> it (as in the reconnaissance chapter, now aimed at one server): <b>banner grabbing</b>, fingerprinting with crafted requests, directory enumeration, protocol probing, to learn the server version, its modules, its directory layout and any hidden admin pages.</p>
<p>The richest source of server flaws is <b>misconfiguration</b>:</p>
<ul>
<li>Exposed <b>admin interfaces</b>, <b>default credentials</b>, insecure TLS settings.</li>
<li><b>Overly permissive file permissions</b>, and leftover <b>default content</b>.</li>
<li>No <b>rate-limiting</b>, so accounts fall to brute force.</li>
</ul>
<p>The most prevalent server attacks come not from the hosted application but from the server's own weaknesses: <b>directory traversal</b> and <b>remote code execution</b>, next.</p>`
    },
    {
      title: "Directory traversal",
      source: "Chapter 3, slide 41; TD4 question 8",
      html: `
<p><b>Directory traversal</b> reads files <b>outside the web root</b> by walking up the directory tree with <code>../</code>, when the server builds a file path from user input without sanitising it. On the ticket site:</p>
<pre><code>$f = urldecode($_GET['f']);
readfile('/var/www/invoices/' . $f);</code></pre>
<p>Give <code>f=../.env</code> and the server reads <code>/var/www/.env</code> instead of an invoice. An <code>.env</code> file usually holds the <b>database password and the keys of other services</b>, a serious leak. (Getting the <code>../</code> past the WAF is the double-encoding or HPP trick above.)</p>
<p>The fix is not a better filter. It is to <b>stop building a path from user input</b>: take the invoice by its number from the database, after checking it belongs to the fan. Never let the user name a file on your disk.</p>`
    },
    {
      title: "Remote code execution through an upload",
      source: "Chapter 3, slide 41; TD4 question 9",
      html: `
<p><b>Remote code execution (RCE)</b> is the worst outcome: the attacker runs commands on the server. A classic route is a <b>file upload</b> that is not properly restricted. The ticket site's avatar upload refuses the <code>.php</code> extension:</p>
<pre><code>if (strtolower(extension) === 'php') die('Forbidden file type');</code></pre>
<p>But Apache's default configuration runs <code>.php</code>, <code>.phtml</code> <b>and</b> <code>.phar</code> as PHP <small>(a programming language that runs on web servers)</small>. So the attacker uploads <code>shell.phtml</code>:</p>
<pre><code>&lt;?php system($_GET['c']); ?&gt;</code></pre>
<p>It passes the check (the extension is not <code>php</code>), is saved under <code>/avatars/</code>, and runs when opened: <code>/avatars/shell.phtml?c=id</code> executes <code>id</code> on the server. The second video shows the chain. Note that <code>photo.PHP</code> would be <b>blocked</b>, because <code>strtolower</code> turns <code>PHP</code> into <code>php</code> before the check.</p>
<p>The commands run with the server's privileges (<b>www-data</b>), which can reach the website code, the <code>.env</code>, the tickets, the database, and even the cloud metadata service of the previous chapter. One upload becomes a full compromise.</p>
<p>Fixes: <b>allowlist</b> image types and verify the content really is an image; give each file a <b>new random name with a fixed extension</b>; store uploads <b>outside the web root</b>, or turn PHP off in the upload folder.</p>`
    },
    {
      title: "Misconfiguration, and hardening",
      source: "Chapter 3, slides 42 and 44; TD4 question 11",
      html: `
<p>Two more findings from the audit log, both misconfiguration:</p>
<ul>
<li><b>Brute force that worked.</b> One address sent <b>4,112</b> login attempts on the ticket-manager account, and the last succeeded. The login had <b>no rate-limiting, no lockout, no second factor</b>. This is Gaining Access, straight from a missing control.</li>
<li><b>An exposed <code>.git</code> folder.</b> An outsider downloaded <code>/.git/HEAD</code>, <code>/.git/config</code>, <code>/.git/index</code>. From those, a tool <b>rebuilds the entire source repository, with its history</b>, sometimes including old passwords. That is how an attacker knew the site's code. These requests are Reconnaissance and Scanning.</li>
</ul>
<h4>Hardening the server</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Measure</th><th>Closes</th></tr></thead><tbody>
<tr><td>Secure baseline; enable <b>only needed modules</b></td><td>Surface and insecure-module RCE</td></tr>
<tr><td>Run with <b>minimal privileges</b>; patch promptly</td><td>Limits what a foothold reaches</td></tr>
<tr><td>No file names or paths from users; ownership checks</td><td>Traversal and IDOR <small>(Insecure Direct Object Reference: change a number in the address, and see the data of another user)</small></td></tr>
<tr><td>Allowlist uploads; remove default content and <code>.git</code></td><td>RCE and source leaks</td></tr>
<tr><td>Rate-limit and lock logins; strong TLS; monitoring</td><td>Brute force; weak transport</td></tr>
</tbody></table></div>
<p>And the audit's verdict (TD4): a WAF can block <b>known forms</b> of these payloads, but not all, there is always another encoding, another separator, the same address written as a single number. The real security is in the <b>server's configuration and the application's code</b>; the WAF is one extra layer, never the fix.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Evasion</h3><table><tbody>
<tr><td>The idea</td><td>WAF parses differently from the origin</td></tr>
<tr><td>Defence</td><td>canonicalization parity; semantic inspection</td></tr>
<tr><td>Double-encoding</td><td>%252e%252e%252f → WAF misses, server decodes</td></tr>
<tr><td>HPP</td><td>repeat a parameter; WAF and server pick different copies</td></tr>
<tr><td>Smuggling</td><td>front-end / back-end desync on request boundaries</td></tr></tbody></table></div>
<div><h3>Web-server attacks</h3><table><tbody>
<tr><td>Enumeration</td><td>banner grabbing, fingerprinting, directories</td></tr>
<tr><td>Traversal</td><td>../ reads files outside the web root (.env)</td></tr>
<tr><td>RCE</td><td>upload .phtml shell → runs as www-data</td></tr>
<tr><td>Misconfig</td><td>default creds, no rate limit, exposed .git</td></tr>
<tr><td>Pivot</td><td>a foothold reaches DB, files, cloud metadata</td></tr></tbody></table></div>
<div><h3>Key points</h3><ul>
<li>Evasion lives in the gap between two parsers, or where the inspector cannot see.</li>
<li>Double-encoding and HPP beat a filter that decodes/checks differently from the server.</li>
<li>RCE runs with the web server's privileges (www-data), then pivots.</li>
<li>Exposed .git rebuilds the whole repo, history and old passwords.</li></ul></div>
<div><h3>Defence</h3><ul>
<li>Parse identically to the backend; semantic, not byte, signatures.</li>
<li>No file names/paths from users; ownership checks; allowlist uploads.</li>
<li>Minimal modules, least privilege, patch, remove default content and .git.</li>
<li>Rate-limit logins; a WAF is a layer, not the fix.</li></ul></div>`,

  quiz: [
    { q: "What is the core idea behind WAF / IDS evasion?", points: 1,
      options: ["Finding the password of the administrator before the device can block it", "Making the protective device parse the traffic differently from the origin server", "Sending so many requests that the protective device has to be switched off", "Encrypting the attack so that the origin server cannot read it either"], answer: [1],
      why: "If the WAF reads a request as harmless but the server reads it as an attack, the payload slips through the gap between the two parsers." },
    { q: "What is the main defence against these evasions?", points: 1,
      options: ["Strong passwords: long, random and changed every month", "Canonicalization parity: normalise and parse exactly as the backend will", "Strict methods: block every POST request that has a body", "Clean sessions: remove all the cookies before the backend reads them"], answer: [1],
      why: "If the WAF inspects the same final form the server will use, the parsing gap that evasion relies on disappears." },
    { q: "How does double-encoding get a payload past a filter?", points: 1,
      options: ["The WAF cannot decrypt the payload; the application has the key and reads it", "The WAF decodes once and sees nothing bad; the application decodes a second time", "The WAF only reads short requests; the application accepts the long ones", "The WAF only checks GET; the application accepts another HTTP method"], answer: [1],
      why: "%252e%252e%252f becomes %2e%2e%2f after one decode (no ../), then ../ after the server's second decode." },
    { q: "What does a directory traversal attack achieve?", points: 1,
      options: ["It reads files outside the web root, such as a .env file", "It sends the visitors to a false copy of the web site", "It encrypts the files of the web root and asks for money", "It fills the disk, so that the logs cannot be written"], answer: [0],
      why: "By walking up the tree with ../, the attacker reaches files the web application never meant to serve, like configuration secrets." },
    { q: "With which privileges does remote code execution on a web server typically run?", points: 1,
      options: ["The privileges of root, because Apache is a system service", "The privileges of the web server process, e.g. www-data", "The privileges of the administrator of the database", "The privileges that the attacker has on their own computer"], answer: [1],
      why: "Code runs as the web server's user. That is already enough to read the app, its secrets, and pivot further." },
    { q: "What does an exposed .git folder on a web server give an attacker?", points: 1,
      options: ["The list of the visitors of the site, with their addresses and sometimes their names", "The whole source repository, with its history and sometimes old passwords", "Only the public pages, which everybody can already read in a browser", "The content of the memory of the server at the time of the request"], answer: [1],
      why: "Downloading the .git metadata lets a tool rebuild the full repository and its commit history." },
    { q: "What does HTTP request smuggling exploit?", points: 1,
      options: ["The front-end and the back-end use two different TLS certificates", "The front-end and the back-end disagree about where a request ends", "The front-end accepts a default password that the back-end refuses", "The front-end leaves a UDP port open that the back-end never uses"], answer: [1],
      why: "Conflicting length headers make the proxy and origin split the stream differently, so a smuggled request reaches the origin unseen by the WAF." },
    { q: "What is a honeypot, and how do attackers handle it?", points: 1,
      options: ["A cache that answers faster; they try to fill it with false pages", "A decoy server meant to catch attackers; they try to fingerprint and avoid it", "A backup of the site; they try to delete it before the attack", "A safe for passwords; they try to open it with a word list"], answer: [1],
      why: "A honeypot exists to be attacked so defenders can study the attacker, who in turn looks for the tell-tale signs of a decoy." },
    { q: "An avatar upload blocks the .php extension. An attacker uploads shell.phtml containing <?php system($_GET['c']); ?>. What happens?", points: 2,
      options: [".phtml passes the check, but Apache always shows this type as simple text", ".phtml passes the check, Apache runs it as PHP, and commands run as www-data", ".phtml is refused, because it begins with the same letters as .php", ".phtml is saved, but a file in the upload folder never has an address"], answer: [1],
      why: "Apache's default config runs .php, .phtml and .phar as PHP, so the shell runs as www-data and can pivot to the .env, database and metadata. photo.PHP would be blocked because strtolower makes it php." },
    { q: "A WAF blocks f=../.env, but f=%252e%252e%252f.env reaches the server as ../.env. Why?", points: 2,
      options: ["The WAF sees ../ after the first decoding, but it is set to only write a log", "The WAF decodes once and sees %2e%2e%2f; the application decodes again and gets ../", "The WAF removes %25, because this sign is not allowed in a web address", "The WAF reads the path, and the attack is in the body of the request"], answer: [1],
      why: "The two stages decode a different number of times, so they inspect and use different strings. This is double-encoding." },
    { q: "A WAF log shows 4,112 POST /login from one address, the last answered 302. What happened, and what was missing?", points: 2,
      options: ["A person who mistyped the password; nothing is missing, the login works", "A successful brute force; no rate limit, no lockout and no second factor", "A denial of service that stopped the server; a larger server was missing", "A SQL injection in the login form; a prepared statement was missing"], answer: [1],
      why: "Thousands of attempts ending in a success (302 redirect) is brute force. Rate-limiting, lockout or MFA would have stopped it." },
    { q: "Which techniques help a payload bypass a signature-based filter?", points: 2,
      options: ["Nested or double encoding", "HTTP parameter pollution (repeating a parameter)", "Polymorphic mutation and splitting across chunks", "Sending the same payload again from another address"], answer: [0, 1, 2],
      why: "Encoding, parameter pollution, mutation and fragmentation all present bad input in a form the signature does not match, while the server still acts on it. A signature reads the content, so another source address changes nothing." },
    { q: "Which measures harden the web server against the audit's findings?", points: 2,
      options: ["Never build a file path from user input; check object ownership", "Allowlist upload types, store uploads outside the web root, and remove the .git folder", "Rate-limit and lock logins, enable only needed modules, and run with least privilege", "Hide the version number in the banner, instead of installing the updates"], answer: [0, 1, 2],
      why: "Safe paths, controlled uploads and limited logins close traversal, RCE, source leaks and brute force. Hiding the version slows reconnaissance, but without the update the hole stays open." },
    { q: "After fixing the code, the club keeps the WAF. Why can it not be the main defence?", points: 2,
      options: ["A WAF reads only HTTP, and the attacks of today always travel in another protocol", "Another encoding can always pass the WAF; the real correction is in the config and the code", "A WAF must be bought again each year, and a free club cannot pay for it", "A WAF makes each page slower, so the visitors would leave the site"], answer: [1],
      why: "A WAF blocks known forms, not all forms. Security must be built into the configuration and code; the WAF is one extra layer." }
  ]
});
