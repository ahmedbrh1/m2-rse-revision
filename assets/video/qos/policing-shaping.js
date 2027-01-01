/* Made by video-studio. Do not edit by hand. */
RS.video("qos/policing-shaping", [
 {
  "n": 1,
  "title": "The token bucket",
  "length": 76,
  "words": [
   "CBS",
   "CIR"
  ],
  "steps": [
   {
    "t": 7.27,
    "title": "Tokens fall in",
    "text": "Tokens fall into the bucket at a constant speed: CIR, the committed information rate, divided by eight, in bytes per second. The bucket cannot hold more than CBS, the committed burst size. A packet of one thousand bytes needs one thousand tokens."
   },
   {
    "t": 26.15,
    "title": "The packet fits",
    "text": "A packet arrives. There are enough tokens, so the packet is green. It passes, and it takes its tokens away."
   },
   {
    "t": 34.82,
    "title": "A burst",
    "text": "Now a burst: many packets, faster than the tokens can return. Each one takes tokens, and the bucket becomes almost empty."
   },
   {
    "t": 44.34,
    "title": "Not enough tokens",
    "text": "One more packet. This time there are not enough tokens. The packet is red. What happens to it depends on the tool: policing or shaping."
   },
   {
    "t": 55.27,
    "title": "A quiet moment",
    "text": "Nothing arrives for a moment. The tokens keep falling, and the bucket fills again. It is ready for the next burst."
   },
   {
    "t": 64.2,
    "title": "Two numbers",
    "text": "So remember two numbers. CIR is the average rate: the speed of the tokens. CBS is the largest burst: the size of the bucket."
   }
  ]
 },
 {
  "n": 2,
  "title": "Policing or shaping: the same burst",
  "length": 69,
  "words": [
   "CAR",
   "GTS"
  ],
  "steps": [
   {
    "t": 9.13,
    "title": "One burst, two tools",
    "text": "Two sources send the same burst, above the agreed rate. The first one meets a policer: CAR, committed access rate. The second one meets a shaper: GTS, generic traffic shaping."
   },
   {
    "t": 23.26,
    "title": "Policing",
    "text": "The policer lets the packets pass while there are tokens. Then it simply drops the excess. No queue, so no extra delay."
   },
   {
    "t": 32.65,
    "title": "What TCP feels",
    "text": "TCP sees the loss, sends again, and slows down suddenly. That is hard for a big download. But it is fine for voice: a late voice packet is useless anyway."
   },
   {
    "t": 45.29,
    "title": "Shaping",
    "text": "The shaper keeps the excess in its queue, and lets it out at the agreed rate. Nothing is lost, and the output is smooth."
   },
   {
    "t": 54.1,
    "title": "Which one, and where?",
    "text": "Shaping exchanges loss for delay. Good for TCP and backups, bad for voice. The rule: police at the entrance, to protect the network. Shape at the exit, to respect the contract."
   }
  ]
 }
]);
