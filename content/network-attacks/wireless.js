RS.chapter("network-attacks", "wireless", {
  lead: "Why a network you cannot touch is harder to protect, and what WPA2 and WPA3 (Wi-Fi Protected Access, versions 2 and 3) really defend. You follow a hotel where someone sets up a copy of the guest Wi-Fi.",

  /* Paste a YouTube link here to show the Video section. Empty = hidden. */
  youtube: "",

  course: [
    {
      title: "Why Wi-Fi is different",
      source: "Chapter 2-5, slides 18 and 19",
      html: `
<p>On a wired network, an attacker needs to plug in. On Wi-Fi, the signal travels through walls, so anyone <b>within range</b> can listen or send. The defence moves from “control the sockets” to “control the radio and the keys”.</p>
<p>Everything on this page is a simulation, in a fictional hotel.</p>
<p>Two shapes of network:</p>
<ul>
<li><b>Ad hoc</b>: devices talk directly to each other, with no central device.</li>
<li><b>Infrastructure</b>: every message goes through an <b>access point</b> (AP), which plays the role a switch plays on a cable. This is the normal case, and the one used here.</li>
</ul>
<div class="scroll"><table class="stack"><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>SSID</b> <small>(Service Set Identifier)</small></td><td>The name of the network, for example HOTEL-GUEST</td></tr>
<tr><td><b>BSSID</b> <small>(Basic Service Set Identifier)</small></td><td>The MAC address <small>(Media Access Control: the hardware address)</small> of one access point's radio. Several APs can share one SSID, each with its own BSSID</td></tr>
<tr><td><b>Beacon</b></td><td>A frame the AP sends out all the time to announce the network</td></tr>
<tr><td><b>Station (STA)</b></td><td>A client device: a phone, a laptop</td></tr>
</tbody></table></div>`
    },
    {
      title: "Joining a network: three steps",
      source: "Chapter 2-5, slides 20 and 21",
      html: `
<p>802.11 separates joining into stages. Keep them apart, because different attacks hit different stages.</p>
<ol>
<li><b>Discovery.</b> The client hears beacons, or sends a probe. It learns the SSID, the BSSID and the security.</li>
<li><b>Authentication (802.11).</b> The client sends a request, the AP answers. With <b>Open System</b> (used by WPA2) this step checks <i>nothing</i>. With WPA3-Personal it already checks the password here.</li>
<li><b>Association.</b> The client asks to associate with its capabilities, the AP accepts. On WPA2 and WPA3, the keys are then set by the <b>four-way handshake</b>.</li>
</ol>
<p>The word “authentication” in step 2 is misleading on WPA2: it proves nothing. The real proof of the password happens later, in the handshake.</p>
<h4>Personal and Enterprise</h4>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>WPA2-Personal</th><th>WPA2-Enterprise</th></tr></thead><tbody>
<tr><td>Secret</td><td>One shared password, the same for everyone</td><td>A personal account for each user</td></tr>
<tr><td>How it checks</td><td>The password builds the keys</td><td><b>802.1X</b> <small>(no login, no network)</small> with a server (usually RADIUS<small>, which checks the user names</small>) behind the AP</td></tr>
<tr><td>Risk</td><td>Everyone who has the password is “inside”</td><td>Keys differ for each user and session</td></tr>
</tbody></table></div>`
    },
    {
      title: "WEP, WPA, WPA2, WPA3",
      source: "Chapter 2-5, slide 22",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Standard</th><th>Keep in mind</th></tr></thead><tbody>
<tr><td><b>WEP</b> <small>(Wired Equivalent Privacy)</small></td><td>Broken. Cracked in minutes. Must never be used.</td></tr>
<tr><td><b>WPA</b> <small>(Wi-Fi Protected Access)</small></td><td>TKIP <small>(Temporal Key Integrity Protocol)</small>, better than WEP but still based on RC4 <small>(an old cipher)</small> and attacked. Deprecated.</td></tr>
<tr><td><b>WPA2</b></td><td>Strong AES <small>(Advanced Encryption Standard: the usual way to encrypt data, with one shared key)</small> encryption, on almost every device. Weak points: a captured handshake allows <b>offline</b> password guessing; management frames are unprotected; KRACK <small>(Key Reinstallation Attack: it forces a client to use a key again)</small> on unpatched devices.</td></tr>
<tr><td><b>WPA3</b></td><td>Protects against offline guessing, makes <b>Protected Management Frames</b> mandatory. Limits: old devices do not support it, and a mixed WPA2/WPA3 network keeps WPA2's weaknesses.</td></tr>
</tbody></table></div>
<p>The exam theme: WPA2 encryption (AES) is still strong. Its problems are around it, in the password and in the unprotected management frames. WPA3 fixes those two.</p>
<div class="extra"><p><b>Extra</b> An open hotspot can still be encrypted with <b>Wi-Fi Enhanced Open</b> (OWE<small>, Opportunistic Wireless Encryption</small>): each client gets its own key with no password, so neighbours cannot read each other. It is separate from WPA3.</p></div>`
    },
    {
      title: "Listening first: Wi-Fi reconnaissance",
      source: "Chapter 2-5, slides 23 and 24",
      html: `
<p>Every attack on Wi-Fi starts by listening. Radio waves pass through the walls, so the attacker does not need to enter the building or to touch a cable.</p>
<p>An access point sends <b>beacon frames</b> all the time. A beacon gives the network name (SSID), the supported rates, the type of encryption and the capabilities of the access point. An attacker who only collects these frames can draw the map of all the networks of a company, and sends nothing: this reconnaissance is <b>passive</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Tool</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>Kismet</b></td><td>Passive detector and sniffer. Finds hidden SSIDs and the connected clients</td></tr>
<tr><td><b>NetSpot</b>, <b>WiFi Explorer</b>, <b>inSSIDer</b></td><td>Measure the signal and show which channels are used</td></tr>
<tr><td><b>Aircrack-ng</b> suite</td><td>Discovery, and also the later phases of an attack</td></tr>
</tbody></table></div>`
    },
    {
      title: "The WPA2 four-way handshake",
      source: "Chapter 2-5, slides 29 to 31",
      html: `
<p>Before it starts, both sides already share a secret, the <b>PMK</b> (Pairwise Master Key). In WPA2-Personal it is computed from the Wi-Fi password and the SSID. The PMK is <b>never sent over the air</b>. The handshake has three goals: build a fresh key for this session, prove that both sides know the PMK, and give the client the group key.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Message</th><th>Who</th><th>What it carries</th></tr></thead><tbody>
<tr><td>1</td><td>AP → client</td><td><b>ANonce</b>, a random number <small>(nonce: a number used only once; A for the access point)</small>, in the clear. The client now has the PMK, both MAC addresses, the ANonce, and makes its own <b>SNonce</b> <small>(S for the station)</small>. From these it computes the <b>PTK</b> <small>(Pairwise Transient Key: the key of this client for this connection)</small>.</td></tr>
<tr><td>2</td><td>client → AP</td><td><b>SNonce</b> and a <b>MIC</b> <small>(Message Integrity Code)</small>, a short code made with the PTK. The MIC proves the client knows the PMK, without sending it.</td></tr>
<tr><td>3</td><td>AP → client</td><td>The AP computes the same PTK, checks the MIC, and sends the <b>GTK</b> (group key<small>, Group Temporal Key</small>), encrypted. Its own MIC proves the AP knows the password too, so a fake AP with no password fails here.</td></tr>
<tr><td>4</td><td>client → AP</td><td>Confirmation. Both install the PTK and encrypt everything from now on.</td></tr>
</tbody></table></div>
<p>Two names to hold: <b>PTK</b> protects this one client's traffic; <b>GTK</b> protects broadcast traffic and is shared by all clients.</p>`
    },
    {
      title: "Offline password cracking",
      source: "Chapter 2-5, slides 25 and 31; TP3 exercise 2",
      html: `
<p>Messages 1 and 2 travel in the clear. An attacker in range can capture the two nonces, the two MAC addresses and the MIC. The password itself is not in them.</p>
<p>But that is enough to guess the password <b>at home</b>, with no access point and no risk of being seen. For each word in a list, the attacker computes PMK, then PTK, then the MIC. When the computed MIC equals the captured one, the word is the password.</p>
<pre><code>Capture a handshake, then test a wordlist offline:
  aircrack-ng -w wordlist.txt office-wifi.cap</code></pre>
<p>This is why, on WPA2-Personal, the <b>password is the real defence</b>. AES is not the weak point; a short or common password is.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Password</th><th>Guesses to try them all</th><th>Why</th></tr></thead><tbody>
<tr><td>8 lowercase letters</td><td>26<sup>8</sup>, about 2 × 10<sup>11</sup></td><td>A good computer finishes this in a few hours</td></tr>
<tr><td>12 letters and digits, mixed case</td><td>62<sup>12</sup>, about 3 × 10<sup>21</sup></td><td>Far out of reach by brute force</td></tr>
</tbody></table></div>
<p>A password in the attacker's wordlist is found at once, whatever its length. Length only helps against brute force, not against a common word.</p>`
    },
    {
      title: "Deauthentication: the push off the network",
      source: "Chapter 2-5, slide 26; TD3 exercise 2, question 5",
      html: `
<p>Why can an attacker who does not know the password still capture a handshake? Because the handshake happens when a client <b>joins</b>. The attacker simply forces a client to rejoin.</p>
<p>A <b>deauthentication frame</b> tells a client it is disconnected. In the original 802.11, management frames are <b>not protected</b>: they carry no proof of who sent them. So a client cannot tell a forged frame from a real one, and it obeys.</p>
<ol>
<li>The attacker sends a deauth frame that seems to come from the AP's BSSID.</li>
<li>The client disconnects and reconnects at once.</li>
<li>The new four-way handshake happens, and the attacker captures it.</li>
</ol>
<p>Sent again and again, deauth frames also become a <b>denial of service</b>: clients can never stay connected. The fix is <b>802.11w, Protected Management Frames</b> (PMF), which WPA3 makes mandatory. The second video shows a flood used to push clients onto a copy of the network.</p>`
    },
    {
      title: "Evil twin and rogue access points",
      source: "Chapter 2-5, slide 27; TD3 exercise 2, questions 1, 2 and 6",
      html: `
<p>An <b>evil twin</b> is a rogue access point that copies a real network's SSID, often with a stronger signal. Clients that join it send all their traffic through the attacker.</p>
<p>To copy a <b>WPA2-Personal</b> network, the attacker must either know the shared password, or run an <b>open</b> copy with a fake login page that asks for it.</p>
<p>Tools named in the lecture: Airgeddon, Wifiphisher, Bettercap and BeEF <small>(Browser Exploitation Framework)</small>.</p>
<h4>Finding the odd access point</h4>
<p>In the hotel scenario, all the real equipment is from one manufacturer, so the real BSSIDs share their first three bytes, the <b>OUI</b> (Organizationally Unique Identifier). A BSSID with a different OUI, offering the hotel's SSID, is strong evidence of a rogue AP. It is not proof: a big maker can hold several OUIs, and an attacker can copy a BSSID. Signal strength and channel prove nothing; they only depend on where you stand.</p>
<p>Once a client is on the evil twin, the attacker sees HTTPS metadata only. With <b>SSL stripping</b> <small>(Secure Sockets Layer: the old name of the encryption of HTTPS)</small> it tries to keep the victim on plain HTTP and read passwords. It fails if the browser insists on HTTPS for that site, through <b>HSTS</b> (HTTP Strict Transport Security).</p>`
    },
    {
      title: "The shared key does not protect guests from each other",
      source: "TD3 exercise 2, questions 3 and 4",
      html: `
<p>The hotel prints one WPA2-Personal key on a card in every room. So every guest has the key. What does that mean for one guest who wants to read another's traffic?</p>
<ul>
<li>With the key, a guest can join the network and read <b>broadcast</b> traffic, which uses the group key (GTK) that everyone gets.</li>
<li>The key alone does <b>not</b> read another guest's own traffic. Each client has its own PTK, built from the password <b>and</b> the two nonces of its handshake.</li>
<li>So the guest must also <b>capture the target's four-way handshake</b>. To force it, they send that client a deauth frame; it reconnects and the handshake is captured. With the key and that handshake, they compute the client's PTK and read its traffic.</li>
</ul>
<p>One key shared by all therefore gives the guests no protection from each other.</p>
<h4>Why Enterprise is different</h4>
<p>On <b>WPA2-Enterprise</b> there is no shared key. Each person logs in, and their keys come from that login, inside its own encrypted exchange. Capturing another person's handshake is useless: the attacker does not have the secret to compute the key. Even the attacker's own account gives only their own keys and the group key. To attack others, the attacker would instead stand up a rogue login page, or join and attack from inside, for example by ARP <small>(Address Resolution Protocol: it finds the hardware address that belongs to an IP address)</small> spoofing.</p>`
    },
    {
      title: "KRACK: the protocol itself was wrong",
      source: "Chapter 2-5, slides 28 and 32",
      html: `
<p><b>KRACK</b> (Key Reinstallation Attack, 2017) found a flaw in the WPA2 <b>standard</b>, in the four-way handshake, not in AES.</p>
<ol>
<li>The handshake runs normally until message 4.</li>
<li>The attacker blocks message 4, so the AP thinks it was lost and <b>resends message 3</b>.</li>
<li>The client treats this as a retry and <b>reinstalls the key it is already using</b>. Reinstalling resets the packet counter (the nonce).</li>
<li>Reusing a nonce with the same key breaks the encryption: the attacker can replay, decrypt, or forge some frames.</li>
</ol>
<p><b>Software patches</b> fixed this on both clients and access points. The lesson for the exam: a protocol can fail even when its encryption is strong. Strong AES did not save WPA2 from a mistake in the handshake.</p>`
    },
    {
      title: "Jamming and flooding",
      source: "Chapter 2-5, slide 33",
      html: `
<p>Some attacks do not read anything. They only deny the service, and encryption does not stop them.</p>
<ul>
<li><b>Jamming</b>: noise on the radio channel. A physical-layer attack; nothing on the network can fix it, only finding the source.</li>
<li><b>Beacon flooding</b>: tools such as mdk3 or mdk4 send thousands of fake SSIDs, to confuse clients and scanners.</li>
<li><b>Authentication or association floods</b>: a huge number of join requests exhaust the AP's memory and CPU.</li>
</ul>
<p>These work <b>even with strong encryption</b>, and <b>PMF does not stop them</b>: they do not forge management frames of an existing session, they drown the radio or the AP.</p>`
    },
    {
      title: "Detection and defence",
      source: "Chapter 2-5, slides 22, 26, 27 and 33; TD3 exercise 2, questions 5, 7 and 9",
      html: `
<h4>Detecting the attacks of this chapter</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Sign</th><th>What it shows</th></tr></thead><tbody>
<tr><td>A known SSID from an <b>unknown BSSID</b>, or on an unexpected channel</td><td>A rogue access point, found by a <b>WIDS</b> (wireless intrusion detection system)</td></tr>
<tr><td>Hundreds of <b>deauth frames</b> in a short time</td><td>Clients are being forced off: a deauth flood or a handshake capture</td></tr>
<tr><td>Thousands of new SSIDs appearing</td><td>Beacon flooding</td></tr>
</tbody></table></div>
<h4>Protections, and what each one stops</h4>
<div class="scroll"><table class="stack"><thead><tr><th>Measure</th><th>What it stops</th></tr></thead><tbody>
<tr><td><b>WPA3</b>, or WPA2 with a long random password</td><td>Offline password guessing</td></tr>
<tr><td><b>Protected Management Frames</b> (802.11w)</td><td>Forged deauth and disassociation frames</td></tr>
<tr><td><b>WPA2-Enterprise</b> (802.1X), personal accounts</td><td>One guest reading another's traffic; one leaked password opening the whole network</td></tr>
<tr><td><b>Check the server certificate</b> (Enterprise), <b>HSTS</b> in the browser</td><td>Rogue login pages and SSL stripping</td></tr>
<tr><td><b>WIDS</b> and watching deauth counts</td><td>Evil twins and deauth floods, after the fact</td></tr>
<tr><td><b>A VPN</b> <small>(Virtual Private Network: an encrypted tunnel)</small> that carries all the traffic</td><td>Reading of content on an untrusted network; not jamming or metadata</td></tr>
</tbody></table></div>
<p>Jamming and flooding have no clean fix on the network: strong encryption does not help, and PMF does not either. You locate the source, or move channel.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Words to hold</h3><table><tbody>
<tr><td>SSID / BSSID</td><td>network name / one AP's radio address</td></tr>
<tr><td>PMK</td><td>from password + SSID; never sent</td></tr>
<tr><td>PTK / GTK</td><td>one client's key / the group key</td></tr>
<tr><td>Handshake</td><td>1 ANonce, 2 SNonce+MIC, 3 GTK, 4 done</td></tr>
<tr><td>PMF</td><td>802.11w: protects management frames</td></tr></tbody></table></div>
<div><h3>Attacks</h3><table><tbody>
<tr><td>Deauth</td><td>forged frame forces a reconnect</td></tr>
<tr><td>Offline crack</td><td>capture handshake, guess password at home</td></tr>
<tr><td>Evil twin</td><td>same SSID, rogue BSSID, stronger signal</td></tr>
<tr><td>KRACK</td><td>reinstall the key, reuse a nonce</td></tr>
<tr><td>Jamming, flooding</td><td>deny service; PMF and AES do not stop them</td></tr></tbody></table></div>
<div><h3>Reasoning</h3><ul>
<li>WPA2 AES is strong. The weak points are the password and the unprotected frames.</li>
<li>Messages 1 and 2 are in the clear: enough to guess the password offline.</li>
<li>One shared key: guests can read each other after a deauth + capture.</li>
<li>Enterprise: keys per user, so a captured handshake is useless.</li>
<li>A rogue AP is found by its BSSID (OUI), not by signal or channel.</li></ul></div>
<div><h3>Defence</h3><ul>
<li>WPA3, or a long random WPA2 password: stops offline guessing.</li>
<li>PMF (802.11w): stops forged deauth.</li>
<li>WPA2-Enterprise: personal accounts, keys per user.</li>
<li>HSTS and checking the server certificate: stop SSL stripping and fake logins.</li>
<li>Jamming and floods: no network fix; locate the source.</li></ul></div>`,

  quiz: [
    { q: "What is a BSSID?", points: 1,
      options: ["The name that the network shows to everybody", "The MAC address of one access point's radio", "The password that all the clients share", "The key that encrypts the group traffic"], answer: [1],
      why: "The SSID is the name. Several access points can share one SSID, and each has its own BSSID." },
    { q: "On a WPA2 network, what does the 802.11 authentication step (Open System) check?", points: 1,
      options: ["Nothing; the password is proved later, in the handshake", "The password; a wrong one stops the client at once", "The certificate of the server, before any other message", "The MAC address of the client, against a list"], answer: [0],
      why: "With Open System, this step checks nothing. The four-way handshake proves the password afterwards. WPA3-Personal checks it earlier." },
    { q: "In WPA2-Personal, how is the PMK obtained, and is it sent over the air?", points: 1,
      options: ["Chosen by the access point and sent in message 1", "Computed from the password and the SSID, and never sent", "Chosen by the RADIUS server and sent in message 3", "Computed from the GTK and sent in encrypted form"], answer: [1],
      why: "Both sides compute the PMK from the password and the network name. It never travels; only nonces and MICs do." },
    { q: "Why does an unpatched WPA2 device stay exposed to forged deauthentication frames?", points: 1,
      options: ["The AES key is too short, so it can be guessed in a few minutes", "Management frames are not protected, so nobody checks who sent them", "The password travels in clear text during the handshake", "The group key is used again for each new client"], answer: [1],
      why: "In the original 802.11, management frames carry no proof of the sender, so a client obeys a forged deauth. 802.11w (PMF) fixes this." },
    { q: "What does an evil twin copy from the real network?", points: 1,
      options: ["Its SSID", "Its BSSID's manufacturer code, always", "Its RADIUS server", "Its group key"], answer: [0],
      why: "The evil twin uses the same SSID (name), usually with a stronger signal. Its BSSID is its own, which is how it can be detected." },
    { q: "What does Protected Management Frames (802.11w) stop?", points: 1,
      options: ["Noise that jams the whole radio channel", "Offline guessing of a weak password", "Forged deauthentication and disassociation frames", "Beacons that announce hundreds of false networks"], answer: [2],
      why: "PMF authenticates management frames of a session, so forged deauth frames are rejected. It does not stop jamming or floods." },
    { q: "Which messages of the four-way handshake let an attacker guess the password offline?", points: 1,
      options: ["Messages 3 and 4, which carry the group key in the clear", "None of the four, because the password itself is never sent", "Messages 1 and 2, which carry the nonces and the MIC in the clear", "The beacon, which carries the name and the hash of the password"], answer: [2],
      why: "Messages 1 and 2 travel in the clear. With both nonces, both MAC addresses and the MIC, the attacker tests passwords at home." },
    { q: "What did KRACK exploit?", points: 1,
      options: ["A weakness in AES that shows part of the plain text", "A flaw in the four-way handshake that makes a key be reinstalled", "A default password that many access points still use", "A management frame that disconnects all the clients"], answer: [1],
      why: "By forcing message 3 to be resent, the client reinstalls a key in use and resets the nonce counter. AES itself was not broken." },
    { q: "A survey shows HOTEL-GUEST from a BSSID whose manufacturer code (OUI) differs from the hotel's equipment, plus hundreds of deauth frames. What is the best reading?", points: 2,
      options: ["A second access point of the hotel, bought from another supplier", "A rogue access point, with a deauth flood pushing clients to it", "A KRACK attack, with a key that is installed a second time", "A jammer, which fills the channel with noise"], answer: [1],
      why: "A known SSID from an unknown BSSID points to a rogue AP, and the deauth flood forces clients off the real one. The odd OUI is the evidence, not the signal." },
    { q: "A hotel prints one WPA2-Personal key on a card in every room. Which statements are true for a guest who wants to read another guest's traffic?", points: 2,
      options: ["The key alone lets them read another guest's own traffic", "They must also capture that guest's four-way handshake", "They can force the handshake with a deauth frame", "WPA2-Enterprise would make this attack useless"], answer: [1, 2, 3],
      why: "Each client has its own PTK, built from the password and its nonces, so the key alone is not enough. A deauth forces a fresh handshake to capture. With Enterprise there is no shared key, so the capture is useless." },
    { q: "Which attacks still work against a WPA2 network with a strong password and PMF enabled?", points: 2,
      options: ["Offline password guessing", "Forged deauthentication", "Channel jamming", "Beacon or authentication flooding"], answer: [2, 3],
      why: "A strong password defeats offline guessing, and PMF blocks forged deauth. Jamming and flooding deny the service without forging session frames, so they still work." },
    { q: "On WPA2-Enterprise, why does capturing another user's handshake not reveal their traffic?", points: 2,
      options: ["Enterprise has no handshake, so there is nothing to capture", "The keys come from each user's own login, so there is no shared secret to guess", "The handshake is encrypted with the GTK, which the attacker never sees", "The access point changes its password every time a user connects"], answer: [1],
      why: "Each user's keys derive from their personal 802.1X login, inside its own protected exchange. There is no shared password to turn the capture into a key." },
    { q: "At a given speed, trying every 8-lowercase-letter password takes a few hours, but every 12-character mixed password is out of reach. Yet a weak WPA2 password can still fall in seconds. Why?", points: 2,
      options: ["A short password makes the access point use a weaker form of AES", "A password in the attacker's wordlist is found at once, whatever its length", "The handshake shows the length of the password to everybody", "The access point answers faster when the password is short"], answer: [1],
      why: "Length only helps against brute force. A common word or a leaked password is tried directly from a list and matches immediately." },
    { q: "A guest on the hotel's evil twin uses a VPN that carries all of their traffic, DNS included. What does the attacker still learn?", points: 2,
      options: ["The pages that the guest reads, but not the forms they fill in", "The passwords of the guest, by removing the TLS from each page", "That a VPN is used, the VPN server's address, the timing and the volume", "Nothing at all, because a VPN also hides its own server"], answer: [2],
      why: "Everything travels in one encrypted tunnel, so content, website names and DNS queries are hidden and SSL stripping fails. The fact of the VPN, its server, the timing and the amount of data still show." }
  ]
});
