/* Made by video-studio. Do not edit by hand. */
RS.video("qos/classification-marking", [
 {
  "n": 1,
  "title": "Look closely once, then trust the mark",
  "length": 59,
  "words": [
   "MF",
   "BA",
   "DSCP",
   "EF"
  ],
  "steps": [
   {
    "t": 8.61,
    "title": "A packet without a mark",
    "text": "A packet arrives at the edge, with no mark. Something must decide what it is."
   },
   {
    "t": 15.17,
    "title": "Multi-field at the edge",
    "text": "The edge uses multi-field classification. It reads the addresses, the ports and the protocol, and compares them with an access list. The destination port is in the voice range, so this is voice."
   },
   {
    "t": 29.62,
    "title": "Write the mark",
    "text": "Now the edge writes its decision in the header. DSCP forty-six, also called EF. This work is done only once."
   },
   {
    "t": 40.08,
    "title": "One field in the core",
    "text": "In the core, the router uses the other method: behaviour aggregate. It reads only the DSCP field, trusts it, and looks at nothing else."
   },
   {
    "t": 50.43,
    "title": "Remember",
    "text": "Classify at the edge, where there is time to look closely. Trust the mark in the core, where speed matters."
   }
  ]
 },
 {
  "n": 2,
  "title": "The trust boundary",
  "length": 56,
  "words": [
   "EF",
   "DSCP",
   "BE"
  ],
  "steps": [
   {
    "t": 7.63,
    "title": "Before and after",
    "text": "The edge is the trust boundary. After it, marks are trusted. Before it, the network decides what to believe."
   },
   {
    "t": 16.32,
    "title": "The IP phone",
    "text": "The IP phone really carries voice, and the policy trusts it. Its mark, EF, passes without a change."
   },
   {
    "t": 24.45,
    "title": "The cheating PC",
    "text": "This PC marks all its traffic EF, to pass before the others. The edge does not trust it. It inspects the packets, and sees ordinary web pages."
   },
   {
    "t": 35.88,
    "title": "Marked again",
    "text": "The edge writes a new mark: best effort, DSCP zero. The cheat has failed. The network decides the priority, not the sender."
   },
   {
    "t": 46.29,
    "title": "Close to the source",
    "text": "So put the trust boundary close to the source. Trust the phone, check the PC, and the marks inside the network stay honest."
   }
  ]
 }
]);
