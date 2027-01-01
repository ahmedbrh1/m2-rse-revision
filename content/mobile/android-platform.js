RS.chapter("mobile", "android-platform", {
  lead: "What Android actually is under an app: five layers from the Linux kernel up to your code, and the project files Android Studio builds into an installable app.",

  youtube: "",

  course: [
    {
      title: "The Android platform and APIs",
      source: "Chapter 2, slides 2 and 3",
      html: `
<p>The <b>Android platform</b> is the whole software environment for Android apps: the operating system that offers basic services and <b>APIs</b> to reach the device's features, plus the libraries and frameworks you build apps with. It is made for mobile devices, and it is <b>free, open source and flexible</b>.</p>
<p>An <b>API</b> (Application Programming Interface) is a clearly defined set of methods, protocols and tools for building software, a way for software components to talk to each other. A good API gives you ready-made building blocks, so you assemble a program instead of writing everything from scratch.</p>`
    },
    {
      title: "The five layers of Android",
      source: "Chapter 2, slides 4 to 13",
      html: `
<p>Android is built as a stack of layers. Each layer hides the one below and offers services to the one above, which is how a single system runs on very different devices. From bottom to top:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Layer</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>1. Linux kernel</b></td><td>The bridge to the hardware: manages processes, memory, user rights, security, and access to devices (camera, audio, Bluetooth) through drivers</td></tr>
<tr><td><b>2. Native libraries</b></td><td>C/C++ libraries giving direct access to system resources (see below)</td></tr>
<tr><td><b>3. Android Runtime</b></td><td>Runs each app's code; <b>ART</b> <small>(Android Runtime)</small>, which replaced Dalvik</td></tr>
<tr><td><b>4. Application Framework</b></td><td>The high-level APIs you code against: activities, services, content providers, notifications, the view system</td></tr>
<tr><td><b>5. Applications</b></td><td>The apps themselves, the top layer, built on the framework and libraries</td></tr>
</tbody></table></div>
<p>The first video sends a request down the stack. Some of the <b>native libraries</b> to know:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Library</th><th>Role</th></tr></thead><tbody>
<tr><td><b>SQLite</b></td><td>Relational database</td></tr>
<tr><td><b>WebKit</b></td><td>Renders HTML</td></tr>
<tr><td><b>Media Framework</b></td><td>Handles audio and video</td></tr>
<tr><td><b>OpenGL/ES</b> <small>(Open Graphics Library for Embedded Systems)</small> / <b>SGL</b> <small>(the 2D engine)</small></td><td>3D graphics / 2D graphics</td></tr>
<tr><td><b>Surface Manager</b></td><td>Draws the pixels on the display</td></tr>
<tr><td><b>FreeType</b> / <b>OpenSSL</b></td><td>Renders fonts / encrypts data</td></tr>
</tbody></table></div>`
    },
    {
      title: "The runtime: ART, and app isolation",
      source: "Chapter 2, slide 11",
      html: `
<p>The <b>Android Runtime</b> executes your app's code. Originally this was the <b>Dalvik Virtual Machine</b>, a Java-style virtual machine made for the limits of mobile devices. Since <b>Android 5.0 (Lollipop)</b>, Dalvik was replaced by <b>ART (Android Runtime)</b>.</p>
<p>The key idea, and a security one: <b>each Android app runs in its own process, with its own instance of the virtual machine</b>. Using Linux's memory management and user rights, one app cannot read another's memory. Apps are <b>isolated</b> (sandboxed) from each other. The second idea follows: your Java/Kotlin code is compiled to bytecode that the runtime executes on the device.</p>`
    },
    {
      title: "Android Studio and the SDK",
      source: "Chapter 2, slides 14 to 17",
      html: `
<p><b>Android Studio</b> is the official IDE <small>(Integrated Development Environment: the program in which you write, run and correct the code)</small> for Android, by Google, based on IntelliJ IDEA. Its main features:</p>
<ul>
<li><b>Code editor</b>: auto-completion, highlighting, error checking.</li>
<li><b>Layout editor</b>: a visual way to design the user interface.</li>
<li><b>Emulator</b>: a virtual device to test on.</li>
<li><b>Debugger</b>: find and fix errors in the code.</li>
<li><b>Gradle</b>: the build system that compiles, tests and packages the app.</li>
</ul>
<p>The <b>Android SDK</b> (Software Development Kit) is the bundle of tools you develop with: libraries, tools, sample code and documentation. It includes the <b>emulator</b>, the <b>support library</b> (compatibility across versions), Google APIs, and the SDK tools, notably:</p>
<ul>
<li><b>ADB</b> (Android Debug Bridge): communicates with an emulator or a connected device.</li>
<li><b>AAPT</b> (Android Asset Packaging Tool): packages the resources into an <b>APK</b> <small>(Android Package: the file that installs the app)</small>.</li>
</ul>`
    },
    {
      title: "Anatomy of an Android project",
      source: "Chapter 2, slides 18 to 25",
      html: `
<p>A new project in Android Studio always has the same key parts. The exam asks what each one holds. The second video builds an app from them.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>What it holds</th></tr></thead><tbody>
<tr><td><b>AndroidManifest.xml</b></td><td>The app's blueprint: package name, version, its <b>components</b> (activities, services, receivers, providers), the <b>permissions</b> it needs, and other metadata. It sits at the root and is required.</td></tr>
<tr><td><b>java/</b></td><td>The Java (or Kotlin) source code, including <code>MainActivity</code>. This is where most of the app's logic lives; it is compiled to bytecode.</td></tr>
<tr><td><b>res/</b></td><td>All non-code <b>resources</b>: see below.</td></tr>
<tr><td><b>Gradle scripts</b></td><td>The <code>build.gradle</code> files: settings, dependencies, and build options (compileSdkVersion, minSdkVersion, targetSdkVersion, versionCode, versionName).</td></tr>
</tbody></table></div>
<p>Inside <b>res/</b>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Folder</th><th>Holds</th></tr></thead><tbody>
<tr><td><b>layout/</b></td><td>XML <small>(eXtensible Markup Language: a text file with tags, easy to read for a program)</small> files that define the user interface</td></tr>
<tr><td><b>drawable/</b>, <b>mipmap/</b></td><td>Images and icons</td></tr>
<tr><td><b>values/</b></td><td>XML for strings, colours, dimensions</td></tr>
<tr><td><b>anim/</b>, <b>menu/</b></td><td>Animations; menus</td></tr>
</tbody></table></div>
<p>Remember the split: <b>code in java/</b>, <b>everything else in res/</b>, the <b>manifest</b> is the blueprint, and <b>Gradle</b> builds it all.</p>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>The five layers</h3><table><tbody>
<tr><td>1 Linux kernel</td><td>hardware bridge, processes, memory, security</td></tr>
<tr><td>2 Native libraries</td><td>C/C++: SQLite, WebKit, OpenGL, Media</td></tr>
<tr><td>3 Runtime</td><td>ART (replaced Dalvik, Android 5.0)</td></tr>
<tr><td>4 App Framework</td><td>high-level APIs you code against</td></tr>
<tr><td>5 Applications</td><td>the apps themselves</td></tr></tbody></table></div>
<div><h3>Runtime and tools</h3><table><tbody>
<tr><td>Isolation</td><td>each app: own process + own VM instance</td></tr>
<tr><td>Android Studio</td><td>official IDE (code, layout, emulator, debug)</td></tr>
<tr><td>SDK</td><td>tools; ADB (talk to device), AAPT (make APK)</td></tr>
<tr><td>Build</td><td>Gradle compiles, packages, deploys</td></tr></tbody></table></div>
<div><h3>Project parts</h3><ul>
<li>AndroidManifest.xml: blueprint — name, components, permissions.</li>
<li>java/: the source code (compiled to bytecode).</li>
<li>res/: resources — layout (UI), drawable (images), values (strings/colours).</li>
<li>Gradle scripts: build settings, dependencies, SDK versions.</li></ul></div>
<div><h3>Key points</h3><ul>
<li>Layers give abstraction, so one Android runs on many devices.</li>
<li>Code in java/, everything else in res/.</li>
<li>The UI is defined in res/layout XML.</li>
<li>ART runs the bytecode; each app is sandboxed.</li></ul></div>`,

  quiz: [
    { q: "What are the five layers of the Android architecture, bottom to top?", points: 1,
      options: ["Hardware drivers, BIOS, Android Runtime, web browser, cloud services", "Linux kernel, native libraries, Android Runtime, Application Framework, Applications", "Linux kernel, Java libraries, HTML pages, Application Framework, store", "Applications, Application Framework, native libraries, runtime, kernel"], answer: [1],
      why: "From the bottom: Linux kernel, native libraries, Android Runtime, Application Framework, then the Applications on top." },
    { q: "What sits at the very bottom of the Android stack?", points: 1,
      options: ["The Application Framework", "The Linux kernel", "Android Studio", "The apps"], answer: [1],
      why: "The Linux kernel is the lowest layer, bridging the software and the hardware." },
    { q: "What does the Linux kernel do in Android?", points: 1,
      options: ["Draws the windows and the buttons, and receives the touches of the user", "Bridges the hardware and manages processes, memory, security and device drivers", "Translates the bytecode of the applications when they are installed", "Gives the ready classes that the developers call in their Java code"], answer: [1],
      why: "The kernel manages processes, memory, user rights and hardware access (camera, audio, Bluetooth) through drivers." },
    { q: "In which language are Android's native libraries written?", points: 1,
      options: ["Java only", "C/C++", "Kotlin", "Python"], answer: [1],
      why: "The native libraries (SQLite, WebKit, OpenGL/ES, Media Framework, etc.) are C/C++ and give direct access to system resources." },
    { q: "ART (Android Runtime) replaced which earlier runtime, and from which version?", points: 1,
      options: ["The JVM, from Android 1.0 (first version)", "Dalvik, from Android 5.0 (Lollipop)", "Gradle, from Android 8.0 (Oreo)", "WebKit, from Android 4.0 (Ice Cream Sandwich)"], answer: [1],
      why: "ART replaced the Dalvik Virtual Machine starting with Android 5.0 (Lollipop)." },
    { q: "How does each Android app run, with respect to other apps?", points: 1,
      options: ["All the apps share one process and one memory, so they can help each other", "Each app runs in its own process with its own VM instance, isolated from others", "The apps run on a server of Google, and the phone only shows the pictures", "Only one app runs at a time, and the others are closed by the system"], answer: [1],
      why: "Every app gets its own process and VM instance; using Linux rights, one app cannot read another's memory. This is the Android sandbox." },
    { q: "What does the AndroidManifest.xml file contain?", points: 1,
      options: ["The Java code of the app: activities, services and their methods", "The identity card of the app: package name, components, permissions", "The data of the user: preferences, pictures and messages", "The build rules of the app: libraries, versions and signature"], answer: [1],
      why: "The manifest declares the package, the components (activities, services, receivers, providers) and the permissions; it is required and sits at the project root." },
    { q: "What does the res/ folder of an Android project hold?", points: 1,
      options: ["Source code: activities, services and other Java classes", "Resources: layouts, images (drawable), and values like strings and colours", "Build files: Gradle scripts, versions and libraries", "Results: the compiled classes and the APK file"], answer: [1],
      why: "res/ holds non-code resources: layout XML (the UI), drawable (images), values (strings, colours, dimensions), and more." },
    { q: "Match the native library to its job. Which pairings are correct?", points: 2,
      options: ["SQLite → relational database", "WebKit → renders HTML", "OpenGL/ES → 3D graphics", "Media Framework → encrypts the data"], answer: [0, 1, 2],
      why: "SQLite is the database, WebKit renders HTML, OpenGL/ES does 3D graphics. The Media Framework handles audio/video; encryption is OpenSSL's job." },
    { q: "Which of these are features of Android Studio?", points: 2,
      options: ["A code editor with auto-completion and error checking", "A visual layout editor for the UI", "An emulator and a debugger", "The store where users download the finished apps"], answer: [0, 1, 2],
      why: "Android Studio provides the code editor, layout editor, emulator, debugger and the Gradle build system. Users download the apps from the Play Store, which is another service." },
    { q: "What is ADB (Android Debug Bridge)?", points: 2,
      options: ["A database engine that is installed in every Android application", "An SDK tool that communicates with an emulator or a connected device", "A language that describes the screens of an Android application", "A tool that publishes an application in the store of Google"], answer: [1],
      why: "ADB is part of the SDK tools and lets the computer talk to an emulator or a physical device, for installing and debugging apps." },
    { q: "Which tool builds an Android project (compiles, tests and packages it)?", points: 2,
      options: ["WebKit", "Gradle", "ADB", "SQLite"], answer: [1],
      why: "Gradle is Android Studio's build system; it compiles the code, packages resources and produces the APK." },
    { q: "Where is an app's user-interface layout usually defined?", points: 2,
      options: ["In the AndroidManifest.xml", "In XML files under res/layout", "In the Gradle scripts", "In the Linux kernel"], answer: [1],
      why: "The UI is defined by XML layout files in res/layout, kept separate from the Java/Kotlin code in java/." },
    { q: "Why is Android built as a stack of layers?", points: 2,
      options: ["Each layer slows the next one down, so the battery lasts longer", "Each layer hides the one below, so Android runs on many different devices", "Each layer belongs to another company, so Google does not pay for all", "Each layer can be removed by the user, so the phone becomes lighter"], answer: [1],
      why: "Each layer hides the one below, so only the lower layers change per device while the framework and apps stay the same across very different hardware." }
  ]
});
