/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/cloud-attacks", [
 {
  "n": 1,
  "title": "SSRF: the server fetches its own keys",
  "length": 89,
  "words": [
   "SSRF",
   "API",
   "WAF",
   "IMDSv2"
  ],
  "steps": [
   {
    "t": 9.53,
    "title": "A useful feature",
    "text": "You give an address, and the server downloads the picture. The machine itself can also read its own keys, from a special address called the metadata service."
   },
   {
    "t": 20.16,
    "title": "Not a picture",
    "text": "The attacker does not send the address of a picture. They send the metadata address. The server trusts its own feature, and fetches it from the inside."
   },
   {
    "t": 31.36,
    "title": "The role name",
    "text": "The metadata service asks for no password: it thinks that the request comes from the machine. It returns the name of the role, which the app saves as the attacker's avatar."
   },
   {
    "t": 43.57,
    "title": "The keys",
    "text": "The attacker asks again, with the role name in the address. This time, the temporary keys come back, again as an avatar."
   },
   {
    "t": 52.62,
    "title": "Around the website",
    "text": "With the keys, the attacker does not need the website any more. They call the cloud directly, with the rights of the machine, and read storage that the site never offered."
   },
   {
    "t": 63.84,
    "title": "Almost invisible",
    "text": "What does the log show? Two ordinary POST requests. The dangerous addresses were in the body, and the log does not keep the body."
   },
   {
    "t": 73.84,
    "title": "The defences",
    "text": "IMDSv2 asks for a token first, with a PUT request. This attack controls only a GET, so it gets nothing. Also: block this address range, and give the role as few rights as possible."
   }
  ]
 },
 {
  "n": 2,
  "title": "One key, the whole account",
  "length": 78,
  "words": [
   "API",
   "IAM"
  ],
  "steps": [
   {
    "t": 7.31,
    "title": "A key in public",
    "text": "A key was published in a public code repository. It can only read. But in the cloud, everything is one API call away."
   },
   {
    "t": 17.41,
    "title": "Looking around",
    "text": "The attacker asks the API what this key can do. It may list the roles of the account. That permission seemed harmless."
   },
   {
    "t": 26.78,
    "title": "Escalation",
    "text": "One role is too powerful, and the policy allows this key to use it. The attacker assumes the role, and becomes administrator. This is privilege escalation, through a wrong IAM policy."
   },
   {
    "t": 40.87,
    "title": "The damage",
    "text": "As administrator, the attacker copies every disk, then deletes the snapshots and the backups. It takes seconds. No server was ever broken into."
   },
   {
    "t": 52.16,
    "title": "Recorded, not detected",
    "text": "Every call was written in the audit log. But recording is not detecting. Without an alert, the log only explains the disaster afterwards."
   },
   {
    "t": 62.96,
    "title": "The defences",
    "text": "Least privilege: no ordinary key may assume an admin role. Short-lived keys expire before they are found. Rate limits slow down mass deletion, and alerts on the audit log must wake someone up."
   }
  ]
 }
]);
