/* Made by video-studio. Do not edit by hand. */
RS.video("parallel/parallelism", [
 {
  "n": 1,
  "title": "The Von Neumann bottleneck",
  "length": 68,
  "steps": [
   {
    "t": 11.3,
    "title": "The plan of 1945",
    "text": "The plan has four parts: the arithmetic unit, the control unit, the memory, and the inputs and outputs. Programs and data live in the same memory, and instructions run one after the other."
   },
   {
    "t": 25.23,
    "title": "One request",
    "text": "The processor asks for something. The request takes the road, and the memory answers. So far, so good."
   },
   {
    "t": 33.99,
    "title": "The traffic jam",
    "text": "But the processor is much faster than the memory. It sends request after request on the same road, and the memory answers only one at a time. The others wait. This is the Von Neumann bottleneck."
   },
   {
    "t": 49.19,
    "title": "The answer: parallelism",
    "text": "How do we remove it? Use several processors at the same time, and several memories, or several ways to reach the memory."
   },
   {
    "t": 57.96,
    "title": "Definition",
    "text": "So, parallelism means: divide a big task into small ones, and run them at the same time on several processors, to finish earlier."
   }
  ]
 },
 {
  "n": 2,
  "title": "Data parallelism, control parallelism",
  "length": 64,
  "steps": [
   {
    "t": 6.18,
    "title": "Data parallelism",
    "text": "First way: data parallelism. We add two vectors, A and B. The operation is always the same: an addition. Only the data change."
   },
   {
    "t": 17.71,
    "title": "Each core takes a part",
    "text": "Core one takes the first half, and core two takes the second half. Both add at the same time, and the result is ready in half the time."
   },
   {
    "t": 27.91,
    "title": "Control parallelism",
    "text": "Second way: control parallelism, also called task parallelism. The cores do different jobs. One core draws the screen, while the other one takes care of the network."
   },
   {
    "t": 40.27,
    "title": "The limits",
    "text": "Data parallelism needs data that do not depend on each other. Control parallelism is more flexible, but the tasks must be synchronised, and that is more difficult."
   },
   {
    "t": 52.45,
    "title": "Remember",
    "text": "In one sentence each. Data parallelism: one operation, many data. Control parallelism: many tasks, at the same time."
   }
  ]
 }
]);
