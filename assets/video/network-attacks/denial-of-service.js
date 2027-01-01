/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/denial-of-service", [
 {
  "n": 1,
  "title": "SYN flood: the table fills up",
  "length": 117,
  "words": [
   "SYN",
   "ACK"
  ],
  "steps": [
   {
    "t": 7.31,
    "title": "The server is waiting",
    "text": "This server keeps a record of every connection that is not finished yet. The records live in a small table. To keep the drawing simple, ours has only three places. Real tables are much larger."
   },
   {
    "t": 22.1,
    "title": "A normal connection",
    "text": "A student connects. The browser sends a SYN, which means: I want to talk. The server writes the connection in place one, answers with a SYN-ACK, and waits."
   },
   {
    "t": 33.57,
    "title": "The handshake ends",
    "text": "The student sends the final ACK, and the handshake is complete. Place one is free again. A normal connection uses the table only for a very short time."
   },
   {
    "t": 45.52,
    "title": "The flood",
    "text": "Now the attacker wakes up infected laptops. They send SYN packets with false source addresses. Each one takes a place in the table. The server answers, but nobody replies, because those addresses never asked for anything."
   },
   {
    "t": 62,
    "title": "The table is full",
    "text": "One more SYN, and the table is full. The packets are tiny, so the link is almost empty. But the server has no place left."
   },
   {
    "t": 71.84,
    "title": "A real user is refused",
    "text": "Another student tries to connect. There is no place to write the connection, so the SYN is dropped. For this student, the platform is unreachable."
   },
   {
    "t": 82.35,
    "title": "The defence: SYN cookies",
    "text": "The defence is called SYN cookies. The server stops writing in the table. It hides the information inside the number of the SYN-ACK. That number is the cookie."
   },
   {
    "t": 94.94,
    "title": "The cookie comes back",
    "text": "The student's ACK brings the cookie back. The server checks it, and opens the connection, even with a full table. False addresses never send an ACK, so they cost the server no memory."
   },
   {
    "t": 108.22,
    "title": "Remember",
    "text": "So remember. A SYN flood uses up the table, not the bandwidth. And the answer is SYN cookies."
   }
  ]
 },
 {
  "n": 2,
  "title": "Random names: the site works, nobody finds it",
  "length": 90,
  "words": [
   "DNS",
   "TTL"
  ],
  "steps": [
   {
    "t": 7.29,
    "title": "The cache",
    "text": "To open the exam platform, a browser needs its address. The resolver already has it in its cache, for sixty seconds. This time is called the TTL."
   },
   {
    "t": 19.11,
    "title": "A normal question",
    "text": "The student asks for the name exam. The resolver answers from its cache. The name server has nothing to do."
   },
   {
    "t": 28.21,
    "title": "A name that does not exist",
    "text": "Now the attacker asks for a random name. It is new, so it is in no cache, and the resolver must ask the name server."
   },
   {
    "t": 37.17,
    "title": "The name server drowns",
    "text": "The answer is: no such name. Useless work. The next question uses another new name. With one hundred and twenty thousand questions per second, the name server is overloaded."
   },
   {
    "t": 50.86,
    "title": "After sixty seconds",
    "text": "The time is over, and the resolver forgets the address. When the student asks again, the resolver must ask the name server, which no longer answers."
   },
   {
    "t": 61.29,
    "title": "The platform still works",
    "text": "The exam platform is still working. It received no packet from the attacker. But without its address, the students cannot reach it. The service has stopped."
   },
   {
    "t": 73.19,
    "title": "The defences",
    "text": "What helps? A longer TTL keeps the address in the caches during the attack. More name server capacity, and a filter on names that do not exist. Blocking the resolvers would be a mistake: students use them too."
   }
  ]
 }
]);
