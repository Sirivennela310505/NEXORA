import type { BTechDomainKey } from './platformDatasets';
import {
  BTECH_JOURNEY_NODES,
  BTECH_TOPIC_HUBS,
  REAL_INTERNSHIP_PORTALS,
  type JourneyNodeInfo,
  type JourneyNodeKey,
  type TopicHub,
} from './btechJourneyData';

export interface InternshipPortal {
  name: string;
  desc: string;
  url: string;
  badge: string;
}

export interface DomainApplyStep {
  step: string;
  title: string;
  desc: string;
}

export interface FallbackOpportunity {
  id: string;
  title: string;
  organization: string;
  category: string;
  location: string;
  compensation: string;
  deadline: string;
  description: string;
  url: string;
}

export interface DomainInternshipConfig {
  portals: InternshipPortal[];
  applySteps: DomainApplyStep[];
  featuredOpportunities: FallbackOpportunity[];
}

export interface DomainHackathon {
  id: string;
  title: string;
  organizer: string;
  usualWindow: string;
  mode: 'National' | 'Online' | 'Hybrid' | 'Global';
  prize: string;
  teamSize: string;
  eligibility: string;
  whyImportant: string;
  officialUrl: string;
  domains: BTechDomainKey[];
  mustWatch?: boolean;
  trackerNote?: string;
}

export interface DomainTrackerPlatform {
  name: string;
  desc: string;
  url: string;
}

export function normalizeBTechDomain(raw?: string | null): BTechDomainKey {
  const k = (raw || 'cse').toLowerCase().trim();
  if (k === 'ai_ml' || k === 'cyber_cloud' || k === 'ece' || k === 'eee' || k === 'mechanical' || k === 'civil' || k === 'cse') {
    return k;
  }
  if (k.includes('cyber') || k.includes('cloud') || k.includes('sec')) return 'cyber_cloud';
  if (k.includes('ai') || k.includes('ml') || k.includes('data')) return 'ai_ml';
  if (k.includes('ece') || k.includes('electron') || k.includes('vlsi')) return 'ece';
  if (k.includes('eee') || k.includes('electr')) return 'eee';
  if (k.includes('mech')) return 'mechanical';
  if (k.includes('civil')) return 'civil';
  return 'cse';
}

/* ============================================================================
 * 1. DOMAIN-SPECIFIC TOPIC HUBS & CONNECTED FLOWCHARTS (ALL 7 B.TECH DOMAINS)
 * ============================================================================ */

