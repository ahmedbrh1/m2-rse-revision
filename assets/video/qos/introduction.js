/* Made by video-studio. Do not edit by hand. */
RS.video("qos/introduction", [
 {
  "n": 1,
  "title": "Best effort or DiffServ",
  "length": 74,
  "words": [
   "DiffServ",
   "EF"
  ],
  "steps": [
   {
    "t": 8.35,
    "title": "Everything at once",
    "text": "A voice call and a huge backup arrive at a router with a slow link. Voice needs very little bandwidth, but it cannot wait. The backup can wait, but it sends a flood of packets."
   },
   {
    "t": 21.18,
    "title": "Best effort",
    "text": "With best effort, there is one queue for everybody. The backup fills it first. The voice packet arrives behind all of them, and it must wait for its turn."
   },
   {
    "t": 32.6,
    "title": "The queue overflows",
    "text": "And when the queue is full, new packets are dropped, voice included. The call is late, and it is broken."
   },
   {
    "t": 40.09,
    "title": "DiffServ",
    "text": "Now DiffServ, for differentiated services. The edge of the network has marked the packets: voice is EF, expedited forwarding, and the backup is best effort. The router keeps one queue per class, and serves voice first."
   },
   {
    "t": 55.97,
    "title": "Voice goes first",
    "text": "The voice packet leaves at once, before the backup. Low delay, and no loss. The backup uses what is left."
   },
   {
    "t": 64.85,
    "title": "The point of QoS",
    "text": "Same packets, same link. Quality of service did not add bandwidth. It only chose who waits."
   }
  ]
 },
 {
  "n": 2,
  "title": "A packet through a DiffServ domain",
  "length": 75,
  "words": [
   "DiffServ",
   "DSCP",
   "EF",
   "IntServ"
  ],
  "steps": [
   {
    "t": 8.4,
    "title": "Only the edge will look",
    "text": "A voice packet enters the DiffServ domain: a network with differentiated services. Only the edge will look at it in detail. The core will act on a label."
   },
   {
    "t": 20.63,
    "title": "Classify and mark",
    "text": "The edge reads the application, the port and the interface: this is voice. It writes the class in the DSCP, the differentiated services code point: a small number in the header. Here it is EF, expedited forwarding."
   },
   {
    "t": 36.98,
    "title": "In the core",
    "text": "A core router does not inspect the packet again. It reads the mark, puts the packet in the priority queue, and sends it on fast."
   },
   {
    "t": 46.09,
    "title": "No memory of the flows",
    "text": "Every core router does exactly the same. No reservation, and no memory of each call. This is why the core can grow."
   },
   {
    "t": 55.63,
    "title": "Edge and core",
    "text": "So remember the division of work. An intelligent edge, that classifies and marks once. And a simple core, that trusts the mark. IntServ, the older model of integrated services, could not grow like this, because every router had to remember every flow."
   }
  ]
 }
]);
