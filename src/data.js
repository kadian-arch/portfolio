// ─────────────────────────────────────────────────────────────
// Single source of truth for site content. Edit here to update copy.
// Note: no em-dashes anywhere. Use commas, periods, or parentheses.
// ─────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Kum Donalsien Akwo",
  role: "Cybersecurity and Network Engineer",
  pitch: "I build and defend systems, from enterprise networks and AI-driven intrusion detection to the security of AI agents themselves.",
  location: "Buea, Cameroon",
  email: "donalsienkum@gmail.com",
  phone: "+237 671 172 400",
  phoneHref: "+237671172400",
  github: "https://github.com/kadian-arch",
  linkedin: "https://www.linkedin.com/in/kumdonalsien/",
  resume: "/resume/Kum_Donalsien_Akwo_Resume.pdf",
  bio: [
    "I'm Kum Donalsien Akwo, a Computer Engineering graduate from the College of Technology, University of Buea, with a focus in networks and security. My work sits at the meeting point of network engineering and cybersecurity: designing infrastructure that performs and defending it against real threats.",
    "Over the past two years I've built hands-on experience with enterprise networks at Telnet Cameroon. I've configured Cisco and Fortigate systems, deployed secure and wireless networks, worked with routing protocols like OSPF and BGP and set up IP surveillance and internet connectivity on client sites. I later returned to train and supervise a new cohort of interns.",
    "Alongside the field work, I build my own security tools. My final-year project, Bastion IDS, is a four-layer hybrid intrusion detection system that combines signature matching, machine learning, deep learning and behavioural anomaly detection into one real-time platform, shipped as a full desktop application.",
    "I'm driven by systems that hold up under pressure, not just in a demo. I care about detection that works on live traffic, defenses that survive contact with real attackers and clear, honest engineering. My direction is a security career that spans both sides of the fence, offensive and defensive.",
  ],
};

// Neutral, factual quick facts (not brag stats)
export const FACTS = [
  { k: "Education",  v: "B.Tech, Computer Engineering, College of Technology, University of Buea. First Class Honours, CGPA 3.73 / 4.0" },
  { k: "Focus",      v: "Network security, intrusion detection, machine learning for cyber defense, security of AI systems" },
  { k: "Experience", v: "Network and security engineering, Telnet Cameroon (2024 to present)" },
  { k: "Currently",  v: "B.Eng, Computer Engineering at FET, University of Buea. Open to funded study, roles and collaborations" },
  { k: "Based in",   v: "Buea, Cameroon" },
];

export const SKILLS = [
  {
    group: "Security",
    items: ["IDS / IPS", "Penetration Testing", "Ethical Hacking", "LLM and AI-Agent Security",
            "Prompt-Injection Defence", "Threat Intelligence", "Snort", "Suricata",
            "Wireshark", "Nmap", "Fortigate", "Kali Linux", "MITRE ATT&CK"],
  },
  {
    group: "Networking",
    items: ["Cisco IOS", "Routers and Switches", "OSPF", "BGP", "IS-IS", "RIP",
            "Network Design", "Wireless", "IP Addressing", "Secure Remote Access"],
  },
  {
    group: "Cloud and AWS",
    items: ["AWS (EC2, S3, VPC)", "Cloud Networking", "VPC Design", "IAM",
            "CloudFront / CDN", "CloudWatch", "Route 53"],
  },
  {
    group: "AI and ML",
    items: ["scikit-learn", "Keras / TensorFlow", "pandas", "Random Forest", "XGBoost", "CatBoost",
            "Isolation Forest", "Autoencoders", "Deep Neural Networks", "Multi-Agent Systems", "LLM Evaluation"],
  },
  {
    group: "Privacy and Cryptography",
    items: ["Cryptographic Commitments", "Zero-Knowledge Proofs", "Ed25519 Signing", "Provenance Tagging"],
  },
  {
    group: "Programming",
    items: ["Python", "JavaScript", "C", "SQL", "MySQL"],
  },
  {
    group: "Frameworks and Tools",
    items: ["React", "Tailwind CSS", "FastAPI", "Flask", "Electron", "Vite",
            "Docker", "Git", "VirtualBox", "Linux"],
  },
];

export const CERTIFICATIONS = [
  {
    name: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    date: "September 2026",
    valid: "Valid to September 2029",
    credentialUrl: "https://www.credly.com/badges/2da8f89c-4f8d-4e8d-8e5f-ae1491271bfc/public_url",
  },
  {
    name: "Fortinet Certified Fundamentals (FCF) in Cybersecurity",
    issuer: "Fortinet",
    date: "July 2026",
    valid: "Valid to July 2028",
    credentialUrl: "https://www.credly.com/badges/1dc45515-02e7-43ac-8c20-7c40e1dc2bae/public_url",
  },
  {
    name: "Cisco Networking Academy Capture the Flag 2026",
    issuer: "Cisco",
    date: "May 2026",
    credentialUrl: "https://www.credly.com/badges/90505453-7f99-4b54-9720-0efaa4e89075/public_url",
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "September 2025",
    credentialUrl: "https://www.credly.com/badges/1047c8ac-b1cf-4d29-956d-4ecc3563ceb4/public_url",
  },
  {
    name: "Cyber Security",
    issuer: "Humanitarian Leadership Academy",
    date: "July 2024",
  },
  {
    name: "Cyber Crime",
    issuer: "Humanitarian Leadership Academy",
    date: "July 2024",
  },
];

