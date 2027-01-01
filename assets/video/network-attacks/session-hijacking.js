/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/session-hijacking", [
 {
  "n": 1,
  "title": "Stealing a session with XSS",
  "length": 81,
  "words": [
   "XSS"
  ],
  "steps": [
   {
    "t": 7.07,
    "title": "Two weaknesses",
    "text": "The forum shows new messages exactly as they were written. That is the first weakness. The second one: the session cookie is not marked HttpOnly, so any script on the page can read it."
   },
   {
    "t": 21.31,
    "title": "The trap",
    "text": "The attacker posts a message that contains a small script. The server stores it, and will show it to everyone who opens the forum. This is stored XSS."
   },
   {
    "t": 33.26,
    "title": "The victim reads",
    "text": "The moderator opens the forum to review the messages. The server sends the page, with the script inside."
   },
   {
    "t": 41.33,
    "title": "The script runs",
    "text": "The script runs in the moderator's browser, inside the moderator's session. The cookie is not protected, so the script reads it."
   },
   {
    "t": 50.74,
    "title": "The cookie leaves",
    "text": "The script asks the browser for an image on the attacker's server, with the cookie in the address. The attacker reads it in the log."
   },
   {
    "t": 60.04,
    "title": "The attacker is moderator",
    "text": "The attacker puts this cookie in their own browser. The server sees a valid moderator session, and asks for no password."
   },
   {
    "t": 68.92,
    "title": "Two independent fixes",
    "text": "Two fixes, and you want both. HttpOnly hides the cookie from scripts. Encoding the message before showing it stops the script from running at all."
   }
  ]
 },
 {
  "n": 2,
  "title": "Session fixation: the key given in advance",
  "length": 71,
  "words": [
   "SID"
  ],
  "steps": [
   {
    "t": 8.65,
    "title": "An empty session",
    "text": "The attacker visits the site and receives a session identifier, a SID. It is not logged in to anything yet, but the attacker knows its value."
   },
   {
    "t": 19.86,
    "title": "The planted link",
    "text": "The attacker sends the victim a login link that carries this exact identifier. The victim's browser now uses it as its session."
   },
   {
    "t": 30.1,
    "title": "The victim logs in",
    "text": "The victim types the real name and the real password. The login succeeds."
   },
   {
    "t": 36.22,
    "title": "The flaw",
    "text": "Here is the flaw. The server keeps the old identifier, instead of creating a new one. So a91f now belongs to a logged-in user."
   },
   {
    "t": 47.62,
    "title": "The takeover",
    "text": "The attacker already knows this identifier. They present it, and the server opens the victim's account. No password was ever stolen."
   },
   {
    "t": 58.11,
    "title": "One step fixes it",
    "text": "One missing step caused this, and one step fixes it. Create a new session identifier at every login. The identifier from before the login becomes worthless."
   }
  ]
 }
]);