export const DOMAIN_TOPIC_HUBS: Record<BTechDomainKey, TopicHub[]> = {
  cse: BTECH_TOPIC_HUBS,

  ai_ml: [
    {
      key: 'py_math',
      label: 'Python, Math & EDA',
      tagline: 'Strong Python + Linear Algebra + Probability makes every ML concept click.',
      flowchartSteps: [
        { title: '1. Python & OOP Basics', level: 'Start', items: 'Lists, dicts, generators, typing' },
        { title: '2. NumPy & Vectorization', level: 'Start', items: 'Broadcasting, matrix ops, slicing' },
        { title: '3. Pandas & Data Cleaning', level: 'Core', items: 'Missing values, joins, groupby' },
        { title: '4. Visualization (Matplotlib/Seaborn)', level: 'Core', items: 'Distributions, heatmaps, outliers' },
        { title: '5. Linear Algebra & Calculus', level: 'Core', items: 'Dot product, eigenvalues, gradients' },
        { title: '6. Probability & Statistics', level: 'Advanced', items: 'Bayes, p-values, distributions' },
      ],
      youtubeClasses: [
        { title: 'Essence of Linear Algebra & Calculus', channel: '3Blue1Brown', note: 'Best visual intuition for vectors, matrices & backprop', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab' },
        { title: 'StatQuest: Statistics Fundamentals', channel: 'Josh Starmer', note: 'Crystal-clear probability, hypothesis testing & variance', url: 'https://www.youtube.com/@statquest' },
        { title: 'Data Analysis with Python Full Course', channel: 'freeCodeCamp', note: 'Hands-on NumPy, Pandas & Matplotlib projects', url: 'https://www.youtube.com/watch?v=r-uOLxNrNk8' },
      ],
      sheetsAndDocs: [
        { title: 'Kaggle Python & Pandas Micro-Courses', provider: 'Kaggle Learn', url: 'https://www.kaggle.com/learn' },
        { title: 'NumPy Official Quickstart', provider: 'numpy.org', url: 'https://numpy.org/doc/stable/user/quickstart.html' },
        { title: 'Mathematics for Machine Learning Book', provider: 'MML-Book (Free PDF)', url: 'https://mml-book.github.io/' },
      ],
      practicePortals: [
        { name: 'Kaggle Learn', badge: 'Hands-On', url: 'https://www.kaggle.com/learn' },
        { name: 'Google Colab', badge: 'Free GPU', url: 'https://colab.research.google.com/' },
        { name: 'HackerRank Python', badge: 'Drills', url: 'https://www.hackerrank.com/domains/python' },
      ],
    },
    {
      key: 'classical_ml',
      label: 'Classical ML & Scikit-Learn',
      tagline: 'Master tabular ML, evaluation metrics & feature engineering before deep learning.',
      flowchartSteps: [
        { title: '1. Train/Val/Test Splits', level: 'Start', items: 'Avoid leakage, k-fold CV' },
        { title: '2. Linear & Logistic Regression', level: 'Start', items: 'Loss functions, regularization' },
        { title: '3. Trees, Random Forest & XGBoost', level: 'Core', items: 'Bagging, boosting, SHAP' },
        { title: '4. Clustering & PCA', level: 'Core', items: 'K-Means, DBSCAN, dim reduction' },
        { title: '5. Evaluation Metrics', level: 'Core', items: 'Precision, Recall, F1, ROC-AUC' },
        { title: '6. Feature Engg & Tuning', level: 'Advanced', items: 'Pipelines, Optuna, ensembling' },
      ],
      youtubeClasses: [
        { title: 'CampusX 100 Days of Machine Learning', channel: 'CampusX', note: 'Complete Hindi/English ML theory + Scikit-Learn code', url: 'https://www.youtube.com/@campusx-official' },
        { title: 'StatQuest: Decision Trees & XGBoost', channel: 'Josh Starmer', note: 'Step-by-step math made super easy', url: 'https://www.youtube.com/@statquest' },
      ],
      sheetsAndDocs: [
        { title: 'Scikit-Learn Official User Guide', provider: 'scikit-learn.org', url: 'https://scikit-learn.org/stable/user_guide.html' },
        { title: 'Hands-On ML / Made With ML', provider: 'madewithml.com', url: 'https://madewithml.com/' },
        { title: 'Google Machine Learning Crash Course', provider: 'Google Developers', url: 'https://developers.google.com/machine-learning/crash-course' },
      ],
      practicePortals: [
        { name: 'Kaggle Competitions', badge: 'Real Data', url: 'https://www.kaggle.com/competitions' },
        { name: 'DrivenData', badge: 'Impact ML', url: 'https://www.drivendata.org/' },
        { name: 'UCI ML Repository', badge: 'Datasets', url: 'https://archive.ics.uci.edu/' },
      ],
    },
    {
      key: 'dl_pytorch',
      label: 'Deep Learning & PyTorch',
      tagline: 'Build neural nets, CNNs & vision/audio models from scratch in PyTorch.',
      flowchartSteps: [
        { title: '1. Tensors & Autograd', level: 'Start', items: 'Computation graphs, gradients' },
        { title: '2. Backprop & Optimizers', level: 'Start', items: 'SGD, AdamW, LR schedulers' },
        { title: '3. Regularization & Norm', level: 'Core', items: 'Dropout, BatchNorm, LayerNorm' },
        { title: '4. CNNs & Computer Vision', level: 'Core', items: 'ResNet, transfer learning, YOLO' },
        { title: '5. Sequence Models & Attention', level: 'Advanced', items: 'RNN/LSTM -> Self-Attention' },
        { title: '6. Mixed Precision & Training', level: 'Advanced', items: 'AMP, debugging loss curves' },
      ],
      youtubeClasses: [
        { title: 'Neural Networks: Zero to Hero', channel: 'Andrej Karpathy', note: 'Build micrograd, makemore & GPT from scratch', url: 'https://www.youtube.com/@AndrejKarpathy' },
        { title: 'PyTorch for Deep Learning (25 hrs)', channel: 'Daniel Bourke / freeCodeCamp', note: 'Practical PyTorch end-to-end training workflows', url: 'https://www.youtube.com/watch?v=V_xro1bcAuA' },
      ],
      sheetsAndDocs: [
        { title: 'fast.ai Practical Deep Learning', provider: 'fast.ai', url: 'https://course.fast.ai/' },
        { title: 'Dive into Deep Learning (Free Book)', provider: 'd2l.ai', url: 'https://d2l.ai/' },
        { title: 'PyTorch Official Tutorials', provider: 'pytorch.org', url: 'https://pytorch.org/tutorials/' },
      ],
      practicePortals: [
        { name: 'Kaggle Free GPUs', badge: 'T4 x2', url: 'https://www.kaggle.com/code' },
        { name: 'Google Colab', badge: 'Notebooks', url: 'https://colab.research.google.com/' },
        { name: 'Papers With Code', badge: 'Benchmarks', url: 'https://paperswithcode.com/' },
      ],
    },
    {
      key: 'llm_mlops',
      label: 'LLMs, RAG & MLOps',
      tagline: 'Turn models into deployed GenAI apps, APIs & evaluated production systems.',
      flowchartSteps: [
        { title: '1. Transformers & Tokenizers', level: 'Start', items: 'BPE, embeddings, KV cache' },
        { title: '2. Prompt Engg & Structured Outputs', level: 'Start', items: 'JSON schemas, function calling' },
        { title: '3. RAG & Vector Databases', level: 'Core', items: 'Chunking, FAISS/Chroma, rerank' },
        { title: '4. Fine-Tuning (LoRA / QLoRA)', level: 'Core', items: 'PEFT, quantization, datasets' },
        { title: '5. AI Agents & Evaluations', level: 'Advanced', items: 'Tool calling, hallucination evals' },
        { title: '6. Model Serving & MLOps', level: 'Advanced', items: 'FastAPI, Docker, MLflow, vLLM' },
      ],
      youtubeClasses: [
        { title: 'Let’s Build GPT & Tokenizers', channel: 'Andrej Karpathy', note: 'Gold-standard Transformer internals walkthrough', url: 'https://www.youtube.com/@AndrejKarpathy' },
        { title: 'LLMs & RAG Engineering', channel: 'Krish Naik / CampusX', note: 'LangChain, vector DBs & deployment demos', url: 'https://www.youtube.com/@krishnaik06' },
      ],
      sheetsAndDocs: [
        { title: 'Hugging Face LLM & Agents Course', provider: 'Hugging Face', url: 'https://huggingface.co/learn' },
        { title: 'DeepLearning.AI Short Courses', provider: 'Andrew Ng', url: 'https://www.deeplearning.ai/short-courses/' },
        { title: 'Made With ML (MLOps)', provider: 'madewithml.com', url: 'https://madewithml.com/' },
      ],
      practicePortals: [
        { name: 'Hugging Face Spaces', badge: 'Deploy', url: 'https://huggingface.co/spaces' },
        { name: 'Kaggle GenAI', badge: 'Challenges', url: 'https://www.kaggle.com/competitions' },
        { name: 'Weights & Biases', badge: 'Track Runs', url: 'https://wandb.ai/site' },
      ],
    },
  ],

  cyber_cloud: [
    {
      key: 'linux_net',
      label: 'Linux & Networking',
      tagline: 'Every cybersecurity engineer and cloud architect starts with Linux + TCP/IP mastery.',
      flowchartSteps: [
        { title: '1. Linux CLI & Filesystem', level: 'Start', items: 'Permissions, grep, awk, systemd' },
        { title: '2. Bash & Python Scripting', level: 'Start', items: 'Log parsing, automation, sockets' },
        { title: '3. OSI, TCP/IP & Subnetting', level: 'Core', items: 'IPv4/CIDR, ARP, DHCP, NAT' },
        { title: '4. Core Protocols & Ports', level: 'Core', items: 'DNS, HTTP/HTTPS, TLS, SSH, SMB' },
        { title: '5. Packet Analysis (Wireshark)', level: 'Core', items: 'Capture filters, TCP streams' },
        { title: '6. Firewalls, VPNs & IDS', level: 'Advanced', items: 'iptables/nftables, WireGuard, Suricata' },
      ],
      youtubeClasses: [
        { title: 'Linux Essentials & Bash for Security', channel: 'NetworkChuck', note: 'Hands-on Linux terminal, SSH & networking labs', url: 'https://www.youtube.com/@NetworkChuck' },
        { title: 'Practical Networking (TCP/IP & Subnetting)', channel: 'Practical Networking', note: 'Sharpest visual explanation of packets, routing & TLS', url: 'https://www.youtube.com/@PracticalNetworking' },
        { title: 'Wireshark Packet Analysis Crash Course', channel: 'David Bombal', note: 'Real network traffic inspection & lab walkthroughs', url: 'https://www.youtube.com/@davidbombal' },
      ],
      sheetsAndDocs: [
        { title: 'Linux Journey Interactive Guide', provider: 'linuxjourney.com', url: 'https://linuxjourney.com/' },
        { title: 'Cloudflare Learning Center (DNS/TLS)', provider: 'Cloudflare', url: 'https://www.cloudflare.com/learning/' },
        { title: 'Wireshark Official User Guide', provider: 'wireshark.org', url: 'https://www.wireshark.org/docs/' },
      ],
      practicePortals: [
        { name: 'OverTheWire Bandit', badge: 'Linux Game', url: 'https://overthewire.org/wargames/bandit/' },
        { name: 'TryHackMe Pre-Security', badge: 'Guided Labs', url: 'https://tryhackme.com/path/outline/presecurity' },
        { name: 'SadServers', badge: 'Linux Debug', url: 'https://sadservers.com/' },
      ],
    },
    {
      key: 'web_sec',
      label: 'Web Security & OWASP',
      tagline: 'Learn how real web vulnerabilities happen — and how defenders patch them.',
      flowchartSteps: [
        { title: '1. HTTP Internals & Cookies', level: 'Start', items: 'Headers, CORS, sessions, JWT' },
        { title: '2. Burp Suite Proxy Setup', level: 'Start', items: 'Intercept, Repeater, Intruder' },
        { title: '3. SQLi & Command Injection', level: 'Core', items: 'Parameterized queries, escaping' },
        { title: '4. XSS, CSRF & Clickjacking', level: 'Core', items: 'CSP, SameSite, output encoding' },
        { title: '5. Broken Auth, IDOR & SSRF', level: 'Advanced', items: 'Access control, RBAC, metadata' },
        { title: '6. API Security & Bug Bounties', level: 'Advanced', items: 'OWASP API Top 10, reporting' },
      ],
      youtubeClasses: [
        { title: 'Practical Ethical Hacking & Web Apps', channel: 'The Cyber Mentor (TCM)', note: 'Beginner-to-job web app testing & reporting', url: 'https://www.youtube.com/@TCMSecurityAcademy' },
        { title: 'Burp Suite & Bug Bounty Walkthroughs', channel: 'STÖK / InsiderPhD', note: 'Real bug bounty mindset, IDOR & recon workflows', url: 'https://www.youtube.com/@InsiderPhD' },
        { title: 'Web Security Deep Dives', channel: 'John Hammond', note: 'Hands-on exploits, malware & CTF breakdowns', url: 'https://www.youtube.com/@_JohnHammond' },
      ],
      sheetsAndDocs: [
        { title: 'OWASP Top 10 Official Guide', provider: 'OWASP Foundation', url: 'https://owasp.org/www-project-top-ten/' },
        { title: 'OWASP Cheat Sheet Series', provider: 'OWASP', url: 'https://cheatsheetseries.owasp.org/' },
        { title: 'HackTricks Pentesting Wiki', provider: 'book.hacktricks.xyz', url: 'https://book.hacktricks.xyz/' },
      ],
      practicePortals: [
        { name: 'PortSwigger Academy', badge: '250+ Free Labs', url: 'https://portswigger.net/web-security' },
        { name: 'OWASP Juice Shop', badge: 'Vulnerable App', url: 'https://owasp.org/www-project-juice-shop/' },
        { name: 'HackerOne CTF', badge: 'Bug Bounty', url: 'https://ctf.hacker101.com/' },
      ],
    },
    {
      key: 'soc_ctf',
      label: 'SOC, Blue Team & CTFs',
      tagline: 'Most fresher cyber jobs in India start in SOC Analysis, Incident Response & Threat Detection.',
      flowchartSteps: [
        { title: '1. Security Logs (Windows/Linux)', level: 'Start', items: 'Event IDs, Sysmon, auth.log' },
        { title: '2. SIEM Fundamentals (Splunk/Elastic)', level: 'Core', items: 'Queries, alerts, correlation' },
        { title: '3. Phishing & Malware Triage', level: 'Core', items: 'Email headers, hashes, sandboxes' },
        { title: '4. MITRE ATT&CK Framework', level: 'Core', items: 'Tactics, techniques, kill chain' },
        { title: '5. Incident Response & Forensics', level: 'Advanced', items: 'Containment, Volatility, PCAPs' },
        { title: '6. Threat Hunting & CTFs', level: 'Advanced', items: 'Detection rules, Sigma, YARA' },
      ],
      youtubeClasses: [
        { title: 'SOC Analyst & SIEM Complete Course', channel: 'Gerald Auger (Simply Cyber)', note: 'Daily blue-team workflows, resumes & GRC basics', url: 'https://www.youtube.com/@SimplyCyber' },
        { title: 'Blue Team Labs & Incident Response', channel: '13Cubed', note: 'Best digital forensics & Windows Event Log training', url: 'https://www.youtube.com/@13Cubed' },
      ],
      sheetsAndDocs: [
        { title: 'MITRE ATT&CK Matrix', provider: 'attack.mitre.org', url: 'https://attack.mitre.org/' },
        { title: 'NIST Cybersecurity Framework 2.0', provider: 'NIST Official', url: 'https://www.nist.gov/cyberframework' },
        { title: 'CIS Controls v8 Checklist', provider: 'CIS Security', url: 'https://www.cisecurity.org/controls' },
      ],
      practicePortals: [
        { name: 'TryHackMe SOC L1', badge: 'Blue Team', url: 'https://tryhackme.com/' },
        { name: 'Hack The Box', badge: 'Labs & CTFs', url: 'https://www.hackthebox.com/' },
        { name: 'Blue Team Labs Online', badge: 'DFIR / SOC', url: 'https://blueteamlabs.online/' },
        { name: 'picoCTF', badge: 'Beginner CTF', url: 'https://picoctf.org/' },
      ],
    },
    {
      key: 'cloud_devsec',
      label: 'Cloud, Docker & DevSecOps',
      tagline: 'Deploy & secure AWS/Azure workloads using IAM, containers, Terraform & CI/CD.',
      flowchartSteps: [
        { title: '1. Cloud Core (AWS / Azure)', level: 'Start', items: 'IAM, VPC, S3, EC2, billing alerts' },
        { title: '2. Zero Trust & Cloud Security', level: 'Start', items: 'Least privilege, KMS, WAF, SGs' },
        { title: '3. Docker & Container Hardening', level: 'Core', items: 'Dockerfiles, non-root, Trivy scans' },
        { title: '4. CI/CD & Supply Chain Sec', level: 'Core', items: 'GitHub Actions, SAST, secrets scan' },
        { title: '5. Kubernetes & Service Mesh', level: 'Advanced', items: 'Pods, RBAC, NetworkPolicies' },
        { title: '6. Terraform (IaC) & Monitoring', level: 'Advanced', items: 'State, drift, CloudTrail, Grafana' },
      ],
      youtubeClasses: [
        { title: 'DevOps & Cloud Zero-to-Hero', channel: 'Abhishek Veeramalla', note: 'Best free AWS, Docker, Kubernetes & Terraform playlist', url: 'https://www.youtube.com/@AbhishekVeeramalla' },
        { title: 'AWS Cloud Practitioner Full Course', channel: 'freeCodeCamp / Andrew Brown', note: 'Complete free cert prep with hands-on console demos', url: 'https://www.youtube.com/@ExamProChannel' },
      ],
      sheetsAndDocs: [
        { title: 'AWS Skill Builder (Free Training)', provider: 'Amazon Web Services', url: 'https://skillbuilder.aws/' },
        { title: 'Microsoft Learn Azure & SC-900', provider: 'Microsoft', url: 'https://learn.microsoft.com/en-us/training/' },
        { title: 'Cybersecurity & DevSecOps Roadmaps', provider: 'roadmap.sh', url: 'https://roadmap.sh/cyber-security' },
      ],
      practicePortals: [
        { name: 'AWS Cloud Quest', badge: 'Free 3D Lab', url: 'https://skillbuilder.aws/category/game-based-learning' },
        { name: 'flaws.cloud', badge: 'AWS Security', url: 'http://flaws.cloud/' },
        { name: 'KodeKloud Free Labs', badge: 'Docker / K8s', url: 'https://kodekloud.com/free-labs/' },
      ],
    },
  ],

  ece: [
    {
      key: 'vlsi_verilog',
      label: 'Digital Logic & VLSI / Verilog',
      tagline: 'Direct path to Qualcomm, Intel, AMD, Texas Instruments & NVIDIA hardware roles.',
      flowchartSteps: [
        { title: '1. Boolean Algebra & K-Maps', level: 'Start', items: 'Gates, minimization, number sys' },
        { title: '2. Combinational & Sequential', level: 'Start', items: 'MUX, flip-flops, counters, FSM' },
        { title: '3. Verilog / SystemVerilog RTL', level: 'Core', items: 'Blocking vs non-blocking, modules' },
        { title: '4. CMOS & Timing Analysis', level: 'Core', items: 'Setup/hold time, slack, power' },
        { title: '5. Verification & Testbenches', level: 'Advanced', items: 'UVM basics, assertions, coverage' },
        { title: '6. FPGA Synthesis & Flow', level: 'Advanced', items: 'RTL -> GDSII, Vivado, OpenLane' },
      ],
      youtubeClasses: [
        { title: 'Digital Electronics Complete Course', channel: 'Neso Academy', note: 'Best visual K-Maps, FSMs, counters & logic gates', url: 'https://www.youtube.com/@nesoacademy' },
        { title: 'VLSI Design & CMOS Lectures', channel: 'NPTEL / IIT Madras', note: 'Standard semiconductor & static timing analysis depth', url: 'https://nptel.ac.in/' },
      ],
      sheetsAndDocs: [
        { title: 'HDLBits Verilog Problem Set (180+)', provider: 'HDLBits', url: 'https://hdlbits.01xz.net/wiki/Main_Page' },
        { title: 'ChipVerify SystemVerilog & UVM', provider: 'chipverify.com', url: 'https://www.chipverify.com/' },
        { title: 'VLSI System Design OpenLane Docs', provider: 'OpenLane', url: 'https://openlane.readthedocs.io/' },
      ],
      practicePortals: [
        { name: 'HDLBits', badge: '180+ Verilog', url: 'https://hdlbits.01xz.net/wiki/Main_Page' },
        { name: 'EDA Playground', badge: 'Online Sim', url: 'https://www.edaplayground.com/' },
        { name: 'NAND2Tetris', badge: 'Build CPU', url: 'https://www.nand2tetris.org/' },
      ],
    },
    {
      key: 'embedded_arm',
      label: 'Embedded C & STM32 / ARM',
      tagline: 'Master firmware, microcontrollers, protocols & RTOS for core embedded roles.',
      flowchartSteps: [
        { title: '1. C Programming & Pointers', level: 'Start', items: 'Bitwise ops, volatile, structs' },
        { title: '2. Microcontroller Basics', level: 'Start', items: 'GPIO, timers, PWM, ADC, ISR' },
        { title: '3. Protocols (UART / SPI / I2C)', level: 'Core', items: 'Framing, clock, pull-ups, debug' },
        { title: '4. ARM Cortex-M & STM32', level: 'Core', items: 'Register-level drivers, DMA' },
        { title: '5. FreeRTOS & Concurrency', level: 'Advanced', items: 'Tasks, semaphores, mutex, jitter' },
        { title: '6. Embedded Linux & CAN Bus', level: 'Advanced', items: 'Bootloader, device tree, IoT' },
      ],
      youtubeClasses: [
        { title: 'STM32 Bare-Metal Embedded C', channel: 'FastBit Embedded Brain Academy', note: 'Industry-grade ARM Cortex-M driver development', url: 'https://www.youtube.com/@FastBitEmbeddedBrainAcademy' },
        { title: 'Embedded Systems Playlist', channel: 'Phil’s Lab', note: 'STM32 firmware, DSP & real PCB bring-up', url: 'https://www.youtube.com/@PhilsLab' },
      ],
      sheetsAndDocs: [
        { title: 'Embedded.fm & Barr Group C Standard', provider: 'Barr Group', url: 'https://barrgroup.com/embedded-systems/books/embedded-c-coding-standard' },
        { title: 'STM32 Official Reference Manuals', provider: 'STMicroelectronics', url: 'https://www.st.com/' },
      ],
      practicePortals: [
        { name: 'Wokwi Simulator', badge: 'ESP32/Arduino', url: 'https://wokwi.com/' },
        { name: 'Tinkercad Circuits', badge: 'Virtual Labs', url: 'https://www.tinkercad.com/circuits' },
      ],
    },
    {
      key: 'analog_pcb',
      label: 'Analog Circuits & PCB Design',
      tagline: 'Design schematics, op-amp filters & clean multi-layer PCBs in KiCad.',
      flowchartSteps: [
        { title: '1. KVL, KCL & Network Theorems', level: 'Start', items: 'Thevenin, Norton, RC/RLC transient' },
        { title: '2. Diodes, BJT & MOSFETs', level: 'Core', items: 'Biasing, small-signal models' },
        { title: '3. Op-Amps & Active Filters', level: 'Core', items: 'Gain, CMRR, slew rate, ADC front-end' },
        { title: '4. Schematic Capture (KiCad)', level: 'Core', items: 'Symbols, BOM, ERC checks' },
        { title: '5. PCB Layout & Routing', level: 'Advanced', items: 'Ground planes, decoupling, DRC' },
        { title: '6. Signal Integrity & Power', level: 'Advanced', items: 'Impedance, EMI, buck converters' },
      ],
      youtubeClasses: [
        { title: 'KiCad PCB Design Full Tutorials', channel: 'Phil’s Lab', note: 'Complete 4-layer STM32 PCB from schematic to Gerber', url: 'https://www.youtube.com/@PhilsLab' },
        { title: 'Razavi Electronics Lectures', channel: 'Behzad Razavi', note: 'Gold-standard analog IC & MOSFET mastery', url: 'https://www.youtube.com/results?search_query=Behzad+Razavi+Electronics' },
      ],
      sheetsAndDocs: [
        { title: 'All About Circuits Textbook', provider: 'allaboutcircuits.com', url: 'https://www.allaboutcircuits.com/textbook/' },
        { title: 'KiCad Official Documentation', provider: 'kicad.org', url: 'https://docs.kicad.org/' },
      ],
      practicePortals: [
        { name: 'Falstad Circuit Sim', badge: 'Interactive', url: 'https://www.falstad.com/circuit/' },
        { name: 'LTspice Free Download', badge: 'Analog Sim', url: 'https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html' },
      ],
    },
    {
      key: 'signals_comm',
      label: 'Signals, DSP & GATE EC',
      tagline: 'Ace wireless/5G concepts, RF/DSP fundamentals & GATE EC high-weightage subjects.',
      flowchartSteps: [
        { title: '1. Signals & LTI Systems', level: 'Start', items: 'Convolution, stability, causality' },
        { title: '2. Fourier & Laplace Transforms', level: 'Core', items: 'Spectrum, ROC, bode plots' },
        { title: '3. Sampling & Z-Transform / FFT', level: 'Core', items: 'Nyquist, aliasing, FIR/IIR' },
        { title: '4. Analog & Digital Modulation', level: 'Core', items: 'AM/FM, ASK/PSK/QAM, SNR' },
        { title: '5. Control & Electromagnetics', level: 'Advanced', items: 'Root locus, antennas, transmission' },
        { title: '6. GATE EC PYQ Mastery', level: 'Advanced', items: '25+ years PYQs + mock series' },
      ],
      youtubeClasses: [
        { title: 'Signals & Systems Full Playlist', channel: 'Neso Academy', note: 'Crisp step-by-step GATE EC & semester coverage', url: 'https://www.youtube.com/@nesoacademy' },
        { title: 'Communication Systems & DSP', channel: 'NPTEL / IIT', note: 'Deep mathematical clarity for ISRO/DRDO/GATE', url: 'https://nptel.ac.in/' },
      ],
      sheetsAndDocs: [
        { title: 'MathWorks Signal Processing Onramp', provider: 'MathWorks (Free Cert)', url: 'https://matlabacademy.mathworks.com/' },
        { title: 'GATE Overflow EC Archives', provider: 'gateoverflow.in', url: 'https://gateoverflow.in/' },
      ],
      practicePortals: [
        { name: 'MATLAB Academy', badge: 'Free Cert', url: 'https://matlabacademy.mathworks.com/' },
        { name: 'NPTEL Portal', badge: 'IIT Lectures', url: 'https://nptel.ac.in/' },
      ],
    },
  ],

  eee: [
    {
      key: 'power_machines',
      label: 'Machines & Power Systems',
      tagline: 'Core backbone for PSUs (NTPC, PowerGrid, BHEL, IOCL), Siemens, ABB & GATE EE.',
      flowchartSteps: [
        { title: '1. AC Circuits & Phasors', level: 'Start', items: '3-phase, power factor, resonance' },
        { title: '2. Transformers', level: 'Start', items: 'Equivalent circuit, OC/SC tests' },
        { title: '3. Induction & Sync Machines', level: 'Core', items: 'Torque-slip, starting, V-curves' },
        { title: '4. Transmission Lines & Per-Unit', level: 'Core', items: 'ABCD params, corona, surge' },
        { title: '5. Load Flow & Fault Analysis', level: 'Advanced', items: 'Newton-Raphson, symmetrical faults' },
        { title: '6. Switchgear & Protection', level: 'Advanced', items: 'Relays, circuit breakers, SCADA' },
      ],
      youtubeClasses: [
        { title: 'Electrical Machines & Power Systems', channel: 'NPTEL / IIT', note: 'Complete IIT faculty course for GATE EE & PSU drives', url: 'https://nptel.ac.in/' },
        { title: 'Power Engineering Visualized', channel: 'Engineering Mindset', note: 'Best 3D animations of motors, transformers & grids', url: 'https://www.youtube.com/@EngineeringMindset' },
      ],
      sheetsAndDocs: [
        { title: 'All About Circuits (AC & Motors)', provider: 'allaboutcircuits.com', url: 'https://www.allaboutcircuits.com/textbook/' },
        { title: 'GATE Overflow EE Question Bank', provider: 'gateoverflow.in', url: 'https://gateoverflow.in/' },
      ],
      practicePortals: [
        { name: 'NPTEL Swayam', badge: 'Govt Certs', url: 'https://swayam.gov.in/' },
        { name: 'Sanfoundry EE MCQs', badge: 'PSU Prep', url: 'https://www.sanfoundry.com/electrical-engineering-questions-answers/' },
      ],
    },
    {
      key: 'power_elec_ev',
      label: 'Power Electronics & EV Drives',
      tagline: 'High-growth career track in Ather, Ola Electric, Tesla, Bosch & solar inverters.',
      flowchartSteps: [
        { title: '1. Power Switches (MOSFET/IGBT)', level: 'Start', items: 'Switching loss, gate drivers' },
        { title: '2. Rectifiers (AC → DC)', level: 'Start', items: 'Controlled/uncontrolled, harmonics' },
        { title: '3. DC-DC Converters (Buck/Boost)', level: 'Core', items: 'Duty cycle, inductor sizing, CCM' },
        { title: '4. Inverters (DC → AC) & PWM', level: 'Core', items: 'SPWM, 3-phase VSI, THD' },
        { title: '5. BLDC / PMSM Motor Control', level: 'Advanced', items: 'FOC, regen braking, torque control' },
        { title: '6. BMS & Solar MPPT', level: 'Advanced', items: 'SoC/SoH estimation, cell balancing' },
      ],
      youtubeClasses: [
        { title: 'Power Electronics & EV Powertrains', channel: 'NPTEL / IIT Madras', note: 'Buck/Boost, inverters, EV motors & BMS design', url: 'https://nptel.ac.in/' },
        { title: 'Simulink Power Systems & EVs', channel: 'MATLAB Official', note: 'Build working EV & solar inverter simulations', url: 'https://www.youtube.com/@MATLAB' },
      ],
      sheetsAndDocs: [
        { title: 'MathWorks EV & Simscape Onramps', provider: 'MathWorks', url: 'https://matlabacademy.mathworks.com/' },
        { title: 'TI Power Management Design Guides', provider: 'Texas Instruments', url: 'https://www.ti.com/power-management/overview.html' },
      ],
      practicePortals: [
        { name: 'MATLAB Simulink Onramp', badge: 'Free Cert', url: 'https://matlabacademy.mathworks.com/' },
        { name: 'LTspice Power Sim', badge: 'Free Tool', url: 'https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html' },
      ],
    },
    {
      key: 'control_plc',
      label: 'Control Systems & PLC/SCADA',
      tagline: 'Essential for industrial automation roles at Schneider, Honeywell, ABB & Rockwell.',
      flowchartSteps: [
        { title: '1. Transfer Functions & Block Diagrams', level: 'Start', items: 'Laplace, poles/zeros, SFG' },
        { title: '2. Time Response & Steady Error', level: 'Start', items: 'Damping, overshoot, Routh-Hurwitz' },
        { title: '3. Root Locus & Bode Plots', level: 'Core', items: 'Gain/phase margin, Nyquist' },
        { title: '4. PID Controllers & State Space', level: 'Core', items: 'Tuning, controllability' },
        { title: '5. PLC Ladder Logic & SCADA', level: 'Advanced', items: 'Timers, sensors, HMI, Modbus' },
      ],
      youtubeClasses: [
        { title: 'Control Systems Engineering (Visual)', channel: 'Brian Douglas', note: 'World-famous intuitive Bode, PID & Root Locus videos', url: 'https://www.youtube.com/@BrianBDouglas' },
        { title: 'PLC & Industrial Automation Basics', channel: 'RealPars', note: 'Real factory PLC, VFD, sensors & HMI concepts', url: 'https://www.youtube.com/@RealPars' },
      ],
      sheetsAndDocs: [
        { title: 'Control Tutorials for MATLAB (UMich)', provider: 'University of Michigan', url: 'https://ctms.engin.umich.edu/' },
        { title: 'MathWorks Control Design Onramp', provider: 'MathWorks', url: 'https://matlabacademy.mathworks.com/' },
      ],
      practicePortals: [
        { name: 'MATLAB Academy', badge: 'Free Cert', url: 'https://matlabacademy.mathworks.com/' },
        { name: 'OpenPLC Project', badge: 'Open Source', url: 'https://autonomylogic.com/' },
      ],
    },
  ],

  mechanical: [
    {
      key: 'cad_gdt',
      label: 'CAD/CAM & GD&T Design',
      tagline: 'Hands-on 3D modeling & manufacturing drawings for Tata Motors, Bosch & Mahindra.',
      flowchartSteps: [
        { title: '1. Engineering Drawing & Projections', level: 'Start', items: 'Orthographic, sections, fits' },
        { title: '2. 2D Sketching & Constraints', level: 'Start', items: 'Fully constrained parametric sketches' },
        { title: '3. 3D Part Modeling & Assemblies', level: 'Core', items: 'Extrude, loft, mates, motion' },
        { title: '4. Sheet Metal & Surface Design', level: 'Core', items: 'Bend allowance, automotive panels' },
        { title: '5. GD&T (ASME Y14.5)', level: 'Advanced', items: 'Datums, flatness, true position' },
        { title: '6. DFM / DFA & CNC CAM', level: 'Advanced', items: 'Toolpaths, G-code, injection mold' },
      ],
      youtubeClasses: [
        { title: 'Fusion 360 & CAD Complete Mastery', channel: 'Product Design Online', note: '30-day beginner-to-confident parametric CAD playlist', url: 'https://www.youtube.com/@ProductDesignOnline' },
        { title: 'GD&T Explained Practically', channel: 'R. Dean Odell / Teschler', note: 'Real shop-floor tolerances, datums & fits', url: 'https://www.youtube.com/results?search_query=GD%26T+basics+ASME+Y14.5+mechanical' },
      ],
      sheetsAndDocs: [
        { title: 'Autodesk Free Student Licenses', provider: 'Autodesk Education', url: 'https://www.autodesk.com/education/home' },
        { title: 'GD&T Basics Reference Guide', provider: 'gdandtbasics.com', url: 'https://www.gdandtbasics.com/' },
      ],
      practicePortals: [
        { name: 'GrabCAD Community', badge: 'CAD Portfolio', url: 'https://grabcad.com/library' },
        { name: 'FreeCAD Open Source', badge: '100% Free', url: 'https://www.freecad.org/' },
        { name: 'Onshape Education', badge: 'Browser CAD', url: 'https://www.onshape.com/en/education/' },
      ],
    },
    {
      key: 'fea_cfd',
      label: 'FEA, CFD & Simulation',
      tagline: 'Validate stress, vibration, crash & airflow with ANSYS & SimScale before building.',
      flowchartSteps: [
        { title: '1. Strength of Materials Review', level: 'Start', items: 'Mohr’s circle, bending, torsion' },
        { title: '2. Geometry Cleanup & Meshing', level: 'Start', items: 'Hex/tet mesh, skewness, y+' },
        { title: '3. Static Structural FEA', level: 'Core', items: 'BCs, contacts, Von Mises, FOS' },
        { title: '4. Modal & Thermal Analysis', level: 'Core', items: 'Natural freq, resonance, conduction' },
        { title: '5. CFD Fundamentals', level: 'Advanced', items: 'Navier-Stokes, turbulence, drag/lift' },
        { title: '6. Mesh Independence & Reporting', level: 'Advanced', items: 'Convergence & design iteration' },
      ],
      youtubeClasses: [
        { title: 'ANSYS Structural & CFD Tutorials', channel: 'ANSYS Innovation / SimScale', note: 'Free official industry workflows & certification prep', url: 'https://www.youtube.com/@Ansys' },
        { title: 'Fluid Mechanics & Heat Transfer', channel: 'NPTEL / IIT', note: 'Deep theory behind CFD boundary layers & convection', url: 'https://nptel.ac.in/' },
      ],
      sheetsAndDocs: [
        { title: 'ANSYS Innovation Courses (Free Certs)', provider: 'courses.ansys.com', url: 'https://courses.ansys.com/' },
        { title: 'SimScale Academic Free CFD Guide', provider: 'SimScale', url: 'https://www.simscale.com/academy/' },
      ],
      practicePortals: [
        { name: 'ANSYS Student Free', badge: 'Desktop Sim', url: 'https://www.ansys.com/academic/students/ansys-student' },
        { name: 'SimScale Cloud', badge: 'Browser FEA/CFD', url: 'https://www.simscale.com/' },
      ],
    },
    {
      key: 'thermal_gate',
      label: 'Thermal, EV & GATE ME',
      tagline: 'Crack ISRO, DRDO, BHEL, NTPC, ONGC & IIT M.Tech via core Mechanical mastery.',
      flowchartSteps: [
        { title: '1. Engineering Mechanics & SOM', level: 'Start', items: 'Trusses, SFD/BMD, deflection' },
        { title: '2. Theory of Machines & Design', level: 'Core', items: 'Gears, cams, vibrations, bearings' },
        { title: '3. Thermodynamics & Power Cycles', level: 'Core', items: 'Rankine, Brayton, Otto, Diesel' },
        { title: '4. Fluid Mechanics & Heat Transfer', level: 'Core', items: 'Bernoulli, pipes, heat exchangers' },
        { title: '5. Manufacturing & Industrial Engg', level: 'Advanced', items: 'Casting, machining, Lean/Six Sigma' },
        { title: '6. GATE ME PYQs & Mock Series', level: 'Advanced', items: 'Math + Aptitude + core PYQs' },
      ],
      youtubeClasses: [
        { title: 'Thermodynamics & Mechanics Core', channel: 'NPTEL / IIT', note: 'Best conceptual depth for PSUs, ISRO & GATE ME', url: 'https://nptel.ac.in/' },
        { title: 'How Engines, EVs & Turbines Work', channel: 'Engineering Mindset / Lesics', note: 'Intuitive 3D mechanical animations', url: 'https://www.youtube.com/@Lesics' },
      ],
      sheetsAndDocs: [
        { title: 'NPTEL Mechanical Engineering Courses', provider: 'IIT / NPTEL', url: 'https://nptel.ac.in/' },
        { title: 'MIT OpenCourseWare Mechanical', provider: 'MIT OCW', url: 'https://ocw.mit.edu/departments/mechanical-engineering/' },
      ],
      practicePortals: [
        { name: 'Sanfoundry ME MCQs', badge: 'PSU / GATE', url: 'https://www.sanfoundry.com/mechanical-engineering-questions-answers/' },
        { name: 'Swayam Certifications', badge: 'Free IIT', url: 'https://swayam.gov.in/' },
      ],
    },
  ],

  civil: [
    {
      key: 'struct_rcc',
      label: 'Structural Analysis & RCC',
      tagline: 'Core structural engineering for L&T, Tata Projects, AECOM & GATE CE.',
      flowchartSteps: [
        { title: '1. Mechanics, SFD & BMD', level: 'Start', items: 'Beams, trusses, determinate frames' },
        { title: '2. Indeterminate Structures', level: 'Core', items: 'Moment distribution, stiffness matrix' },
        { title: '3. Concrete Tech & IS 456 Code', level: 'Core', items: 'Mix design, slump, curing, grade' },
        { title: '4. RCC Member Design', level: 'Core', items: 'Beams, slabs, columns, footings' },
        { title: '5. Steel Structures (IS 800)', level: 'Advanced', items: 'Connections, trusses, plate girders' },
        { title: '6. ETABS / STAAD.Pro & Seismic', level: 'Advanced', items: 'IS 1893, wind/quake modeling' },
      ],
      youtubeClasses: [
        { title: 'Structural Analysis & RCC Design', channel: 'NPTEL / IIT', note: 'Standard IS-code aligned lectures for GATE CE & interviews', url: 'https://nptel.ac.in/' },
        { title: 'Real-World Structural Engineering', channel: 'The Efficient Engineer', note: 'Best visual intuition on stress, buckling & concrete', url: 'https://www.youtube.com/@TheEfficientEngineer' },
      ],
      sheetsAndDocs: [
        { title: 'IS Codes Reference (BIS Portal)', provider: 'Bureau of Indian Standards', url: 'https://www.services.bis.gov.in/' },
        { title: 'NPTEL Civil Structural Courses', provider: 'IIT / NPTEL', url: 'https://nptel.ac.in/' },
      ],
      practicePortals: [
        { name: 'Sanfoundry Civil MCQs', badge: 'GATE / SSC JE', url: 'https://www.sanfoundry.com/civil-engineering-questions-answers/' },
        { name: 'Swayam Civil Certs', badge: 'Free IIT', url: 'https://swayam.gov.in/' },
      ],
    },
    {
      key: 'cad_bim',
      label: 'AutoCAD, Revit BIM & Civil 3D',
      tagline: 'Must-have digital tools hiring managers check first for Civil freshers.',
      flowchartSteps: [
        { title: '1. AutoCAD 2D Drafting', level: 'Start', items: 'Layers, blocks, plans, elevations' },
        { title: '2. Working Drawings & Sections', level: 'Start', items: 'BBS, column layout, footing detail' },
        { title: '3. Revit Architecture & Structure', level: 'Core', items: '3D BIM elements, families, levels' },
        { title: '4. Clash Detection & Coordination', level: 'Core', items: 'Navisworks, MEP coordination' },
        { title: '5. Civil 3D (Roads & Grading)', level: 'Advanced', items: 'Alignments, contours, earthwork' },
        { title: '6. BIM Portfolio & Schedules', level: 'Advanced', items: 'BOQ extraction, 4D phasing' },
      ],
      youtubeClasses: [
        { title: 'AutoCAD Civil 2D & Floor Plans', channel: 'SourceCAD / Civil Concept', note: 'Draft complete residential & structural sheets', url: 'https://www.youtube.com/@SourceCAD' },
        { title: 'Revit BIM Beginner-to-Pro', channel: 'Balkan Architect', note: 'Hands-on Revit structural & architectural BIM models', url: 'https://www.youtube.com/@BalkanArchitect' },
      ],
      sheetsAndDocs: [
        { title: 'Autodesk Free Student Access', provider: 'AutoCAD / Revit / Civil 3D', url: 'https://www.autodesk.com/education/home' },
        { title: 'Bentley Education Free Portal', provider: 'STAAD.Pro Student', url: 'https://education.bentley.com/' },
      ],
      practicePortals: [
        { name: 'Autodesk Education', badge: 'Free License', url: 'https://www.autodesk.com/education/home' },
        { name: 'BIMobject Library', badge: 'Real Families', url: 'https://www.bimobject.com/' },
      ],
    },
    {
      key: 'geo_pm',
      label: 'Geotech, Survey & Site Mgmt',
      tagline: 'Prepare for site execution, metro/highway projects, estimation & PSU exams.',
      flowchartSteps: [
        { title: '1. Soil Mechanics Basics', level: 'Start', items: 'Atterberg limits, compaction, shear' },
        { title: '2. Foundation Engineering', level: 'Core', items: 'Bearing capacity, piles, settlement' },
        { title: '3. Surveying & Total Station', level: 'Core', items: 'Leveling, contours, GPS/GIS' },
        { title: '4. Transportation & Hydrology', level: 'Core', items: 'Pavement design, IRC codes, drainage' },
        { title: '5. Quantity Survey & BOQ', level: 'Advanced', items: 'Bar bending schedule, rate analysis' },
        { title: '6. Scheduling (MS Project / P6)', level: 'Advanced', items: 'CPM/PERT, Gantt, safety standards' },
      ],
      youtubeClasses: [
        { title: 'Geotechnical & Soil Mechanics', channel: 'NPTEL / IIT', note: 'Complete core syllabus for GATE CE, ESE & PSUs', url: 'https://nptel.ac.in/' },
        { title: 'Site Execution, BBS & Billing', channel: 'Civil Guruji', note: 'Practical Indian construction site & estimation skills', url: 'https://www.youtube.com/@CivilGuruji' },
      ],
      sheetsAndDocs: [
        { title: 'QGIS Free Open-Source GIS', provider: 'qgis.org', url: 'https://qgis.org/' },
        { title: 'MIT OCW Civil & Env Engg', provider: 'MIT OCW', url: 'https://ocw.mit.edu/departments/civil-and-environmental-engineering/' },
      ],
      practicePortals: [
        { name: 'QGIS Training Manual', badge: 'GIS / Survey', url: 'https://docs.qgis.org/latest/en/docs/training_manual/' },
        { name: 'NPTEL Civil Hub', badge: 'Free IIT', url: 'https://nptel.ac.in/' },
      ],
    },
  ],
};

/* ============================================================================
 * 2. DOMAIN-SPECIFIC JOURNEY FLOWCHART NODES (Year 1 → 4, Jobs, GATE, Abroad)
 * ============================================================================ */

const JOURNEY_OVERRIDES: Record<BTechDomainKey, Partial<Record<JourneyNodeKey, Partial<JourneyNodeInfo>>>> = {
  cse: {},

  ai_ml: {
    year1: {
      checklist: [
        'Master Python deeply (functions, OOP, data structures, Jupyter notebooks)',
        'Focus on Engineering Linear Algebra, Calculus & Probability (8.0+ CGPA)',
        'Learn Git, GitHub, Linux CLI & Google Colab / Kaggle setup',
        'Build 2 mini-projects: CLI data analyzer & simple prediction notebook',
        'Join your college AI/ML or Data Science club',
      ],
      keyLinks: [
        { label: 'Kaggle Learn Free', url: 'https://www.kaggle.com/learn' },
        { label: '3Blue1Brown Linear Algebra', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab' },
      ],
    },
    year2: {
      subtitle: 'Math, Classical ML & Python DSA',
      checklist: [
        'Master NumPy, Pandas, EDA & Scikit-Learn (Regression, Trees, XGBoost)',
        'Practice Python problem solving + core SQL queries for Data/ML OAs',
        'Build 2 end-to-end Kaggle / ML notebooks with clean F1/RMSE evaluation',
        'Learn Deep Learning basics (PyTorch tensors, CNNs, transfer learning)',
        'Enter 1 beginner Kaggle competition or Amazon ML Challenge prep',
      ],
      keyLinks: [
        { label: 'Google ML Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
        { label: 'fast.ai Practical DL', url: 'https://course.fast.ai/' },
      ],
    },
    year3: {
      subtitle: 'LLMs, RAG Projects & ML Internships',
      checklist: [
        'Master Transformers, Hugging Face, RAG pipelines & model evaluations',
        'Deploy 2 real AI apps (FastAPI + Docker + Hugging Face Spaces / cloud)',
        'Publish a crisp Kaggle notebook, research paper, or technical blog post',
        'Apply early to ML/Data/AI Internships (NVIDIA, Amazon, Adobe, startups)',
        'Decide fork: AI Industry Jobs, GATE (DA / CS), or MS in AI/CS Abroad',
      ],
      keyLinks: [
        { label: 'Hugging Face LLM Course', url: 'https://huggingface.co/learn' },
        { label: 'Kaggle Competitions', url: 'https://www.kaggle.com/competitions' },
      ],
    },
    placements: {
      subtitle: 'ML Engineer / Data Scientist / GenAI',
      checklist: [
        'Review ML theory: bias-variance, regularization, precision/recall, XGBoost',
        'Practice Python coding + SQL window functions + A/B testing stats',
        'Be ready to explain every project metric, dataset failure & deployment choice',
        'Target AI startups on Wellfound, product GCCs & Applied Science drives',
      ],
      keyLinks: [
        { label: 'Wellfound AI Startups', url: 'https://wellfound.com/jobs' },
        { label: 'Hugging Face Jobs', url: 'https://huggingface.co/jobs' },
      ],
    },
    gate: {
      label: 'GATE Exam (DA / CS)',
      subtitle: 'M.Tech AI/DS (IISc / IIT) & Labs',
      checklist: [
        'Target GATE Data Science & AI (DA) and/or GATE CS paper in February',
        'Prioritize Probability, Linear Algebra, Calculus, ML, Python & Algorithms',
        'Solve previous DA/CS papers + NPTEL IIT AI/ML lecture sets',
        'Opens M.Tech AI at IISc Bangalore, IIT Madras, IIT Bombay & IIT Delhi',
      ],
      keyLinks: [
        { label: 'NPTEL AI/ML Lectures', url: 'https://nptel.ac.in/' },
        { label: 'GATE Official Portal', url: 'https://gate2025.iitr.ac.in/' },
      ],
    },
  },

  cyber_cloud: {
    year1: {
      checklist: [
        'Master Linux command line, bash scripting & Python automation basics',
        'Learn how the internet works: OSI model, TCP/IP, DNS, HTTP & TLS',
        'Keep CGPA above 8.0 and finish OverTheWire Bandit wargame',
        'Set up VirtualBox/VMware with Ubuntu + Kali Linux lab safely',
        'Join your college Cybersecurity, GDG, or Cloud club',
      ],
      keyLinks: [
        { label: 'OverTheWire Bandit', url: 'https://overthewire.org/wargames/bandit/' },
        { label: 'TryHackMe Pre-Security', url: 'https://tryhackme.com/path/outline/presecurity' },
      ],
      tip: 'Only practice hacking inside legal labs (TryHackMe, PortSwigger, HTB, Juice Shop) — never target real systems without permission.',
    },
    year2: {
      subtitle: 'Web Sec, SOC Labs & Cloud Basics',
      checklist: [
        'Complete TryHackMe Pre-Security + SOC Level 1 learning paths',
        'Master OWASP Top 10 using PortSwigger Web Security Academy free labs',
        'Learn AWS/Azure core services (IAM, VPC, EC2, S3, CloudTrail)',
        'Use Wireshark & Burp Suite on local labs and document write-ups on GitHub',
        'Start playing beginner CTFs on picoCTF & CTFtime',
      ],
      keyLinks: [
        { label: 'PortSwigger Web Academy', url: 'https://portswigger.net/web-security' },
        { label: 'AWS Skill Builder', url: 'https://skillbuilder.aws/' },
      ],
      tip: 'Public CTF write-ups and a TryHackMe Top 5% badge stand out more than generic coding certificates.',
    },
    year3: {
      subtitle: 'Cloud Sec, Certs & Internships',
      checklist: [
        'Earn 1 beginner industry cert (AWS Cloud Practitioner / SC-900 / eJPT)',
        'Build Docker + GitHub Actions DevSecOps lab with Trivy & SAST scanning',
        'Practice SIEM log hunting (Splunk/ELK) & MITRE ATT&CK triage',
        'Apply early to SOC, AppSec, VAPT & Cloud Intern roles (Aug–Feb)',
        'Choose your fork: Cyber/Cloud Jobs, GATE (CS), or MS Cybersecurity',
      ],
      keyLinks: [
        { label: 'Hack The Box Labs', url: 'https://www.hackthebox.com/' },
        { label: 'Microsoft Learn Security', url: 'https://learn.microsoft.com/en-us/training/' },
      ],
    },
    placements: {
      subtitle: 'SOC / Cloud Sec / AppSec / DevSecOps',
      checklist: [
        'Prepare scenario answers: "How would you investigate a phishing alert or SQLi?"',
        'Master networking fundamentals (ports, TLS handshake, HTTP headers, firewalls)',
        'Highlight real GitHub security labs, CTF rankings & responsible disclosures',
        'Target Palo Alto, CrowdStrike, Cisco, Deloitte, EY, AWS & product SecOps',
      ],
      keyLinks: [
        { label: 'HackerOne Bug Bounty', url: 'https://www.hackerone.com/hackers' },
        { label: 'LinkedIn Cyber Internships', url: 'https://www.linkedin.com/jobs/search/?keywords=cybersecurity%20intern' },
      ],
      tip: 'In cyber interviews, explaining HOW you detected, contained, and fixed an attack beats memorizing tool names.',
    },
    gate: {
      label: 'GATE Exam (CS)',
      subtitle: 'M.Tech InfoSec (IITs / IISc) & DRDO',
      checklist: [
        'Prepare GATE CS with focus on Computer Networks, OS, DBMS & Algorithms',
        'Specialize in Information Security / Cyber Defense at IITs, IISc, or IIIT-H',
        'Eligible for cyber/defense R&D roles at DRDO, CERT-In, CDAC & PSUs',
        'Combine Engineering Math & Aptitude (28 marks) with 20+ years PYQs',
      ],
      keyLinks: [
        { label: 'NPTEL Cyber Security', url: 'https://nptel.ac.in/' },
        { label: 'GATE Official Portal', url: 'https://gate2025.iitr.ac.in/' },
      ],
    },
    abroad: {
      subtitle: 'MS Cybersecurity / Cloud (US / EU / UK)',
      checklist: [
        'Build documented GitHub security projects, CTF podiums & 1 cert (Sec+/AWS)',
        'Strong MS hubs: Carnegie Mellon, Georgia Tech, Purdue, TU Munich, ETH',
        'Prepare IELTS (7.0+) / TOEFL (100+) and SOP focused on security research',
        'Keep CGPA 8.0+ and secure 3 LORs from Networking/Security professors',
      ],
    },
    year4: {
      subtitle: 'SecOps / Cloud Offers & Capstone',
      checklist: [
        'Convert SOC/Cloud/AppSec internship to PPO or apply to Big-4 / product drives',
        'Ship a capstone (e.g., AI SOC alert triager, automated CSP/SAST scanner, honeypot)',
        'Consider Security+ / AWS Solutions Architect Associate before graduation',
        'Keep practicing labs weekly on Hack The Box & Blue Team Labs Online',
      ],
      keyLinks: [
        { label: 'Blue Team Labs Online', url: 'https://blueteamlabs.online/' },
        { label: 'Unstop Cyber Drives', url: 'https://unstop.com/internships' },
      ],
    },
  },

  ece: {
    year1: {
      checklist: [
        'Master C programming, pointers, bitwise ops & basic Python scripting',
        'Understand KVL/KCL, diodes, op-amps & Boolean algebra cleanly (8.0+ CGPA)',
        'Get hands-on with breadboard, multimeter & Tinkercad / Wokwi simulator',
        'Build 2 starter circuits (LED matrix, ultrasonic sensor or timer circuit)',
        'Join IEEE student branch or Robotics/Electronics club',
      ],
      keyLinks: [
        { label: 'All About Circuits', url: 'https://www.allaboutcircuits.com/textbook/' },
        { label: 'Wokwi Simulator', url: 'https://wokwi.com/' },
      ],
    },
    year2: {
      subtitle: 'Digital Design, Verilog & Embedded C',
      checklist: [
        'Master Digital Electronics (K-Maps, FSMs, counters) & start HDLBits Verilog',
        'Learn STM32/ESP32 microcontroller programming (GPIO, PWM, I2C, SPI, UART)',
        'Practice Analog Electronics, Signals & Systems and LTspice simulation',
        'Build 1 complete KiCad PCB schematic & 1 sensor/firmware GitHub project',
        'Explore e-Yantra (IIT Bombay) or IEEE hardware competitions',
      ],
      keyLinks: [
        { label: 'HDLBits Verilog Practice', url: 'https://hdlbits.01xz.net/wiki/Main_Page' },
        { label: 'Neso Academy Digital', url: 'https://www.youtube.com/@nesoacademy' },
      ],
    },
    year3: {
      subtitle: 'VLSI / Firmware Interns & Fork Choice',
      checklist: [
        'Finish 150+ HDLBits problems + build a 32-bit ALU / UART RTL project',
        'Learn SystemVerilog basics, Static Timing Analysis & FreeRTOS tasks',
        'Design & fabricate a 2/4-layer PCB in KiCad with real test documentation',
        'Apply to Qualcomm, Intel, TI, AMD, Micron, Bosch & STMicroelectronics',
        'Choose your fork: Core Semiconductor Jobs, GATE (EC), or MS VLSI/ECE',
      ],
      keyLinks: [
        { label: 'ChipVerify SystemVerilog', url: 'https://www.chipverify.com/' },
        { label: 'e-Yantra IIT Bombay', url: 'https://www.e-yantra.org/' },
      ],
    },
    placements: {
      subtitle: 'VLSI / Embedded / Hardware / Telecom',
      checklist: [
        'Prepare Digital Logic, Verilog blocking/non-blocking, setup/hold & C pointers',
        'Explain protocols (I2C/SPI/UART/CAN), interrupts, op-amps & PCB noise',
        'Prepare 2 crisp core hardware/RTL projects with waveforms & testbench proof',
        'Target Qualcomm, TI, Intel, NXP, AMD, Bosch, Samsung R&D & Cisco',
      ],
      keyLinks: [
        { label: 'Qualcomm Careers', url: 'https://careers.qualcomm.com/' },
        { label: 'Texas Instruments Jobs', url: 'https://careers.ti.com/' },
      ],
    },
    gate: {
      label: 'GATE Exam (EC)',
      subtitle: 'M.Tech VLSI (IIT/IISc) & PSUs',
      checklist: [
        'Target GATE EC: Networks, Signals, Digital, Analog, EDC, EMFT & Comm',
        'Solve 25+ years of GATE EC PYQs + NPTEL IIT Madras/Bombay lectures',
        'M.Tech VLSI / Embedded at IITs & IISc routinely hits ₹20–40+ LPA placements',
        'PSUs hiring via GATE EC: BEL, ISRO, DRDO, BSNL, AAI, NTPC, BARC',
      ],
    },
    year4: {
      subtitle: 'Core Offers, Tapeout/Capstone & Launch',
      checklist: [
        'Complete a showcase Major Project (RISC-V RTL, custom PCB, FPGA DSP, or IoT)',
        'Convert summer core internship or apply to semiconductor & EV firmware drives',
        'Finalize GATE EC mock tests (Feb) or MS VLSI applications (US/Germany/TW)',
      ],
      keyLinks: [
        { label: 'EDA Playground', url: 'https://www.edaplayground.com/' },
        { label: 'AICTE Core Internships', url: 'https://internship.aicte-india.org/' },
      ],
    },
  },

  eee: {
    year1: {
      checklist: [
        'Master Circuit Theory (KVL/KCL, AC phasors, 3-phase) & Engineering Math',
        'Learn C / Python basics + MATLAB Onramp free official certification',
        'Keep CGPA 8.0+ — PSUs & core companies strictly filter by CGPA',
        'Join IEEE Power & Energy Society (PES) or EV/Robotics club',
      ],
      keyLinks: [
        { label: 'MATLAB Academy Free', url: 'https://matlabacademy.mathworks.com/' },
        { label: 'Engineering Mindset', url: 'https://www.youtube.com/@EngineeringMindset' },
      ],
    },
    year2: {
      subtitle: 'Machines, Power Electronics & Simulink',
      checklist: [
        'Master Transformers, Induction/Sync Motors & DC-DC Converters',
        'Build working Simulink models (Buck/Boost, solar MPPT, BLDC motor drive)',
        'Learn Control Systems (PID, Bode, Root Locus) visually via Brian Douglas',
        'Apply for summer industrial training at state substations / DISCOMs / OEMs',
      ],
      keyLinks: [
        { label: 'NPTEL Electrical', url: 'https://nptel.ac.in/' },
        { label: 'Control Tutorials (UMich)', url: 'https://ctms.engin.umich.edu/' },
      ],
    },
    year3: {
      subtitle: 'EV Drives, PLC & Core Internships',
      checklist: [
        'Master Power Systems (load flow, faults, protection relays) & smart grids',
        'Get hands-on with PLC Ladder Logic, SCADA, or BMS battery modeling',
        'Build 1 EV/renewable hardware or Simulink capstone with measured efficiency',
        'Apply to Siemens, ABB, Schneider Electric, Ather, GE & PSU apprenticeships',
        'Choose fork: Core/EV Jobs, GATE (EE) for PSUs, or MS Power/EV Abroad',
      ],
      keyLinks: [
        { label: 'NATS PSU Apprenticeship', url: 'https://nats.education.gov.in/' },
        { label: 'AICTE Internships', url: 'https://internship.aicte-india.org/' },
      ],
    },
    placements: {
      subtitle: 'Power / EV / Automation / Core GET',
      checklist: [
        'Master transformer/motor tests, star-delta, power factor, protection & PID',
        'Prepare Simulink/EV/PLC project walkthrough with real calculations',
        'Target Siemens, Schneider, ABB, GE Vernova, Ather, Ola Electric & L&T',
      ],
      keyLinks: [
        { label: 'Siemens Careers', url: 'https://jobs.siemens.com/' },
        { label: 'Schneider Careers', url: 'https://www.se.com/ww/en/about-us/careers/' },
      ],
    },
    gate: {
      label: 'GATE Exam (EE)',
      subtitle: '₹12–18 LPA PSU Jobs & IIT M.Tech',
      checklist: [
        'GATE EE is the #1 PSU gateway: NTPC, PowerGrid, BHEL, ONGC, IOCL, NHPC, GAIL',
        'Prioritize Machines, Power Systems, Power Electronics, Networks & Control',
        'Solve 25+ years GATE EE PYQs and focus heavily on Engineering Math/Aptitude',
        'Also write SSC JE, RRB JE, BARC, ISRO & State GENCO/TRANSCO exams',
      ],
    },
    year4: {
      subtitle: 'GET / PSU Offers & Capstone',
      checklist: [
        'Complete a high-impact EV, smart-grid, solar inverter, or PLC capstone',
        'Sit for core GET campus drives + apply via NATS & LinkedIn off-campus',
        'Write GATE EE (Feb) + PSU technical interviews cleanly',
      ],
      keyLinks: [
        { label: 'PowerGrid / PSU Portals', url: 'https://nats.education.gov.in/' },
        { label: 'Unstop Core Drives', url: 'https://unstop.com/' },
      ],
    },
  },

  mechanical: {
    year1: {
      checklist: [
        'Master Engineering Graphics, projections, Engineering Mechanics & Math',
        'Start learning Fusion 360 or FreeCAD (free student access) 30 min/day',
        'Keep CGPA 8.0+ and get comfortable in workshop/manufacturing labs',
        'Join your college BAJA SAE, Formula Bharat, or Robotics team',
      ],
      keyLinks: [
        { label: 'Autodesk Free Student CAD', url: 'https://www.autodesk.com/education/home' },
        { label: 'Product Design Online', url: 'https://www.youtube.com/@ProductDesignOnline' },
      ],
    },
    year2: {
      subtitle: 'CAD Assemblies, SOM & Thermal',
      checklist: [
        'Master Strength of Materials, Kinematics/TOM, Fluid Mechanics & Thermo',
        'Model 3–5 parametric 3D assemblies & publish renders on GrabCAD',
        'Learn GD&T (ASME Y14.5), tolerances, fits & manufacturing processes',
        'Compete in BAJA SAE, Formula Bharat, ASME, or drone design builds',
      ],
      keyLinks: [
        { label: 'GrabCAD Portfolio', url: 'https://grabcad.com/library' },
        { label: 'GD&T Basics Guide', url: 'https://www.gdandtbasics.com/' },
      ],
    },
    year3: {
      subtitle: 'ANSYS FEA/CFD & Core Internships',
      checklist: [
        'Complete free ANSYS Innovation Courses (Structural FEA & Fluent CFD)',
        'Master Machine Design, Heat Transfer, IC/EV Powertrains & Lean/Six Sigma',
        'Build 1 complete CAD + FEA/CFD validated project (chassis, heat sink, gearbox)',
        'Apply to Tata Motors, Bosch, Mahindra, L&T, Ashok Leyland & ISRO/DRDO interns',
        'Choose fork: Core Design/EV Jobs, GATE (ME), or MS Mechanical/Automotive',
      ],
      keyLinks: [
        { label: 'ANSYS Free Courses', url: 'https://courses.ansys.com/' },
        { label: 'SimScale Cloud FEA/CFD', url: 'https://www.simscale.com/' },
      ],
    },
    placements: {
      subtitle: 'CAD/FEA Design / EV / Mfg / Supply Chain',
      checklist: [
        'Prepare SOM (SFD/BMD, Mohr’s circle), Thermo cycles, Pump/Heat transfer & GD&T',
        'Carry a 2-page PDF CAD/FEA portfolio showing stress plots & FOS improvements',
        'Target Tata Motors, Mahindra, Bosch, Caterpillar, John Deere, L&T & Airbus',
      ],
      keyLinks: [
        { label: 'Bosch India Careers', url: 'https://www.bosch.in/careers/' },
        { label: 'NATS Core Portal', url: 'https://nats.education.gov.in/' },
      ],
    },
    gate: {
      label: 'GATE Exam (ME)',
      subtitle: 'PSUs (ONGC/IOCL/NTPC/ISRO) & IITs',
      checklist: [
        'Top PSUs hiring via GATE ME: ONGC, IOCL, NTPC, BHEL, BPCL, HPCL, GAIL',
        'Also open: BARC, DRDO, ISRO & M.Tech Thermal/Design/Robotics at IITs',
        'Prioritize SOM, TOM, Thermo, Fluid/HT, Production & Engg Math (28 marks!)',
      ],
    },
    year4: {
      subtitle: 'Core Offers, Capstone & Launch',
      checklist: [
        'Finish a validated CAD + FEA/CFD or EV/robotics fabricated Major Project',
        'Convert core internship or apply to GET drives across automotive & aerospace',
        'Finalize GATE ME (Feb) or MS Automotive/Robotics apps (Germany/US)',
      ],
      keyLinks: [
        { label: 'GrabCAD Showcase', url: 'https://grabcad.com/library' },
        { label: 'DAAD Germany MS', url: 'https://www.daad.de/en/' },
      ],
    },
  },

  civil: {
    year1: {
      checklist: [
        'Master Engineering Mechanics, Surveying basics & Engineering Drawing',
        'Install free Autodesk Student AutoCAD and draft clean 2D floor plans',
        'Keep CGPA 8.0+ and learn basic Excel formulas for estimation sheets',
        'Join your college ASCE / ICI (Indian Concrete Institute) chapter',
      ],
      keyLinks: [
        { label: 'Autodesk Free Student Access', url: 'https://www.autodesk.com/education/home' },
        { label: 'SourceCAD Tutorials', url: 'https://www.youtube.com/@SourceCAD' },
      ],
    },
    year2: {
      subtitle: 'AutoCAD, Soil, SOM & Concrete',
      checklist: [
        'Master Structural Mechanics (SFD/BMD), Concrete Tech (IS 456) & Soil Mechanics',
        'Start learning Revit BIM 3D modeling & Total Station surveying labs',
        'Draft real working drawings + practice Bar Bending Schedules (BBS)',
        'Do a short summer site visit / internship with a builder or PWD/NHAI',
      ],
      keyLinks: [
        { label: 'Balkan Architect (Revit)', url: 'https://www.youtube.com/@BalkanArchitect' },
        { label: 'Civil Guruji Site Skills', url: 'https://www.youtube.com/@CivilGuruji' },
      ],
    },
    year3: {
      subtitle: 'ETABS/STAAD, BIM & Site Internships',
      checklist: [
        'Master RCC & Steel Design (IS 456 / IS 800) + Foundation Engineering',
        'Build 1 structural model in STAAD.Pro or ETABS with load checks',
        'Learn BOQ estimation, MS Project / Primavera P6 scheduling & QGIS',
        'Apply early to L&T, Tata Projects, AECOM, Afcons, Jacobs & Shapoorji',
        'Choose fork: Structural/BIM/Site Jobs, GATE (CE)/ESE, or MS Civil Abroad',
      ],
      keyLinks: [
        { label: 'Bentley STAAD Student', url: 'https://education.bentley.com/' },
        { label: 'AICTE Civil Internships', url: 'https://internship.aicte-india.org/' },
      ],
    },
    placements: {
      subtitle: 'Structural / BIM / Site / Quantity Survey',
      checklist: [
        'Prepare IS 456 RCC basics, slump/cube tests, BBS, soil bearing & surveying',
        'Build a clean PDF portfolio of AutoCAD sheets + Revit BIM + STAAD models',
        'Target L&T Construction, AECOM, WSP, Tata Projects, DLF & Afcons',
      ],
      keyLinks: [
        { label: 'L&T Careers', url: 'https://www.larsentoubro.com/corporate/careers/' },
        { label: 'NATS PSU Portal', url: 'https://nats.education.gov.in/' },
      ],
    },
    gate: {
      label: 'GATE Exam (CE) & ESE',
      subtitle: 'PSUs (NHAI/NBCC/NTPC/AAI) & IITs',
      checklist: [
        'Top recruiters via GATE CE: NHAI, NBCC, NTPC, IOCL, ONGC, AAI, IRCON, RITES',
        'Prioritize Geotech, Environment, Transportation, RCC, SOM & Surveying',
        'Pair with SSC JE, State AE/AEE & UPSC Engineering Services (ESE)',
      ],
    },
    year4: {
      subtitle: 'Site / BIM / PSU Offers & Capstone',
      checklist: [
        'Complete a real structural/BIM/sustainable-concrete/traffic Major Project',
        'Apply to both private EPC giants & Govt/PSU recruitment notifications',
        'Finalize GATE CE (Feb) or MS Construction Mgmt / Structural Abroad',
      ],
      keyLinks: [
        { label: 'QGIS Free GIS', url: 'https://qgis.org/' },
        { label: 'Unstop Civil Contests', url: 'https://unstop.com/' },
      ],
    },
  },
};

export function getDomainJourneyNodes(domain?: string | null): Record<JourneyNodeKey, JourneyNodeInfo> {
  const key = normalizeBTechDomain(domain);
  const overrides = JOURNEY_OVERRIDES[key] || {};
  const result = {} as Record<JourneyNodeKey, JourneyNodeInfo>;
  (Object.keys(BTECH_JOURNEY_NODES) as JourneyNodeKey[]).forEach((nodeKey) => {
    result[nodeKey] = {
      ...BTECH_JOURNEY_NODES[nodeKey],
      ...(overrides[nodeKey] || {}),
    };
  });
  return result;
}

/* ============================================================================
 * 3. DOMAIN-SPECIFIC INTERNSHIP PORTALS, APPLY STEPS & FEATURED OPPORTUNITIES
 * ============================================================================ */

export const DOMAIN_INTERNSHIP_CONFIG: Record<BTechDomainKey, DomainInternshipConfig> = {
  cse: {
    portals: REAL_INTERNSHIP_PORTALS,
    applySteps: [
      { step: '01', title: '1-Page ATS Resume Ready', desc: 'Include 2–3 deployed projects with metrics, GitHub links & core skills.' },
      { step: '02', title: 'Apply Early (First 48 hrs)', desc: 'Use LinkedIn "Past 24 Hours" filter — early applicants get reviewed first.' },
      { step: '03', title: 'Message Alumni for Referrals', desc: 'Send a short polite LinkedIn note with the exact Job ID + resume link.' },
      { step: '04', title: 'Practice OAs & Core CS', desc: 'Give timed coding tests weekly on LeetCode / CodeChef & review SQL/OS.' },
      { step: '05', title: 'Keep Pipeline Active', desc: 'Apply to 5–10 matched SDE roles weekly across startups, product & MNCs.' },
    ],
    featuredOpportunities: [
      { id: 'cse-1', title: 'Software Engineering Intern (Summer)', organization: 'Google', category: 'Internship', location: 'Bangalore / Hyderabad', compensation: '₹1,00,000+/mo', deadline: 'Aug – Nov (Annual)', description: 'Flagship SWE internship testing DSA, problem-solving, code quality and CS fundamentals.', url: 'https://careers.google.com/students/' },
      { id: 'cse-2', title: 'Microsoft Explore / SWE Internship', organization: 'Microsoft', category: 'Internship', location: 'Hyderabad / Bangalore / Noida', compensation: '₹1,00,000+/mo', deadline: 'Rolling', description: 'High-conversion 2nd & 3rd year internship pathway into full-time SDE roles.', url: 'https://careers.microsoft.com/students/' },
    ],
  },

  ai_ml: {
    portals: [
      { name: 'LinkedIn AI / ML Interns', desc: 'Filter "ML Intern" or "Data Science Intern" + Past 24 Hours.', url: 'https://www.linkedin.com/jobs/search/?keywords=machine%20learning%20intern', badge: 'Referrals' },
      { name: 'Wellfound AI Startups', desc: 'Apply straight to GenAI & LLM startup founders hiring interns.', url: 'https://wellfound.com/role/r/machine-learning-engineer', badge: 'GenAI' },
      { name: 'Hugging Face Jobs', desc: 'Global ML, LLM, NLP & open-source AI internships.', url: 'https://huggingface.co/jobs', badge: 'AI Native' },
      { name: 'NVIDIA University Recruiting', desc: 'Deep learning, CUDA, computer vision & AI research interns.', url: 'https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/', badge: 'Top Lab' },
      { name: 'Internshala Data / ML', desc: 'Paid India-focused Python, Analytics & ML internships.', url: 'https://internshala.com/internships/machine-learning-internship/', badge: 'Beginner' },
      { name: 'Kaggle Competitions', desc: 'Win medals & recruiter visibility via real leaderboard proofs.', url: 'https://www.kaggle.com/competitions', badge: 'Portfolio' },
      { name: 'Amazon Applied Science', desc: 'ML, NLP & Science summer internships across India.', url: 'https://www.amazon.jobs/en/teams/internships-for-students', badge: 'FAANG' },
      { name: 'Unstop AI Challenges', desc: 'Hiring hackathons like Amazon ML Challenge with PPIs.', url: 'https://unstop.com/internships', badge: 'PPIs' },
    ],
    applySteps: [
      { step: '01', title: 'Ship 2 Deployed AI Apps', desc: 'Put working demos on Hugging Face Spaces / GitHub with F1 & latency metrics.' },
      { step: '02', title: 'Show Kaggle / Notebook Proof', desc: 'Link clean EDA, modeling & ablation notebooks recruiters can open instantly.' },
      { step: '03', title: 'Master Python + SQL + ML Theory', desc: 'Revise bias-variance, XGBoost, Transformers, RAG & evaluation metrics.' },
      { step: '04', title: 'Cold-DM AI Founders & Labs', desc: 'Send a 3-line pitch with your live RAG/CV demo link to startup CTOs.' },
      { step: '05', title: 'Track AI Hiring Contests', desc: 'Enter Amazon ML Challenge, Kaggle Featured & NeurIPS student tracks.' },
    ],
    featuredOpportunities: [
      { id: 'ai-1', title: 'AI / ML Research & Applied Science Intern', organization: 'NVIDIA / Amazon / Adobe', category: 'Internship', location: 'Bangalore / Pune / Remote', compensation: '₹75k – ₹1.2L/mo', deadline: 'Rolling', description: 'Work on GPU inference, computer vision, LLMs and large-scale ML pipelines.', url: 'https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/' },
      { id: 'ai-2', title: 'Data Science & GenAI Intern', organization: 'Microsoft / Google Research', category: 'Internship', location: 'Hyderabad / Bangalore', compensation: '₹80k – ₹1.1L/mo', deadline: 'Aug – Dec', description: 'Applied NLP, embeddings, recommendation models & evaluation datasets.', url: 'https://www.google.com/about/careers/applications/students/' },
    ],
  },

  cyber_cloud: {
    portals: [
      { name: 'LinkedIn Cyber Interns', desc: 'Search "SOC Intern", "Cloud Security" or "VAPT Intern" + Past 24h.', url: 'https://www.linkedin.com/jobs/search/?keywords=cybersecurity%20intern', badge: 'Best Filter' },
      { name: 'HackerOne Bug Bounty', desc: 'Earn real bounties & build verified hall-of-fame security proof.', url: 'https://www.hackerone.com/hackers', badge: 'Bug Bounty' },
      { name: 'Bugcrowd University', desc: 'Free guides + live legal targets to build your pentesting profile.', url: 'https://www.bugcrowd.com/hackers/bugcrowd-university/', badge: 'Pentest' },
      { name: 'Internshala Cyber / Cloud', desc: 'Entry-level Indian paid VAPT, SOC & AWS/DevOps internships.', url: 'https://internshala.com/internships/cyber-security-internship/', badge: 'India Paid' },
      { name: 'AWS / Amazon Security', desc: 'Cloud Support, Security Engineer & Infra intern tracks.', url: 'https://www.amazon.jobs/en/teams/internships-for-students', badge: 'Cloud Giant' },
      { name: 'Palo Alto & CrowdStrike', desc: 'Threat research, SOC & AppSec university programs.', url: 'https://jobs.paloaltonetworks.com/en/early-in-career', badge: 'Top Cyber' },
      { name: 'Cisco Networking Academy', desc: 'Security internships, NetAcad badges & global talent hub.', url: 'https://www.netacad.com/', badge: 'Free Badges' },
      { name: 'AICTE Cyber Internships', desc: 'Govt. & CERT-In aligned cybersecurity internships across India.', url: 'https://internship.aicte-india.org/', badge: 'Govt Verified' },
    ],
    applySteps: [
      { step: '01', title: 'Build Public Lab Proof', desc: 'Link your TryHackMe rank, PortSwigger progress & GitHub CTF write-ups.' },
      { step: '02', title: 'Add 1 Foundational Cert', desc: 'AWS Cloud Practitioner, Microsoft SC-900, or Google Cybersecurity helps bypass HR filters.' },
      { step: '03', title: 'Prepare Scenario Defense Qs', desc: 'Practice explaining SQLi/XSS fixes, TLS handshake, IAM least privilege & phishing triage.' },
      { step: '04', title: 'Apply to SOC & Cloud Roles', desc: 'Target Palo Alto, CrowdStrike, Cisco, Big-4 (Deloitte/EY/KPMG) & MSSPs.' },
      { step: '05', title: 'Stay Active in Legal CTFs', desc: 'Ranked CTFtime teams & clean Bugcrowd reports often lead straight to interviews.' },
    ],
    featuredOpportunities: [
      { id: 'cyb-1', title: 'Cybersecurity & SOC Analyst Intern', organization: 'Palo Alto / CrowdStrike / Cisco', category: 'Internship', location: 'Bangalore / Pune / Remote', compensation: '₹50k – ₹90k/mo', deadline: 'Rolling', description: 'Threat detection, SIEM monitoring, incident triage, cloud IAM hardening & VAPT.', url: 'https://jobs.paloaltonetworks.com/en/early-in-career' },
      { id: 'cyb-2', title: 'Cloud Security & DevSecOps Intern', organization: 'AWS / Microsoft / Deloitte', category: 'Internship', location: 'Hyderabad / Bangalore / Gurgaon', compensation: '₹45k – ₹85k/mo', deadline: 'Aug – Jan', description: 'Secure AWS/Azure infrastructure, automate Trivy/SAST checks & IAM policies.', url: 'https://www.amazon.jobs/en/teams/internships-for-students' },
    ],
  },

  ece: {
    portals: [
      { name: 'Qualcomm University', desc: 'VLSI, RTL, SoC, RF & embedded firmware internships (Hyd/Blr).', url: 'https://careers.qualcomm.com/careers?query=intern', badge: 'Semiconductor' },
      { name: 'Intel Early Career', desc: 'Silicon design, verification, BIOS & validation internships.', url: 'https://jobs.intel.com/en/students', badge: 'Chip Giant' },
      { name: 'Texas Instruments Careers', desc: 'Analog IC, embedded systems & signal processing roles.', url: 'https://careers.ti.com/students/', badge: 'Analog/VLSI' },
      { name: 'AICTE National Internships', desc: 'Verified Govt. / DRDO / core ECE & IoT internships.', url: 'https://internship.aicte-india.org/', badge: 'Govt Core' },
      { name: 'NATS PSU Portal', desc: 'ISRO, BEL, HAL, BSNL & PSU paid graduate apprenticeships.', url: 'https://nats.education.gov.in/', badge: 'PSUs' },
      { name: 'LinkedIn VLSI / Embedded', desc: 'Filter "VLSI Intern", "Embedded Intern" or "FPGA" + Past 24h.', url: 'https://www.linkedin.com/jobs/search/?keywords=VLSI%20embedded%20intern', badge: 'Referrals' },
      { name: 'Internshala Electronics', desc: 'Paid PCB, IoT, Arduino/STM32 & robotics startup roles.', url: 'https://internshala.com/internships/electronics-internship/', badge: 'Beginner' },
      { name: 'Micron / AMD Careers', desc: 'Memory, GPU architecture & hardware verification interns.', url: 'https://careers.amd.com/students', badge: 'Top OEM' },
    ],
    applySteps: [
      { step: '01', title: 'Showcase Hardware / RTL Proof', desc: 'Attach waveforms, Verilog GitHub repo, or KiCad PCB photos in a 1-page resume.' },
      { step: '02', title: 'Master Digital & C Pointers', desc: 'Revise FSMs, setup/hold timing, blocking vs non-blocking & volatile/bitwise C.' },
      { step: '03', title: 'Complete HDLBits / STM32 Labs', desc: 'Show 150+ Verilog problems solved or working I2C/SPI/UART driver demos.' },
      { step: '04', title: 'Apply Early (Aug – Dec)', desc: 'Semiconductor firms hire summer interns 6–8 months ahead of joining.' },
      { step: '05', title: 'Reach Out to Alumni on LinkedIn', desc: 'Message VLSI/Embedded alumni with exact requisition IDs for referrals.' },
    ],
    featuredOpportunities: [
      { id: 'ece-1', title: 'VLSI RTL / Verification Intern', organization: 'Qualcomm / Intel / AMD', category: 'Internship', location: 'Hyderabad / Bangalore', compensation: '₹45k – ₹85k/mo', deadline: 'Aug – Jan', description: 'Digital IC design, SystemVerilog/UVM verification, timing closure & SoC debug.', url: 'https://careers.qualcomm.com/' },
      { id: 'ece-2', title: 'Embedded Firmware & IoT Intern', organization: 'Texas Instruments / Bosch / NXP', category: 'Internship', location: 'Bangalore / Pune / Noida', compensation: '₹35k – ₹70k/mo', deadline: 'Rolling', description: 'ARM Cortex-M firmware, RTOS, automotive CAN & sensor PCB bring-up.', url: 'https://careers.ti.com/students/' },
    ],
  },

  eee: {
    portals: [
      { name: 'NATS PSU Apprenticeships', desc: 'Official portal for NTPC, PowerGrid, BHEL, IOCL & NHPC.', url: 'https://nats.education.gov.in/', badge: 'PSUs' },
      { name: 'Siemens Energy / India', desc: 'Power automation, substations, grids & GET programs.', url: 'https://jobs.siemens.com/', badge: 'Global OEM' },
      { name: 'Schneider Electric Careers', desc: 'Smart grid, energy management & PLC internships.', url: 'https://www.se.com/ww/en/about-us/careers/', badge: 'Automation' },
      { name: 'ABB India Careers', desc: 'Drives, robotics, switchgear & graduate engineer roles.', url: 'https://careers.abb/', badge: 'Core Power' },
      { name: 'Ather / EV Startup Jobs', desc: 'BMS, motor control, charging & EV powertrain roles.', url: 'https://www.linkedin.com/jobs/search/?keywords=electrical%20EV%20intern', badge: 'EV Boom' },
      { name: 'AICTE National Internships', desc: 'State utilities, solar plants & Govt electrical training.', url: 'https://internship.aicte-india.org/', badge: 'Govt Core' },
      { name: 'Internshala Electrical', desc: 'Paid PLC, solar PV, PCB & electrical CAD internships.', url: 'https://internshala.com/internships/electrical-internship/', badge: 'Beginner' },
    ],
    applySteps: [
      { step: '01', title: 'Add Simulink / PLC Projects', desc: 'Include MATLAB Simulink certs, EV/solar inverter models, or ladder logic demos.' },
      { step: '02', title: 'Lock Core EEE Fundamentals', desc: 'Transformers, induction motors, power factor, protection relays & Buck/Boost.' },
      { step: '03', title: 'Register on NATS Early', desc: 'Many PSU & major manufacturing apprenticeships hire exclusively via NATS.' },
      { step: '04', title: 'Track Renewable & EV Hiring', desc: 'Follow Ather, Tata Power, ReNew, Adani Green & Schneider LinkedIn pages.' },
      { step: '05', title: 'Pair With GATE EE Prep', desc: 'A strong GATE EE score unlocks both ₹12–18 LPA PSUs and top IIT M.Tech.' },
    ],
    featuredOpportunities: [
      { id: 'eee-1', title: 'GET — Power Automation & Smart Grid', organization: 'Siemens / Schneider / ABB', category: 'Full-Time / GET', location: 'Pune / Bangalore / Chennai', compensation: '₹6 – ₹12 LPA', deadline: 'Campus & Off-Campus', description: 'Substations, SCADA, switchgear protection & industrial electrification.', url: 'https://jobs.siemens.com/' },
      { id: 'eee-2', title: 'EV Powertrain & BMS Intern', organization: 'Ather / Tata Motors / Bosch', category: 'Internship', location: 'Bangalore / Pune', compensation: '₹25k – ₹50k/mo', deadline: 'Rolling', description: 'BLDC/PMSM motor control, battery management & DC-DC charger testing.', url: 'https://www.bosch.in/careers/' },
    ],
  },

  mechanical: {
    portals: [
      { name: 'NATS PSU Apprenticeships', desc: 'BHEL, HAL, IOCL, NTPC, DRDO & Indian Railways core training.', url: 'https://nats.education.gov.in/', badge: 'PSUs' },
      { name: 'Tata Motors Careers', desc: 'EV chassis, CAD, manufacturing & GET programs.', url: 'https://www.tatamotors.com/careers/', badge: 'Auto OEM' },
      { name: 'Bosch India Careers', desc: 'Automotive R&D, thermal CFD, FEA & robotics internships.', url: 'https://www.bosch.in/careers/', badge: 'R&D Core' },
      { name: 'AICTE National Internships', desc: 'Verified Govt., factory & defense manufacturing internships.', url: 'https://internship.aicte-india.org/', badge: 'Govt Core' },
      { name: 'LinkedIn CAD / FEA Interns', desc: 'Search "Mechanical Intern", "SolidWorks" or "CFD Intern".', url: 'https://www.linkedin.com/jobs/search/?keywords=mechanical%20CAD%20intern', badge: 'Referrals' },
      { name: 'Internshala Mechanical', desc: 'Paid 3D design, robotics, HVAC & EV startup roles.', url: 'https://internshala.com/internships/mechanical-internship/', badge: 'Beginner' },
      { name: 'GrabCAD Community', desc: 'Publish 3D assemblies & engineering drawings recruiters love.', url: 'https://grabcad.com/library', badge: 'Portfolio' },
    ],
    applySteps: [
      { step: '01', title: 'Build a Visual CAD/FEA Portfolio', desc: 'Export a crisp 2-page PDF with Fusion/SolidWorks assemblies & ANSYS stress plots.' },
      { step: '02', title: 'Master GD&T & Core Subjects', desc: 'Review SFD/BMD, Mohr’s circle, thermodynamics cycles, pumps & manufacturing fits.' },
      { step: '03', title: 'Earn Free ANSYS / Autodesk Certs', desc: 'Attach verified tool badges straight on LinkedIn and your 1-page resume.' },
      { step: '04', title: 'Register on NATS + OEM Portals', desc: 'Check Tata, Mahindra, Bosch, Caterpillar & L&T career pages every Monday.' },
      { step: '05', title: 'Leverage Club Builds (BAJA / SAE)', desc: 'Real competition vehicle parts beat textbook mini-projects in core interviews.' },
    ],
    featuredOpportunities: [
      { id: 'me-1', title: 'R&D / EV Design & Simulation Intern', organization: 'Tata Motors / Bosch / Mahindra', category: 'Internship', location: 'Pune / Bangalore / Chennai', compensation: '₹25k – ₹50k/mo', deadline: 'Rolling', description: 'CAD assembly design, FEA stress checks, CFD thermal cooling & prototyping.', url: 'https://www.bosch.in/careers/' },
      { id: 'me-2', title: 'Graduate Engineer Trainee (Mechanical)', organization: 'L&T / Caterpillar / John Deere', category: 'Full-Time / GET', location: 'Pan-India', compensation: '₹6 – ₹11 LPA', deadline: 'Campus & Off-Campus', description: 'Heavy machinery design, plant reliability, production & quality engineering.', url: 'https://www.larsentoubro.com/corporate/careers/' },
    ],
  },

  civil: {
    portals: [
      { name: 'L&T Construction Careers', desc: 'India’s largest EPC firm — metros, highways, bridges & BIM.', url: 'https://www.larsentoubro.com/corporate/careers/', badge: 'Top EPC' },
      { name: 'NATS PSU Portal', desc: 'NHAI, NBCC, IRCON, RITES & metro rail apprenticeships.', url: 'https://nats.education.gov.in/', badge: 'Govt / PSU' },
      { name: 'AECOM / WSP Careers', desc: 'Global structural, transport & Revit BIM internships.', url: 'https://aecom.com/careers/', badge: 'Global BIM' },
      { name: 'AICTE Civil Internships', desc: 'Smart city, PWD, water supply & highway site internships.', url: 'https://internship.aicte-india.org/', badge: 'Govt Core' },
      { name: 'LinkedIn BIM / Structural', desc: 'Filter "BIM Intern", "AutoCAD Civil" or "Site Engineer Intern".', url: 'https://www.linkedin.com/jobs/search/?keywords=civil%20engineering%20intern', badge: 'Referrals' },
      { name: 'Internshala Civil Engg', desc: 'Paid AutoCAD, Revit, estimation & site execution internships.', url: 'https://internshala.com/internships/civil-internship/', badge: 'Beginner' },
      { name: 'Tata Projects Careers', desc: 'Industrial, urban infra, power & metro execution drives.', url: 'https://www.tataprojects.com/careers/', badge: 'Major EPC' },
    ],
    applySteps: [
      { step: '01', title: 'Attach Drawing & BIM Portfolio', desc: 'Include 2–3 AutoCAD sheets, a Revit 3D model, and a sample BBS / BOQ table.' },
      { step: '02', title: 'Know Core IS Codes Cold', desc: 'IS 456 (RCC), slump/cube strength tests, bearing capacity & leveling basics.' },
      { step: '03', title: 'Do 1 Real Site Visit Internship', desc: 'Hands-on shuttering, rebar checking & billing experience jumps you ahead.' },
      { step: '04', title: 'Target Both Site & BIM Tracks', desc: 'BIM/Structural consultancies (AECOM/WSP) offer high-growth AC-office roles too.' },
      { step: '05', title: 'Track GATE CE / SSC JE / State AE', desc: 'Keep Govt & PSU engineering exam calendars bookmarked alongside private drives.' },
    ],
    featuredOpportunities: [
      { id: 'ce-1', title: 'GET — Infrastructure & BIM Engineer', organization: 'L&T Construction / AECOM / Afcons', category: 'Full-Time / GET', location: 'Pan-India / Middle East', compensation: '₹5.5 – ₹10 LPA', deadline: 'Campus & Off-Campus', description: 'Metro rail, highways, bridges, high-rise RCC execution & Revit BIM coordination.', url: 'https://www.larsentoubro.com/corporate/careers/' },
      { id: 'ce-2', title: 'Structural / Quantity Survey Intern', organization: 'Tata Projects / WSP / Shapoorji', category: 'Internship', location: 'Mumbai / Hyd / Delhi / Blr', compensation: '₹15k – ₹35k/mo', deadline: 'Rolling', description: 'AutoCAD working drawings, BOQ estimation, STAAD.Pro checks & site supervision.', url: 'https://www.tataprojects.com/careers/' },
    ],
  },
};

/* ============================================================================
 * 4. DOMAIN-AWARE TRACKER PLATFORMS & ANNUAL FLAGSHIP HACKATHONS
 * ============================================================================ */

export function getTrackerPlatformsForDomain(domain?: string | null): DomainTrackerPlatform[] {
  const key = normalizeBTechDomain(domain);
  if (key === 'cyber_cloud') {
    return [
      { name: 'CTFtime', desc: 'Global live calendar of Cybersecurity CTF competitions every week', url: 'https://ctftime.org/event/list/upcoming' },
      { name: 'TryHackMe', desc: 'Seasonal Cyber Advent & themed hands-on security challenges', url: 'https://tryhackme.com/' },
      { name: 'Hack The Box', desc: 'Flagship Cyber Apocalypse & University CTF events', url: 'https://www.hackthebox.com/events' },
      { name: 'Unstop', desc: 'India cyber, cloud & corporate security hackathons', url: 'https://unstop.com/hackathons' },
      { name: 'Devpost', desc: 'Global Cloud, Security & AI sponsored builder challenges', url: 'https://devpost.com/hackathons' },
    ];
  }
  if (key === 'ai_ml') {
    return [
      { name: 'Kaggle', desc: 'Live ML, LLM & Computer Vision competitions with cash prizes', url: 'https://www.kaggle.com/competitions' },
      { name: 'DrivenData', desc: 'Real-world social impact & climate ML challenges', url: 'https://www.drivendata.org/competitions/' },
      { name: 'Unstop', desc: 'Amazon ML Challenge & India AI/DS corporate drives', url: 'https://unstop.com/hackathons' },
      { name: 'Devpost', desc: 'Global GenAI, Agent & GPU hackathons with credits', url: 'https://devpost.com/hackathons' },
      { name: 'Zindi', desc: 'Global applied AI & African/emerging-market data contests', url: 'https://zindi.africa/competitions' },
    ];
  }
  if (key === 'ece' || key === 'eee' || key === 'mechanical' || key === 'civil') {
    return [
      { name: 'Unstop Core', desc: 'India engineering design, EV, CAD & PSU innovation contests', url: 'https://unstop.com/competitions' },
      { name: 'SIH Portal', desc: 'National Hardware & Smart Infrastructure problem statements', url: 'https://www.sih.gov.in/' },
      { name: 'e-Yantra (IITB)', desc: 'Annual Robotics, Embedded, FPGA & IoT national competition', url: 'https://www.e-yantra.org/' },
      { name: 'GrabCAD Challenges', desc: 'Global CAD, EV & mechanical design contests with cash prizes', url: 'https://grabcad.com/challenges' },
      { name: 'IEEE Competitions', desc: 'Global student hardware, power, VLSI & civil design events', url: 'https://www.ieee.org/membership/students/competitions.html' },
    ];
  }
  return [
    { name: 'Unstop', desc: 'Track upcoming India college & corporate hackathons', url: 'https://unstop.com/hackathons' },
    { name: 'Devfolio', desc: 'Browse active & upcoming builder hackathons', url: 'https://devfolio.co/hackathons' },
    { name: 'MLH', desc: 'Monthly beginner-friendly global hackathons', url: 'https://mlh.io/events' },
    { name: 'Devpost', desc: 'Global AI/Cloud sponsored challenges', url: 'https://devpost.com/hackathons' },
    { name: 'HackerEarth', desc: 'Corporate hiring hackathons & code sprints', url: 'https://www.hackerearth.com/challenges/hackathon/' },
  ];
}

export const ALL_DOMAIN_HACKATHONS: DomainHackathon[] = [
  // Multi-Branch Flagship
  { id: 'sih', title: 'Smart India Hackathon (SIH)', organizer: 'Ministry of Education & AICTE', usualWindow: 'Every Year: Aug – Dec', mode: 'National', prize: '₹1,00,000+ per PS', teamSize: '6 Members', eligibility: 'All B.Tech Branches (Software & Hardware)', whyImportant: 'India’s biggest student innovation event — separate Software, Hardware, Cyber, EV & Infrastructure problem statements.', officialUrl: 'https://www.sih.gov.in/', domains: ['cse', 'ai_ml', 'cyber_cloud', 'ece', 'eee', 'mechanical', 'civil'], mustWatch: true },

  // Cybersecurity & Cloud
  { id: 'htb-apoc', title: 'HTB Cyber Apocalypse CTF', organizer: 'Hack The Box', usualWindow: 'Every Year: March', mode: 'Global', prize: '$50,000+ Prizes & Swag', teamSize: 'Up to 10 Members', eligibility: 'All Students & Security Enthusiasts', whyImportant: 'One of the world’s largest annual CTFs covering Web, Pwn, Forensics, Cloud & Crypto — massive resume proof.', officialUrl: 'https://www.hackthebox.com/', domains: ['cyber_cloud'], mustWatch: true },
  { id: 'picoctf', title: 'picoCTF (Carnegie Mellon)', organizer: 'CMU CyLab', usualWindow: 'Every Year: March (Practice Year-Round)', mode: 'Global', prize: 'Cash Prizes & CMU Badges', teamSize: '1 – 5 Members', eligibility: 'Students & Beginners Worldwide', whyImportant: 'The gold-standard beginner-to-intermediate CTF to learn real exploitation, forensics & reverse engineering.', officialUrl: 'https://picoctf.org/', domains: ['cyber_cloud'], mustWatch: true },
  { id: 'htb-uni', title: 'HTB University CTF', organizer: 'Hack The Box', usualWindow: 'Every Year: Nov – Dec', mode: 'Global', prize: '$20,000+ & Recruiting Eyes', teamSize: 'College Team', eligibility: 'University Students Only', whyImportant: 'Compete strictly against global universities — top cyber firms scout ranked student teams.', officialUrl: 'https://www.hackthebox.com/events', domains: ['cyber_cloud'] },
  { id: 'pentathon', title: 'Pentathon / NCIIPC–AICTE Cyber Hackathon', organizer: 'AICTE & NCIIPC India', usualWindow: 'Every Year: Feb – May', mode: 'National', prize: 'National Cash Awards & Certs', teamSize: '2 – 4 Members', eligibility: 'Indian Engineering Students', whyImportant: 'Official Govt. of India national cybersecurity & VAPT challenge recognized by CERT-In & PSUs.', officialUrl: 'https://www.sih.gov.in/', domains: ['cyber_cloud'], mustWatch: true },
  { id: 'aws-deepracer', title: 'AWS Cloud / GameDay & Security Jam', organizer: 'Amazon Web Services', usualWindow: 'Every Year: Multiple Seasons', mode: 'Global', prize: 'AWS Credits & Swag', teamSize: '1 – 4 Members', eligibility: 'Students & Builders', whyImportant: 'Real live AWS console incident response & cloud architecture problem solving under time pressure.', officialUrl: 'https://skillbuilder.aws/', domains: ['cyber_cloud', 'ai_ml'] },

  // AI / ML
  { id: 'amazon-ml', title: 'Amazon ML Challenge', organizer: 'Amazon India', usualWindow: 'Every Year: Aug – Oct', mode: 'Online', prize: '₹1L + Applied Science PPIs', teamSize: '3 – 4 Members', eligibility: 'Pre-Final & Final Year', whyImportant: 'The #1 annual ML hackathon in India with direct interview fast-tracks at Amazon.', officialUrl: 'https://unstop.com/', domains: ['ai_ml', 'cse'], mustWatch: true },
  { id: 'kaggle-featured', title: 'Kaggle Featured AI / LLM Competitions', organizer: 'Google / Kaggle', usualWindow: 'Every Year: Rolling Monthly', mode: 'Global', prize: '$25,000 – $1,000,000', teamSize: '1 – 5 Members', eligibility: 'Open Worldwide', whyImportant: 'Gold-standard portfolio proof — Kaggle Master/Expert medals routinely skip screening rounds.', officialUrl: 'https://www.kaggle.com/competitions', domains: ['ai_ml'], mustWatch: true },
  { id: 'nasa-space', title: 'NASA Space Apps Challenge', organizer: 'NASA & Global Partners', usualWindow: 'Every Year: October', mode: 'Global', prize: 'Global Awards & Badges', teamSize: '1 – 6 Members', eligibility: 'Open to All Students', whyImportant: 'Prestigious 48-hour global innovation hackathon great for AI, satellite data, robotics & engineering.', officialUrl: 'https://www.spaceappschallenge.org/', domains: ['ai_ml', 'cse', 'ece', 'mechanical', 'civil'] },

  // CSE / Software
  { id: 'flipkart-grid', title: 'Flipkart GRiD', organizer: 'Flipkart', usualWindow: 'Every Year: July – Sept', mode: 'Hybrid', prize: '₹1.5L+ & Direct PPIs', teamSize: '2 – 3 Members', eligibility: 'B.Tech / M.Tech All Branches', whyImportant: 'Top performers directly land SDE internships & full-time interviews at Flipkart.', officialUrl: 'https://unstop.com/', domains: ['cse', 'ai_ml', 'cyber_cloud'], mustWatch: true },
  { id: 'hackwithinfy', title: 'HackWithInfy', organizer: 'Infosys', usualWindow: 'Every Year: March – July', mode: 'Hybrid', prize: '₹2L + SP / DSE Roles', teamSize: 'Individual / Team', eligibility: 'Final Year B.Tech', whyImportant: 'Opens ₹9.5+ LPA Specialist Programmer offers directly via coding rounds.', officialUrl: 'https://www.infosys.com/careers/hackwithinfy.html', domains: ['cse'], mustWatch: true },
  { id: 'tcs-codevita', title: 'TCS CodeVita', organizer: 'Tata Consultancy Services', usualWindow: 'Every Year: Aug – Jan', mode: 'Global', prize: '$20,000+ & Direct Offers', teamSize: 'Individual', eligibility: 'All Engineering Students', whyImportant: 'World’s largest coding competition — strong global rank gets TCS Digital/Prime interviews.', officialUrl: 'https://codevita.tcsapps.com/', domains: ['cse'], mustWatch: true },
  { id: 'google-sol', title: 'Google Solution Challenge', organizer: 'Google Developer Groups (GDG)', usualWindow: 'Every Year: Jan – April', mode: 'Global', prize: '$3,000+ & Google Mentors', teamSize: '1 – 4 Members', eligibility: 'University Students Worldwide', whyImportant: 'Global Google recognition + strong deployed portfolio project.', officialUrl: 'https://developers.google.com/community/gdsc-solution-challenge', domains: ['cse', 'ai_ml', 'cyber_cloud'] },
  { id: 'gsoc', title: 'Google Summer of Code (GSoC)', organizer: 'Google Open Source', usualWindow: 'Every Year: Feb – Aug', mode: 'Global', prize: '$1,500 – $3,300 Stipend', teamSize: 'Individual', eligibility: 'Students & Beginners 18+', whyImportant: 'Gold-standard global open-source program — makes your resume stand out worldwide.', officialUrl: 'https://summerofcode.withgoogle.com/', domains: ['cse', 'ai_ml', 'cyber_cloud'], mustWatch: true },
  { id: 'icpc', title: 'ICPC (Intl. Collegiate Programming)', organizer: 'ICPC Foundation', usualWindow: 'Every Year: Sept – Dec', mode: 'Global', prize: 'Global Prestige & Medals', teamSize: '3 Members', eligibility: 'University Students', whyImportant: 'The "Olympics of Programming" — respected by every FAANG & HFT recruiter.', officialUrl: 'https://icpc.global/', domains: ['cse'] },

  // ECE / EEE Core
  { id: 'eyantra', title: 'e-Yantra Robotics Competition (eYRC)', organizer: 'IIT Bombay (MoE)', usualWindow: 'Every Year: Aug – March', mode: 'National', prize: 'Hardware Kits & Internships', teamSize: '4 Members', eligibility: 'All Engineering Students', whyImportant: 'India’s #1 embedded systems, FPGA, ROS & robotics competition — free kits & IITB mentoring.', officialUrl: 'https://www.e-yantra.org/', domains: ['ece', 'eee', 'mechanical'], mustWatch: true },
  { id: 'ieee-xtreme', title: 'IEEE / Texas Instruments Innovation Challenge', organizer: 'IEEE & TI', usualWindow: 'Every Year: Annual Cycle', mode: 'Global', prize: 'Grants, Chips & Core Offers', teamSize: '2 – 5 Members', eligibility: 'ECE / EEE Engineering Teams', whyImportant: 'Build real analog, embedded, power electronics or smart-grid prototypes reviewed by industry leaders.', officialUrl: 'https://www.ieee.org/membership/students/competitions.html', domains: ['ece', 'eee'], mustWatch: true },
  { id: 'shell-eco', title: 'Shell Eco-marathon (EV / Efficiency)', organizer: 'Shell Global', usualWindow: 'Every Year: Sept – July', mode: 'Global', prize: 'International Track & Awards', teamSize: 'College Team', eligibility: 'University Engineering Teams', whyImportant: 'Design, wire & race ultra-efficient EV or hydrogen vehicles — gold on EV/EEE/ME resumes.', officialUrl: 'https://www.shellecomarathon.com/', domains: ['eee', 'mechanical', 'ece'] },

  // Mechanical
  { id: 'baja-sae', title: 'BAJA SAEINDIA (All-Terrain & eBAJA)', organizer: 'SAEINDIA', usualWindow: 'Every Year: June – Feb', mode: 'National', prize: '₹10L+ Pool & Auto OEM Hiring', teamSize: 'College Team (15–25)', eligibility: 'Mechanical / Auto / EEE Students', whyImportant: 'Top OEMs (Tata, Mahindra, Bosch, Maruti) actively recruit straight from BAJA finalists!', officialUrl: 'https://www.bajasaeindia.org/', domains: ['mechanical', 'eee'], mustWatch: true },
  { id: 'formula-bharat', title: 'Formula Bharat (Combustion & EV)', organizer: 'Curiosum Tech / Formula Student', usualWindow: 'Every Year: July – Jan', mode: 'National', prize: 'Design, Cost & Track Trophies', teamSize: 'College Team', eligibility: 'University Engineering Teams', whyImportant: 'Hands-on CAD, FEA, CFD, composites, chassis & EV powertrain engineering.', officialUrl: 'https://www.formulabharat.com/', domains: ['mechanical', 'eee'], mustWatch: true },
  { id: 'asme-efx', title: 'ASME E-Fests & GrabCAD Design Challenges', organizer: 'ASME / GrabCAD', usualWindow: 'Every Year: Rolling / Spring', mode: 'Global', prize: '$1,000 – $20,000 Prizes', teamSize: '1 – 5 Members', eligibility: 'Mechanical Students Worldwide', whyImportant: 'Global CAD, robotics & human-powered vehicle challenges that prove design quality.', officialUrl: 'https://grabcad.com/challenges', domains: ['mechanical'] },

  // Civil
  { id: 'griha-trophy', title: 'GRIHA / Solar Decathlon India', organizer: 'GRIHA Council & Govt. of India', usualWindow: 'Every Year: Aug – April', mode: 'National', prize: '₹5L+ & Industry Mentorship', teamSize: '5 – 15 Members', eligibility: 'Civil & Architecture Students', whyImportant: 'Design real net-zero buildings & sustainable urban infrastructure judged by top EPC firms.', officialUrl: 'https://solardecathlonindia.in/', domains: ['civil', 'eee'], mustWatch: true },
  { id: 'bentley-bim', title: 'Bentley / Autodesk Future Infrastructure BIM', organizer: 'Bentley Systems / Autodesk', usualWindow: 'Every Year: Annual Cycle', mode: 'Global', prize: 'Scholarships & Global Recognition', teamSize: '1 – 4 Members', eligibility: 'Civil / Structural / BIM Students', whyImportant: 'Showcase Revit, Civil 3D, STAAD.Pro & sustainable structural models directly to global firms.', officialUrl: 'https://education.bentley.com/', domains: ['civil'], mustWatch: true },
  { id: 'asce-concrete', title: 'ASCE Concrete & Structural Competitions', organizer: 'ASCE Student Chapters', usualWindow: 'Every Year: Jan – June', mode: 'Global', prize: 'Regional & Global Finals', teamSize: 'College Team', eligibility: 'Civil Engineering Students', whyImportant: 'Hands-on structural testing, concrete mix design, seismic models & bridge engineering.', officialUrl: 'https://www.asce.org/communities/student-members/competitions', domains: ['civil'] },
];
