/* Made by video-studio. Do not edit by hand. */
RS.video("cloud/kvm-lab", [
 {
  "n": 1,
  "title": "NAT or bridge: who can see your VM?",
  "length": 64,
  "words": [
   "NAT",
   "VM"
  ],
  "steps": [
   {
    "t": 9.7,
    "title": "NAT: a private address",
    "text": "First, the network with NAT. The virtual machine gets a private address from the host. Only the host knows it."
   },
   {
    "t": 19.03,
    "title": "Going out works",
    "text": "The machine asks for a page on the Internet. The host replaces the private address with its own address, and gives the answer back to the machine."
   },
   {
    "t": 29.14,
    "title": "Coming in does not",
    "text": "Now a colleague wants to open a page on your machine. But the colleague only sees the host. The private address means nothing in the office. The machine is hidden."
   },
   {
    "t": 41.78,
    "title": "Bridge: a real address",
    "text": "The other kind is a bridge. The machine is now connected to the office network itself. It gets an address there, like any other computer."
   },
   {
    "t": 52.44,
    "title": "Everybody can reach it",
    "text": "The colleague opens the page directly. So choose NAT for a test machine that must stay hidden, and a bridge for a machine that offers a service."
   }
  ]
 },
 {
  "n": 2,
  "title": "Snapshot, clone, export",
  "length": 62,
  "words": [
   "VM",
   "XML"
  ],
  "steps": [
   {
    "t": 9.95,
    "title": "Before a dangerous change",
    "text": "You want to install an update, and you are not sure about it. First, take a snapshot: the exact state of the machine at this moment."
   },
   {
    "t": 18.98,
    "title": "It goes wrong",
    "text": "The update breaks the system. No problem: go back to the snapshot. The machine is as before, as if nothing had happened."
   },
   {
    "t": 28.03,
    "title": "Not a backup",
    "text": "But be careful. The snapshot is on the same computer as the machine. If its disk fails, both are lost. A real backup is in another place."
   },
   {
    "t": 39.46,
    "title": "A clone",
    "text": "A clone is something else: a second machine. It is the same at the start, and then it lives alone. Change one, and the other one does not change."
   },
   {
    "t": 50.13,
    "title": "Export and import",
    "text": "And to move the machine to another computer? Export its two parts: the configuration, and the disk. Import them there, and it starts with the same settings."
   }
  ]
 }
]);
