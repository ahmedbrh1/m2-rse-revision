RS.chapter("mobile", "introduction", {
  lead: "What a mobile app is, which operating systems run them, and the three ways to build one. The choice of native, web or hybrid decides your performance, your reach and your cost.",

  youtube: "",

  course: [
    {
      title: "Smartphones and mobile operating systems",
      source: "Chapter 1, slides 2 to 16",
      html: `
<p>A <b>smartphone</b> is a pocket-sized personal computer with a <b>mobile operating system</b> (système d'exploitation mobile) and a cellular data connection, for voice, SMS and Internet. Almost all also support Wi-Fi. It runs software components called <b>apps</b>.</p>
<p>A mobile <b>operating system (OS)</b> manages the device's hardware and software and gives apps a platform to run on. It controls the touchscreen, the cellular and Bluetooth radios, Wi-Fi, the camera and more.</p>
<div class="scroll"><table class="stack"><thead><tr><th>OS</th><th>Maker</th><th>Note</th></tr></thead><tbody>
<tr><td><b>Android</b></td><td>Google</td><td>Open source, huge range of devices, very customisable</td></tr>
<tr><td><b>iOS</b></td><td>Apple</td><td>iPhone and iPad only; known for its App Store quality</td></tr>
<tr><td>HarmonyOS</td><td>Huawei</td><td>Cross-device (phones, TVs, IoT<small>, the Internet of Things: connected objects</small>)</td></tr>
<tr><td>Symbian</td><td>Nokia and others</td><td>An early smartphone OS, now obsolete</td></tr>
<tr><td>Windows Phone</td><td>Microsoft</td><td>Launched 2010, dropped 2017</td></tr>
<tr><td>BlackBerry OS, Tizen</td><td>BlackBerry, Linux Foundation</td><td>Security-focused; Tizen on Samsung wearables</td></tr>
</tbody></table></div>
<p>Operating systems are compared on their user interface, app store, security, hardware compatibility, updates and support, and performance. This module is about <b>Android</b>.</p>`
    },
    {
      title: "What a mobile app is",
      source: "Chapter 1, slides 17 to 19",
      html: `
<p>A <b>mobile application</b> (application mobile) is software made to run on mobile devices. Apps are built with specialised tools and languages, and they often use the device's hardware, the camera, GPS and sensors, to give a smooth experience.</p>
<p>Some apps are <b>pre-installed</b> with the system (calendar, camera, web browser); others are downloaded from the <b>Google Play Store</b> or the <b>Apple App Store</b>.</p>
<p>Apps fall into familiar categories:</p>
<ul>
<li><b>Utility</b> (calculators, organisers), <b>lifestyle</b> (fitness, cooking, travel).</li>
<li><b>Games</b>, <b>social media</b> and messaging.</li>
<li><b>Education</b>, <b>productivity</b> (tasks, notes), and <b>entertainment</b> (streaming).</li>
</ul>`
    },
    {
      title: "Native, web and hybrid apps",
      source: "Chapter 1, slides 20 to 24",
      html: `
<p>There are three ways to build a mobile app. The choice is the central idea of this chapter, because it decides performance, hardware access, cost and how many codebases you must maintain. The first video compares them.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Type</th><th>Built with</th><th>Strength</th><th>Weakness</th></tr></thead><tbody>
<tr><td><b>Native</b> (native)</td><td>Each platform's own language and tools (Kotlin/Java for Android, Swift for iOS)</td><td>Best performance and user experience; full access to device features</td><td>A separate app per platform: higher cost and time</td></tr>
<tr><td><b>Web</b> (web)</td><td>Runs in a web browser, not installed</td><td>Works on any device with a browser; one update serves everyone</td><td>Needs Internet; limited access to device hardware</td></tr>
<tr><td><b>Hybrid</b> (hybride)</td><td>Web technologies (HTML, CSS, JavaScript<small>: the languages of web pages; CSS, Cascading Style Sheets, gives the colours and the layout</small>) wrapped to run on several platforms</td><td>One codebase for many platforms; cheaper and faster</td><td>Limited native access; lower performance; the experience can differ between platforms</td></tr>
</tbody></table></div>
<p>In short: native is fast and deep but costly; web is universal but shallow; hybrid is one codebase at the cost of some performance.</p>`
    },
    {
      title: "Tools: frameworks and IDEs",
      source: "Chapter 1, slides 25 to 28",
      html: `
<p>A <b>mobile app development platform (MADP)</b> helps build and deploy apps across devices, often with visual, drag-and-drop design and an integrated development environment (IDE). The popular cross-platform frameworks:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Framework</th><th>By</th><th>Language</th></tr></thead><tbody>
<tr><td><b>Flutter</b></td><td>Google</td><td>Dart; Android, iOS and web</td></tr>
<tr><td><b>React Native</b></td><td>Facebook</td><td>JavaScript; Android and iOS from one codebase</td></tr>
<tr><td><b>Xamarin</b></td><td>Microsoft</td><td>C# and .NET</td></tr>
<tr><td>PhoneGap, Ionic</td><td>Adobe, Angular-based</td><td>HTML, CSS, JavaScript</td></tr>
</tbody></table></div>
<p>An <b>IDE</b> (integrated development environment) is the program you write the app in:</p>
<ul>
<li><b>Android Studio</b>: the official IDE for Android, by Google, based on IntelliJ IDEA. This module uses it.</li>
<li><b>Xcode</b>: the official IDE for iOS, by Apple.</li>
<li><b>Visual Studio</b>, <b>Eclipse</b>, <b>IntelliJ IDEA</b>: general IDEs that also build mobile apps.</li>
</ul>
<p>The second video follows an app from code to a user's phone.</p>`
    },
    {
      title: "Why a prototype comes first",
      source: "Exam 2025/2026, Part 2 Q1, with its correction",
      html: `
<p>The exam asks why a <b>prototype</b> is essential in the development of a mobile app. (Extra: a prototype is a simple version of the screens, made before the real code, that people can already try.) The expected points:</p>
<ul>
<li>it <b>validates the user experience</b> (UX) before the code exists;</li>
<li>real <b>users can test</b> it early;</li>
<li>it <b>reduces the errors</b>, which are found while they are still easy to correct;</li>
<li>it gives an <b>overall view</b> of the app;</li>
<li>it helps the <b>team communicate</b>, because everybody sees the same thing.</li>
</ul>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Operating systems</h3><table><tbody>
<tr><td>Android</td><td>Google, open source, this module</td></tr>
<tr><td>iOS</td><td>Apple, iPhone/iPad only</td></tr>
<tr><td>Others</td><td>HarmonyOS, Symbian, Windows Phone, Tizen</td></tr>
<tr><td>App stores</td><td>Google Play, Apple App Store</td></tr></tbody></table></div>
<div><h3>Three kinds of app</h3><table><tbody>
<tr><td>Native</td><td>platform language; best, full access; one app each</td></tr>
<tr><td>Web</td><td>in a browser; universal; limited, needs Internet</td></tr>
<tr><td>Hybrid</td><td>web tech, one codebase; bridge; slower</td></tr></tbody></table></div>
<div><h3>Tools</h3><ul>
<li>Frameworks (MADP): Flutter (Dart), React Native (JS), Xamarin (C#), Ionic, PhoneGap.</li>
<li>IDEs: Android Studio (official Android), Xcode (official iOS).</li>
<li>Android apps: Kotlin or Java in Android Studio.</li></ul></div>
<div><h3>Choosing</h3><ul>
<li>Need top performance and deep hardware use → native.</li>
<li>Need reach on any device, simple updates → web.</li>
<li>Need one codebase for several platforms, lower cost → hybrid.</li></ul></div>`,

  quiz: [
    { q: "What is a smartphone, in the course's definition?", points: 1,
      options: ["A telephone with a wire, a large screen and a keyboard for the messages", "A pocket-sized personal computer with a mobile OS and a cellular data connection", "A small television that receives its programmes from a mobile network", "A desktop computer with a battery and a connection to the home network"], answer: [1],
      why: "It is a portable computer with a mobile operating system and mobile broadband, supporting voice, SMS and Internet, and usually Wi-Fi." },
    { q: "Which company develops Android, and how is it licensed?", points: 1,
      options: ["Apple, closed source", "Google, open source", "Microsoft, open source", "Huawei, closed source"], answer: [1],
      why: "Android is developed by Google and is open source, which is why it runs on a very wide range of devices." },
    { q: "A native app is built with…", points: 1,
      options: ["HTML, CSS and JavaScript, inside the browser of the phone", "The own language and tools of each platform: Kotlin or Java, Swift", "One common code base that a framework translates for each phone", "A tool without code, where the screens are drawn with the mouse"], answer: [1],
      why: "Native apps use the platform's own languages and tools, giving the best performance and full access to device features." },
    { q: "Where does a web app run?", points: 1,
      options: ["Installed directly on the device", "In a web browser", "Only on the app store server", "In the phone's firmware"], answer: [1],
      why: "A web app runs in a browser rather than being installed, so it works on any device with a browser but needs an Internet connection." },
    { q: "What technologies does a hybrid app use?", points: 1,
      options: ["Machine languages (assembly) that are written again for each processor", "Web technologies (HTML, CSS, JavaScript) wrapped to run on several platforms", "Apple languages (Swift) that Google translates for the Android phones", "Database languages (SQL) that draw the screens on several platforms"], answer: [1],
      why: "A hybrid app is web code in a native wrapper, giving one codebase across platforms at the cost of some performance and native access." },
    { q: "What is Android Studio?", points: 1,
      options: ["The official store for Android applications, by Google", "The official IDE for Android development, by Google", "The official language for Android development, by Google", "The official browser of the Android phones, by Google"], answer: [1],
      why: "Android Studio is Google's official integrated development environment for Android, based on IntelliJ IDEA." },
    { q: "Which of these is a cross-platform development framework?", points: 1,
      options: ["Flutter", "Xcode", "Google Play Store", "Symbian"], answer: [0],
      why: "Flutter (by Google) builds apps for Android, iOS and web from one codebase. Xcode is an IDE; the Play Store is a store." },
    { q: "Which IDE is the official one for iOS development?", points: 1,
      options: ["Android Studio", "Eclipse", "Xcode", "Visual Studio"], answer: [2],
      why: "Xcode, by Apple, is the official IDE for iOS. Android Studio is the official one for Android." },
    { q: "Which statements correctly compare native, web and hybrid apps?", points: 2,
      options: ["Native gives the best performance and full hardware access", "A web app needs an Internet connection and has limited hardware access", "A hybrid app uses one codebase but runs slower than native", "A native app uses a single codebase for every platform"], answer: [0, 1, 2],
      why: "Native is deepest but needs a separate app per platform; web is universal but shallow and online; hybrid is one codebase with lower performance. A single codebase is the hybrid/web strength, not native." },
    { q: "Which are advantages of a native app?", points: 2,
      options: ["Best performance and user experience", "Full access to the platform's native features", "Security through the dedicated app stores", "A single codebase that cuts development cost"], answer: [0, 1, 2],
      why: "Native wins on performance, full feature access and store security. The single-codebase, lower-cost advantage belongs to hybrid and web, not native." },
    { q: "A start-up wants one codebase that runs on both Android and iOS with a near-native feel, to save time and money. Which fits best?", points: 2,
      options: ["Two native apps, one in Kotlin and one in Swift", "A cross-platform framework such as Flutter or React Native", "A web page that is opened in the browser of the phone", "A native Android app that iOS opens with an emulator"], answer: [1],
      why: "Cross-platform frameworks build both platforms from one codebase, the goal when cost and time matter more than the last bit of native performance." },
    { q: "Why might a web app be unsuitable for an app that must work offline and use the camera heavily?", points: 2,
      options: ["A web app cannot show images, and only works with text and tables", "A web app needs an Internet connection and has only limited access to device hardware", "A web app is refused by the browsers when it asks for a camera", "A web app runs only on iOS, so the Android users cannot open it"], answer: [1],
      why: "A web app depends on the network and the browser gates hardware access, so heavy offline camera use points to a native (or at least hybrid) app." },
    { q: "Why is a prototype essential before developing a mobile app?", points: 2,
      options: ["The tests at the end are not needed any more, so the project is shorter", "Users test the idea early, and errors are avoided before the code is written", "The Play Store asks for it, and refuses the apps that do not have one", "The final app is faster, because half of its code is already written"], answer: [1],
      why: "The correction of the exam expects: validation of the UX, user tests, fewer errors, an overall view, and better communication in the team." },
    { q: "Flutter, React Native and Xamarin are examples of…", points: 2,
      options: ["Mobile operating systems for cheap phones", "Stores where developers publish their apps", "Cross-platform mobile development frameworks (MADPs)", "Programming languages made by Google"], answer: [2],
      why: "They are frameworks for building apps across platforms: Flutter (Dart), React Native (JavaScript), Xamarin (C#)." }
  ]
});
