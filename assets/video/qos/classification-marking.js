/* Made by video-studio. Do not edit by hand. */
RS.video("qos/classification-marking", [
 {
  "n": 1,
  "title": "Look closely once, then trust the mark",
  "length": 69,
  "words": [
   "MF",
   "BA",
   "DSCP",
   "ACL",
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
    "text": "The edge uses multi-field classification. It reads the addresses, the ports and the protocol, and compares them with an ACL, an access control list: a list of rules. The destination port is in the voice range, so this is voice."
   },
   {
    "t": 32.71,
    "title": "Write the mark",
    "text": "Now the edge writes its decision in the header, in the DSCP: the differentiated services code point. DSCP forty-six, also called EF, expedited forwarding: the class of the voice. This work is done only once."
   },
   {
    "t": 50.1,
    "title": "One field in the core",
    "text": "In the core, the router uses the other method: behaviour aggregate. It reads only the DSCP field, trusts it, and looks at nothing else."
   },
   {
    "t": 60.45,
    "title": "Remember",
    "text": "Classify at the edge, where there is time to look closely. Trust the mark in the core, where speed matters."
   }
  ]
 },
 {
  "n": 2,
  "title": "The trust boundary",
  "length": 59,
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
    "text": "The IP phone really carries voice, and the policy trusts it. Its mark, EF, expedited forwarding, passes without a change."
   },
   {
    "t": 25.97,
    "title": "The cheating PC",
    "text": "This PC marks all its traffic EF, to pass before the others. The edge does not trust it. It inspects the packets, and sees ordinary web pages."
   },
   {
    "t": 37.39,
    "title": "Marked again",
    "text": "The edge writes a new number in the header, in the DSCP: zero, for best effort. The cheat has failed. The network decides the priority, not the sender."
   },
   {
    "t": 49.41,
    "title": "Close to the source",
    "text": "So put the trust boundary close to the source. Trust the phone, check the PC, and the marks inside the network stay honest."
   }
  ]
 }
]);
