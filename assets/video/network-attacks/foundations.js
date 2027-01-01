/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/foundations", [
 {
  "n": 1,
  "title": "The four ways to break a conversation",
  "length": 99,
  "words": [
   "DoS"
  ],
  "steps": [
   {
    "t": 8.5,
    "title": "The normal flow",
    "text": "Normally, the message travels straight from the source to the destination. Nobody reads it on the way, and it arrives exactly as it was sent."
   },
   {
    "t": 18.41,
    "title": "Interruption",
    "text": "First category: interruption. The attacker stops the message, and it never arrives. This can be a cut cable, radio jamming, or a denial of service. The goal attacked is availability."
   },
   {
    "t": 32.54,
    "title": "Interception",
    "text": "Second category: interception. The attacker copies the message while it passes, and lets it continue. The destination notices nothing. The goal attacked is confidentiality."
   },
   {
    "t": 46.25,
    "title": "Modification",
    "text": "Third category: modification. The attacker catches the message, changes it, and sends the changed version on. The destination believes it came straight from the source. The goal attacked is integrity."
   },
   {
    "t": 61.43,
    "title": "Fabrication",
    "text": "Fourth category: fabrication. This time the source sends nothing. The attacker invents a message and pretends to be the source. Think of a spoofed email or a forged packet. The goal attacked is authentication."
   },
   {
    "t": 77.63,
    "title": "Every attack has its answer",
    "text": "Name the category, and the defence follows. Against interruption: redundancy, and protection against denial of service. Against interception: encryption. Against modification: integrity checks and signatures. Against fabrication: authentication and timestamps."
   }
  ]
 },
 {
  "n": 2,
  "title": "The seven phases of an attack",
  "length": 103,
  "words": [
   "WHOIS"
  ],
  "steps": [
   {
    "t": 9.4,
    "title": "Reconnaissance",
    "text": "Phase one is reconnaissance. The attacker reads public sources: WHOIS, GitHub, certificate logs. The target is never touched, so there is almost nothing to see."
   },
   {
    "t": 21.84,
    "title": "Scanning",
    "text": "Phase two is scanning. Now the attacker probes the web server for open ports, versions and hidden folders. This touches the target, so a careful defender could notice it."
   },
   {
    "t": 34.76,
    "title": "Gaining access",
    "text": "Phase three is gaining access. A weak point is found and used. The attacker now has a first foothold on the web server."
   },
   {
    "t": 44.84,
    "title": "Maintaining access",
    "text": "Phase four is maintaining access. The attacker installs a way back in, such as a hidden account. A reboot or a new password will not lock them out."
   },
   {
    "t": 56.21,
    "title": "Escalation and movement",
    "text": "Phase five is escalation and lateral movement. The attacker becomes administrator, and moves from the web server to the internal network."
   },
   {
    "t": 66.45,
    "title": "Actions on objectives",
    "text": "Phase six is the real goal. The customer database is copied out. This is the impact, and the reason for all the earlier steps."
   },
   {
    "t": 76.62,
    "title": "Covering tracks",
    "text": "Phase seven is covering tracks. The attacker deletes and changes the logs, to delay detection. That is why logs belong on a separate, protected server."
   },
   {
    "t": 88.29,
    "title": "Where to detect",
    "text": "Detection watches the crossings between the phases, because each crossing should break a rule. An attack that breaks no rule, such as a stolen key with the right permissions, is almost invisible to this model."
   }
  ]
 }
]);
