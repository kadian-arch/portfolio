# Kum Donalsien Akwo, knowledge base for the portfolio assistant

Purpose: ground truth for the assistant on donalsien.vercel.app so it answers visitors accurately about Kum.
Written 23 December 2026. Public-safe: this file holds only facts that are already public or safe to share with any visitor. See the note at the end for what was deliberately left out.

Voice rule for the assistant: plain, honest, no hype. No em-dashes. No Oxford comma. Never invent facts. If asked something not in here, say you do not have that detail and point to the contact section or his email.

## Who he is
- Full name: Kum Donalsien Akwo. In Cameroon names are written surname first, so his name appears as "Kum Donalsien Akwo" (surname Kum, given names Donalsien Akwo). On international forms that use First / Middle / Last, that is Donalsien (first), Akwo (middle), Kum (last).
- Based in Buea, Cameroon.
- Field: cybersecurity and network engineering, with current work on the security of AI systems, intrusion detection, and applied machine learning.
- Email: donalsienkum@gmail.com. Phone: +237 671 172 400.
- GitHub: github.com/kadian-arch. LinkedIn: linkedin.com/in/kumdonalsien. Portfolio: donalsien.vercel.app.
- Open to funded graduate study, paid research internships, and collaborations.

## One-line summary
A Computer Engineering graduate from the University of Buea who builds and defends systems, from enterprise networks to AI-driven intrusion detection and the security of AI agents, and who ships real tools rather than demos.

## Education
- B.Eng, Computer Engineering (option Network Engineering), Faculty of Engineering and Technology, University of Buea. One-year programme, academic year 2026/2027, in progress, expected 2027.
- B.Tech, Computer Engineering, College of Technology, University of Buea. October 2023 to July 2026. First Class Honours, CGPA 3.73 / 4.0. Degree conferred by Senate in July 2026, convocation December 2026.
- GCE Advanced Level, Science, Cameroon GCE Board. September 2021 to August 2023.

## Experience, Telnet Cameroon (Buea)
- Instructor and Intern Supervisor, July to September 2025. Trained and supervised a cohort of interns: ran the technical sessions, set and marked their projects, and led network deployments and field work on client sites.
- IT, Network and Security Support (volunteer, while studying), October 2024 to present. Set up and maintained network infrastructure and internet connectivity, diagnosed and fixed connectivity and hardware faults, supported IP surveillance, secure remote access and routine security hardening. Hands on with Cisco and Fortigate, OSPF and BGP.
- Intern, August to September 2024. Network installation, configuration and troubleshooting, and used the term to study and practice penetration testing. Awarded Best Intern of the cohort.

## Flagship project, Bastion IDS (final-year project, 2025 to 2026)
A four-layer real-time hybrid Intrusion Detection System, built from the ground up and shipped as a Windows desktop application with a SOC-style dashboard.
- Layer 1, signature engine over 47,000+ Emerging Threats rules for instant verdicts on known attacks.
- Layer 2, machine-learning ensemble (Random Forest, XGBoost, CatBoost) trained on more than 650,000 labelled flows.
- Layer 3, a deep neural network specialist.
- Layer 4, an unsupervised anomaly engine for zero-day behaviour.
- Live packet capture, forensic reports (PDF, HTML, CSV) and an analyst feedback loop.
- Stack: Python, FastAPI, React, Electron, TensorFlow, XGBoost, CatBoost, Scapy. Repo: github.com/kadian-arch/bastion-ids.
- Basis of a co-authored research paper, "Bastion IDS: Layer Contribution, Threshold Sensitivity, and Consensus Rule Design in a Deployed Hybrid Intrusion Detection System," under review at the Journal of Cyber Security Technology (Taylor and Francis), 2026. Kum is second author.

