/* Made by video-studio. Do not edit by hand. */
RS.video("project-management/scope-planning", [
 {
  "n": 1,
  "title": "Cut the house into pieces",
  "length": 75,
  "words": [
   "WBS",
   "OTP",
   "SDP"
  ],
  "steps": [
   {
    "t": 9.13,
    "title": "Too big",
    "text": "The task is called: build a house. How long? How much? How many people? It is too big, so every answer is wrong."
   },
   {
    "t": 19.45,
    "title": "The first cut",
    "text": "So we cut the parent project into children. The foundations. The walls. And the roof."
   },
   {
    "t": 27.56,
    "title": "The second cut",
    "text": "The foundations are still too big. We cut again: first, dig. Then, pour the concrete. Now each piece is small enough. We can estimate it, and give it to somebody."
   },
   {
    "t": 40.65,
    "title": "What is outside",
    "text": "And the garden? The client may think that it is included. It is not. Write it: this is an exclusion. It avoids a long discussion at the end."
   },
   {
    "t": 52.7,
    "title": "Three names",
    "text": "In English, this is a WBS, a work breakdown structure. In French, you will meet two names: OTP, and SDP. It is the same tool."
   },
   {
    "t": 64.27,
    "title": "Remember",
    "text": "The WBS says what must be done. It does not say when. For that, we need the order, the durations, and a Gantt chart."
   }
  ]
 },
 {
  "n": 2,
  "title": "Draw a Gantt chart",
  "length": 80,
  "steps": [
   {
    "t": 9.14,
    "title": "Read the table",
    "text": "Each row will be a task, and each column is one day. Always begin with the task that waits for nobody. Here, it is task A."
   },
   {
    "t": 18.96,
    "title": "A, then B and C",
    "text": "A starts at zero, and takes three days. B waits for A. It starts on day three, and takes six days. C also waits for A. It starts at the same time, but it only takes four days."
   },
   {
    "t": 33.55,
    "title": "D waits for the slower one",
    "text": "D comes after B and C. C is ready on day seven, but B only on day nine. So D cannot start at seven. It starts at nine, and ends at eleven."
   },
   {
    "t": 45.85,
    "title": "The end",
    "text": "E follows D, for eight days. Eleven plus eight: the project takes nineteen days."
   },
   {
    "t": 52.78,
    "title": "The critical path",
    "text": "Now follow the chain that has no gap: A, B, D, E. Three, plus six, plus two, plus eight: nineteen. If one of them is late by one day, the whole project is late by one day."
   },
   {
    "t": 65.97,
    "title": "And C?",
    "text": "C ends on day seven, and D starts on day nine. C can slide by two days, and nothing else moves. These two days are its margin. So C is not critical."
   }
  ]
 },
 {
  "n": 3,
  "title": "PERT: go forward, then come back",
  "length": 95,
  "words": [
   "PERT"
  ],
  "steps": [
   {
    "t": 7.69,
    "title": "Read a stage",
    "text": "Each circle is a stage. Above, its number. Below, on the left, its earliest date. On the right, its latest date. Each line is a task, with its duration."
   },
   {
    "t": 20.96,
    "title": "Forward: add",
    "text": "First, go forward, and add. We start at zero. Zero plus two: stage two is ready on day two, at the earliest. Zero plus three: stage three is ready on day three."
   },
   {
    "t": 34.7,
    "title": "Two roads: take the largest",
    "text": "Two roads arrive at stage four. By C: two plus four, six. By D: three plus two, five. Everything must be finished, so keep the largest: six. Then, plus one: the project ends on day seven."
   },
   {
    "t": 50.53,
    "title": "Backward: subtract",
    "text": "Now come back from the end, and subtract. The latest date of the end is also seven. Seven minus one: six. Six minus four: two. Six minus two: four. At the first stage, keep the smallest result: zero."
   },
   {
    "t": 68.23,
    "title": "The critical path",
    "text": "Look for the stages where the two dates are equal: one, two, four, five. So the tasks A, C and E are critical. Two plus four plus one: seven days. Add the durations, never the dates."
   },
   {
    "t": 82.99,
    "title": "The margin",
    "text": "Stage three has two different dates: three, and four. So B can be one day late, and the project still ends on day seven. This day is the margin."
   }
  ]
 },
 {
  "n": 4,
  "title": "Will we finish on time?",
  "length": 88,
  "steps": [
   {
    "t": 8.97,
    "title": "Three durations",
    "text": "For each task, give three numbers. The best case, the most probable one, and the worst case. For A: three, four and five days. We only need the critical path: A, C and E."
   },
   {
    "t": 22.34,
    "title": "The mean",
    "text": "In the mean, the most probable duration counts four times. Three, plus four times four, plus five, divided by six: four days. C gives three point eight three, and E gives three."
   },
   {
    "t": 35.72,
    "title": "The variance",
    "text": "The variance measures the doubt. Worst minus best, divided by six, and squared. For A: zero point one one. C is less certain, so its variance is larger: zero point two five."
   },
   {
    "t": 50.26,
    "title": "Add the path",
    "text": "Now add the three means: ten point eight three days. Add the three variances: zero point four seven."
   },
   {
    "t": 58.35,
    "title": "The bell curve",
    "text": "The total duration follows a bell curve. The middle is ten point eight three. What is the chance to finish in eleven days and a half? Take the difference, and divide it by the square root of the variance. The result is zero point nine seven. The table of the normal law gives eighty-three percent."
   },
   {
    "t": 80.41,
    "title": "Remember",
    "text": "Mean, variance, critical path, z, table. Five steps, always in this order."
   }
  ]
 }
]);
