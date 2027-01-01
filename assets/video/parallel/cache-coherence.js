/* Made by video-studio. Do not edit by hand. */
RS.video("parallel/cache-coherence", [
 {
  "n": 1,
  "title": "Cache hit, cache miss",
  "length": 88,
  "words": [
   "LRU"
  ],
  "steps": [
   {
    "t": 8.18,
    "title": "Three levels",
    "text": "The cache keeps a copy of the data used recently. L1 is the nearest: tiny, and extremely fast. L2 is a little bigger. L3 is bigger again, slower, and shared between the cores."
   },
   {
    "t": 22.89,
    "title": "Cache hit",
    "text": "The processor needs X. It looks in L1 first, and X is there. This is a cache hit. The answer comes at once, without going to the memory."
   },
   {
    "t": 34.57,
    "title": "Cache miss",
    "text": "Now it needs Y. Not in L1. Not in L2. Not in L3. This is a cache miss. The processor must go to the RAM, and wait during many cycles."
   },
   {
    "t": 49.31,
    "title": "The line is copied",
    "text": "When Y arrives, a whole line is copied into the caches: thirty-two or sixty-four bytes. The next time, Y will be a hit."
   },
   {
    "t": 58.92,
    "title": "When it is full",
    "text": "The cache is small, so it is quickly full. Then a line must leave. The usual rule is LRU: the line that nobody has used for the longest time."
   },
   {
    "t": 70.38,
    "title": "When we write",
    "text": "And when the processor writes? Write through: write in the cache and in the RAM at once. Safe, but slow. Write back: write only in the cache, and update the RAM later. Fast, but the line must be marked as modified."
   }
  ]
 },
 {
  "n": 2,
  "title": "Keeping the copies equal",
  "length": 90,
  "words": [
   "MESI",
   "MSI",
   "MOESI",
   "MESIF"
  ],
  "steps": [
   {
    "t": 8.44,
    "title": "Two copies",
    "text": "Both cores read x. Each one puts a copy in its own cache. The value is five everywhere, and both lines are marked S, shared."
   },
   {
    "t": 18.63,
    "title": "The problem",
    "text": "Now imagine that there is no rule. Core A writes nine in its cache. Core B still reads five. The two cores do not agree any more: the caches are not coherent."
   },
   {
    "t": 31.59,
    "title": "Invalidate",
    "text": "With a protocol like MESI, this cannot happen. Before it writes, core A sends a message on the bus: invalidate your copy. The line of B becomes I, invalid, and the line of A becomes M, modified."
   },
   {
    "t": 46.61,
    "title": "Read again",
    "text": "Core B needs x again, and its copy is invalid, so this is a miss. Core A first writes nine back to the memory. Then core B reads the right value. Both lines are shared again."
   },
   {
    "t": 60.9,
    "title": "How do they know?",
    "text": "How does a cache hear that something changed? Snooping: every cache listens to the common bus. Directory: in very big machines, a list says who has which data. This avoids a flood of messages."
   },
   {
    "t": 75.71,
    "title": "Three levels",
    "text": "For the exam, keep three levels apart. The mechanism: invalidate, or update. The protocol: MSI, MESI, MOESI. And the technique: snooping, or directory."
   }
  ]
 }
]);
