/* Made by video-studio. Do not edit by hand. */
RS.video("cloud/service-models", [
 {
  "n": 1,
  "title": "IaaS, PaaS, SaaS: who manages what?",
  "length": 86,
  "words": [
   "IaaS",
   "PaaS",
   "SaaS"
  ],
  "steps": [
   {
    "t": 9.44,
    "title": "One stack of layers",
    "text": "Every application stands on the same layers. At the bottom, servers, storage and network. Then virtualization, the operating system and the runtime. At the top, the application and its data."
   },
   {
    "t": 24.52,
    "title": "Without the cloud",
    "text": "Without the cloud, you own and manage everything, from the application down to the cables."
   },
   {
    "t": 31.06,
    "title": "IaaS",
    "text": "With IaaS, infrastructure as a service, you rent a virtual machine. The provider manages the servers and the virtualization. You still manage the operating system, the runtime, the application and the data."
   },
   {
    "t": 46.88,
    "title": "PaaS",
    "text": "With PaaS, platform as a service, you only bring your code. The provider also manages the operating system and the runtime. You keep the application and its data."
   },
   {
    "t": 59.24,
    "title": "SaaS",
    "text": "With SaaS, software as a service, you only use the software. The provider manages the application too. You keep your data, your accounts and your access rights."
   },
   {
    "t": 71.39,
    "title": "What never moves",
    "text": "From IaaS to SaaS, the provider does more, and you do less. But one thing never moves completely: the security of your data and of your accounts. It is a shared responsibility."
   }
  ]
 },
 {
  "n": 2,
  "title": "Elasticity: growing with the load",
  "length": 71,
  "steps": [
   {
    "t": 7.42,
    "title": "A normal day",
    "text": "The service runs on two instances. A load balancer shares the traffic between them. They have time to breathe."
   },
   {
    "t": 16.53,
    "title": "The peak",
    "text": "Then the sale starts, and the traffic explodes. The two instances are almost full, and the answers become slow."
   },
   {
    "t": 24.98,
    "title": "Scale out",
    "text": "The autoscaler watches the CPU. Above seventy percent, a rule starts. It adds instances, and the load balancer uses them immediately. This is called scale out."
   },
   {
    "t": 38.56,
    "title": "The peak is over",
    "text": "In the evening, the traffic falls. Five instances for a few visitors: this is wasted money."
   },
   {
    "t": 46.12,
    "title": "Scale in",
    "text": "So the autoscaler removes the extra instances, and goes back to two. This is called scale in."
   },
   {
    "t": 53.89,
    "title": "Out or up?",
    "text": "Be careful with the words. Scale out means more machines. Scale up means a bigger machine, with more CPU or memory. And remember that a new instance needs some time to start, so the limits must be chosen with care."
   }
  ]
 }
]);
