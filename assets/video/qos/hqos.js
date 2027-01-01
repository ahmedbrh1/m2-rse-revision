/* Made by video-studio. Do not edit by hand. */
RS.video("qos/hqos", [
 {
  "n": 1,
  "title": "Hierarchical QoS: three levels",
  "length": 64,
  "words": [
   "VoIP"
  ],
  "steps": [
   {
    "t": 8.57,
    "title": "Why a hierarchy",
    "text": "Many families share one port. Eight queues for everybody cannot promise something to each family, and to each service of the family. So the queues are put in levels."
   },
   {
    "t": 20.82,
    "title": "Level three: the flow",
    "text": "First level on the way: the flow. Voice is in a priority queue, before television and Internet. It is limited to one megabit per second."
   },
   {
    "t": 31.86,
    "title": "Level two: the subscriber",
    "text": "Next, the subscriber. All the services of family A together cannot pass ten megabits per second. So one family can never disturb another one."
   },
   {
    "t": 42.81,
    "title": "Level one: the port",
    "text": "Last, the port. It shares the link between the three families, by weight, and never sends more than one hundred megabits per second."
   },
   {
    "t": 52.22,
    "title": "Three promises",
    "text": "Three levels, three promises. Voice first inside the family. Each family inside its contract. And the port is protected."
   }
  ]
 },
 {
  "n": 2,
  "title": "The narrowest pipe decides",
  "length": 53,
  "steps": [
   {
    "t": 9.04,
    "title": "Three limits in a line",
    "text": "The download passes three limits, one after the other: its service, its family, and the port."
   },
   {
    "t": 15.74,
    "title": "The service",
    "text": "This service has no limit of its own. So for now, fifty megabits per second can continue."
   },
   {
    "t": 23.32,
    "title": "The family",
    "text": "Now the contract of family A. The whole family has ten megabits per second, not more. Voice and television take their part first. The download gets the rest."
   },
   {
    "t": 36.28,
    "title": "The port",
    "text": "The port is much wider than ten, so it changes nothing for this family."
   },
   {
    "t": 41.59,
    "title": "The rule",
    "text": "The rule is simple: the real speed is the smallest of the three limits. Six, ten and one hundred give six. The strictest limit always wins."
   }
  ]
 }
]);
