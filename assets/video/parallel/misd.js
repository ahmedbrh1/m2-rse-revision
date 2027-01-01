/* Made by video-studio. Do not edit by hand. */
RS.video("parallel/misd", [
 {
  "n": 1,
  "title": "MISD: the class that almost nobody built",
  "length": 76,
  "words": [
   "MISD",
   "SIMD",
   "MIMD"
  ],
  "steps": [
   {
    "t": 9.04,
    "title": "The same data for all",
    "text": "MISD means multiple instruction, single data. The number nine is sent to every processor, at the same time."
   },
   {
    "t": 17.83,
    "title": "Three instructions",
    "text": "Each processor has its own control unit, and its own instruction. The first adds one, the second calculates the square, the third the square root. Ten, eighty-one, and three."
   },
   {
    "t": 31.13,
    "title": "Who needs this?",
    "text": "Now ask yourself: how often do you need three different calculations on the same number, at the same moment? Almost never. Real programs need the same operation on many data, or different programs on different data."
   },
   {
    "t": 47.03,
    "title": "Hard to build",
    "text": "It is also hard to synchronise. Everybody must receive the same data at the same moment, and the fast processors wait for the others. The gain is very small."
   },
   {
    "t": 59.41,
    "title": "Where it lives",
    "text": "So MISD is mostly a theoretical class. The pipeline looks like it. And some critical systems use the idea, in planes or power plants: the same data is treated several times, to survive a failure."
   }
  ]
 },
 {
  "n": 2,
  "title": "Message passing: nothing is shared",
  "length": 80,
  "words": [
   "MPI"
  ],
  "steps": [
   {
    "t": 7.78,
    "title": "Separate memories",
    "text": "Each process has its own private memory. Process zero knows that x is five. The others cannot see it."
   },
   {
    "t": 16.64,
    "title": "Send and receive",
    "text": "To share it, two instructions are necessary. Process zero sends, and process two receives. The value is copied into the other memory."
   },
   {
    "t": 27.23,
    "title": "To wait or not to wait",
    "text": "There are two ways to send. Blocking: the sender waits until the message is received. Non-blocking: it sends, and continues its work at once."
   },
   {
    "t": 37.88,
    "title": "Broadcast",
    "text": "The library MPI also has collective operations. Broadcast: one process sends the same value to everybody."
   },
   {
    "t": 47.31,
    "title": "Scatter and gather",
    "text": "Scatter cuts an array in pieces, and gives one piece to each process. Gather does the opposite: it collects the pieces."
   },
   {
    "t": 56.11,
    "title": "Reduce",
    "text": "Reduce collects the values, and combines them. One, two, three and four. With a sum, process zero receives ten."
   },
   {
    "t": 65.29,
    "title": "Compared with threads",
    "text": "No shared memory, so no conflict on the data, and it works on many machines: this is the model of clusters. The price: messages are slower than memory, and the speed depends on the network."
   }
  ]
 }
]);
