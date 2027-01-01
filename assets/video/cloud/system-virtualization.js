/* Made by video-studio. Do not edit by hand. */
RS.video("cloud/system-virtualization", [
 {
  "n": 1,
  "title": "Many servers into one",
  "length": 62,
  "words": [
   "DNS",
   "NFS",
   "VM"
  ],
  "steps": [
   {
    "t": 8.01,
    "title": "One application per server",
    "text": "A company has one server for names, one for mail, one for the web, and one for files. Each one is used at about ten percent. But each one needs space, electricity and cooling."
   },
   {
    "t": 21.46,
    "title": "One powerful server",
    "text": "Now take one powerful server, and install a hypervisor on it. The hypervisor can run several virtual machines at the same time."
   },
   {
    "t": 31.53,
    "title": "Each server becomes a VM",
    "text": "Each old server becomes a virtual machine, with its own system and its application. Nothing changes inside. The hypervisor keeps them separate from each other."
   },
   {
    "t": 43.74,
    "title": "The gain",
    "text": "One machine instead of four: less hardware, less power, less cooling. The course gives a saving of twenty to forty percent."
   },
   {
    "t": 52.68,
    "title": "Remember",
    "text": "This is called consolidation. Many machines that were almost asleep become one machine that really works."
   }
  ]
 },
 {
  "n": 2,
  "title": "Live migration",
  "length": 61,
  "words": [
   "VM"
  ],
  "steps": [
   {
    "t": 8.59,
    "title": "A repair is needed",
    "text": "A virtual machine runs an important service on host A. But host A needs a repair. And the users must not notice anything."
   },
   {
    "t": 19.13,
    "title": "Copy the memory",
    "text": "The migration starts. The hypervisor copies the memory of the virtual machine to host B, over the network. During the copy, the machine keeps running on host A."
   },
   {
    "t": 31.3,
    "title": "The switch",
    "text": "When both copies are the same, the machine is stopped on A, and continues on B. This takes such a short time that nobody notices."
   },
   {
    "t": 41.16,
    "title": "Repair host A",
    "text": "Host A is empty now. It can be switched off and repaired. The users are served from host B."
   },
   {
    "t": 49.59,
    "title": "Why it matters",
    "text": "Live migration helps availability. Move the machines away from a server before its maintenance, or away from a server that begins to fail."
   }
  ]
 }
]);
