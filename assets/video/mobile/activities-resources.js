/* Made by video-studio. Do not edit by hand. */
RS.video("mobile/activities-resources", [
 {
  "n": 1,
  "title": "The activity life cycle",
  "length": 88,
  "steps": [
   {
    "t": 8.21,
    "title": "Before the launch",
    "text": "The activity does not exist yet. Android will create it, and call your methods one after the other. You never call them yourself."
   },
   {
    "t": 18.18,
    "title": "onCreate()",
    "text": "The user opens the app. Android creates the activity and calls onCreate(). Here you build the interface."
   },
   {
    "t": 27.16,
    "title": "onStart()",
    "text": "Then onStart(). The screen becomes visible, but it does not react to touch yet."
   },
   {
    "t": 33.59,
    "title": "onResume()",
    "text": "Then onResume(). The activity is now in front, and the user can use it. This state is called active."
   },
   {
    "t": 42.38,
    "title": "onPause()",
    "text": "A notification takes the focus. Android calls onPause(). The screen is still partly visible, but it is not in front any more. When the user comes back from here, onResume() is called again."
   },
   {
    "t": 56.6,
    "title": "onStop()",
    "text": "Now the user opens another app. Android calls onStop(). The activity is hidden, but it stays in memory."
   },
   {
    "t": 66.06,
    "title": "Coming back",
    "text": "The user returns. From stopped, the way back is longer: onRestart(), then onStart(), then onResume(). Exams often ask for this order."
   },
   {
    "t": 76.99,
    "title": "onDestroy()",
    "text": "Finally, the user presses Back. onPause(), onStop(), then onDestroy(), the last method of all. The activity is gone."
   }
  ]
 },
 {
  "n": 2,
  "title": "The activity stack",
  "length": 57,
  "steps": [
   {
    "t": 7.14,
    "title": "Last in, first out",
    "text": "Android keeps the open screens in a stack. Only the one on top is running, and it is the one that the user sees."
   },
   {
    "t": 15.91,
    "title": "Open the app",
    "text": "The user opens the app. The first activity, the list, goes on the stack."
   },
   {
    "t": 22.12,
    "title": "Open an item",
    "text": "The user taps an item. The detail screen is pushed on top. The list stays underneath, waiting."
   },
   {
    "t": 30.75,
    "title": "Open the settings",
    "text": "From there, the user opens the settings. Three activities are now in the stack, and only the settings are running."
   },
   {
    "t": 39.16,
    "title": "Press Back",
    "text": "Now the user presses Back. The top activity is removed and destroyed. The detail screen becomes active again."
   },
   {
    "t": 48.57,
    "title": "Press Back again",
    "text": "Back once more, and the list returns. This is why the Back button always goes to the previous screen."
   }
  ]
 }
]);
