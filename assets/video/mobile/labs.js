/* Made by video-studio. Do not edit by hand. */
RS.video("mobile/labs", [
 {
  "n": 1,
  "title": "One activity, many screens",
  "length": 73,
  "steps": [
   {
    "t": 9.08,
    "title": "One activity",
    "text": "The activity itself is almost empty. It contains a NavHostFragment: a frame, where one screen appears after the other. The screens are called fragments."
   },
   {
    "t": 21.01,
    "title": "The graph",
    "text": "The navigation graph is a file with all the screens, and all the ways between them. Each screen is a destination. Each arrow is an action. The home screen is the start destination: the app always opens there."
   },
   {
    "t": 37.17,
    "title": "Open the list",
    "text": "The user opens the list. The navigation follows the arrow, and the list goes on top of the stack."
   },
   {
    "t": 44.77,
    "title": "Take a value with you",
    "text": "Now the user taps one student. The details screen needs the number of this student. It travels as an argument. Remember: the screen that receives it declares it, not the arrow."
   },
   {
    "t": 58.43,
    "title": "Go back",
    "text": "Back removes the top of the stack. The list returns, exactly as the user left it. Back again: home. Under the start destination there is nothing, so one more Back leaves the app."
   }
  ]
 },
 {
  "n": 2,
  "title": "From the button to the database",
  "length": 70,
  "steps": [
   {
    "t": 8.67,
    "title": "Two tables",
    "text": "The database has two tables. One for the specialities. One for the students. A student does not contain the name of the speciality, only its number. This number is the foreign key."
   },
   {
    "t": 23.47,
    "title": "Tap Save",
    "text": "The user fills in the form, and taps Save. The activity does not write in the database. It calls DatabaseHelper, the class that you wrote."
   },
   {
    "t": 34.47,
    "title": "Column and value",
    "text": "The helper opens the database for writing. Then it puts each value next to the name of its column, in an object called content values. And insert adds the row."
   },
   {
    "t": 46.66,
    "title": "The key protects",
    "text": "Now somebody sends the speciality number nine. It does not exist in the other table. The foreign keys are checked, so the database refuses the row."
   },
   {
    "t": 58.03,
    "title": "Show the list",
    "text": "To show the names, the app needs both tables. A join puts them together. A cursor reads the result, one row after the other, and the screen shows it."
   }
  ]
 }
]);
