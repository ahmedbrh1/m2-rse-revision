/* Made by video-studio. Do not edit by hand. */
RS.video("parallel/simd", [
 {
  "n": 1,
  "title": "SIMD: one instruction, four additions",
  "length": 56,
  "words": [
   "SIMD",
   "UC"
  ],
  "steps": [
   {
    "t": 7.27,
    "title": "The problem",
    "text": "We want to add two vectors of four numbers. An ordinary processor needs four instructions, one after the other."
   },
   {
    "t": 15.93,
    "title": "Load",
    "text": "In a SIMD machine, each processing unit receives its own pair of numbers."
   },
   {
    "t": 21.97,
    "title": "Decode once",
    "text": "Then the control unit reads one instruction: add. It sends it, only once, to the four units."
   },
   {
    "t": 29.67,
    "title": "Calculate together",
    "text": "The four units calculate at the same time. Four results, in the time of one addition."
   },
   {
    "t": 36.65,
    "title": "Store",
    "text": "The results are put together in one vector: six, eight, ten, twelve."
   },
   {
    "t": 42.22,
    "title": "When is it good?",
    "text": "SIMD is excellent when the same operation is repeated on a lot of regular data: images, matrices, signals. It is bad when each element needs a different treatment."
   }
  ]
 },
 {
  "n": 2,
  "title": "Threads: sharing is dangerous",
  "length": 75,
  "steps": [
   {
    "t": 8.14,
    "title": "One process, two threads",
    "text": "A word processor is one process. Inside it, several threads run together. Thread A shows the letters that you type. Thread B checks the spelling."
   },
   {
    "t": 19.91,
    "title": "The same memory",
    "text": "Both use the same document. No copy is needed, so it is very fast. This is the natural model for machines with a shared memory."
   },
   {
    "t": 30.45,
    "title": "The conflict",
    "text": "But sharing has a price. If both threads write at the same place, at the same time, one of the changes is lost, or the text is broken."
   },
   {
    "t": 40.84,
    "title": "Locks",
    "text": "So we use locks. A thread takes the lock, does its work, and gives the lock back. Only one thread can hold it at a time."
   },
   {
    "t": 50.37,
    "title": "The deadlock",
    "text": "With two locks, a new danger appears. A holds the first lock, and waits for the second. B holds the second, and waits for the first. Both wait forever. This is a deadlock."
   },
   {
    "t": 63.97,
    "title": "Remember",
    "text": "Threads are fast, because they share the memory. They are difficult, for the same reason. Synchronisation is the real work of the programmer."
   }
  ]
 }
]);