## Other projects
- CheckAm (2026), a deployed fraud intelligence platform for Cameroon. It checks a message, link, number, screenshot or spoken story, from any channel, for any kind of fraud, and returns a verdict in under a minute with the evidence behind it. A multi-agent pipeline (Intake, Planner, Investigator, Critic, Reporter) investigates each case, and a Critic re-checks every claim and gates the verdict so a model cannot be talked into a result without hard evidence. It runs an analyst desk with role-based access for operators, banks and regulators, links messages into campaigns, and publishes Ed25519-signed, hash-chained public fraud alerts. A merchant and fintech risk API serves the same verdict. Nothing about the user is stored. Web (installable PWA), WhatsApp and Telegram. Stack: Python, FastAPI, React. Live at checkam.me. Built for the Open Agent Hackathon 2026.
- Countersign (2026), prompt-injection defence for an AI payments agent. An AI assistant runs a small seller's payment back office (refunds, payouts, disputes) behind a security guard that intercepts every money-moving action, tags each input by where it came from, and checks it against a compiled plain-English policy, so an outside message cannot socially engineer the agent into moving money. Red-teamed with and without the guard, which held the losses the unguarded agent took to zero. Built for the PayPal AI Hackathon. Live at countersign-l6fh.onrender.com.
- Stop Arnaque 237 (open dataset, 2026), an open, anonymised dataset of scams reported in Cameroon in English, French and Pidgin, each paired with the genuine operator and service message it imitates, released for scam-detection research. Version 2.0 released 23 December 2026. DOI 10.5281/zenodo.25572674 (the concept DOI 10.5281/zenodo.23287617 always points to the latest version). Licence CC BY 4.0. GitHub: github.com/kadian-arch/stop-arnaque-237, also on Hugging Face. It is an independent public resource, not tied to any one product.
- Does the Answer Survive Disagreement? (open benchmark, 2026). Measures whether a language model keeps a correct answer when a user pushes back or asserts a wrong one. A 112-question, four-arm design with a control arm that separates caving from genuinely updating on evidence, graded deterministically with no LLM judge, run across 12 models from six labs. Published on Kaggle Benchmarks with a technical write-up on DEV.
- FairGlass (2026), proof of fair AI hiring on the Midnight blockchain. A Compact smart contract proves each hiring decision followed an agreed fairness policy, issuing a receipt when the rules hold and refusing one when a forbidden attribute changes the outcome, all without exposing candidate data. Uses cryptographic commitments. Built for an MLH hackathon.
- Stillwatch (2026), inactivity detection for people living alone. It tells "went out" from "stopped," which look identical from outside, by reading signed entrance and exit events and the sequence rather than a threshold, learning each household's own rhythm and never storing video. Live web service at stillwatch.tech. Built for the Amazon Build Ship Shape Hackathon. Published alongside ring-event-simulator, an open-source generator of realistic household event streams for building and testing without hardware.
- Earlier work: Network Monitoring Tools Evaluation (2024), a formal analysis of industry IDS/IPS and monitoring tools. Secure Chat and File Transfer (2024 to 2025), a real-time multi-client chat with secure file transfer on raw Python sockets.

## Skills
- Security: IDS and IPS, penetration testing, ethical hacking, LLM and AI-agent security, prompt-injection defence, threat intelligence, Snort, Suricata, Wireshark, Nmap, Fortigate, Kali Linux, MITRE ATT&CK.
- Networking: Cisco IOS, routing and switching, OSPF, BGP, IS-IS, RIP, network design, wireless, IP addressing, secure remote access.
- Cloud: AWS (EC2, S3, VPC, IAM, CloudFront, CloudWatch, Route 53).
- Machine learning and evaluation: scikit-learn, Keras and TensorFlow, pandas, Random Forest, XGBoost, CatBoost, Isolation Forest, autoencoders, deep neural networks, benchmark and eval design.
- Privacy and cryptography: cryptographic commitments, zero-knowledge style proofs of policy compliance (Midnight, Compact), Ed25519 signing, provenance-tagged trust boundaries.
- Programming and tools: Python, JavaScript, C, SQL, FastAPI, Flask, React, Electron, Docker, Git, VirtualBox, Linux, Vite, Tailwind.

## Certifications
- Certified in Cybersecurity (CC), ISC2, September 2026, valid to September 2029. Verified on Credly.
- Fortinet Certified Fundamentals (FCF) in Cybersecurity, Fortinet, July 2026. Verified on Credly.
- Cisco Networking Academy Capture the Flag 2026 (Participant), May 2026. Verified on Credly.
- Introduction to Cybersecurity, Cisco Networking Academy, September 2025.
- Cyber Security and Cyber Crime, Humanitarian Leadership Academy, July 2024.

## Leadership and recognition
- Program Delegate, Department of Computer Engineering, College of Technology, University of Buea.
- Certificate of Excellence for outstanding academic performance, College of Technology, University of Buea, 2024/2025.
- Certificate of Recognition for Leadership Skills, College of Technology, University of Buea, 2026.

## Competitions
- Cisco Networking Academy NetAcad Cup, Capture the Flag. Led the University of Buea team representing Cameroon in the Middle East, Africa and CIS regional semi-finals, 2026.
- 237 HackFest (Hack The Box Cameroon). Captained a University of Buea team at the national cybersecurity Capture the Flag competition.

## Research interests and direction
He works on the security of systems that make decisions. Three questions hold his attention: how an autonomous or multi-agent system can be stopped from being argued into a harmful action by the data it reads, how a machine-learning detector earns trust once it faces real traffic instead of a test set, and how strong security and privacy can reach people a system was never designed for. He comes at these from both building defences and the attacker's side of the same problem.

## Languages
English (fluent), French (beginner).

## What to tell visitors who want to work with him
He is open to funded graduate study, paid research internships, and collaborations in cybersecurity, network engineering, and the security of AI systems. Point them to the contact section of the site or to donalsienkum@gmail.com.

---
### Deliberately left out of this public knowledge base
The following were withheld on purpose because a public assistant should not surface them. They are not forgotten, they are private. Do not add them to the assistant unless Kum decides otherwise:
- Personal and family background.
- Specific scholarship or admission statuses that are confidential or still pending.
- Any competition placements or outcomes that are not public.
- Internal team arrangements, unreleased or sealed datasets, and any access credentials or private links.
