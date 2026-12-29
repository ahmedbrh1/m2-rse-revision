/* Made by video-studio. Do not edit by hand. */
RS.video("mobile/components", [
 {
  "n": 1,
  "title": "Four components, one messenger",
  "length": 68,
  "steps": [
   {
    "t": 8.81,
    "title": "Loosely coupled",
    "text": "All four are declared in the manifest. They do not know each other. They send an intent, and the system delivers it."
   },
   {
    "t": 17.79,
    "title": "Activity and service",
    "text": "The activity is a screen. It sends an intent to start a service, for example to download a file. The service works in the background, and has no screen of its own."
   },
   {
    "t": 29.88,
    "title": "Broadcast receiver",
    "text": "Now the battery is low. The system sends this news to every app that asked for it. A broadcast receiver wakes up and reacts, even if no screen is open."
   },
   {
    "t": 41.49,
    "title": "Content provider",
    "text": "The activity needs the contacts, which belong to another app. It asks through a content provider, the safe way to share data between apps."
   },
   {
    "t": 51.54,
    "title": "Four jobs, one messenger",
    "text": "So remember the four jobs. Activity: a screen. Service: background work. Broadcast receiver: reaction to events. Content provider: shared data. And the intent carries the messages."
   }
  ]
 },
 {
  "n": 2,
  "title": "A service keeps the music playing",
  "length": 56,
  "steps": [
   {
    "t": 5.97,
    "title": "Where should the music live?",
    "text": "A music app has an activity for the buttons. But the music must go on when the user leaves this screen. So the playing cannot live in the activity."
   },
   {
    "t": 16.72,
    "title": "Play",
    "text": "The user taps Play. The activity sends an intent, and starts a service. The service plays the music, in the background."
   },
   {
    "t": 25.93,
    "title": "Leave the screen",
    "text": "The user closes the player to use another app. The activity is destroyed."
   },
   {
    "t": 32.44,
    "title": "The music goes on",
    "text": "But the music is still playing, because it lives in the service. This is the whole reason why services exist: work that must continue without a screen."
   },
   {
    "t": 43.04,
    "title": "Come back",
    "text": "Later, the user opens the player again. A new activity connects to the running service, and shows the current song. The interface and the work are two separate things."
   }
  ]
 }
]);
