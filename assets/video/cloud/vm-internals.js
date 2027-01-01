/* Made by video-studio. Do not edit by hand. */
RS.video("cloud/vm-internals", [
 {
  "n": 1,
  "title": "Two timers for one processor",
  "length": 76,
  "words": [
   "VM",
   "VT"
  ],
  "steps": [
   {
    "t": 8.89,
    "title": "One at a time",
    "text": "Right now, the processor runs a program inside the virtual machine. Higher on the stairs, the guest system and the hypervisor are waiting for their turn."
   },
   {
    "t": 19.86,
    "title": "The problem",
    "text": "On a normal machine, the system uses a timer to take the processor back. But here, both the guest system and the hypervisor want this timer. That is a conflict."
   },
   {
    "t": 32.09,
    "title": "The timer of the VM",
    "text": "Intel VT and AMD-V give two timers. The first one belongs to the virtual machine. When it rings, the guest system gets the processor, and chooses the next program."
   },
   {
    "t": 45.21,
    "title": "The timer of the hypervisor",
    "text": "The second timer belongs to the hypervisor. When it rings, the hypervisor takes the processor back. The guest does not even notice."
   },
   {
    "t": 55.48,
    "title": "Back to a VM",
    "text": "The hypervisor chooses a virtual machine, and starts it again with a special instruction, VM resume. The processor goes down the stairs again."
   },
   {
    "t": 66.34,
    "title": "Remember",
    "text": "Two timers, and no conflict. The guest system controls its programs. The hypervisor controls its guests."
   }
  ]
 },
 {
  "n": 2,
  "title": "One address, translated twice",
  "length": 62,
  "words": [
   "VM",
   "EPT",
   "SLAT",
   "TLB"
  ],
  "steps": [
   {
    "t": 9.62,
    "title": "What the program believes",
    "text": "The program wants to read the address four thousand, in hexadecimal. It believes that this is a real place in memory. It is not."
   },
   {
    "t": 19.91,
    "title": "Level one",
    "text": "The guest system translates it with its own page table, like on a normal computer. Four thousand becomes nine thousand. But this second address is also false."
   },
   {
    "t": 32.07,
    "title": "Level two",
    "text": "The processor translates it again, with the table of the hypervisor. Intel calls it EPT, and AMD calls it SLAT. Now we have the true address."
   },
   {
    "t": 43.98,
    "title": "Read the memory",
    "text": "The real memory is read, and the value goes back to the program."
   },
   {
    "t": 48.89,
    "title": "Why in hardware?",
    "text": "Two translations for every access would be very slow in software. So the processor does the second one itself, and keeps the result in a small, fast memory, the TLB."
   }
  ]
 }
]);
