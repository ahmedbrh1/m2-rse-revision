/* Made by video-studio. Do not edit by hand. */
RS.video("mobile/intents", [
 {
  "n": 1,
  "title": "Explicit intent: ask, and get an answer",
  "length": 59,
  "steps": [
   {
    "t": 9.43,
    "title": "A name on the envelope",
    "text": "Both screens are in the same app. An explicit intent names its target: the class of activity B. There can be no doubt about who receives it."
   },
   {
    "t": 20.61,
    "title": "Start, and wait for a result",
    "text": "A starts B with startActivityForResult(). It adds a number, the request code. This number will identify the answer."
   },
   {
    "t": 30.24,
    "title": "The user chooses",
    "text": "B opens, and the user chooses a photo. B puts the photo in the answer with setResult(), then closes itself with finish()."
   },
   {
    "t": 39.59,
    "title": "The answer comes back",
    "text": "The answer travels back to A, with the same number. A checks the code, sees that the result is OK, and takes the photo."
   },
   {
    "t": 48.47,
    "title": "Remember",
    "text": "So, an explicit intent with an answer needs three things. The target class, a request code, and setResult() on the other side."
   }
  ]
 },
 {
  "n": 2,
  "title": "Implicit intent: let Android choose",
  "length": 53,
  "steps": [
   {
    "t": 6.8,
    "title": "An action, not a name",
    "text": "The app wants a photo, but it does not care which camera app takes it. So the intent contains an action, and no target."
   },
   {
    "t": 15.72,
    "title": "Send the action",
    "text": "The app gives the intent to the system. It only describes what must be done."
   },
   {
    "t": 21.86,
    "title": "Android looks around",
    "text": "Android asks every installed app: can you do this? Maps cannot. Notes cannot. The camera app declared this action in its manifest, so it is chosen."
   },
   {
    "t": 33.99,
    "title": "The photo comes back",
    "text": "The camera app takes the photo, and the photo returns to your app. Your app never knew which app did the job."
   },
   {
    "t": 42.27,
    "title": "Apps that cooperate",
    "text": "Implicit intents let apps work together: open a link, send an email, choose a contact. You describe the action, and Android finds the app."
   }
  ]
 }
]);
