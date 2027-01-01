/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/network-scanning", [
 {
  "n": 1,
  "title": "SYN scan: three ports, three answers",
  "length": 103,
  "words": [
   "SYN",
   "SSH",
   "ACK",
   "RST"
  ],
  "steps": [
   {
    "t": 9.57,
    "title": "Before the scan",
    "text": "SSH listens on port 22. Nothing listens on port 23. A database listens on 3306, but the firewall drops everything sent to that port."
   },
   {
    "t": 23.98,
    "title": "Port 22: a SYN",
    "text": "Port 22 first. The scanner sends a SYN, as if it wanted to connect. The server creates a half-open entry for this connection."
   },
   {
    "t": 33.97,
    "title": "Port 22 is open",
    "text": "The server answers SYN-ACK. That is enough: a program is listening, so the port is open."
   },
   {
    "t": 41.18,
    "title": "No final ACK",
    "text": "The scanner does not finish the handshake. It sends a RST instead, and the entry disappears. The SSH program saw nothing, so its log is still empty."
   },
   {
    "t": 53.12,
    "title": "Port 23 is closed",
    "text": "Now port 23. The SYN passes the firewall, but no program listens there. The server answers RST at once. An answer that says no: the port is closed."
   },
   {
    "t": 66.08,
    "title": "Port 3306: silence",
    "text": "Now port 3306. The firewall drops the SYN, and says nothing. The scanner waits, then tries again. Still no reply."
   },
   {
    "t": 77.56,
    "title": "Port 3306 is filtered",
    "text": "The result is filtered. It does not say if a service is running behind the firewall. The waiting is also why filtered ports make a scan slow."
   },
   {
    "t": 88.92,
    "title": "Not invisible",
    "text": "Open, closed, filtered. The SSH log is empty, but the scan was not invisible. The firewall can log the two packets that it dropped, and a capture would show every packet."
   }
  ]
 },
 {
  "n": 2,
  "title": "The firewall that reacts to a scan",
  "length": 98,
  "words": [
   "SYN"
  ],
  "steps": [
   {
    "t": 9.11,
    "title": "The rule",
    "text": "Four services run here. Ports 22 and 80 are for everybody. The rule is simple: more than one hundred SYN in one minute, and the address is blocked on ports 5432 and 8080, for thirty minutes."
   },
   {
    "t": 27.27,
    "title": "09:20, a fast scan",
    "text": "Twenty past nine. A fast scan of all the ports. The firewall counts more than sixty-five thousand SYN packets in this minute."
   },
   {
    "t": 37.6,
    "title": "All four ports answer",
    "text": "But the block only starts at the next minute. So this first scan still gets every answer: four open ports."
   },
   {
    "t": 45.79,
    "title": "09:21, the block starts",
    "text": "One minute later, the firewall blocks the scanner on ports 5432 and 8080. Nobody tells the scanner."
   },
   {
    "t": 56.72,
    "title": "09:31, the same scan",
    "text": "The same fast scan again. Ports 22 and 80 still answer. But the packets to 5432 and 8080 stop at the firewall. No reply, so nmap says filtered."
   },
   {
    "t": 73.14,
    "title": "10:40, a slow scan",
    "text": "Later, the block has expired. This scan sends only four packets, slowly. The count stays far below one hundred, and all four ports answer."
   },
   {
    "t": 84.18,
    "title": "What to remember",
    "text": "Nobody changed the server. The first scan changed the answers of the second one. And a limit per minute misses slow scans, so keep the logs and look at them over a longer time."
   }
  ]
 }
]);
