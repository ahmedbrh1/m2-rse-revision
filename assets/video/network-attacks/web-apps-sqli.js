/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/web-apps-sqli", [
 {
  "n": 1,
  "title": "SQL injection: the login bypass",
  "length": 73,
  "words": [
   "SQL"
  ],
  "steps": [
   {
    "t": 8.76,
    "title": "A normal login",
    "text": "Sara types her name and her password. The app builds a query that looks for a row where both match. The database finds one row, and Sara is logged in."
   },
   {
    "t": 20.24,
    "title": "A strange name",
    "text": "Now an attacker uses the same form. As user name, they type admin, a quote, and two dashes. The app joins it into the query without checking."
   },
   {
    "t": 31.69,
    "title": "The comment",
    "text": "The quote closes the name. The two dashes start a comment. Everything after them is ignored, including the password check."
   },
   {
    "t": 41.46,
    "title": "Logged in as admin",
    "text": "The database only has to find the admin row, and it does. The attacker is admin, with no password."
   },
   {
    "t": 49.57,
    "title": "Data became code",
    "text": "The input did not only change a value. It changed the structure of the query. That is SQL injection."
   },
   {
    "t": 58.56,
    "title": "The fix: prepared statements",
    "text": "The fix is a prepared statement. The structure is fixed first, and the values are sent separately. Now this strange name is only a name. The database searches for it, and finds nobody."
   }
  ]
 },
 {
  "n": 2,
  "title": "Blind SQL injection: a secret from yes and no",
  "length": 81,
  "words": [
   "SQL"
  ],
  "steps": [
   {
    "t": 8.48,
    "title": "A service that says almost nothing",
    "text": "The seat service only says if a seat is free. But its database account can also read the staff table. The attacker wants the password hash of the admin: sixty-four characters, each with sixteen possible values."
   },
   {
    "t": 23.64,
    "title": "A question inside the seat code",
    "text": "The attacker starts from a real free seat, and adds a hidden question. Is the first character greater than seven?"
   },
   {
    "t": 31.85,
    "title": "No means half is gone",
    "text": "The seat is shown as taken, so the condition was false. The character is between zero and seven. Half of the values are gone, with one question."
   },
   {
    "t": 42.76,
    "title": "Again, and again",
    "text": "Greater than three? Yes. Greater than five? No. Greater than four? Yes. Only one value is left. The first character is five."
   },
   {
    "t": 56.72,
    "title": "Count the requests",
    "text": "Four questions for one character. For sixty-four characters, that is only two hundred and fifty-six requests. The service showed no data at all, and the whole secret is gone."
   },
   {
    "t": 69.4,
    "title": "The defences",
    "text": "A prepared statement stops the injection, so the hidden question never becomes code. And with least privilege, the seat service cannot read the staff table at all."
   }
  ]
 }
]);
