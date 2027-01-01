/* Made by video-studio. Do not edit by hand. */
RS.video("parallel/flynn-performance", [
 {
  "n": 1,
  "title": "Flynn's four classes",
  "length": 84,
  "words": [
   "SISD",
   "SIMD",
   "MISD",
   "MIMD"
  ],
  "steps": [
   {
    "t": 11.13,
    "title": "Two questions",
    "text": "One stream or several? We ask it for the instructions, and for the data. Two questions with two answers: that gives four classes."
   },
   {
    "t": 21.27,
    "title": "SISD",
    "text": "SISD: single instruction, single data. One instruction works on one piece of data at a time. This is the classic Von Neumann machine."
   },
   {
    "t": 32.76,
    "title": "SIMD",
    "text": "SIMD: single instruction, multiple data. One control unit sends the same instruction to many units, and each unit works on its own data."
   },
   {
    "t": 43.96,
    "title": "MISD",
    "text": "MISD: multiple instruction, single data. Several units do different things to the same data. It looks like a pipeline. In practice, almost nobody has built a real one."
   },
   {
    "t": 57.11,
    "title": "MIMD",
    "text": "MIMD: multiple instruction, multiple data. Independent processors, each with its own program and its own data. Almost every parallel machine today is MIMD: your multicore laptop, the clusters, the cloud."
   },
   {
    "t": 73.31,
    "title": "Remember",
    "text": "Read the letters. The first two letters: single or multiple instruction. The last two: single or multiple data."
   }
  ]
 },
 {
  "n": 2,
  "title": "The five-stage pipeline",
  "length": 71,
  "words": [
   "IF",
   "EX",
   "MEM",
   "WB"
  ],
  "steps": [
   {
    "t": 10.39,
    "title": "Five steps",
    "text": "An instruction passes five stages. Fetch it, decode it, execute it, access the memory, and write the result back. Each stage takes one cycle, so one instruction takes five cycles."
   },
   {
    "t": 24.26,
    "title": "Do not wait",
    "text": "Without a pipeline, the second instruction waits for the end of the first one. With a pipeline, it starts just one cycle later, when the first stage is free."
   },
   {
    "t": 35.14,
    "title": "The pipeline fills",
    "text": "Then the third, the fourth, and the fifth. Look at cycle five: all the stages are busy, each one with a different instruction."
   },
   {
    "t": 44.4,
    "title": "One result per cycle",
    "text": "From cycle five, one instruction is finished at every cycle. Five instructions need nine cycles, instead of twenty-five."
   },
   {
    "t": 54.09,
    "title": "The hazards",
    "text": "Three things can stop the pipeline. A data hazard: an instruction waits for a result. A control hazard: a jump, and we do not know the next instruction. A resource conflict: two instructions want the same unit."
   }
  ]
 }
]);
