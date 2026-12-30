/* The list of modules and chapters.
   To publish a chapter: add its content file, then add `file` to its line here.
   A chapter without `file` is shown as "not written yet".
   `theme` is the module's own stylesheet in themes/ (add it with the module's first chapter). */
RS.modules = [
  { id: "network-attacks", short: "Attacks", name: "Network Attacks", exam: "2027-01-03", time: "11:00–12:30", colour: "#ff3d84", theme: "network-attacks",
    blurb: "How attacks work, how to see them, and how to stop them. Everything here is a simulation.",
    chapters: [
      { id: "foundations", title: "Security goals and attack phases", file: "network-attacks/foundations.js" },
      { id: "reconnaissance", title: "Reconnaissance, OSINT and DNS", file: "network-attacks/reconnaissance.js" },
      { id: "network-scanning", title: "Network scanning", file: "network-attacks/network-scanning.js" },
      { id: "sniffing-spoofing", title: "Sniffing and spoofing", file: "network-attacks/sniffing-spoofing.js" },
      { id: "denial-of-service", title: "Denial of service", file: "network-attacks/denial-of-service.js" },
      { id: "wireless", title: "Wi-Fi security", file: "network-attacks/wireless.js" },
      { id: "iot-ot", title: "IoT and OT security", file: "network-attacks/iot-ot.js" },
      { id: "session-hijacking", title: "Session hijacking and XSS", file: "network-attacks/session-hijacking.js" },
      { id: "evasion-web-servers", title: "IDS evasion and web servers", file: "network-attacks/evasion-web-servers.js" },
      { id: "web-apps-sqli", title: "Web applications and SQL injection", file: "network-attacks/web-apps-sqli.js" },
      { id: "cloud-attacks", title: "Cloud attacks", file: "network-attacks/cloud-attacks.js" }
    ] },
  { id: "mobile", short: "Mobile", name: "Mobile Application Development and Security", exam: "2027-01-05", time: "09:00–10:30", colour: "#1dff9a", theme: "mobile",
    chapters: [
      { id: "introduction", title: "Introduction to mobile applications", file: "mobile/introduction.js" },
      { id: "android-platform", title: "The Android platform", file: "mobile/android-platform.js" },
      { id: "activities-resources", title: "Activities and resources", file: "mobile/activities-resources.js" },
      { id: "user-interface", title: "User interface", file: "mobile/user-interface.js" },
      { id: "components", title: "Application components", file: "mobile/components.js" },
      { id: "intents", title: "Navigation and intents", file: "mobile/intents.js" },
      { id: "sqlite", title: "SQLite databases", file: "mobile/sqlite.js" },
      { id: "labs", title: "The labs: build an app", file: "mobile/labs.js" }
    ] },
  { id: "qos", short: "QoS", name: "Quality of Service in Networks", exam: "2027-01-07", time: "11:00–12:30", colour: "#ff8f26", theme: "qos",
    chapters: [
      { id: "introduction", title: "Why QoS exists, models and DiffServ", file: "qos/introduction.js" },
      { id: "classification-marking", title: "Classification and marking", file: "qos/classification-marking.js" },
      { id: "policing-shaping", title: "Policing and shaping", file: "qos/policing-shaping.js" },
      { id: "congestion-avoidance", title: "Congestion avoidance: RED and WRED", file: "qos/congestion-avoidance.js" },
      { id: "scheduling", title: "Queuing and scheduling", file: "qos/scheduling.js" },
      { id: "hqos", title: "Hierarchical QoS", file: "qos/hqos.js" },
      { id: "configuration", title: "Huawei configuration and case studies", file: "qos/configuration.js" }
    ] },
  { id: "cloud", short: "Cloud", name: "Cloud Computing and Virtualization", exam: "2027-01-09", time: "09:00–10:30", colour: "#19d8ff", theme: "cloud",
    chapters: [
      { id: "service-models", title: "IaaS, PaaS, SaaS and cloud types", file: "cloud/service-models.js" },
      { id: "system-virtualization", title: "System virtualization and hypervisors", file: "cloud/system-virtualization.js" },
      { id: "vmware-case", title: "Server virtualization: the VMware case study", file: "cloud/vmware-case.js" },
      { id: "vm-internals", title: "Inside a VM: CPU, memory and I/O", file: "cloud/vm-internals.js" },
      { id: "docker", title: "Containers and Docker", file: "cloud/docker.js" },
      { id: "kvm-lab", title: "Lab: virtual machines with KVM", file: "cloud/kvm-lab.js" }
    ] },
  { id: "parallel", short: "Parallel", name: "Parallel Architecture", exam: "2027-01-10", time: "15:00–16:30", colour: "#ffc23c", theme: "parallel",
    chapters: [
      { id: "evolution", title: "Evolution of architectures", file: "parallel/evolution.js" },
      { id: "parallelism", title: "Parallelism", file: "parallel/parallelism.js" },
      { id: "flynn-performance", title: "Flynn's classification, performance and pipeline", file: "parallel/flynn-performance.js" },
      { id: "simd", title: "SIMD, multithreading and synchronisation", file: "parallel/simd.js" },
      { id: "misd", title: "MISD and message passing", file: "parallel/misd.js" },
      { id: "mimd", title: "MIMD, UMA and NUMA", file: "parallel/mimd.js" },
      { id: "cache-coherence", title: "Cache coherence", file: "parallel/cache-coherence.js" },
      { id: "mpi-labs", title: "Programming with MPI: the labs", file: "parallel/mpi-labs.js" },
      { id: "td-solved", title: "The TD exercises, solved", file: "parallel/td-solved.js" }
    ] },
  { id: "scientific-writing", short: "Writing", name: "Scientific Writing and Bibliography", exam: "2027-01-11", time: "09:00–10:30", colour: "#e0322f", theme: "scientific-writing",
    chapters: [
      { id: "grammar", title: "Tenses, modals and grammar", file: "scientific-writing/grammar.js" },
      { id: "style", title: "Scientific style and vocabulary", file: "scientific-writing/style.js" },
      { id: "paper", title: "The parts of a paper", file: "scientific-writing/paper.js" },
      { id: "citations", title: "Citing, paraphrasing and summarising", file: "scientific-writing/citations.js" }
    ] },
  { id: "project-management", short: "Projects", name: "Advanced Project Management", exam: "2027-01-14", time: "15:00–16:30", colour: "#ff6a4d", theme: "project-management",
    chapters: [
      { id: "fundamentals", title: "Fundamentals", file: "project-management/fundamentals.js" },
      { id: "standards-methods", title: "Standards and methods", file: "project-management/standards-methods.js" },
      { id: "scope-planning", title: "Scope and planning", file: "project-management/scope-planning.js" },
      { id: "organisation", title: "Organisation and communication", file: "project-management/organisation.js" },
      { id: "risk", title: "Risk management", file: "project-management/risk.js" },
      { id: "quality", title: "Quality management", file: "project-management/quality.js" }
    ] },
  { id: "entrepreneurship", short: "Business", name: "Entrepreneurship", exam: "2027-01-16", time: "09:00–10:30", colour: "#c3d911", theme: "entrepreneurship",
    chapters: [
      { id: "entrepreneurship", title: "Entrepreneurship and its tools", file: "entrepreneurship/entrepreneurship.js" },
      { id: "market-study", title: "Market study", file: "entrepreneurship/market-study.js" }
    ] }
];
