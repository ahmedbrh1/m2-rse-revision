/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/evasion-web-servers", [
 {
  "n": 1,
  "title": "Double encoding: one text, two readings",
  "length": 82,
  "words": [
   "WAF"
  ],
  "steps": [
   {
    "t": 10.21,
    "title": "The rule",
    "text": "The invoice page builds a file path from a parameter called f. The WAF has one rule: decode the parameter once, and block it if it contains dot, dot, slash."
   },
   {
    "t": 21.97,
    "title": "The obvious attempt",
    "text": "The attacker first tries the direct way. The WAF decodes it, sees dot, dot, slash, and blocks it. In the log, this is the 403."
   },
   {
    "t": 33.05,
    "title": "Encoded twice",
    "text": "Now the attacker encodes the same text twice. The WAF decodes it once. The result is still encoded, it contains no dot, dot, slash, so the WAF lets it pass."
   },
   {
    "t": 45.56,
    "title": "The second reading",
    "text": "The server decodes the text again. Now it becomes dot, dot, slash, and the path leaves the invoice folder."
   },
   {
    "t": 53.8,
    "title": "The secrets leave",
    "text": "The server sends the file with the database password and the other keys. In the log, this is the 200, one minute after the 403."
   },
   {
    "t": 64.58,
    "title": "The defence",
    "text": "The defence has a name: canonicalisation. Decode everything first, and check the same final form that the server will use. Better still, never build a path from user input. Find the invoice by its number, and check who owns it."
   }
  ]
 },
 {
  "n": 2,
  "title": "From an avatar to the whole server",
  "length": 83,
  "words": [
   "PHP"
  ],
  "steps": [
   {
    "t": 8.12,
    "title": "A weak check",
    "text": "The site refuses files that end with dot PHP. That is the whole check. The attacker prepares a small program, disguised as a picture, with another extension: dot phtml."
   },
   {
    "t": 22.76,
    "title": "The upload",
    "text": "The extension is not dot PHP, so the check passes. The server saves the file in the folder of the avatars."
   },
   {
    "t": 31.94,
    "title": "The file runs",
    "text": "The attacker opens the address of the avatar. By default, Apache treats this extension as PHP too. So the server does not show a picture. It runs the program."
   },
   {
    "t": 45.47,
    "title": "Remote code execution",
    "text": "The command runs with the rights of the web server, the user www-data. Its output comes back to the attacker. This is called remote code execution."
   },
   {
    "t": 58.07,
    "title": "One upload, everything lost",
    "text": "From here, the attacker reads the code of the site, the secrets, the tickets and the database. One upload became a full compromise."
   },
   {
    "t": 68.18,
    "title": "The defences",
    "text": "Accept only image types, and check that the content is really an image. Give each file a new random name with a fixed extension. And store uploads where the server never runs code."
   }
  ]
 }
]);
