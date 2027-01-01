RS.chapter("network-attacks", "web-apps-sqli", {
  lead: "Why the database is the real prize, and how careless code hands it over. You audit one fictional ticket website and read a staff password hash it never meant to show.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "A web application is more than a server",
      source: "Chapter 3, slides 46 and 47",
      html: `
<p>A web server delivers content. A <b>web application</b> adds logic, state and interaction, and that is where most flaws live. A typical application has three layers:</p>
<ul>
<li><b>Presentation</b>: formats content for the user.</li>
<li><b>Logic</b>: the business rules.</li>
<li><b>Data access</b>: reads and writes the database.</li>
</ul>
<p>Each layer is a point of failure, and a flaw in one can spread through the whole system. The common cause runs through all of them: the application <b>trusts input it should not trust</b>. Every value from the user, a form field, a URL parameter, a cookie, an uploaded file name, is attacker-controlled.</p>
<p>Our fictional target is <b>tickets.club.example</b>, a football club's ticket site. Fans log in, buy tickets and download them. Everything here is a simulation; the point is to see how ordinary-looking code fails.</p>`
    },
    {
      title: "Trusting the user: the family of flaws",
      source: "Chapter 3, slide 48",
      html: `
<p>Most application attacks come from mishandled input. You met two in the previous chapter; here is the whole family, with this chapter's focus in bold.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Flaw</th><th>What it abuses</th></tr></thead><tbody>
<tr><td>XSS <small>(Cross-Site Scripting)</small></td><td>Input rendered as code in a browser (previous chapter)</td></tr>
<tr><td>CSRF <small>(Cross-Site Request Forgery)</small></td><td>The browser's auto-sent cookie (previous chapter)</td></tr>
<tr><td><b>IDOR</b> <small>(Insecure Direct Object Reference)</small></td><td>An identifier used without checking who owns the object</td></tr>
<tr><td><b>Broken authentication</b></td><td>Predictable sessions, weak passwords, poor checks</td></tr>
<tr><td><b>SQL injection</b> <small>(Structured Query Language: the language of databases)</small></td><td>Input built into a database query as code</td></tr>
</tbody></table></div>
<p><b>Insecure Direct Object Reference (IDOR)</b> and <b>SQL injection</b> are this chapter. One reaches another user's data by guessing an identifier; the other reaches the whole database by rewriting a query. Both start the same way: input used without the right check.</p>`
    },
    {
      title: "IDOR: changing the number",
      source: "Chapter 3, slide 48; TD4 question 1",
      html: `
<p>On the ticket site, a fan downloads a ticket like this:</p>
<pre><code>// ticket.php?id=58213
$id = intval($_GET['id']);
$row = $db->query("SELECT pdf FROM tickets WHERE id = $id")->fetch();
readfile('/var/tickets/' . $row['pdf']);</code></pre>
<p>Tickets are numbered in sequence (the derby runs 58001 to 61000). A fan who owns ticket 58213 simply changes the number in the URL to <code>58214</code>, <code>58215</code>, and downloads <b>every other fan's ticket</b>. The query never checks that the ticket belongs to <i>this</i> fan. That is <b>IDOR</b>.</p>
<h4>The developer's mistake</h4>
<p>The developer says <code>intval()</code> makes the page safe. It does protect against <b>SQL injection</b>: it forces the input to an integer, so no SQL can be smuggled into <code>$id</code>. But it does <b>nothing</b> about ownership. The request is perfectly valid; it just asks for someone else's object.</p>
<p>The fix is not about input format at all: <b>check that the object belongs to the logged-in user</b> before returning it. This is why a web application firewall cannot stop IDOR, the request looks entirely normal.</p>`
    },
    {
      title: "SQL injection: the idea",
      source: "Chapter 3, slides 52 and 53",
      html: `
<p><b>SQL injection</b> is the most consequential web flaw, because it reaches the <b>data layer</b> directly. It happens when an application builds a query by <b>joining untrusted input into the command string</b>. The database parses the whole string as SQL, with no idea which part was meant to be data.</p>
<p>Consider a login that drops the typed values straight into the query:</p>
<pre><code>SELECT * FROM users WHERE user = '<b>INPUT</b>' AND pass = '<b>INPUT</b>'</code></pre>
<p>Type this as the username:</p>
<pre><code>admin' --</code></pre>
<p>The query becomes <code>… WHERE user = 'admin' --' AND pass = '…'</code>. The <code>--</code> starts a SQL comment, so the password check is <b>commented out</b>. The attacker logs in as admin with no password. The same idea with <code>' OR '1'='1</code> makes the condition <b>always true</b>. The first video shows it.</p>
<p>From there an attacker can read other tables, change data, or on some systems run operating-system commands.</p>`
    },
    {
      title: "The types of SQL injection",
      source: "Chapter 3, slide 54",
      html: `
<p>They differ by <b>how the data comes back</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>How it works</th><th>Goal</th></tr></thead><tbody>
<tr><td><b>Error-based</b></td><td>Forces the database into an error message that contains data</td><td>Enumerate the database and users</td></tr>
<tr><td><b>Union-based</b></td><td>Adds <code>UNION SELECT</code> to append the attacker's own query</td><td>Extract data from other tables</td></tr>
<tr><td><b>Boolean blind</b></td><td>The page looks different for a true vs a false condition</td><td>Infer data one bit at a time</td></tr>
<tr><td><b>Time blind</b></td><td>A true condition makes the server pause (<code>SLEEP</code>)</td><td>Read data with no visible output</td></tr>
<tr><td><b>Out-of-band</b></td><td>Makes the database contact an attacker's server (DNS, HTTP<small>; DNS, the Domain Name System, translates names into IP addresses</small>)</td><td>Leak data through another channel</td></tr>
<tr><td><b>Second-order</b></td><td>A payload is stored now and runs in a later query</td><td>Delayed attack, bypasses the first check</td></tr>
</tbody></table></div>
<p><b>Blind</b> types matter because an application that shows no data at all can still be fully read: a yes/no answer, or even a delay, is enough.</p>
<h4>Recognise them: the examples of the lecture</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>What the attacker types in the field</th></tr></thead><tbody>
<tr><td>Error-based</td><td><code>1 AND updatexml(1, concat(0x7e, user(), 0x7e), 1)</code></td></tr>
<tr><td>Union-based</td><td><code>1 UNION SELECT username, password FROM users</code></td></tr>
<tr><td>Boolean blind</td><td><code>1' AND SUBSTR((SELECT user()),1,1)='r</code></td></tr>
<tr><td>Time blind</td><td><code>1' AND IF(ASCII(SUBSTR((SELECT db()),1,1))&gt;100, SLEEP(5), 0)</code></td></tr>
<tr><td>Out-of-band</td><td><code>LOAD_FILE</code> with a path that contains the password and the name of a server of the attacker. The database asks the DNS for this name, and the password leaves with the question</td></tr>
<tr><td>Second-order</td><td>A user name stored as <code>admin' --</code>, used later in another query</td></tr>
</tbody></table></div>`
    },
    {
      title: "Blind SQLi: reading a secret from yes or no",
      source: "Chapter 3, slide 54; TD4 question 7",
      html: `
<p>The ticket site has a small seat service that answers only <code>{"free": true}</code> or <code>{"free": false}</code>:</p>
<pre><code>SELECT 1 FROM seats WHERE code = '<b>INPUT</b>' AND sold = 0</code></pre>
<p>It shows no data, but the attacker can still read the staff table (the same database holds <code>staff(login, password_hash)</code>). They ask yes/no questions about the admin's hash, one character at a time:</p>
<pre><code>B-112' AND SUBSTR((SELECT password_hash FROM staff
        WHERE login='admin'),1,1) > '7' --</code></pre>
<p>If the seat still shows as free, the condition was true; if not, false. By narrowing the range, the attacker reads each character. The second video shows it. Points the exam likes:</p>
<ul>
<li><b>Start from a real free seat</b> (<code>B-112</code>), so the first part of the condition is genuine and the answer depends only on the injected part.</li>
<li>The hash has 64 hexadecimal characters, each one of 16 values. If every question halves what is left (for example <code>&gt; '7'</code>), <b>4 questions per character</b> are enough: 64 x 4 = <b>256 requests</b>. Trying the values one by one would need at most 64 x 16 = 1,024.</li>
<li>If the developer makes it <b>always answer true</b>, boolean-blind stops working, but <b>time-based</b> still does: add <code>IF(condition, SLEEP(2), 0)</code> and watch the delay.</li>
</ul>`
    },
    {
      title: "Second-order SQLi: the delayed trap",
      source: "Chapter 3, slide 54; TD4 question 6",
      html: `
<p>The dangerous input is not always used straight away. A fan registers with a chosen name. Registration is <b>safe</b>, a prepared statement:</p>
<pre><code>INSERT INTO fans (name, email, password_hash) VALUES (?, ?, ?)</code></pre>
<p>So the name is stored exactly as typed, including something like:</p>
<pre><code>x' UNION SELECT email, password_hash, 1 FROM fans --</code></pre>
<p>Nothing happens yet. But every month, a job builds each fan's purchase PDF by <b>concatenating the stored name</b> into a query:</p>
<pre><code>SELECT match_date, seat, price FROM orders
WHERE fan_name = '<b>STORED NAME</b>'</code></pre>
<p>Now the injection fires, and the monthly PDF carries the email and password hash of every fan. This is <b>second-order SQL injection</b>: stored safely, used unsafely later.</p>
<p><b>Why the prepared statement did not help:</b> it protected the <i>registration</i> query, not the <i>export</i> query. A prepared statement only protects the one query that uses it. The export must use a prepared statement too. The lesson: data is untrusted <b>every time</b> it enters a query, even data that already lives in your own database.</p>`
    },
    {
      title: "The real fix: parameterized queries",
      source: "Chapter 3, slides 55 and 56",
      html: `
<p>Every example above has one cure: never build a query by joining strings. Use a <b>prepared statement</b> (parameterized query), where the query structure is fixed first and the values are sent <b>separately</b>, as data that can never become code.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Vulnerable</th><th>Safe</th></tr></thead><tbody>
<tr><td><code>"… WHERE id=" + req.query.id</code></td><td><code>"… WHERE id=?", [req.query.id]</code></td></tr>
<tr><td><code>"… WHERE user='$_GET[user]'"</code></td><td><code>prepare("… WHERE user=?"); bind_param("s",$u)</code></td></tr>
<tr><td><code>"… WHERE id='%s'" % uid</code></td><td><code>execute("… WHERE id=%s", (uid,))</code></td></tr>
<tr><td><code>"… WHERE u='" + u + "'"</code></td><td><code>prepareStatement("… WHERE u=?"); setString(1, u)</code></td></tr>
<tr><td><code>"… WHERE id=" + id</code></td><td><code>"… WHERE id=@id"; Parameters.AddWithValue("@id", id)</code></td></tr>
</tbody></table></div>
<p><p>The rows are the five languages of the lecture: Node.js, PHP (MySQLi), Python, Java (JDBC) and ASP.NET C#. <small>MySQLi and <b>JDBC</b> (Java Database Connectivity) are the tools that speak to the database.</small> The idea is the same in all of them.</p>
The <code>?</code> or <code>%s</code> is a placeholder. The database receives the query and the values apart, so <code>admin' --</code> is treated as a literal name to search for, not as SQL. The structure of the query can no longer be changed by input.</p>
<p>Defence in depth around it:</p>
<ul>
<li><b>Least privilege for the database account</b>: the seat service should not be able to read the <code>staff</code> table at all.</li>
<li><b>Validate and canonicalise input</b> (an id is an integer, a code matches a pattern).</li>
<li><b>Do not expose raw database errors</b> to the user (they feed error-based SQLi).</li>
</ul>`
    },
    {
      title: "Testing for it",
      source: "Chapter 3, slide 43; TP4 exercise 2",
      html: `
<p>You find SQL injection by sending input that would change a query and watching the response. The classic first probes:</p>
<ul>
<li>A single quote <code>'</code> alone: if the page breaks or shows a database error, the input reaches the query unescaped.</li>
<li><code>' OR '1'='1</code> to test an always-true condition.</li>
<li>Different inputs that should give the same answer, to spot a blind difference.</li>
</ul>
<p><b>sqlmap</b> automates this. Given a URL and a parameter, it detects the injection, identifies the database, and can extract tables and columns. It supports every type above, including blind. In the lab, pointing it at the seat service's <code>code</code> parameter recovers the staff hashes without a single manual query.</p>
<pre><code>sqlmap -u "http://TARGET/api/seat?code=B-112" --dump</code></pre>
<p>It is a powerful tool, and illegal against systems you are not authorised to test. Use it only in your own lab.</p>`
    },
    {
      title: "Why a firewall is not the answer",
      source: "TD4 question 12; Chapter 3 slide 50",
      html: `
<p>After the audit, the club wants to add one WAF <small>(Web Application Firewall: a filter that reads the web requests before the server)</small> rule per flaw before the derby. It mostly cannot work.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Flaw</th><th>Can a WAF stop it?</th></tr></thead><tbody>
<tr><td><b>IDOR</b></td><td>No. The request is valid; only the application knows which ticket belongs to whom.</td></tr>
<tr><td><b>Second-order SQLi</b></td><td>Barely. The payload arrives as an ordinary name and only fires much later, inside the server.</td></tr>
<tr><td><b>Blind SQLi</b></td><td>Hard. Payloads can be encoded and mutated endlessly to dodge signatures.</td></tr>
<tr><td><b>SQLi in general</b></td><td>Partly, and unreliably. A filter buys time; it does not fix the bug.</td></tr>
</tbody></table></div>
<p>A WAF is a useful layer, but these are <b>logic and code</b> flaws. The real fix is in the application: parameterized queries, ownership checks, least privilege, validated input. Security must be built in, through code review, testing and secure defaults, not bolted on at the edge.</p>
<p>The theme of the chapter: the database is the prize, and it is protected not by hiding it but by writing every query so that <b>input can never become code</b>.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Web-app flaws</h3><table><tbody>
<tr><td>Cause</td><td>the app trusts user input</td></tr>
<tr><td>IDOR</td><td>change an id; no ownership check</td></tr>
<tr><td>SQLi</td><td>input built into a query as code</td></tr>
<tr><td>Login bypass</td><td>admin' -- or ' OR '1'='1</td></tr>
<tr><td>intval</td><td>stops SQLi, not IDOR</td></tr></tbody></table></div>
<div><h3>SQLi types</h3><table><tbody>
<tr><td>Error-based</td><td>data in the error message</td></tr>
<tr><td>Union</td><td>UNION SELECT other tables</td></tr>
<tr><td>Blind</td><td>infer from true/false or a delay</td></tr>
<tr><td>Out-of-band</td><td>DB contacts attacker (DNS/HTTP)</td></tr>
<tr><td>Second-order</td><td>stored now, runs in a later query</td></tr></tbody></table></div>
<div><h3>Key points</h3><ul>
<li>Blind SQLi reads a secret from yes/no: 4 questions per hex character, 256 for a 64-character hash.</li>
<li>Second-order: a prepared statement protects only its own query.</li>
<li>Fix: parameterized queries (values sent apart from the query).</li>
<li>Plus least privilege, input validation, hidden DB errors.</li></ul></div>
<div><h3>Testing and defence</h3><ul>
<li>Probe with a single quote, then ' OR '1'='1; sqlmap automates it.</li>
<li>A WAF cannot stop IDOR or logic flaws: the request is valid.</li>
<li>Security is built in (code), not bolted on (edge filter).</li>
<li>Input is untrusted every time it enters a query, even from your own DB.</li></ul></div>`,

  quiz: [
    { q: "What causes SQL injection?", points: 1,
      options: ["Keeping the passwords of the users in the database without any hash", "Building a query by joining untrusted input into the command string", "Opening more connections than the database can accept at one time", "Sending the query to the database without a TLS certificate"], answer: [1],
      why: "When input is concatenated into SQL, the database parses it as part of the command, so input can change the query's structure." },
    { q: "What is the main fix for SQL injection?", points: 1,
      options: ["A longer password", "Prepared statements (parameterized queries)", "Blocking the single-quote character only", "Disabling cookies"], answer: [1],
      why: "A prepared statement fixes the query structure first and sends values separately, so input is always data, never code." },
    { q: "What does the username admin' -- do in a vulnerable login query?", points: 1,
      options: ["It is only a strange name, so the server answers: unknown user", "It comments out the password check, so the attacker enters as admin", "It deletes the users table, so nobody can log in any more", "It encrypts the end of the query, so the server cannot read it"], answer: [1],
      why: "The -- starts a SQL comment, so the AND pass='…' part is ignored and the database returns the admin row without a password." },
    { q: "What is an Insecure Direct Object Reference (IDOR)?", points: 1,
      options: ["Reaching another user's object by changing an identifier, with no ownership check", "Sending SQL in a login field, when the query is built with text", "Using the session of another user, when the cookie is not protected", "Sending many requests for one object, when there is no rate limit"], answer: [0],
      why: "The identifier (such as a ticket id) is used without checking that the object belongs to the logged-in user." },
    { q: "What is the goal of union-based SQL injection?", points: 1,
      options: ["To add so many rows that the database server stops", "To add a UNION SELECT that returns data from other tables", "To add a user account that has the administrator role", "To add a delay that shows if the condition is true"], answer: [1],
      why: "UNION SELECT adds the attacker's own query to the original, returning data from tables the page never intended to show." },
    { q: "In blind SQL injection, how does the attacker get data when the page shows none?", points: 1,
      options: ["By reading the comments that the developer left in the HTML", "By inferring it from true/false differences or from time delays", "By trying passwords until one of them opens the database", "By asking for the page again until the data appears by chance"], answer: [1],
      why: "A page that merely looks different for a true vs false condition, or that pauses on a true condition, leaks data one step at a time." },
    { q: "A page does $id = intval($_GET['id']) before using id in a query. What does intval protect against here?", points: 1,
      options: ["It protects against SQL injection in that parameter, but not against IDOR", "It protects against IDOR in that parameter, but not against SQL injection", "It protects against SQL injection and against IDOR in that parameter", "It only changes how the number is shown, so it protects against neither"], answer: [0],
      why: "Forcing an integer stops SQL being smuggled into the parameter, but the request can still ask for another user's object: the ownership check is separate." },
    { q: "What does error-based SQL injection rely on?", points: 1,
      options: ["Pages that need more time to answer", "Verbose database error messages that contain data", "Session cookies that never change", "Passwords that are kept without a hash"], answer: [1],
      why: "It forces the database into an error whose message leaks information, which is why raw DB errors should never be shown to users." },
    { q: "A seat service answers only {\"free\": true/false}, and its query also reaches the staff table. Which statements are true?", points: 2,
      options: ["The attacker can read the admin hash by asking yes/no questions, one character at a time", "Starting from a real free seat keeps the first condition genuine so the answer depends on the injected part", "If the service is changed to always answer true, a time-based (SLEEP) test can still read the hash", "Because it returns no data, the service is safe from SQL injection"], answer: [0, 1, 2],
      why: "A yes/no oracle leaks a secret bit by bit; a real free seat isolates the injected condition; and a time delay works even when the boolean answer is fixed. Returning no data does not make it safe." },
    { q: "A fan registers with a crafted name using a prepared statement, and a monthly job later concatenates that stored name into a query. Why did the prepared statement not prevent the injection?", points: 2,
      options: ["It only works with numbers, and the crafted name was made of letters", "It protects only its own query; the export joined the stored name into another one", "It only works the first time, and the export ran once every month", "It encrypts the name, and the export decrypted it before the query"], answer: [1],
      why: "This is second-order SQLi: the input was stored safely but re-used unsafely in a different query. Every query that uses the value must itself be parameterized." },
    { q: "Which code is safe from SQL injection?", points: 2,
      options: ["db.query(\"SELECT * FROM u WHERE id=\" + req.query.id)", "db.query(\"SELECT * FROM u WHERE id=?\", [req.query.id])", "\"SELECT * FROM u WHERE id='\" + id + \"'\"", "cmd.CommandText = \"SELECT * FROM T WHERE id=\" + id"], answer: [1],
      why: "Only the second uses a placeholder and sends the value separately. The others concatenate input into the query string." },
    { q: "Which measures reduce SQL injection and its impact?", points: 2,
      options: ["Use parameterized queries for every query", "Give the database account least privilege, so a service cannot read tables it does not need", "Validate and canonicalise input, and hide raw database errors", "Escape < and > in all output"], answer: [0, 1, 2],
      why: "Parameterized queries remove the bug; least privilege and validation limit the damage; hidden errors blunt error-based SQLi. Escaping angle brackets is an XSS defence, not an SQLi one." },
    { q: "Why can a web application firewall not reliably stop the IDOR on the ticket page?", points: 2,
      options: ["The request is encrypted with TLS, so the firewall cannot read the number", "The request is a perfectly valid one; only the application knows which ticket belongs to which fan", "The request uses POST, and the firewall only reads the address of a page", "The request is so short that the firewall lets it pass without a check"], answer: [1],
      why: "Downloading ticket 58214 is a normal, well-formed request. Ownership is application knowledge the WAF does not have, so the fix must be in the code." },
    { q: "What is the quickest first probe to tell whether a parameter reaches a SQL query unescaped?", points: 2,
      options: ["Send a very long text and see if the page becomes slow", "Send a single quote ' and see if the page errors or breaks", "Send a valid login and see if the page says hello", "Send the same request ten times and see if it is blocked"], answer: [1],
      why: "A lone quote unbalances the SQL string, so a database error or a broken page is a strong sign the input reaches the query. sqlmap automates this and the rest." }
  ]
});
