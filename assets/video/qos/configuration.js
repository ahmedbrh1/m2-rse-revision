/* Made by video-studio. Do not edit by hand. */
RS.video("qos/configuration", [
 {
  "n": 1,
  "title": "One small link, three kinds of traffic",
  "length": 86,
  "words": [
   "ERP",
   "CAR",
   "GTS"
  ],
  "steps": [
   {
    "t": 10.64,
    "title": "The problem",
    "text": "Voice, a business program called ERP, and a backup share the link. When the backup starts, it sends ninety megabits per second. The operator accepts two, and drops the rest, also the packets of the voice."
   },
   {
    "t": 25.6,
    "title": "Police first",
    "text": "First, a limit for each class at the entrance of the router. This tool is CAR, the committed access rate. Five hundred kilobits per second for the voice, twelve hundred for the program, three hundred for the backup. What is above the limit is dropped here."
   },
   {
    "t": 45.62,
    "title": "Then shape",
    "text": "At the exit, the program and the backup share one shaper: GTS, generic traffic shaping, with fifteen hundred kilobits per second. Their bursts wait in the queue, and leave at a regular speed."
   },
   {
    "t": 60.04,
    "title": "Voice: no wait",
    "text": "And the voice? It takes another way, without any shaper. Five hundred kilobits per second are kept for it, so it never waits in a buffer."
   },
   {
    "t": 70.26,
    "title": "Check the sum",
    "text": "Five hundred plus fifteen hundred is two thousand: exactly the contract. The operator drops nothing. The rule of the course: police at the entrance, shape at the exit, and never make the voice wait."
   }
  ]
 },
 {
  "n": 2,
  "title": "Four steps, and one that people forget",
  "length": 85,
  "words": [
   "LAN",
   "GE",
   "DSCP",
   "ACL",
   "EF"
  ],
  "steps": [
   {
    "t": 9.6,
    "title": "Which packets?",
    "text": "Step one, the classifier. It answers one question: which packets? Here, the packets of ACL 3001. This is an access control list, a list of rules, and it describes the voice."
   },
   {
    "t": 24.63,
    "title": "Do what?",
    "text": "Step two, the behavior. What do we do with these packets? We write the mark EF in them: expedited forwarding, always served first."
   },
   {
    "t": 34.91,
    "title": "Join them",
    "text": "Step three, the policy. It joins the classifier and the behavior. One policy can contain many pairs."
   },
   {
    "t": 43.95,
    "title": "It does not work",
    "text": "We send a voice packet, and nothing changes. Its mark is still zero. So we ask the router: where is this policy applied? The list is empty. The policy is perfect, but it is applied nowhere."
   },
   {
    "t": 59.19,
    "title": "Apply it",
    "text": "Step four: go to the interface, and apply the policy, with the direction. Look at the hyphen: traffic policy with a space creates it, traffic-policy with a hyphen applies it."
   },
   {
    "t": 71.08,
    "title": "The proof",
    "text": "The next packet leaves with the mark forty-six: EF. In a capture you see 0x2E, in hexadecimal. Which packets, do what, join, apply. And then always check."
   }
  ]
 }
]);
