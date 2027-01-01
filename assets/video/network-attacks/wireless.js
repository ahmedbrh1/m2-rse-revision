/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/wireless", [
 {
  "n": 1,
  "title": "Capturing a Wi-Fi handshake",
  "length": 99,
  "words": [
   "MIC",
   "PTK",
   "ANonce",
   "SNonce",
   "GTK",
   "WPA3",
   "PMF"
  ],
  "steps": [
   {
    "t": 8.78,
    "title": "Encrypted traffic",
    "text": "The phone is connected. Its traffic is encrypted with its own key, the PTK. The attacker hears the radio, but the data means nothing without the key."
   },
   {
    "t": 20.69,
    "title": "A forged goodbye",
    "text": "The attacker sends a deauthentication frame. It seems to come from the access point. Management frames are not protected here, so the phone believes it, and disconnects."
   },
   {
    "t": 32.6,
    "title": "The phone comes back",
    "text": "The phone reconnects by itself, at once. This starts a new four-way handshake. Exactly what the attacker was waiting for."
   },
   {
    "t": 42.32,
    "title": "Messages one and two",
    "text": "Message one: the access point sends its nonce, in the clear. Message two: the phone answers with its own nonce and a MIC. Everything travels over the air, so the attacker records it. The password itself is never sent."
   },
   {
    "t": 58.22,
    "title": "Messages three and four",
    "text": "Messages three and four finish the handshake. The phone is connected again, and the guest noticed only a very short drop."
   },
   {
    "t": 67.01,
    "title": "At home",
    "text": "The attacker leaves. At home, each word of a list is turned into a key, and then into a MIC. When one of them matches the recorded MIC, that word is the password. No access point is involved, so nobody can see it."
   },
   {
    "t": 83.22,
    "title": "The defences",
    "text": "A long random password defeats this: it is in no list. WPA3 does not allow this offline guessing. And protected management frames block the forged goodbye at the very first step."
   }
  ]
 },
 {
  "n": 2,
  "title": "Evil twin: a copy of the guest network",
  "length": 89,
  "words": [
   "IDS",
   "OUI",
   "SSL",
   "HSTS"
  ],
  "steps": [
   {
    "t": 6.07,
    "title": "The real network",
    "text": "The phone is on the real access point of the hotel. Its hardware address starts with the code of the manufacturer, called the OUI."
   },
   {
    "t": 16.19,
    "title": "The copy appears",
    "text": "The attacker starts another access point with the same name. Now two access points offer HOTEL-GUEST. Only the OUI is different."
   },
   {
    "t": 26.88,
    "title": "Forged goodbyes",
    "text": "The attacker floods the phone with forged deauthentication frames, that seem to come from the real access point. The phone is knocked off."
   },
   {
    "t": 37.02,
    "title": "The wrong door",
    "text": "The phone looks for HOTEL-GUEST again. It finds the copy, often with a stronger signal, and joins it. The name is the same, so the guest notices nothing."
   },
   {
    "t": 48.61,
    "title": "What the attacker sees",
    "text": "Now all the traffic passes through the attacker. With HTTPS, the content stays hidden. The attacker sees only which sites, when, and how much."
   },
   {
    "t": 59.75,
    "title": "SSL stripping",
    "text": "With SSL stripping, the attacker tries to keep the phone on plain HTTP, to read passwords. It fails when the browser forces HTTPS for that site. This rule is called HSTS."
   },
   {
    "t": 75.16,
    "title": "Detection",
    "text": "A wireless intrusion detection system listens to the air. HOTEL-GUEST from an unknown address is the evidence. The flood of deauthentication frames also gives the attack away."
   }
  ]
 }
]);
