/* Made by video-studio. Do not edit by hand. */
RS.video("qos/congestion-avoidance", [
 {
  "n": 1,
  "title": "Tail drop or RED",
  "length": 82,
  "words": [
   "RED"
  ],
  "steps": [
   {
    "t": 6.65,
    "title": "Tail drop",
    "text": "With tail drop, nothing is lost until the queue is full. Then every new packet is refused, at the same moment. All the TCP flows slow down together, and then speed up together. The link goes from full to empty, again and again."
   },
   {
    "t": 23.53,
    "title": "RED, zone one",
    "text": "RED acts earlier. It watches the average length of the queue. Below the minimum, forty percent, the queue is healthy. Nothing is dropped."
   },
   {
    "t": 35.29,
    "title": "RED, zone two",
    "text": "Between the minimum and the maximum, RED drops a few packets at random. The probability grows with the queue. At sixty percent, it is five percent: one packet in twenty."
   },
   {
    "t": 48.12,
    "title": "Why random is good",
    "text": "Each early drop warns only one flow, and only this one slows down. The others continue. The flows no longer move together, so the link stays busy."
   },
   {
    "t": 59.56,
    "title": "RED, zone three",
    "text": "If the average still reaches the maximum, eighty percent, everything is dropped. This is a safety net. With the early drops, the queue rarely gets here."
   },
   {
    "t": 70.36,
    "title": "Remember",
    "text": "RED accepts a few early losses, to avoid many losses at the same time. The result: no synchronisation, a busier link, and a more regular delay."
   }
  ]
 },
 {
  "n": 2,
  "title": "WRED protects the important class",
  "length": 59,
  "words": [
   "WRED",
   "RED",
   "VoIP",
   "EF",
   "ERP",
   "AF31",
   "BE"
  ],
  "steps": [
   {
    "t": 8.25,
    "title": "Three limits",
    "text": "Each class has its own two limits. The backup starts to lose packets at thirty percent. The business application, at sixty. And voice, only at ninety percent."
   },
   {
    "t": 20.38,
    "title": "The queue grows",
    "text": "The queue passes thirty percent. Only the backup is above its limit. A few of its packets are dropped, so TCP slows the backup down."
   },
   {
    "t": 31.16,
    "title": "It grows again",
    "text": "At seventy percent, all the backup packets are dropped, and the business application begins to lose a few. Voice still loses nothing."
   },
   {
    "t": 40.82,
    "title": "The pressure falls",
    "text": "The backup has slowed down, so there is room again. The queue stops growing, and voice was protected from the beginning to the end."
   },
   {
    "t": 49.72,
    "title": "Remember",
    "text": "That is weighted RED. Low limits for the traffic that can wait. High limits for the traffic that cannot."
   }
  ]
 }
]);
