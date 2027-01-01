/* Made by video-studio. Do not edit by hand. */
RS.video("network-attacks/reconnaissance", [
 {
  "n": 1,
  "title": "Passive, then active reconnaissance",
  "length": 91,
  "words": [
   "WHOIS",
   "VPN",
   "PHP"
  ],
  "steps": [
   {
    "t": 8.8,
    "title": "Before touching anything",
    "text": "The attacker wants a full picture before touching the company. Keep your eyes on the target's own log. It will stay empty for a long time."
   },
   {
    "t": 19.46,
    "title": "Passive: WHOIS",
    "text": "First, passive reconnaissance. The attacker asks a registrar, not the company. The answer gives the owner, the name servers and the address range."
   },
   {
    "t": 30.47,
    "title": "Passive: certificates",
    "text": "Next, the public certificate logs. One search shows subdomains that the company never advertised: VPN, dev and mail. The target still sees nothing."
   },
   {
    "t": 42.53,
    "title": "Passive: people",
    "text": "Then the people. Social networks give names, roles and the format of the email addresses. The target's log is still empty."
   },
   {
    "t": 52.67,
    "title": "Active: first contact",
    "text": "Now the attacker needs the software of the live site, and must ask the site itself. For the first time, traffic reaches the target. Its log records the visit."
   },
   {
    "t": 64.8,
    "title": "Active: fingerprint",
    "text": "The answers reveal the exact versions. WordPress five point two, PHP seven point one. Precise and useful, but every request added a line to the log."
   },
   {
    "t": 77.45,
    "title": "The trade-off",
    "text": "So remember the trade-off. Passive reconnaissance leaves no trace, but it cannot read the live software. Active reconnaissance fills that gap, and appears in the logs."
   }
  ]
 },
 {
  "n": 2,
  "title": "Reading DNS, record by record",
  "length": 88,
  "words": [
   "DNS",
   "MX",
   "NS",
   "SPF",
   "AXFR"
  ],
  "steps": [
   {
    "t": 8.52,
    "title": "Only a name",
    "text": "The attacker has only a name: medina-textiles.dz. They ask its DNS server for one type of record at a time. Each answer is a piece of the map."
   },
   {
    "t": 20.93,
    "title": "The A record",
    "text": "The A record gives an address. Asking for the web site returns forty-one, two hundred, fourteen, six. Now we know where the site is hosted."
   },
   {
    "t": 31.58,
    "title": "The MX record",
    "text": "The MX record names the mail servers. This is a target and also a clue: the name often shows if the mail is at home or at a cloud provider."
   },
   {
    "t": 42.67,
    "title": "The NS record",
    "text": "The NS record names the DNS servers themselves. It reveals who runs the DNS of the company, often the hosting provider."
   },
   {
    "t": 52.85,
    "title": "The TXT record",
    "text": "The TXT record holds the SPF line. It lists who may send mail for the domain, and it quietly reveals the cloud services of the company."
   },
   {
    "t": 63.22,
    "title": "The zone transfer",
    "text": "Last try: the attacker asks for everything at once. This query is called AXFR, a zone transfer. A well-configured server refuses a stranger."
   },
   {
    "t": 75.2,
    "title": "Remember",
    "text": "From one name, DNS gave the web host, the mail server, the provider and the cloud. So restrict zone transfers, and reveal as little as possible in your records."
   }
  ]
 }
]);