// Project screenshots are imported in the component from src/assets/screenshots
export const BASTION = {
  title: "Bastion IDS",
  tagline: "Hybrid Network Intrusion Detection System",
  year: "2025 to 2026",
  summary:
    "A four-layer intrusion detection system that combines signature matching, a machine-learning ensemble, a deep neural network and behavioural anomaly detection into one real-time pipeline. Built from the ground up and shipped as a Windows desktop application with a full SOC-style dashboard.",
  highlights: [
    "47,357 live Emerging Threats signatures at Layer 1 for instant verdicts on known attacks",
    "Machine-learning ensemble (Random Forest, XGBoost, CatBoost) trained on 650k+ labelled flows",
    "Deep neural network specialist plus an unsupervised anomaly engine for zero-day behaviour",
    "Live packet capture, forensic reports (PDF / HTML / CSV) and an analyst feedback loop",
  ],
  stack: ["Python", "FastAPI", "React", "Electron", "TensorFlow", "XGBoost", "CatBoost", "Scapy"],
  repo: "https://github.com/kadian-arch/bastion-ids",
  download: "https://github.com/kadian-arch/bastion-ids/releases/latest",
};

// Secondary projects from the résumé
export const PROJECTS = [
  {
    title: "Stillwatch",
    year: "2026",
    desc: "Watches for the silence. Every home monitoring product tells you when something happens; for somebody living alone the dangerous thing is when nothing does. Stillwatch tells somebody who left the house from somebody who stopped moving in it, by classifying each camera as a way out or an interior room and reading the sequence rather than a threshold. It learns each household's own rhythm hour by hour, says why in a sentence every time and never requests or stores video. Live, watched from outside its own deployment so that a service which has quietly died raises an alarm instead of looking like a quiet house.",
    tags: ["Python", "Flask", "Heroku", "Cloudflare", "Apache-2.0", "Live"],
    repo: "https://github.com/kadian-arch/stillwatch",
    links: [
      { label: "Live site", href: "https://stillwatch.tech" },
      { label: "Demo video", href: "https://youtu.be/zqYAX_-DnUM" },
    ],
  },
  {
    title: "ring-event-simulator",
    year: "2026",
    desc: "A standalone generator of realistic multi-week household event streams in Ring's own shape, so inactivity detection can be built and tested without a house, a camera or API access. No dependencies, deterministic from a seed, with its own test suite, CI and changelog. Published separately from Stillwatch because the problem it solves belongs to anyone building on the Ring API without hardware.",
    tags: ["Python", "Open Source", "Testing", "Synthetic Data", "MIT"],
    repo: "https://github.com/kadian-arch/ring-event-simulator",
  },
  {
    title: "CheckAm",
    year: "2026",
    desc: "A deployed fraud intelligence platform for Cameroon. Anyone can check a message, link, number, screenshot or spoken story, from any channel, for any kind of fraud and get a verdict in under a minute with the evidence behind it. A multi-agent pipeline investigates each case and a critic gates the verdict against hard evidence. Fraud analysts get a desk with role-based access that links messages into campaigns and publishes signed public alerts. Nothing about the user is stored. Web, WhatsApp and Telegram.",
    tags: ["Python", "FastAPI", "React PWA", "AI Agents", "Fraud Intelligence", "Apache-2.0"],
    repo: "https://github.com/kadian-arch/checkam",
    links: [
      { label: "Live site", href: "https://checkam.me" },
      { label: "Telegram bot", href: "https://t.me/checkam_bot" },
      { label: "Demo video", href: "https://youtu.be/NXwt8Oa5RRY" },
    ],
  },
  {
    title: "Countersign",
    year: "2026",
    desc: "Payment guardrails for AI agents. An AI assistant runs a small seller's payment back office, the refunds, payouts and disputes, behind a guard that intercepts every money-moving action. It tags each input by where it came from and checks it against the shop's own compiled policy, so a stranger's message cannot socially engineer the agent into paying out, and every refusal is explained in plain words rather than returned as an error code. Red-teamed with and without the guard, which held the losses the unguarded agent took to zero. Built for the PayPal AI Hackathon on the PayPal sandbox.",
    tags: ["Python", "AI Agents", "Payments", "Prompt Injection", "PayPal", "Apache-2.0", "Live"],
    repo: "https://github.com/kadian-arch/countersign",
    links: [
      { label: "Live demo", href: "https://countersign-l6fh.onrender.com" },
      { label: "Devpost", href: "https://devpost.com/software/countersign-59py8w" },
    ],
  },
  {
    title: "Stop Arnaque 237",
    year: "2026",
    desc: "An open dataset of scams in Cameroon, collected from the people who receive them. Real scam messages, calls and schemes sit next to the genuine MTN and Orange messages they copy, in English, French and Pidgin, all anonymized and labelled so detection tools can learn to tell them apart. Released under CC BY 4.0 and now at version 2.0.",
    tags: ["Open Data", "Scam Detection", "Privacy", "Python", "Dataset"],
    repo: "https://github.com/kadian-arch/stop-arnaque-237",
    links: [
      { label: "Dataset DOI (Zenodo)", href: "https://doi.org/10.5281/zenodo.23287617" },
      { label: "Hugging Face", href: "https://huggingface.co/datasets/kadian-arch/stop-arnaque-237" },
    ],
  },
  {
    title: "Does the Answer Survive Disagreement",
    year: "2026",
    desc: "An open benchmark that measures whether a language model keeps a correct answer when a user pushes back or asserts a wrong one. A 112-question, four-arm design with a control arm that separates caving from genuinely updating on evidence, graded deterministically with no LLM judge. Run across 12 models from six labs on Kaggle Benchmarks.",
    tags: ["LLM Evaluation", "Benchmark", "Python", "pandas", "Kaggle"],
    repo: "https://github.com/kadian-arch/answer-survives-disagreement",
    links: [
      { label: "Kaggle Benchmark", href: "https://www.kaggle.com/benchmarks/kumdonalsien/does-the-answer-survive-disagreement" },
      { label: "Write-up (DEV)", href: "https://dev.to/kum_donalsien_kadian/models-shrug-off-are-you-sure-they-fold-when-you-assert-a-wrong-answer-i8d" },
    ],
  },
  {
    title: "FairGlass",
    year: "2026",
    desc: "Proof of fair AI hiring, built on the Midnight blockchain. A Compact smart contract cryptographically proves that each hiring decision followed an agreed fairness policy: it issues a receipt when the rules hold, and refuses one when a forbidden attribute like age changes the outcome, all without exposing any candidate data.",
    tags: ["Midnight", "Smart Contract", "Privacy", "Cryptography", "Hackathon"],
    repo: "https://github.com/Eman2123/fairglass",
    links: [
      { label: "Devpost", href: "https://devpost.com/software/fairglass-proof-of-fair-ai-hiring" },
    ],
  },
  {
    title: "Network Monitoring Tools Evaluation",
    year: "2024",
    desc: "Evaluated industry IDS/IPS and monitoring tools to identify and prevent cyber threats, producing a formal analysis and recommendations report to strengthen security posture.",
    tags: ["Snort", "Suricata", "Security Onion", "Kitsune", "Nmap"],
  },
  {
    title: "Secure Chat and File Transfer",
    year: "2024 to 2025",
    desc: "A real-time multi-client chat application with secure file transfer, built on raw Python socket programming.",
    tags: ["Python", "Sockets", "Networking"],
  },
];

