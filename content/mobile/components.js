RS.chapter("mobile", "components", {
  lead: "The four building blocks of an Android app, activity, service, broadcast receiver and content provider, and the Intent messenger that connects them. Choosing the right one for a task is a classic exam question.",

  youtube: "",

  course: [
    {
      title: "Components and how they connect",
      source: "Chapter 5, slides 2 and 3",
      html: `
<p>An Android app is made of a few <b>fundamental components</b> that work together. They are managed by the Android system and communicate through a mechanism called the <b>Intent</b>.</p>
<p>The components are <b>loosely coupled</b>: each works independently, but they are declared and connected in <b>AndroidManifest.xml</b>, which states that they exist and how they interact. The four components:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Component</th><th>In one line</th><th>User interface?</th></tr></thead><tbody>
<tr><td><b>Activity</b></td><td>One screen the user sees and interacts with</td><td>Yes</td></tr>
<tr><td><b>Service</b></td><td>A background task, no screen</td><td>No</td></tr>
<tr><td><b>Broadcast Receiver</b></td><td>Reacts to system or app events</td><td>No</td></tr>
<tr><td><b>Content Provider</b></td><td>Shares an app's data with other apps</td><td>No</td></tr>
</tbody></table></div>
<p>The first video shows the four with Intents passing between them.</p>`
    },
    {
      title: "Service: work in the background",
      source: "Chapter 5, slides 5 to 7; exam Part 2 Q3 and Exercise 2",
      html: `
<p>A <b>service</b> runs in the <b>background</b> to do long-running work or tasks for other processes. Unlike an activity, it has <b>no user interface</b>; it runs without the user watching. Think of it as <b>an activity without a GUI</b> <small>(Graphical User Interface: the windows and the buttons)</small>. All services extend <code>android.app.Service</code>.</p>
<p>Examples: playing music in the background, downloading a file, automatic sync.</p>
<p>Two kinds:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>Runs in…</th><th>For</th></tr></thead><tbody>
<tr><td><b>Local service</b></td><td>The same process as the app</td><td>Internal tasks (notifications, a background download)</td></tr>
<tr><td><b>Remote service</b> (IPC<small>, Inter-Process Communication</small>)</td><td>A separate process</td><td>Serving other apps (a music service several apps can control)</td></tr>
</tbody></table></div>
<p><b>Activity vs Service</b> (exam): an <b>activity has a UI and interacts with the user</b> <small>(User Interface: what the user sees and touches)</small>; a <b>service runs in the background with no UI</b>. The second video shows music that keeps playing after the screen is closed, the classic case for a service.</p>`
    },
    {
      title: "Broadcast Receiver: react to events",
      source: "Chapter 5, slides 8 and 9; exam Part 1 Q2 and Q7, Exercise 1 and 4",
      html: `
<p>A <b>broadcast receiver</b> handles communication between the Android system (or other apps) and your app. It <b>reacts to broadcast messages (events)</b>, and has <b>no user interface</b>. It extends <code>android.content.BroadcastReceiver</code>, and can subscribe or unsubscribe <b>in the manifest or in code</b>. It is triggered by an <b>Intent</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Kind of event</th><th>Examples</th></tr></thead><tbody>
<tr><td><b>System-defined</b></td><td>Low battery (<code>ACTION_BATTERY_LOW</code>), SMS received (<code>SMS_RECEIVED</code>), Wi-Fi on/off, device booted (<code>BOOT_COMPLETED</code>)</td></tr>
<tr><td><b>User-defined</b></td><td>Your own app's events: a negative bank balance, an order confirmed</td></tr>
</tbody></table></div>
<p>It is the right component when the app must <b>react to something even while it is not open</b>, for example a change in Internet connectivity, or an incoming SMS.</p>
<div class="extra"><p><b>Extra, a point to check.</b> The exam's Exercise 4 (detect an incoming SMS) answers "a BroadcastReceiver triggered via <b>AlarmManager</b>". The <b>BroadcastReceiver</b> part is right, SMS reception is a system broadcast it listens for. But <b>AlarmManager</b> is not involved: AlarmManager schedules tasks to run at a <i>future time</i>, it does not deliver SMS events. A receiver registered for the SMS broadcast reacts directly. Ask your teacher about this wording.</p></div>`
    },
    {
      title: "Content Provider: share data safely",
      source: "Chapter 5, slide 10; exam Part 1 Q3 and Exercise 3",
      html: `
<p>A <b>content provider</b> gives access to data stored in an app, such as a SQLite database or files, and makes it available to <b>other apps</b>. It is the <b>only secure way to share data between Android apps</b>.</p>
<p>When an app wants that data, it uses the <b>ContentResolver</b> class, which acts as the intermediary for reading, writing and updating. A content provider extends <code>android.content.ContentProvider</code>, and data is addressed by <b>URIs</b> <small>(Uniform Resource Identifier: a text that names one piece of data, like an address)</small>.</p>
<p>Examples: the system's Contacts, photos and messages are reached through content providers. So the rule: <b>sharing structured data between several apps → content provider</b> (via ContentResolver).</p>`
    },
    {
      title: "Intent: the messenger",
      source: "Chapter 5, slide 11",
      html: `
<p>The <b>Intent</b> is what ties the components together. It lets components and apps communicate: it can <b>start an activity or a service</b>, ask another app to do something, and share functionality so code can be reused between apps.</p>
<p>Examples of what an Intent asks for:</p>
<ul>
<li>Use the camera to take a photo.</li>
<li>Open a web page in the browser from a URL.</li>
<li>Send an e-mail with the Email app.</li>
</ul>
<p><b>Exam point:</b> Intents can start an Activity, start a Service, and carry data between components (as <b>extras</b>). They do <b>not</b> edit a SQLite file directly, that is the database's own job. The next chapter is all about Intents and navigation.</p>`
    },
    {
      title: "Exam exercise: which component?",
      source: "Exam 2025/2026, Part 3, with its correction",
      html: `
<p>Six points for six situations. Name the component, then justify in one sentence.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Situation</th><th>Component</th><th>Why</th></tr></thead><tbody>
<tr><td><b>Listen to changes of the Internet connection, even when the app is closed</b></td><td>BroadcastReceiver</td><td>It reacts to system events</td></tr>
<tr><td><b>Continue the music when the user leaves the screen</b></td><td>Service</td><td>It runs a long task in the background, without a screen</td></tr>
<tr><td><b>Use a database shared by several apps, like Contacts</b></td><td>ContentProvider</td><td>It gives structured and secure access to shared data, through a URI</td></tr>
<tr><td><b>Detect an SMS and show a message</b></td><td>BroadcastReceiver</td><td>The arrival of an SMS is a system event</td></tr>
<tr><td><b>Open the camera app to take a picture</b></td><td>Implicit intent</td><td>It gives the action to an app that can do it (ACTION_IMAGE_CAPTURE)</td></tr>
<tr><td><b>Show the details of a product after a click in a list</b></td><td>Activity</td><td>It manages one screen; an explicit intent opens it</td></tr>
</tbody></table></div>
<p class="source">For the SMS, the correction also writes "AlarmManager". AlarmManager only starts tasks at a chosen time; the BroadcastReceiver is enough.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The four components</h3><table><tbody>
<tr><td>Activity</td><td>one screen, has a UI</td></tr>
<tr><td>Service</td><td>background work, no UI</td></tr>
<tr><td>Broadcast Receiver</td><td>reacts to events, no UI</td></tr>
<tr><td>Content Provider</td><td>shares data between apps</td></tr>
<tr><td>Connected by</td><td>Intents, declared in the manifest</td></tr></tbody></table></div>
<div><h3>Pick the right one (exam)</h3><table><tbody>
<tr><td>Music keeps playing</td><td>Service</td></tr>
<tr><td>React to connectivity / SMS when closed</td><td>Broadcast Receiver</td></tr>
<tr><td>Share a DB across apps</td><td>Content Provider</td></tr>
<tr><td>Show a detail screen</td><td>Activity</td></tr>
<tr><td>Open the camera app</td><td>Intent (implicit)</td></tr></tbody></table></div>
<div><h3>Details</h3><ul>
<li>Service: local (same process) or remote/IPC (other apps); extends Service.</li>
<li>Receiver: system (battery, SMS, boot) or user-defined; triggered by an Intent.</li>
<li>Provider: the only secure cross-app sharing; via ContentResolver and URIs.</li>
<li>Intent: starts an Activity or Service, carries data as extras.</li></ul></div>
<div><h3>Watch out</h3><ul>
<li>SMS reception = a BroadcastReceiver listening for SMS_RECEIVED. AlarmManager only schedules timed tasks; it is not involved.</li>
<li>Intents do not edit a SQLite file directly.</li></ul></div>`,

  quiz: [
    { q: "Through what mechanism do Android components communicate?", points: 1,
      options: ["Shared global variables", "The Intent", "Direct method calls only", "The Internet"], answer: [1],
      why: "Components are loosely coupled and talk to each other through Intents, delivered by the Android system." },
    { q: "Where are an app's components declared?", points: 1,
      options: ["In build.gradle", "In AndroidManifest.xml", "In strings.xml", "In the res/layout folder"], answer: [1],
      why: "The manifest declares the components (activities, services, receivers, providers) and how they interact." },
    { q: "What is a Service?", points: 1,
      options: ["A component that shows a window with buttons, for short tasks", "A component that runs in the background for long tasks, with no user interface", "A component that stores the tables of the application in a file", "A component that describes the place of each view on the screen"], answer: [1],
      why: "A service does background work (music, downloads, sync) with no UI, roughly an activity without a GUI; it extends android.app.Service." },
    { q: "Which component is designed to listen and react to system events?", points: 1,
      options: ["Service", "Activity", "ContentProvider", "BroadcastReceiver"], answer: [3],
      why: "A BroadcastReceiver reacts to broadcast events from the system or other apps (battery, SMS, connectivity, boot)." },
    { q: "Which component gives structured, secure access to a database shared between several apps?", points: 1,
      options: ["SharedPreferences", "SQLiteOpenHelper", "ContentProvider", "FileReader"], answer: [2],
      why: "A ContentProvider is the only secure way to share data between apps; other apps reach it through a ContentResolver." },
    { q: "Which component has a user interface?", points: 1,
      options: ["Service", "Activity", "BroadcastReceiver", "ContentProvider"], answer: [1],
      why: "Only the Activity has a UI. Services, receivers and providers all run without a screen." },
    { q: "Which is a typical job for a Service?", points: 1,
      options: ["Showing a login form and reading the password", "Playing music in the background or downloading a file", "Placing the buttons and the pictures on a screen", "Storing the colours and the texts of an app"], answer: [1],
      why: "Services handle background work such as playing music, downloading, or automatic synchronisation." },
    { q: "What does 'loosely coupled' mean for Android components?", points: 1,
      options: ["Each one must be started at the same time as all the others", "Each one works alone, and the manifest and Intents connect them", "Each one is closed to the others, so they can never exchange data", "Each one uses the same screen, so only one can be seen at a time"], answer: [1],
      why: "Each component works on its own; the manifest declares them and Intents connect them when needed." },
    { q: "A BroadcastReceiver can…", points: 2,
      options: ["Listen to system events such as battery or network changes", "Run long operations in the background by itself", "Be declared in AndroidManifest.xml", "Be triggered by an Intent"], answer: [0, 2, 3],
      why: "A receiver listens to system events, can be declared in the manifest (or in code) and is triggered by an Intent. Long background work belongs to a Service, not a receiver." },
    { q: "Give two essential differences between an Activity and a Service.", points: 2,
      options: ["An Activity runs without a screen; a Service has a screen and talks to the user", "An Activity has a screen and talks to the user; a Service runs without a screen", "An Activity is declared in the manifest; a Service must not appear in the manifest", "An Activity can open a database; a Service can only read the resources of the app"], answer: [1],
      why: "An activity is a screen the user interacts with; a service does background work with no interface." },
    { q: "Which components run without a user interface?", points: 2,
      options: ["Service", "BroadcastReceiver", "ContentProvider", "Activity"], answer: [0, 1, 2],
      why: "Services, broadcast receivers and content providers all run with no UI. Only the Activity has a screen." },
    { q: "When another app reads a ContentProvider's data, which class does it use?", points: 2,
      options: ["ContentResolver", "SQLiteDatabase", "Intent", "BroadcastReceiver"], answer: [0],
      why: "The ContentResolver is the intermediary that performs the read, write and update operations on a content provider." },
    { q: "What is the difference between a local and a remote (IPC) service?", points: 2,
      options: ["Local: only on the phone. Remote: only on a server on the Internet", "Local: in the process of the app. Remote: in another process, for other apps", "Local: with a screen for the user. Remote: without a screen, for the system", "Local: started by the user. Remote: started by the battery or the network"], answer: [1],
      why: "A local service shares the app's process for internal tasks; a remote (IPC) service runs separately so other apps can use it." },
    { q: "An app must detect an incoming SMS and alert the user, even when the app is closed. Which component fits, and what does NOT deliver the SMS?", points: 2,
      options: ["An Activity in the foreground; AlarmManager brings the SMS to it", "A BroadcastReceiver; AlarmManager only plans tasks for a given time", "A ContentProvider; AlarmManager reads the SMS and writes it there", "A Service with a screen; AlarmManager wakes it when an SMS arrives"], answer: [1],
      why: "SMS reception is a system broadcast a BroadcastReceiver listens for. AlarmManager schedules future tasks and plays no part in receiving the SMS." }
  ]
});
