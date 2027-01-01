/* Made by video-studio. Do not edit by hand. */
RS.video("parallel/mpi-labs", [
 {
  "n": 1,
  "title": "A token around the ring",
  "length": 66,
  "words": [
   "MPI"
  ],
  "steps": [
   {
    "t": 9.95,
    "title": "One program",
    "text": "All four run the same program. Each one asks for its number, its rank: zero, one, two, three."
   },
   {
    "t": 18,
    "title": "Who is next?",
    "text": "To whom do I give the token? To my rank plus one, modulo the number of processes. For process three: four modulo four is zero. The ring is closed."
   },
   {
    "t": 30.54,
    "title": "The trap",
    "text": "Now, what does each process do first? If all of them call receive, everybody waits, and nobody sends. The program is blocked for ever: a deadlock."
   },
   {
    "t": 41.4,
    "title": "Zero sends first",
    "text": "So process zero is different. It creates the token, and sends first. Process one receives, then sends. Process two receives, then sends."
   },
   {
    "t": 53.4,
    "title": "Back home",
    "text": "Process three takes it, and gives it back to process zero. One send, one receive, the same tag, and the right ranks: this is point-to-point communication."
   }
  ]
 },
 {
  "n": 2,
  "title": "Scatter, add, reduce",
  "length": 57,
  "words": [
   "MPI"
  ],
  "steps": [
   {
    "t": 7.91,
    "title": "Ten is not divisible by four",
    "text": "The master has a vector with ten numbers. But ten numbers cannot be cut into four equal parts."
   },
   {
    "t": 15.7,
    "title": "Complete the vector",
    "text": "The master adds two zeros. Now there are twelve numbers, three for each process, and a zero does not change the sum. Only the master knows the new size, so it tells the others with a broadcast."
   },
   {
    "t": 29.91,
    "title": "Scatter",
    "text": "MPI_Scatter cuts the vector, and each process gets three numbers."
   },
   {
    "t": 35.5,
    "title": "Everybody adds",
    "text": "Now all four work at the same time. Six, fifteen, twenty-four, and ten."
   },
   {
    "t": 41.84,
    "title": "Reduce",
    "text": "MPI_Reduce collects the four results, and adds them. The master gets fifty-five. Each process added only three numbers. With a million numbers, this is where you win time."
   }
  ]
 }
]);
