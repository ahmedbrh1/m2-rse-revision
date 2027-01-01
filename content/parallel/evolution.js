RS.chapter("parallel", "evolution", {
  lead: "Where parallel machines came from. The word 'architecture' in computing, the three kinds (hardware, software, system), and the five generations that took us from room-sized vacuum tubes to the multicore chips this module is about.",

  youtube: "",

  course: [
    {
      title: "What 'architecture' means",
      source: "Course, Chapter 1, pp. 1–2",
      html: `
<p>In computing, <b>architecture (architecture)</b> is a fairly recent idea (early 1990s): the <b>general structure of a system</b>, hardware or software, together with the principles and rules that guide its design, organisation and evolution. It is drawn as diagrams, a master plan that organises resources to meet both functional and non-functional needs (performance, security, scalability).</p>
<p>Three kinds are distinguished:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Architecture</th><th>What it describes</th></tr></thead><tbody>
<tr><td><b>Hardware</b> (matérielle)</td><td>The internal organisation of the physical components and how they interconnect</td></tr>
<tr><td><b>Software</b> (logicielle)</td><td>The blueprint that structures a program's components/modules and how they interact (e.g. an n-tier web app)</td></tr>
<tr><td><b>System</b> (système)</td><td>The whole: <b>hardware architecture + software architecture</b></td></tr>
</tbody></table></div>
<div class="extra"><p><b>The course's house metaphor.</b> Hardware = the foundations and walls (concrete, wiring, plumbing); software = the furnished rooms (kitchen, lounge, bathroom), each with a purpose; system = the overall plan of how rooms and installations fit the occupants' needs. Hardware makes the house solid, software makes it liveable, the system makes it a home.</p></div>`
    },
    {
      title: "Generations 1 and 2: tubes, then transistors",
      source: "Course, Chapter 1, pp. 5–9",
      html: `
<p>Computer architecture evolved through <b>five generations</b>, each marked by a hardware innovation. The first video walks through all five.</p>
<p><b>First generation (1940–1955): vacuum tubes (tubes à vide).</b> Built from vacuum tubes, resistors and punched cards (cartes perforées), programmed in machine language. The machines were enormous, power-hungry, hot, slow, costly and failure-prone. Examples: <b>ENIAC (1946)</b>, UNIVAC I (1951). <small><b>ENIAC</b> is Electronic Numerical Integrator and Computer, <b>UNIVAC</b> is Universal Automatic Computer.</small></p>
<p><b>Second generation (1955–1965): transistors.</b> The transistor replaced the vacuum tube, making computers smaller, faster and far more reliable, with access times around the microsecond. The first high-level languages appeared (<b>COBOL, FORTRAN</b><small>: Common Business-Oriented Language and Formula Translation</small>) and machines were sold commercially (IBM<small>, International Business Machines</small>). Example: <b>IBM 1401</b>.</p>`
    },
    {
      title: "Generations 3 and 4: integrated circuits, then the microprocessor",
      source: "Course, Chapter 1, pp. 10–11",
      html: `
<p><b>Third generation (1965–1975): integrated circuits (circuits intégrés, CI).</b> Designing on silicon let many transistors sit on one chip, a technological leap: more miniaturisation and speed. The first multitasking operating systems appeared, and computers reached businesses. Example: <b>IBM System/360</b>.</p>
<p><b>Fourth generation (1975–1990): the microprocessor.</b> Integration density rose again (VLSI<small>, Very Large Scale Integration: a very large number of transistors on one chip</small>) and all the essential components of a computer were put on a <b>single chip</b>, the microprocessor (<b>Intel 4004, 1971</b>). This is the birth of the <b>personal computer (PC)</b>, which brought computing to the public; software began to matter more than hardware, and local networks appeared. Examples: Apple II, <b>IBM PC (model 5150)</b>.</p>`
    },
    {
      title: "Generation 5: parallelism and beyond",
      source: "Course, Chapter 1, pp. 12–13",
      html: `
<p><b>Fifth generation (1990 to today): parallel and distributed architectures.</b> This is the generation of <b>parallelism</b>: computers use <b>multicore processors (processeurs multicœurs)</b> and exploit parallelism to raise computing power. It is also the era of worldwide networks (the Internet), <b>cloud computing</b> and <b>artificial intelligence</b>, with research reaching toward <b>quantum computing</b>. Examples: modern supercomputers, Google Quantum AI, and everyday machines like a MacBook Pro.</p>
<p>Characteristics: extreme miniaturisation, global connectivity, and the opening toward revolutionary architectures. This is exactly where the rest of the module lives: <b>how to build and program machines that do many things at once</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Gen</th><th>Years</th><th>Base hardware</th><th>Example</th></tr></thead><tbody>
<tr><td>1</td><td>1940–1955</td><td>Vacuum tubes</td><td>ENIAC</td></tr>
<tr><td>2</td><td>1955–1965</td><td>Transistors</td><td>IBM 1401</td></tr>
<tr><td>3</td><td>1965–1975</td><td>Integrated circuits</td><td>IBM System/360</td></tr>
<tr><td>4</td><td>1975–1990</td><td>Microprocessors (VLSI)</td><td>IBM PC 5150</td></tr>
<tr><td>5</td><td>1990–today</td><td>Multicore, parallel</td><td>Supercomputers</td></tr>
</tbody></table></div>`
    }
  ],

  videos: 2,

  summary: `
<div><h3>Architecture</h3><table><tbody>
<tr><td>Meaning</td><td>general structure + design principles of a system</td></tr>
<tr><td>Hardware</td><td>physical components and their interconnection</td></tr>
<tr><td>Software</td><td>a program's modules and their interaction</td></tr>
<tr><td>System</td><td>hardware + software together</td></tr></tbody></table></div>
<div><h3>Five generations</h3><table><tbody>
<tr><td>1 (1940–55)</td><td>vacuum tubes — ENIAC</td></tr>
<tr><td>2 (1955–65)</td><td>transistors; COBOL/FORTRAN — IBM 1401</td></tr>
<tr><td>3 (1965–75)</td><td>integrated circuits; multitasking OS — IBM 360</td></tr>
<tr><td>4 (1975–90)</td><td>microprocessor (Intel 4004); the PC — IBM PC</td></tr>
<tr><td>5 (1990–now)</td><td>multicore, parallel; Internet, cloud, AI, quantum</td></tr></tbody></table></div>
<div><h3>The thread</h3><ul>
<li>Every generation chased speed, size, reliability and efficiency.</li>
<li>The microprocessor put a whole computer on one chip → the PC.</li>
<li>When one chip was no longer fast enough, the answer was parallelism: many cores doing work at once. That is this module.</li></ul></div>`,

  quiz: [
    { q: "In computing, what does 'architecture' mean?", points: 1,
      options: ["The programming language of a system, and the tools that translate it for the machine", "The structure of a system, and the principles that guide its design and evolution", "The place of a system in a building, and the cables that connect it to the network", "The price of a system, and the contract that says who repairs the machine"], answer: [1],
      why: "Architecture is the overall structure of a hardware or software system and the principles that guide how it is designed, organised and evolves." },
    { q: "System architecture is made up of what?", points: 1,
      options: ["Network architecture + database architecture", "Only the hardware, because software changes", "Hardware architecture + software architecture", "Only the software, because hardware is fixed"], answer: [2],
      why: "System architecture is the whole: the hardware architecture and the software architecture taken together." },
    { q: "What hardware defined the first generation (1940–1955)?", points: 1,
      options: ["Transistors (and magnetic cores)", "Vacuum tubes (and punched cards)", "Integrated circuits (and keyboards)", "Microprocessors (and floppy disks)"], answer: [1],
      why: "First-generation machines like ENIAC used vacuum tubes and punched cards, were room-sized, slow and unreliable." },
    { q: "What innovation defined the second generation (1955–1965)?", points: 1,
      options: ["The transistor, making machines smaller, faster and more reliable", "The vacuum tube, making machines faster than mechanical ones", "The microprocessor, making machines cheap enough for a family", "The integrated circuit, making multitasking systems possible"], answer: [0],
      why: "The transistor replaced the tube; the first high-level languages (COBOL, FORTRAN) also appeared. Example: IBM 1401." },
    { q: "What defined the third generation (1965–1975)?", points: 1,
      options: ["The microprocessor, with the first personal computers", "The integrated circuit, with the first multitasking systems", "The vacuum tube, with the first programs on punched cards", "The multicore processor, with the first cloud services"], answer: [1],
      why: "Integrated circuits brought miniaturisation and speed, and multitasking operating systems. Example: IBM System/360." },
    { q: "What marked the fourth generation (1975–1990)?", points: 1,
      options: ["The microprocessor (Intel 4004, 1971) and the birth of the PC", "The transistor (1947) and the birth of FORTRAN", "The integrated circuit (1958) and the first multitasking", "The multicore processor (2005) and the birth of the cloud"], answer: [0],
      why: "The microprocessor put a whole computer on one chip, giving rise to the personal computer (Apple II, IBM PC 5150)." },
    { q: "What characterises the fifth generation (1990 to today)?", points: 1,
      options: ["Integrated circuits: smaller machines and the first multitasking systems", "Parallel and distributed architectures: multicore, Internet, cloud, AI", "Transistors: more reliable machines and the first high-level languages", "Microprocessors: one chip, one core and the first personal computers"], answer: [1],
      why: "The fifth generation is defined by parallelism (multicore), global networks, cloud computing, AI, and research toward quantum computing." },
    { q: "To which generation does ENIAC (1946) belong?", points: 1,
      options: ["Second", "Third", "First", "Fifth"], answer: [2],
      why: "ENIAC is a first-generation machine, built from vacuum tubes." },
    { q: "Which show the correct order of the defining hardware across the generations?", points: 2,
      options: ["Vacuum tubes → transistors", "Transistors → integrated circuits", "Integrated circuits → microprocessors → multicore", "Integrated circuits → transistors"], answer: [0, 1, 2],
      why: "The order is vacuum tubes, transistors, integrated circuits, microprocessors, then multicore/parallel. An integrated circuit puts many transistors on one chip, so it comes after them." },
    { q: "What is software architecture?", points: 2,
      options: ["The way the processor, the memory and the bus are placed on the board and connected", "The blueprint that structures a program's components/modules and defines how they interact", "The list of the programs that are installed on a computer, with their versions", "The speed of the processor, the size of the memory and the space on the disk"], answer: [1],
      why: "Software architecture organises a program's modules (for example an n-tier web application) and how they interact; hardware architecture is the physical side." },
    { q: "Which are characteristics of the fifth generation?", points: 2,
      options: ["Multicore processors exploiting parallelism", "Worldwide networks and cloud computing", "Artificial intelligence, and research toward quantum computing", "Separate transistors in place of the vacuum tubes"], answer: [0, 1, 2],
      why: "The fifth generation combines multicore parallelism, global networks and cloud, and AI/quantum research. Separate transistors belong to the second generation." },
    { q: "What drove the improvement from one generation to the next?", points: 2,
      options: ["The search for larger machines, so that more people could work on each one", "The search for more speed, smaller size, more reliability and less energy", "The search for simpler programs, so that no operating system is needed", "The search for older materials, so that the machines could be repaired"], answer: [1],
      why: "Each generation pursued greater computing power, miniaturisation, reliability and efficiency, adapting to growing needs." },
    { q: "Why was the microprocessor so significant?", points: 2,
      options: ["It put several operating systems on one disk: the cloud became possible", "It put the essential parts of a computer on one chip: the PC became possible", "It replaced the software by cables: the programs became much shorter", "It replaced the transistor by a tube: the machines became more reliable"], answer: [1],
      why: "Integrating a whole computer onto one chip (Intel 4004, 1971) made the affordable personal computer possible." },
    { q: "What is hardware architecture?", points: 2,
      options: ["The organisation of the modules of a program and of their messages", "The organisation of the physical components and of their connections", "The organisation of the files on a disk and of the rights on them", "The organisation of the teams that build and sell a computer"], answer: [1],
      why: "Hardware architecture describes how the physical components are organised and interconnected; parallel architecture is largely a hardware-architecture topic." }
  ]
});
