/* Made by video-studio. Do not edit by hand. */
RS.video("parallel/mimd", [
 {
  "n": 1,
  "title": "Shared or distributed memory",
  "length": 75,
  "words": [
   "MIMD"
  ],
  "steps": [
   {
    "t": 8.48,
    "title": "Independent processors",
    "text": "MIMD means multiple instruction, multiple data. Each processor follows its own program, with its own data, without waiting for the others. It is the most common parallel machine today."
   },
   {
    "t": 22.42,
    "title": "Shared memory",
    "text": "First solution: all the processors use the same memory. To share a result, one writes it, and the others read it. It is easy to program."
   },
   {
    "t": 33.2,
    "title": "Its limit",
    "text": "But each new processor adds traffic on the way to the memory. With many processors, they wait for each other. And each one has a cache, so the copies must stay the same."
   },
   {
    "t": 45.39,
    "title": "Distributed memory",
    "text": "Second solution: each processor has its own memory, and a network connects them. To share something, they send messages. A cluster works like this."
   },
   {
    "t": 56.51,
    "title": "Its strength",
    "text": "To make it more powerful, just add machines. And if one machine stops, the others continue."
   },
   {
    "t": 63.6,
    "title": "Both together",
    "text": "Real supercomputers use both. Shared memory inside each machine, and messages between the machines. This is called hybrid."
   }
  ]
 },
 {
  "n": 2,
  "title": "UMA and NUMA",
  "length": 75,
  "words": [
   "UMA",
   "NUMA"
  ],
  "steps": [
   {
    "t": 9.74,
    "title": "UMA",
    "text": "UMA: uniform memory access. There is one central memory, and every processor needs the same time to reach any part of it."
   },
   {
    "t": 19.28,
    "title": "Simple, but limited",
    "text": "It is simple and predictable. But all the requests use the same bus. After eight to sixteen processors, the performance falls."
   },
   {
    "t": 29.25,
    "title": "NUMA",
    "text": "NUMA: non-uniform memory access. The memory is cut in parts, and each part belongs to a group of processors, called a node."
   },
   {
    "t": 38.81,
    "title": "Near and far",
    "text": "A processor reads its own memory quickly. It can also read the memory of the other node, but this takes longer. So the time depends on where the data is."
   },
   {
    "t": 50.32,
    "title": "Why accept it?",
    "text": "Because it can grow: dozens, even hundreds of processors, with less traffic on each bus. But the programmer must keep the data near the processor that uses it. This is called data locality."
   },
   {
    "t": 65.03,
    "title": "Remember",
    "text": "UMA: the same time for all, simple, but it does not grow. NUMA: near is fast, far is slow, and it grows very well."
   }
  ]
 }
]);