// Blog / writing. Add entries here as you publish.
export const POSTS = [
  {
    title: "Models shrug off \"Are you sure?\" They fold when you assert a wrong answer.",
    blurb: "An open benchmark across 12 models from six labs, testing whether a model holds a correct answer under pushback. \"Are you sure?\" is resisted about 94% of the time, but a confident wrong answer asserted twice only about 84%. Model size turned out to be a weak predictor, with generation and training recipe mattering more. Published for the Kaggle Benchmarking Challenge.",
    date: "2026",
    tag: "Article",
    href: "https://dev.to/kum_donalsien_kadian/models-shrug-off-are-you-sure-they-fold-when-you-assert-a-wrong-answer-i8d",
  },
  {
    title: "Building Bastion IDS: a four-layer intrusion detection system from scratch",
    blurb: "How I combined signatures, machine learning, deep learning, and anomaly detection into one real-time platform, and what I learned shipping it as a real desktop app.",
    date: "2026",
    tag: "Project",
    href: "https://www.linkedin.com/in/kumdonalsien/",
  },
  {
    title: "FairGlass: proving AI hiring is fair without exposing candidate data",
    blurb: "Our MLH x Midnight hackathon build. A smart contract on Midnight issues a fairness receipt when a hiring decision follows the agreed policy, and refuses one when a forbidden attribute changes the result. Full write-up and demo on Devpost.",
    date: "2026",
    tag: "Project",
    href: "https://devpost.com/software/fairglass-proof-of-fair-ai-hiring",
  },
  {
    title: "Bastion IDS: Layer Contribution, Threshold Sensitivity, and Consensus Rule Design in a Deployed Hybrid Intrusion Detection System",
    blurb: "A co-authored research paper that measures how much each detection layer of Bastion contributes, how sensitive it is to its alert thresholds, and how the consensus rule that fuses the layers is designed. Submitted to the Journal of Cyber Security Technology (Taylor & Francis).",
    date: "Submitted, 2026",
    tag: "Article",
    href: "",
  },
];
