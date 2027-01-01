/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/sniffing-spoofing", [
 {
  "n": 1,
  "title": "ARP poisoning: getting in the middle",
  "length": 114,
  "words": [
   "ARP",
   "MAC",
   "VLAN"
  ],
  "steps": [
   {
    "t": 7.33,
    "title": "Before the attack",
    "text": "Each machine keeps a small table, the ARP cache. Both tables are right. The laptop knows that the server is at MAC address BB, and the server knows that the laptop is at AA."
   },
   {
    "t": 21.39,
    "title": "Normal traffic",
    "text": "The laptop opens the intranet. The frame is addressed to BB, so the switch sends it only to the server. The intruder is on the same switch, but receives nothing."
   },
   {
    "t": 33.63,
    "title": "The first lie",
    "text": "Now the intruder sends an ARP reply that nobody asked for. It says: the server is at EE. ARP checks nothing, so the laptop replaces the right entry."
   },
   {
    "t": 45.45,
    "title": "The second lie",
    "text": "Then the same lie in the other direction. The laptop is at EE. Now both sides believe that the other one is at the intruder's address."
   },
   {
    "t": 56.38,
    "title": "The login",
    "text": "The employee logs in. The IP address is right, but the laptop writes EE on the frame. The switch does its job, and delivers it to the intruder. The site uses plain HTTP, so the password is readable."
   },
   {
    "t": 72.57,
    "title": "Forwarded, unchanged",
    "text": "The intruder forwards the packet to the server, and the answer comes back the same way. The login works, and the employee notices nothing. This is interception."
   },
   {
    "t": 84.33,
    "title": "The evidence",
    "text": "The entries expire, so the intruder must repeat the lies again and again. This is also the best evidence: one MAC address keeps claiming two IP addresses."
   },
   {
    "t": 96.43,
    "title": "The defences",
    "text": "Three defences. Dynamic ARP Inspection on the switch blocks the forged replies. HTTPS hides the password, even with an intruder in the middle. And another VLAN keeps the intruder away from these machines."
   }
  ]
 },
 {
  "n": 2,
  "title": "A rogue DHCP server, then a false DNS answer",
  "length": 101,
  "words": [
   "DHCP",
   "DNS",
   "ACK",
   "802.1X"
  ],
  "steps": [
   {
    "t": 9.45,
    "title": "No settings",
    "text": "The laptop starts with nothing. It does not know any server, so it must ask everybody."
   },
   {
    "t": 16.13,
    "title": "DISCOVER",
    "text": "It sends a DHCP discover, by broadcast. Every machine on the segment receives it, including the intruder."
   },
   {
    "t": 24.92,
    "title": "Two offers",
    "text": "The intruder answers first, after about three milliseconds. It offers an address, and names itself as gateway and as DNS server. The real server answers after forty milliseconds. Its offer is honest, but late."
   },
   {
    "t": 40.72,
    "title": "REQUEST",
    "text": "The laptop does not compare the offers. It broadcasts its choice. The server identifier, option fifty-four, names the intruder. This field is the proof to look for in a capture."
   },
   {
    "t": 54.42,
    "title": "ACK",
    "text": "The intruder confirms, and the laptop applies all the settings together. From now on, its traffic to the outside goes to the intruder."
   },
   {
    "t": 64.09,
    "title": "The false DNS answer",
    "text": "The laptop asks for the address of the intranet. The true answer ends with dot twenty. But the intruder answers with its own address. The employee types the right name, and arrives on a false site."
   },
   {
    "t": 78.4,
    "title": "The defences",
    "text": "The messages are invented, so this is fabrication. With 802.1X, an unknown machine cannot even use the wall socket. With HTTPS, the false site cannot show a valid certificate. And DHCP snooping lets the switch drop server messages from an ordinary port."
   }
  ]
 }
]);
