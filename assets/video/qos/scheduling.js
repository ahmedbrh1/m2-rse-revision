/* Made by video-studio. Do not edit by hand. */
RS.video("qos/scheduling", [
 {
  "n": 1,
  "title": "Strict priority starves, LLQ repairs it",
  "length": 70,
  "words": [
   "LLQ",
   "EF",
   "AF",
   "BE",
   "PQ",
   "CBWFQ"
  ],
  "steps": [
   {
    "t": 6.52,
    "title": "Three queues",
    "text": "Voice, business data, and bulk traffic. The first method is strict priority, PQ: always serve the highest queue that is not empty."
   },
   {
    "t": 16.74,
    "title": "A little voice",
    "text": "A few voice packets go first, with almost no delay. Perfect. Then the other queues are served."
   },
   {
    "t": 24.81,
    "title": "Too much voice",
    "text": "But now voice arrives without a pause. PQ serves voice, and voice, and voice. It never reaches the other queues. They fill up, and they lose packets. This is called starvation."
   },
   {
    "t": 39.14,
    "title": "LLQ puts a limit",
    "text": "LLQ repairs this with one idea: voice still goes first, but with a limit. For example, twenty percent of the link. Above the limit, voice packets are dropped, not queued."
   },
   {
    "t": 51.78,
    "title": "Everybody is served",
    "text": "The rest of the link is shared between the other classes, by weight. Nobody starves."
   },
   {
    "t": 58.33,
    "title": "Remember",
    "text": "So LLQ is a priority queue with a limit, plus guaranteed shares for the others. It is the standard choice for a network that carries voice and data."
   }
  ]
 },
 {
  "n": 2,
  "title": "CBWFQ: a fair share for every class",
  "length": 52,
  "words": [
   "CBWFQ",
   "ERP",
   "LLQ"
  ],
  "steps": [
   {
    "t": 8.72,
    "title": "Guaranteed shares",
    "text": "Each class has its own queue and its own guarantee. Five packets of video, three of the business application, two of web, in every round of ten."
   },
   {
    "t": 19.32,
    "title": "One round",
    "text": "The scheduler takes five video packets, three from the business application, and two from the web. Nobody is forgotten."
   },
   {
    "t": 28.44,
    "title": "A quiet class",
    "text": "Now the web has nothing to send. Its twenty percent is not wasted. The guarantee is a minimum, so video and the business application share what is free."
   },
   {
    "t": 40.45,
    "title": "One weakness",
    "text": "CBWFQ guarantees bandwidth, but not delay. That is why voice still needs a priority queue. Together, they make LLQ."
   }
  ]
 }
]);
