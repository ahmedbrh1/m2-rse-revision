/* Made by video-studio. Do not edit by hand. */
RS.video("mobile/user-interface", [
 {
  "n": 1,
  "title": "From layout XML to live views",
  "length": 59,
  "words": [
   "XML"
  ],
  "steps": [
   {
    "t": 8.12,
    "title": "Only a description",
    "text": "When the activity is created, its screen is only a text file, written in XML. Nothing can be touched yet."
   },
   {
    "t": 17.1,
    "title": "setContentView()",
    "text": "In onCreate(), one line changes that. setContentView() tells Android which layout to use, and Android reads the file."
   },
   {
    "t": 26.56,
    "title": "Inflate",
    "text": "Android inflates the XML. For each element, it creates a real object: a TextView, an EditText, a Button. They are arranged as the layout says."
   },
   {
    "t": 38.68,
    "title": "findViewById()",
    "text": "To work with one view, your code asks for it by its identifier. findViewById() returns the object itself."
   },
   {
    "t": 47.78,
    "title": "Now it is alive",
    "text": "Now your code holds a reference. It can change the text, hide the view, or wait for a tap. The text file has become a living interface."
   }
  ]
 },
 {
  "n": 2,
  "title": "A tap becomes an action",
  "length": 48,
  "steps": [
   {
    "t": 6.67,
    "title": "The button is waiting",
    "text": "Earlier, your code attached a listener to the button. A listener is a piece of code that waits for an event."
   },
   {
    "t": 14.59,
    "title": "The tap",
    "text": "The user taps the button. The button feels the touch, and creates a click event."
   },
   {
    "t": 20.95,
    "title": "The listener runs",
    "text": "The button calls your listener, and the code inside onClick() starts to run."
   },
   {
    "t": 26.51,
    "title": "The screen changes",
    "text": "Inside the listener, your code calls setText() on the TextView. The new text appears on the screen."
   },
   {
    "t": 34.26,
    "title": "The pattern",
    "text": "This is the whole pattern of an interactive app. A view sends an event, your listener runs, and it updates other views. Buttons, check boxes and sliders all work this way."
   }
  ]
 }
]);
