/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/iot-ot", [
 {
  "n": 1,
  "title": "A camera found on the Internet",
  "length": 79,
  "words": [
   "TLS"
  ],
  "steps": [
   {
    "t": 7.14,
    "title": "A cheap camera",
    "text": "A cheap camera is online. Its factory password is still set, and its web page is open to the whole Internet. The owner has never changed anything."
   },
   {
    "t": 18.77,
    "title": "Discovery",
    "text": "The attacker does not scan the Internet. They ask Shodan, a search engine that has already listed connected devices. It returns the address of this camera."
   },
   {
    "t": 30.47,
    "title": "The factory login",
    "text": "The attacker opens the camera's page and tries the factory login. It works. No exploit was needed."
   },
   {
    "t": 39.22,
    "title": "Not one camera, all of them",
    "text": "The camera trusts the cloud of its vendor. The same model uses the same cloud and the same login. So the weakness is not one camera. It is every camera of this model."
   },
   {
    "t": 52.7,
    "title": "What control means",
    "text": "With this control, the attacker can watch the video, use the camera to reach the rest of the network, or add it to a botnet for denial of service. The owner notices nothing."
   },
   {
    "t": 64.78,
    "title": "The defences",
    "text": "A unique password stops the login. A firewall keeps the camera off the public Internet, and out of Shodan. TLS hides the traffic, and signed updates stop modified firmware."
   }
  ]
 },
 {
  "n": 2,
  "title": "A command that skips a level",
  "length": 94,
  "steps": [
   {
    "t": 7.95,
    "title": "Normal operation",
    "text": "The operator, at level two, commands the controller at level one. The controller drives the field device at level zero. At level three, the historian records everything."
   },
   {
    "t": 20.97,
    "title": "02:41, a session opens",
    "text": "Nineteen minutes to three. A remote session opens on the supplier's jump host, with a shared account. Nobody authorised a change tonight."
   },
   {
    "t": 31.81,
    "title": "02:52, a write from level 3",
    "text": "The jump host writes straight to the controller, from level three to level one. Look at the path: it never stops at level two. The people who watch the process were skipped."
   },
   {
    "t": 43.9,
    "title": "The record goes blind",
    "text": "At the same moment, the historian stops receiving data from this controller. What the process does during the attack is missing."
   },
   {
    "t": 53.03,
    "title": "03:14, everything looks normal",
    "text": "After twenty-two minutes, the jump host writes the register back to zero. Anyone who inspects the controller later finds the normal value."
   },
   {
    "t": 63.49,
    "title": "Who did it?",
    "text": "So who sent the commands? Modbus has no authentication, so the controller cannot say. The log shows a shared account, not a person. The plant cannot prove it. This is the non-repudiation gap."
   },
   {
    "t": 78.62,
    "title": "The defences",
    "text": "A firewall that understands Modbus allows only the historian, and only reads. Never writes. Maintenance goes through level two. And personal accounts make each action answer to a person."
   }
  ]
 }
]);
