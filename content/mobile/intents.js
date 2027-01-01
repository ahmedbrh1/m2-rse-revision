RS.chapter("mobile", "intents", {
  lead: "How an app moves between screens and talks to other apps: the Intent. Explicit intents target a class you name; implicit ones ask Android to find an app for the job.",

  youtube: "",

  course: [
    {
      title: "The manifest and navigation",
      source: "Chapter 5-2, slides 2 to 6",
      html: `
<p><b>AndroidManifest.xml</b> is the central file where every activity is declared so Android recognises it. It sets the navigation structure, which activities exist and how they launch. The <b>&lt;application&gt;</b> node describes the app and its components; by default an app has one component, the main activity.</p>
<p>Each activity is declared with <b>&lt;activity&gt;</b>:</p>
<ul>
<li><b>android:name</b>: the Java class that implements the activity, its unique id for Android.</li>
<li><b>android:label</b>: the visible name shown at the top of the screen.</li>
</ul>
<p>The <b>&lt;intent-filter&gt;</b> says how an activity launches. The one activity started from the phone's app launcher always contains these two lines:</p>
<ul>
<li><b>action MAIN</b>: this activity is the app's <b>entry point</b>.</li>
<li><b>category LAUNCHER</b>: it should appear in the <b>app launcher</b> (the home screen).</li>
</ul>`
    },
    {
      title: "What an Intent carries",
      source: "Chapter 5-2, slides 7 and 8",
      html: `
<p>An <b>Intent</b> is a message that asks for something to be done. It holds:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Field</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Action</b></td><td>What the receiver should do</td><td><code>ACTION_VIEW</code> (show a page)</td></tr>
<tr><td><b>Data</b></td><td>What the action acts on, as a URI <small>(Uniform Resource Identifier: a text that names one piece of data, like an address)</small></td><td>A URL, a phone number</td></tr>
<tr><td><b>Category</b></td><td>Extra detail about the action / which component can handle it</td><td><code>CATEGORY_LAUNCHER</code></td></tr>
<tr><td><b>Type</b></td><td>The data's MIME type <small>(Multipurpose Internet Mail Extensions: a standard name for each kind of file)</small></td><td><code>image/jpeg</code></td></tr>
<tr><td><b>Extras</b></td><td>Extra content passed along</td><td><code>putExtra("key", value)</code></td></tr>
<tr><td><b>Flags</b></td><td>Change how the intent is handled (the activity stack)</td><td><code>FLAG_ACTIVITY_NEW_TASK</code></td></tr>
</tbody></table></div>
<p>A <b>URI</b> (Uniform Resource Identifier) is a short string that identifies a resource (a web address, a contact). The key fields are <b>Action</b> and <b>Data</b>; the rest are optional.</p>`
    },
    {
      title: "Explicit intents",
      source: "Chapter 5-2, slides 9 to 14; exam Part 1 Q9",
      html: `
<p>An <b>explicit intent</b> names the <b>exact target class</b>. It is used to move between components <b>inside the same app</b>, usually to start one of your own activities or services.</p>
<pre><code>Intent intent = new Intent(this, Activity2.class);
startActivity(intent);</code></pre>
<p>The target must be <b>declared in the manifest</b>, or you get an <code>ActivityNotFoundException</code>. There are two ways to launch:</p>
<h4>Without a return</h4>
<p><code>startActivity(intent)</code> opens the new activity and does not wait for anything back.</p>
<h4>With a return</h4>
<p><code>startActivityForResult(intent, requestCode)</code> opens a sub-activity and expects a result. The <b>requestCode</b> uniquely identifies the intent. The sub-activity sends a result back with <code>setResult(RESULT_OK, data)</code> then <code>finish()</code>:</p>
<pre><code>startActivityForResult(intent, 1);        // 1 = requestCode
// in the sub-activity:
setResult(RESULT_OK, resultIntent);
finish();</code></pre>
<p>The return code is <code>RESULT_OK</code>, <code>RESULT_CANCELED</code>, or a custom one. Example: activity A opens activity B to pick a photo; B returns to A with <code>RESULT_OK</code> and the chosen image as an extra. The first video shows this round trip.</p>`
    },
    {
      title: "Implicit intents",
      source: "Chapter 5-2, slides 15 to 19; exam Part 1 Q6 and Exercise 5",
      html: `
<p>An <b>implicit intent</b> does <b>not</b> name a target. It describes an action and lets <b>Android choose the app</b> that can handle it. The sending app does not know the receiver; Android looks at all installed apps that can handle the action, native or downloaded. This is how you <b>open another app</b> (exam: an implicit intent opens another installed application).</p>
<div class="scroll"><table class="stack"><thead><tr><th>Goal</th><th>Action (+ data)</th></tr></thead><tbody>
<tr><td>Open a web page</td><td><code>ACTION_VIEW</code> + a URL</td></tr>
<tr><td>Take a photo</td><td><code>ACTION_IMAGE_CAPTURE</code> (opens the camera)</td></tr>
<tr><td>Pick a contact</td><td><code>ACTION_PICK</code> + Contacts URI</td></tr>
<tr><td>Send an SMS</td><td><code>ACTION_SENDTO</code> + <code>sms:</code> number</td></tr>
<tr><td>Send an e-mail</td><td><code>ACTION_SEND</code> + extras (email, subject, text)</td></tr>
<tr><td>Dial / call / search / edit</td><td><code>ACTION_DIAL</code>, <code>ACTION_CALL</code>, <code>ACTION_SEARCH</code>, <code>ACTION_EDIT</code></td></tr>
</tbody></table></div>
<p>The second video opens the camera with an implicit intent. In short: <b>explicit</b> = "run <i>this</i> class of mine"; <b>implicit</b> = "someone, handle <i>this</i> action".</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Manifest and launch</h3><table><tbody>
<tr><td>&lt;activity&gt;</td><td>android:name (class), android:label (title)</td></tr>
<tr><td>&lt;intent-filter&gt;</td><td>MAIN + LAUNCHER = entry point in the launcher</td></tr>
<tr><td>Declare targets</td><td>or ActivityNotFoundException</td></tr></tbody></table></div>
<div><h3>Intent fields</h3><table><tbody>
<tr><td>Action</td><td>what to do (ACTION_VIEW)</td></tr>
<tr><td>Data</td><td>what to act on, a URI</td></tr>
<tr><td>Extras</td><td>putExtra: data between components</td></tr>
<tr><td>Type / Flags</td><td>MIME type / stack behaviour</td></tr></tbody></table></div>
<div><h3>Two types</h3><ul>
<li><b>Explicit</b>: names the target class; same app. startActivity(new Intent(this, B.class)).</li>
<li>With return: startActivityForResult(intent, code); B does setResult(RESULT_OK)+finish().</li>
<li><b>Implicit</b>: no target; Android picks an app for the action. Opens another app.</li>
<li>ACTION_VIEW (URL), ACTION_IMAGE_CAPTURE (camera), ACTION_DIAL/SEND/PICK.</li></ul></div>
<div><h3>Exam points</h3><ul>
<li>Open another installed app → implicit intent.</li>
<li>Intents start an Activity or Service and pass extras; they do not edit SQLite directly.</li>
<li>Take a photo via another app → implicit ACTION_IMAGE_CAPTURE.</li></ul></div>`,

  quiz: [
    { q: "What is an Intent used for?", points: 1,
      options: ["Storing the data of an app: files, tables, preferences and more", "Communication between components and apps: starting activities or services, and more", "Drawing the screens of an app: buttons, texts, pictures and more", "Building the APK of an app: compiling, signing, publishing and more"], answer: [1],
      why: "An Intent is a message that lets components and apps communicate, for example to start an activity or a service." },
    { q: "What does an explicit intent specify?", points: 1,
      options: ["The action to do, without any target", "The exact target class of the component to start", "The address of a page on the web", "The rights that the target needs"], answer: [1],
      why: "An explicit intent names the target class directly; it is used to start a component within the same app." },
    { q: "What does an implicit intent do?", points: 1,
      options: ["Names the class that must start, inside the same application", "Describes an action and lets Android choose an app that can handle it", "Sends a message to all the apps, and never starts an activity", "Reads the data of another app without asking the user"], answer: [1],
      why: "An implicit intent gives no target; the system finds an installed app able to handle the requested action." },
    { q: "Which type of intent opens another application installed on the device?", points: 1,
      options: ["Explicit intent", "Implicit intent", "A Service", "A ContentProvider"], answer: [1],
      why: "An implicit intent delegates the action to a compatible installed app, so it is how you open another app." },
    { q: "What does startActivity(intent) do?", points: 1,
      options: ["Starts an activity and waits for a result", "Starts an activity without expecting a result back", "Closes the app", "Builds the APK"], answer: [1],
      why: "startActivity launches a new activity without a return. For a result you use startActivityForResult." },
    { q: "In the manifest, what do action MAIN and category LAUNCHER together mark?", points: 1,
      options: ["A service that starts when the phone is switched on", "The app's entry-point activity, shown in the launcher", "The right to open the list of the installed apps", "The table that stores the first screen of the app"], answer: [1],
      why: "action MAIN makes the activity the entry point, and category LAUNCHER makes it appear in the app launcher." },
    { q: "In an Intent, what does the Action field describe?", points: 1,
      options: ["Which data are attached (e.g. a key and its value)", "What the receiver should do (e.g. ACTION_VIEW to show a page)", "Which class must start (e.g. SecondActivity.class)", "Which rights are needed (e.g. CAMERA or INTERNET)"], answer: [1],
      why: "The Action says what to do; the Data field (a URI) says what to act on." },
    { q: "How does an Intent carry extra data between components?", points: 1,
      options: ["Through the manifest, written with uses-permission", "Through extras, added with putExtra(key, value)", "Through the layout, written with android:text", "Through the R class, written at compile time"], answer: [1],
      why: "Extras are key-value pairs added with putExtra, used to pass data from one component to another." },
    { q: "What can Intents do?", points: 2,
      options: ["Start another Activity", "Pass data via extras", "Modify a SQLite file directly", "Start a Service"], answer: [0, 1, 3],
      why: "Intents start activities and services and carry extras. Editing a SQLite file directly is the database's job, not an Intent's." },
    { q: "Which describes starting an activity for a result correctly?", points: 2,
      options: ["startActivity(intent); then read the value that this method returns on the next line", "startActivityForResult(intent, code); then setResult(RESULT_OK, data) and finish()", "startService(intent); then wait until the second screen writes into the same variable", "sendBroadcast(intent); then close the first activity so that the second one can answer"], answer: [1],
      why: "startActivityForResult sends a request code; the sub-activity answers with setResult and finish(), and the parent receives the result matched to that code." },
    { q: "Which are valid implicit-intent actions?", points: 2,
      options: ["ACTION_VIEW with a URL to open a browser", "ACTION_IMAGE_CAPTURE to take a photo", "ACTION_DIAL to dial a number", "new Intent(this, Activity2.class) to open your own screen"], answer: [0, 1, 2],
      why: "ACTION_VIEW, ACTION_IMAGE_CAPTURE and ACTION_DIAL are implicit actions handled by other apps. Naming Activity2.class is an explicit intent." },
    { q: "You start an explicit intent for a class that is not declared in the manifest. What happens?", points: 2,
      options: ["It works anyway", "An ActivityNotFoundException is thrown", "Android looks for another app that can open it", "The class is created automatically"], answer: [1],
      why: "The target activity must be declared in the manifest; otherwise Android cannot find it and throws ActivityNotFoundException." },
    { q: "When do you use an explicit versus an implicit intent?", points: 2,
      options: ["Explicit: an action for another app. Implicit: a component of my own app", "Explicit: a component of my own app. Implicit: an action for another app", "Explicit: when data are attached. Implicit: when there are no data at all", "Explicit: to start an activity. Implicit: to start a service, and nothing else"], answer: [1],
      why: "Explicit intents target your own named components; implicit intents let Android pick an app to handle an action." },
    { q: "An app must open the camera to take a picture. Which is the best approach?", points: 2,
      options: ["An explicit intent with the name of a camera class that you write yourself", "An implicit intent with ACTION_IMAGE_CAPTURE, which the system routes to the camera app", "A ContentProvider with the table of all the pictures that are on the phone", "A background Service that keeps the camera open while the app is running"], answer: [1],
      why: "ACTION_IMAGE_CAPTURE is an implicit intent that delegates taking the photo to the installed camera app." }
  ]
});
