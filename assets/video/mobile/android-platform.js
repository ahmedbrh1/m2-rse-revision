/* Made by video-studio. Do not edit by hand. */
RS.video("mobile/android-platform", [
 {
  "n": 1,
  "title": "A request through the Android layers",
  "length": 75,
  "words": [
   "ART",
   "API"
  ],
  "steps": [
   {
    "t": 8.7,
    "title": "At the top",
    "text": "The camera app lives in the top layer. It never touches the hardware itself. It asks the layer below, which asks the next one, all the way down."
   },
   {
    "t": 19.88,
    "title": "The framework",
    "text": "First, the application framework. The app calls a ready-made method: take a photo. The framework is the set of services that developers use."
   },
   {
    "t": 30.56,
    "title": "Libraries and ART",
    "text": "Next, the native libraries, and ART, the Android runtime. The media library prepares the capture. ART runs the code of the app, in its own process."
   },
   {
    "t": 42.41,
    "title": "The Linux kernel",
    "text": "At the bottom, the Linux kernel. Its camera driver is the only one that talks to the hardware. The kernel also manages memory and permissions."
   },
   {
    "t": 53.25,
    "title": "Back up",
    "text": "The picture comes back, and climbs the same layers to the app. Each layer hid the one below it."
   },
   {
    "t": 60.42,
    "title": "Why layers?",
    "text": "Why all these layers? Because the same Android runs on thousands of different devices. Only the kernel and some libraries change. The framework and the apps stay the same."
   }
  ]
 },
 {
  "n": 2,
  "title": "Building the app: from project to APK",
  "length": 61,
  "words": [
   "APK",
   "SDK",
   "AAPT",
   "ADB"
  ],
  "steps": [
   {
    "t": 8.95,
    "title": "Four parts",
    "text": "An Android project has four important parts. The manifest is the blueprint of the app. The java folder holds the code. The res folder holds the images, texts and layouts. And Gradle holds the build instructions."
   },
   {
    "t": 25.86,
    "title": "Compile the code",
    "text": "First, Gradle compiles the code into bytecode, the form that the Android runtime can execute."
   },
   {
    "t": 33.48,
    "title": "Package the resources",
    "text": "Then a tool called AAPT packs the resources, and reads the manifest. Everything is put together."
   },
   {
    "t": 41.57,
    "title": "One file",
    "text": "The result is one file, the APK. It contains the code, the resources and the manifest."
   },
   {
    "t": 49.21,
    "title": "Install and run",
    "text": "The APK is installed on a phone or on the emulator, through a tool called ADB. The icon appears on the home screen, and the app runs."
   }
  ]
 }
]);
