/* Made by video-studio. Do not edit by hand. */
RS.video("cloud/vmware-case", [
 {
  "n": 1,
  "title": "Moving a real server into a VM",
  "length": 70,
  "words": [
   "VM",
   "ESX",
   "iSCSI"
  ],
  "steps": [
   {
    "t": 9.08,
    "title": "Before the day",
    "text": "Before anything, the team studies the real use of each server, and cleans the list. Then the users are told when their service will stop."
   },
   {
    "t": 18.9,
    "title": "Stop the server",
    "text": "The server is stopped. This first move, from physical to virtual, needs a real interruption."
   },
   {
    "t": 26.07,
    "title": "Copy and convert",
    "text": "The disk is copied and converted. Drivers and settings are adapted to the new, virtual hardware. It takes from two to twelve hours for one server."
   },
   {
    "t": 37.42,
    "title": "Start the VM",
    "text": "The new virtual machine starts on the ESX host. Its disk is on the shared storage. The team checks everything."
   },
   {
    "t": 46.58,
    "title": "No way back",
    "text": "Then the service opens again. From this moment, there is no way back: new data arrives only on the virtual machine. This is why the preparation was so careful."
   },
   {
    "t": 59.05,
    "title": "Twenty-three times",
    "text": "The team did this for twenty-three servers, in ten days. It was heavy work. But afterwards, the platform was much easier to manage."
   }
  ]
 },
 {
  "n": 2,
  "title": "HA and DRS take care of the cluster",
  "length": 70,
  "words": [
   "HA",
   "DRS",
   "ESX",
   "iSCSI",
   "VM",
   "DNS"
  ],
  "steps": [
   {
    "t": 9.47,
    "title": "Not balanced",
    "text": "Host A runs three virtual machines, and host B only one. Both hosts use the same storage, so any machine can run on any host."
   },
   {
    "t": 19.78,
    "title": "DRS balances",
    "text": "The first helper is DRS. It sees that host A works too much, and moves one machine to host B, with vMotion. The service does not stop."
   },
   {
    "t": 31.26,
    "title": "Host A fails",
    "text": "Now a real problem. Host A breaks down, and its two machines stop with it."
   },
   {
    "t": 37.62,
    "title": "HA repairs",
    "text": "The second helper is HA, high availability. It detects the failure, and starts the two machines again on host B. Their disks are on the shared storage, so nothing is lost."
   },
   {
    "t": 50.68,
    "title": "The difference",
    "text": "Do not mix them up. DRS balances the load, without any stop. HA repairs after a failure, with a short stop, because the machines must start again."
   },
   {
    "t": 62.64,
    "title": "What they need",
    "text": "Both need the same things: several hosts, shared storage, and a DNS that works."
   }
  ]
 }
]);
