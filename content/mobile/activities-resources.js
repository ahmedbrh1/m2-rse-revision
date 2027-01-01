RS.chapter("mobile", "activities-resources", {
  lead: "The two building blocks of an Android app: the activity, one screen the user sees, with its lifecycle; and resources, the text, images and styles kept outside the code so the app adapts to any device.",

  youtube: "",

  course: [
    {
      title: "What an activity is",
      source: "Chapter 3, slides 3, 4 and 8",
      html: `
<p>An <b>activity</b> (activité) is a component that represents <b>one screen</b> with a user interface. It holds UI elements, buttons, text fields, images, other widgets, and handles the user's interactions (a button click, typing). An app with several screens has several activities, each with a precise job: show data (a contact list), edit information (a profile), or run an action (play a video).</p>
<p>In code, an activity is a Java class that <b>extends <code>android.app.Activity</code></b>. It is one of the fundamental components of an Android app.</p>`
    },
    {
      title: "The three files of an activity",
      source: "Chapter 3, slides 6 and 7",
      html: `
<p>Every activity is tied to <b>three files</b>, and this split is the heart of Android:</p>
<div class="scroll"><table class="stack"><thead><tr><th>File</th><th>Role</th></tr></thead><tbody>
<tr><td><b>Manifest declaration</b></td><td>The activity is declared in <code>AndroidManifest.xml</code> with the <code>&lt;activity&gt;</code> tag</td></tr>
<tr><td><b>A layout XML</b> <small>(eXtensible Markup Language: a text file with tags, easy to read for a program)</small> in <code>res/layout/</code></td><td>Describes the <b>design</b> (the appearance of the screen)</td></tr>
<tr><td><b>A Java class</b></td><td>Controls the activity (its behaviour and logic)</td></tr>
</tbody></table></div>
<p>Inside the manifest, the <b><code>&lt;intent-filter&gt;</code></b> tag marks the <b>first activity</b> that launches when the app starts. So: the manifest declares, the layout designs, the Java controls.</p>`
    },
    {
      title: "The activity stack and the Back button",
      source: "Chapter 3, slides 9 and 10",
      html: `
<p>Activities are managed by an <b>activity stack</b> (pile d'activités), last in, first out, like a stack of cards:</p>
<ul>
<li>When a new activity launches, it goes <b>on top</b> of the stack and becomes the <b>running</b> activity.</li>
<li>The previous activity stays <b>underneath</b>.</li>
<li>Pressing <b>Back</b> removes the top activity, and the one below becomes active again.</li>
</ul>
<p>The second video shows screens pushed and popped. This stack is why Back takes you to the previous screen, and why closing a screen returns you to the one before it.</p>`
    },
    {
      title: "Activity states",
      source: "Chapter 3, slide 11",
      html: `
<p>An activity is always in one of four states, told apart mainly by <b>visibility</b>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>State</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>Active</b> (running)</td><td>In the foreground, the user is interacting with it</td></tr>
<tr><td><b>Paused</b></td><td>Still <b>partially visible</b> but no longer in front; something (a notification, a dialog) stole the focus</td></tr>
<tr><td><b>Stopped</b></td><td>Launched but <b>invisible</b>, fully hidden behind another screen</td></tr>
<tr><td><b>Dead</b></td><td>Not launched (or destroyed)</td></tr>
</tbody></table></div>
<p>The system moves an activity between these states by calling <b>lifecycle callback methods</b>, next.</p>`
    },
    {
      title: "The activity lifecycle",
      source: "Chapter 3, slides 12 to 17; exam Part 1 Q1 and Part 2 Q2",
      html: `
<p>As an activity is created, shown, hidden and destroyed, the system calls these methods in order. Your code overrides them to react. The first video walks the whole cycle.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Method</th><th>Called when</th></tr></thead><tbody>
<tr><td><b>onCreate()</b></td><td>The activity is created (first method). You build the UI here. For the first activity, this runs when the app starts.</td></tr>
<tr><td><b>onStart()</b></td><td>After onCreate() or onRestart(): the activity becomes <b>visible</b>.</td></tr>
<tr><td><b>onResume()</b></td><td>Just before the activity starts interacting with the user; it is now on top of the stack. Always followed by onPause().</td></tr>
<tr><td><b>onPause()</b></td><td>The user switches to another activity, calls <code>finish()</code>, or the system needs memory. Next comes onStop() if the activity is hidden, or onResume() if the user comes back.</td></tr>
<tr><td><b>onStop()</b></td><td>The activity is no longer visible. Followed by onRestart() (coming back) or onDestroy() (going away).</td></tr>
<tr><td><b>onDestroy()</b></td><td>The activity is destroyed, the last call. By <code>finish()</code>, or the system reclaiming memory; <code>isFinishing()</code> tells the two apart.</td></tr>
</tbody></table></div>
<p><b>Leave the app, then come back</b> (exam Part 2 Q2): leaving calls <code>onPause() → onStop()</code>; returning calls <code>onRestart() → onStart() → onResume()</code>.</p>
<p><b>Turn the phone</b> (exam Part 1 Q10): when the screen goes from portrait to landscape, the activity is, by default, <b>destroyed and created again</b>. Its life cycle starts again from <code>onCreate()</code>, and Android loads the resources of the new orientation.</p>
<div class="extra"><p><b>Extra, a point to check.</b> The exam's Part 1 Q1 asks which method runs when an activity "becomes visible again after being <i>partially</i> hidden", and marks <b>onStart()</b>. By the course's own definitions, an activity that stayed <i>partially visible</i> was in the <b>Paused</b> state, and it returns through <b>onResume()</b>, not onStart(). onStart() is for an activity that was fully hidden (Stopped). Learn the lifecycle as above and ask your teacher about this wording.</p></div>`
    },
    {
      title: "Resources: adapting without touching code",
      source: "Chapter 3, slides 18 to 21",
      html: `
<p>A <b>resource</b> (ressource) is a file of <b>static</b> information for the app, kept <b>outside the Java code</b> and unchanged while the app runs. Resources let the app adapt to different screens, densities and configurations <b>without changing the code</b>, for example by keeping several versions of an image for different resolutions.</p>
<p>Resources are structured XML files, organised in folders inside <code>res/</code>. Android picks the right one for the device it is running on. This is the whole point: one app, many devices, a consistent experience.</p>
<h4>The R class</h4>
<p>Resources are reached from code through the <b>static class <code>R</code></b>, which Android <b>generates automatically</b> at compile time. It references every resource (images, layouts, strings), so you call a resource with <code>R.something.name</code> instead of a file path.</p>`
    },
    {
      title: "The resource folders",
      source: "Chapter 3, slides 23 to 34; exam Part 1 Q4 and Q5",
      html: `
<div class="scroll"><table class="stack"><thead><tr><th>Folder</th><th>Holds</th><th>Referenced by</th></tr></thead><tbody>
<tr><td><b>res/drawable</b></td><td>Images (PNG, JPEG, GIF) and vector XML drawables</td><td><code>@drawable/name</code> in XML, <code>R.drawable.name</code> in Java</td></tr>
<tr><td><b>res/mipmap</b></td><td>The app launcher icons, in several densities</td><td><code>@mipmap/name</code>, <code>R.mipmap.name</code></td></tr>
<tr><td><b>res/values</b></td><td>strings.xml (text), dimens.xml (sizes), colors.xml (colours), styles.xml (styles)</td><td><code>@string/name</code>, <code>R.string.name</code>, etc.</td></tr>
<tr><td><b>res/layout</b></td><td>The XML files that define each screen's UI</td><td>Loaded in onCreate()</td></tr>
</tbody></table></div>
<p>Two exam favourites:</p>
<ul>
<li><b>Where to store a string to display?</b> In <code>strings.xml</code>, under <code>res/values</code>. Not in the layout, not in the manifest.</li>
<li><b>Which file defines a screen's structure?</b> The layout file, for example <code>activity_main.xml</code>. Not the manifest, not <code>build.gradle</code>.</li>
</ul>
<h4>Styles</h4>
<p>A <b>style</b> is a collection of appearance properties (padding, margin, text style, text colour, text size) defined in <code>styles.xml</code>. It changes the look of a view, a part, or the whole app in one place, keeping the interface consistent.</p>
<p>Example use in code: <code>txt.setText(R.string.Qst)</code>; in a layout: <code>@string/name</code>.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Activities</h3><table><tbody>
<tr><td>Activity</td><td>one screen with a UI; extends Activity</td></tr>
<tr><td>Three files</td><td>manifest &lt;activity&gt;, layout XML, Java class</td></tr>
<tr><td>First screen</td><td>marked by &lt;intent-filter&gt;</td></tr>
<tr><td>Stack</td><td>new on top (running); Back pops</td></tr>
<tr><td>States</td><td>Active, Paused, Stopped, Dead</td></tr></tbody></table></div>
<div><h3>Lifecycle</h3><table><tbody>
<tr><td>onCreate</td><td>created; build the UI</td></tr>
<tr><td>onStart / onResume</td><td>visible / interacting (Active)</td></tr>
<tr><td>onPause / onStop</td><td>lost focus / invisible</td></tr>
<tr><td>onDestroy</td><td>destroyed (last call)</td></tr>
<tr><td>Leave + return</td><td>onPause,onStop → onRestart,onStart,onResume</td></tr></tbody></table></div>
<div><h3>Resources</h3><ul>
<li>Static files outside the code; adapt to screens/densities/languages.</li>
<li>R class: auto-generated, reaches resources from code (R.drawable.x).</li>
<li>drawable (images), mipmap (icons), values (strings, dimens, colors, styles), layout (UI).</li>
<li>A string to show → strings.xml in res/values.</li></ul></div>
<div><h3>Exam points</h3><ul>
<li>Screen structure is defined in the layout XML (activity_main.xml).</li>
<li>onResume() runs when returning from Paused; onStart() after Stopped.</li>
<li>A style = a set of appearance properties in styles.xml.</li></ul></div>`,

  quiz: [
    { q: "What is an Android activity?", points: 1,
      options: ["A component that works in the background without a screen", "A component that represents one screen with a user interface", "A component that shares the data of an app with other apps", "A component that waits for the messages of the system"], answer: [1],
      why: "An activity is one screen with a UI; it holds widgets and handles the user's interactions. An app with several screens has several activities." },
    { q: "An activity class extends which Android class?", points: 1,
      options: ["android.view.View", "android.app.Activity", "android.os.Bundle", "android.content.Intent"], answer: [1],
      why: "Activities are implemented as subclasses of android.app.Activity." },
    { q: "How many core files is each activity tied to?", points: 1,
      options: ["One: only the Java class", "Three: manifest, layout XML, Java class", "Two: the Java class and the APK", "Five: one for each layer of Android"], answer: [1],
      why: "The manifest declares it (<activity>), a res/layout XML describes its design, and a Java class controls it." },
    { q: "Which manifest tag marks the first activity launched at startup?", points: 1,
      options: ["<activity>", "<intent-filter>", "<service>", "<permission>"], answer: [1],
      why: "Inside the activity's <activity> declaration, the <intent-filter> marks the activity that launches when the app starts." },
    { q: "In the activity stack, what happens when a new activity launches?", points: 1,
      options: ["It replaces the others, which are destroyed at once", "It goes on top and runs; the previous one stays below", "It goes to the bottom and waits until the others close", "It runs next to the previous one, on the same screen"], answer: [1],
      why: "The stack is last-in-first-out: the new activity is on top and running; Back later pops it and the one below becomes active." },
    { q: "The user turns the phone from portrait to landscape. What happens by default?", points: 1,
      options: ["The activity continues, and the system only turns the picture on the screen", "The activity is destroyed and created again, so its life cycle starts again", "The application closes, and the user has to open it again from the launcher", "The activity goes to the background, so only onPause() and onResume() run"], answer: [1],
      why: "By default Android creates the activity again, to load the resources of the new orientation. onCreate() runs again. This was a question of the last exam." },
    { q: "Which file defines the structure of an Android screen?", points: 1,
      options: ["AndroidManifest.xml, next to the java folder", "strings.xml, in the values folder of res", "The layout XML (e.g. activity_main.xml)", "build.gradle, in the folder of the module"], answer: [2],
      why: "The screen's layout is defined by an XML file in res/layout, such as activity_main.xml." },
    { q: "Where should you store a string that will be displayed on screen?", points: 1,
      options: ["In the layout XML directly", "In strings.xml under res/values", "In AndroidManifest.xml", "In build.gradle"], answer: [1],
      why: "Display text goes in strings.xml under res/values, so it can be translated and reused without touching code." },
    { q: "The user leaves the app and later returns. Which lifecycle sequence is correct?", points: 2,
      options: ["Leave: onStop() → onDestroy(); return: onCreate() → onStart() → onResume()", "Leave: onPause() → onStop(); return: onRestart() → onStart() → onResume()", "Leave: onPause() only; return: onResume() only, because nothing else changed", "Leave: onDestroy() → onStop(); return: onStart() → onRestart() → onPause()"], answer: [1],
      why: "Leaving pauses then stops the activity; returning restarts, starts and resumes it. (The activity was stopped, not destroyed.)" },
    { q: "When is onPause() called?", points: 2,
      options: ["When the user switches to another activity", "When finish() is called on the activity", "When the system needs to free memory", "When the activity is created for the first time"], answer: [0, 1, 2],
      why: "onPause() runs when the user moves away, when finish() is called, or when the system must reclaim memory. Next comes onStop() if the activity is hidden, or onResume() if the user comes back. The creation of an activity calls onCreate()." },
    { q: "What is the R class?", points: 2,
      options: ["A class that the developer writes first, with the main() method of the app", "A class made at compile time, with a number for each resource of the app", "A class that opens the database of the app and gives each table a number", "A class of the network library, which reads the answers of a web server"], answer: [1],
      why: "Android generates the static R class automatically; it lets code reach resources as R.drawable.name, R.string.name, and so on." },
    { q: "Which belong in res/values?", points: 2,
      options: ["strings.xml (text)", "colors.xml (colours)", "dimens.xml (sizes) and styles.xml (styles)", "activity_main.xml (the design of a screen)"], answer: [0, 1, 2],
      why: "res/values gathers strings, colours, dimensions and styles as XML. The design of a screen goes in res/layout." },
    { q: "Why are resources kept separate from the Java code?", points: 2,
      options: ["The app becomes smaller, because the pictures stay on a web server", "The app adapts to screens and languages without a change in the code", "The app becomes safer, because nobody can open the res/ folder", "The app compiles faster, because Java cannot store any text"], answer: [1],
      why: "Static resources let Android pick the right version for each device and language, so one codebase fits many situations." },
    { q: "An activity is still partially visible but has lost the foreground to a dialog. Which state is it in, and what runs when it returns to the front?", points: 2,
      options: ["Stopped; onRestart() runs when it comes back", "Paused; onResume() runs when it comes back", "Destroyed; onCreate() runs when it comes back", "Active; no method runs when it comes back"], answer: [1],
      why: "Partially visible but not in front is the Paused state; returning to the foreground calls onResume(). (onStart() is for returning from the fully hidden Stopped state.)" }
  ]
});
