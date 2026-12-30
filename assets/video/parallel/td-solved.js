/* Made by video-studio. Do not edit by hand. */
RS.video("parallel/td-solved", [
 {
  "n": 1,
  "title": "Why eight processors are not eight times faster",
  "length": 72,
  "steps": [
   {
    "t": 9.14,
    "title": "Two parts",
    "text": "The program has two parts. Ten seconds are sequential: nobody can divide them. Ninety seconds are parallel: they can be shared."
   },
   {
    "t": 19.86,
    "title": "Four processors",
    "text": "Now four processors. The sequential part does not change: ten seconds. The parallel part takes only a quarter: twenty-two and a half. Three times faster, not four."
   },
   {
    "t": 33.35,
    "title": "Eight processors",
    "text": "With eight processors, the parallel part is a little more than eleven seconds. The speed-up is four point seven. We paid for eight processors, and we do not even get five."
   },
   {
    "t": 45.65,
    "title": "The wall",
    "text": "And with an infinite number of processors? The parallel part disappears, but the ten sequential seconds are still there. The program can never be more than ten times faster."
   },
   {
    "t": 58.63,
    "title": "In the exam",
    "text": "This is Amdahl's law. One, divided by S, plus one minus S, over N. Calculate, and then say what it means: the sequential part limits the gain."
   }
  ]
 },
 {
  "n": 2,
  "title": "The barrier: wait for the last one",
  "length": 60,
  "steps": [
   {
    "t": 9.47,
    "title": "Four zones",
    "text": "The image is cut into four zones. All the threads start at the same moment, each one on its own zone."
   },
   {
    "t": 17.45,
    "title": "One is slow",
    "text": "But the fourth zone is more complex. Three threads have finished, and the last one is still working."
   },
   {
    "t": 24.58,
    "title": "Without a barrier",
    "text": "If the first thread writes the file now, one zone is missing. The result is wrong, and only sometimes: that is the worst kind of error."
   },
   {
    "t": 34.48,
    "title": "The barrier",
    "text": "So we put a barrier between the two phases. Everybody who arrives, waits. When the last thread arrives, the barrier opens, and all of them continue."
   },
   {
    "t": 45.43,
    "title": "The price",
    "text": "The image is complete, and one thread can write it. But three threads did nothing for a while. This is called load imbalance. The time of the program is the time of its slowest thread."
   }
  ]
 }
]);
