import json
from sqlalchemy.orm import Session

from app.database import models


SEED_SKILLS = [
    # 10th Class
    ("Real Numbers & Polynomials", "10th", "board", "Fundamental Theorem of Arithmetic, HCF/LCM, zeroes of polynomials."),
    ("Linear & Quadratic Equations", "10th", "board", "Graphing equations, discriminant analysis, nature of roots & word problems."),
    ("Trigonometry & Heights", "10th", "board", "Trigonometric ratios, identities, and application word problems."),
    ("Geometry, Triangles & Circles", "10th", "board", "BPT, similarity criteria, tangents and circle theorems."),
    ("Chemical Reactions & Acids-Bases", "10th", "board", "Balancing reactions, pH scale, salts, metals & non-metals."),
    ("Carbon Compounds", "10th", "board", "Covalent bonding, homologous series, functional groups, soaps."),
    ("Light: Reflection & Refraction", "10th", "board", "Mirrors, lenses, Snell's law, magnification & ray diagrams."),
    ("Electricity & Magnetism", "10th", "board", "Ohm's law, circuits, Joule heating & Fleming's rules."),
    ("Life Processes & Heredity", "10th", "board", "Nutrition, respiration, circulation, Mendel's genetics."),
    ("Board Writing & English Grammar", "10th", "board", "Comprehension, formal letters, analytical paragraphs & grammar."),

    # Inter (JEE / NEET)
    ("JEE Algebra & Complex Numbers", "inter", "jee", "Quadratics, sequences, binomial theorem, matrices & determinants."),
    ("JEE Coordinate Geometry", "inter", "jee", "Straight lines, circles, parabola, ellipse & hyperbola."),
    ("JEE Differential & Integral Calculus", "inter", "jee", "Limits, continuity, derivatives, definite integration & DEs."),
    ("JEE/NEET Mechanics & Kinematics", "inter", "jee", "Projectile motion, NLM, friction, work-energy & rotational dynamics."),
    ("JEE/NEET Electrostatics & Magnetism", "inter", "jee", "Gauss law, capacitance, current electricity, EMI & AC circuits."),
    ("JEE/NEET Optics & Modern Physics", "inter", "jee", "Ray/wave optics, photoelectric effect, nuclei & semiconductors."),
    ("Physical & Inorganic Chemistry", "inter", "jee", "Mole concept, thermodynamics, equilibrium, coordination compounds."),
    ("Organic Chemistry (GOC & Mechanisms)", "inter", "jee", "GOC, isomerism, SN1/SN2/E1/E2, carbonyls & named reactions."),
    ("NEET Botany & Plant Physiology", "inter", "neet", "Cell biology, photosynthesis, genetics & plant diversity."),
    ("NEET Human Physiology & Zoology", "inter", "neet", "Digestion, neural control, biotechnology & human reproduction."),

    # B.Tech Domains
    ("Data Structures & Algorithms", "btech", "cse", "Arrays, trees, graphs, dynamic programming & complexity analysis."),
    ("OOP, DBMS & Operating Systems", "btech", "cse", "Core CS fundamentals required for technical interviews."),
    ("Full-Stack Web Engineering", "btech", "cse", "React, TypeScript, REST APIs, Node/FastAPI & relational databases."),
    ("System Design & Cloud Basics", "btech", "cse", "Caching, load balancing, scaling, Docker & CI/CD."),
    ("Python, Math & Statistics for ML", "btech", "ai_ml", "Linear algebra, probability, NumPy, Pandas & data wrangling."),
    ("Supervised & Unsupervised ML", "btech", "ai_ml", "Scikit-learn, XGBoost, cross-validation & feature engineering."),
    ("Deep Learning & Generative AI", "btech", "ai_ml", "PyTorch, CNNs, Transformers, LLMs, RAG & fine-tuning."),
    ("Networking, Linux & Cloud Security", "btech", "cyber_cloud", "TCP/IP, IAM, AWS/Azure basics, Terraform & Kubernetes."),
    ("Ethical Hacking & OWASP Top 10", "btech", "cyber_cloud", "Web security, Burp Suite, SIEM monitoring & incident response."),
    ("Digital Electronics & Verilog HDL", "btech", "ece", "Logic gates, FSMs, Verilog/SystemVerilog & FPGA design."),
    ("Embedded Systems & Microcontrollers", "btech", "ece", "Embedded C, ARM Cortex, STM32, I2C/SPI/UART & RTOS."),
    ("VLSI & Signal Processing", "btech", "ece", "CMOS design, timing analysis, DSP, FFT & communication systems."),
    ("Power Systems & Electrical Machines", "btech", "eee", "Transformers, induction motors, load flow & protection relays."),
    ("Control Systems & Power Electronics", "btech", "eee", "PID control, Bode plots, converters, inverters & EV drives."),
    ("CAD/CAM & Solid Mechanics", "btech", "mechanical", "SolidWorks, AutoCAD, CATIA, FEA & strength of materials."),
    ("Thermodynamics & Manufacturing", "btech", "mechanical", "Heat transfer, fluid mechanics, CNC, GD&T & robotics."),
    ("Structural Analysis & AutoCAD", "btech", "civil", "RCC design, steel structures, STAAD.Pro, ETABS & AutoCAD."),
    ("Geotechnical & Construction Mgmt", "btech", "civil", "Soil mechanics, surveying, Primavera P6 & BIM (Revit)."),
]


SEED_RESOURCES = [
    # 10th Class
    ("10th-math-ncert", "NCERT Class 10 Mathematics Full Textbook & Exemplar", "NCERT Official", "10th", "board", "Mathematics", "Book", "Beginner", "Full Syllabus", "https://ncert.nic.in/textbook.php", "Official NCERT chapters and exemplar problems — the #1 scoring source for 10th board exams.", ["NCERT", "Math", "Board"], True),
    ("10th-math-oneshot", "Class 10 Math One-Shot Complete Revision & Formula Proofs", "Dear Sir (YouTube)", "10th", "board", "Mathematics", "Video", "Beginner", "12 Hours", "https://www.youtube.com/c/DearSir1", "High-clarity chapter revisions for Real Numbers, Quadratics, Trigonometry, Triangles & Statistics.", ["Math", "One-Shot", "Revision"], True),
    ("10th-sci-pw", "Class 10 Science Full Board Marathon (Phy + Chem + Bio)", "Physics Wallah Foundation", "10th", "board", "Science", "Video", "Beginner", "18 Hours", "https://www.youtube.com/@PW-Foundation", "Ray diagrams, Ohm's law, Chemical Equations, Carbon Compounds & Life Processes with 5-mark answers.", ["Science", "Physics", "Chemistry"], True),
    ("10th-khan-india", "Khan Academy Class 10 NCERT Interactive Practice", "Khan Academy India", "10th", "board", "Math & Science", "Practice", "Beginner", "Self-Paced", "https://www.khanacademy.org/math/in-in-grade-10-ncert", "Interactive mastery exercises with instant hints for every Class 10 chapter.", ["Practice", "NCERT", "Free"], False),
    ("10th-cbse-pyq", "CBSE Class 10 Official Sample Papers & Marking Schemes", "CBSE Academic", "10th", "board", "All Subjects", "Practice", "Intermediate", "10+ Years", "https://cbseacademic.nic.in/SQP_CLASSX_2024-25.html", "Official sample question papers with step-marking schemes to practice board presentation.", ["PYQ", "Sample Papers", "CBSE"], True),
    ("10th-sst-notes", "Class 10 Social Science Maps, Dates & NCERT Revision", "Magnet Brains / NCERT", "10th", "board", "Social Studies", "Video", "Beginner", "15 Hours", "https://www.youtube.com/@MagnetBrainsEducation", "Structured timeline notes for History, Civics, Geography map work and Economics.", ["Social", "Maps", "History"], False),
    ("10th-english-guide", "Class 10 English Grammar, Letter Writing & Literature", "Dear Sir / CBSE", "10th", "board", "English", "Course", "Beginner", "8 Hours", "https://ncert.nic.in/textbook.php", "Score 95+ in English with formal letter formats, analytical paragraphs and prose summaries.", ["English", "Grammar", "Writing"], False),

    # Inter — JEE Mains & Advanced
    ("inter-jee-mohit-tyagi", "JEE Main & Advanced Mathematics Complete Lectures", "Mohit Tyagi (Competishun)", "inter", "jee", "Mathematics", "Video", "Advanced", "120+ Hours", "https://www.youtube.com/c/MohitTyagi", "Comprehensive IIT-level lectures covering Calculus, Algebra, Coordinate Geometry & 3D Vectors.", ["JEE Main", "JEE Advanced", "Math"], True),
    ("inter-jee-physics-galaxy", "Physics Galaxy Concept Lectures & Booster Checklist", "Physics Galaxy (Ashish Arora)", "inter", "jee", "Physics", "Video", "Intermediate", "60+ Hours", "https://www.youtube.com/c/physicsgalaxy74", "Visual mechanics, electromagnetism, optics and modern physics tailored for JEE Mains & Advanced.", ["JEE", "Physics", "Visual"], True),
    ("inter-jee-marks", "MARKS App — Chapterwise JEE Main & Adv PYQs (2019–2025)", "MathonGo", "inter", "jee", "All PCM", "Practice", "Intermediate", "10,000+ Qs", "https://web.getmarks.app", "Free topic-wise PYQ engine with timer mode, accuracy tracking & NTA-style question filters.", ["PYQ", "JEE Main", "Mock Test"], True),
    ("inter-jee-hcv", "Concepts of Physics (Vol 1 & 2) — Reference Guide", "Dr. H.C. Verma", "inter", "jee", "Physics", "Book", "Intermediate", "2 Volumes", "https://conceptsofphysics.com", "Gold-standard physics intuition textbook for both JEE Mains & Advanced conceptual clarity.", ["HC Verma", "Physics", "Book"], False),
    ("inter-jee-chem-pankaj", "Organic & Physical Chemistry Complete Revision", "Pankaj Sir Chemistry", "inter", "jee", "Chemistry", "Video", "Intermediate", "35 Hours", "https://www.youtube.com/c/PankajsirChemistry", "Complete GOC, SN1/SN2, named reactions, chemical equilibrium and electrochemistry.", ["Chemistry", "Organic", "JEE"], False),
    ("inter-jee-nta-abhyas", "NTA Official Mock Test Practice Portal", "NTA (Govt. of India)", "inter", "jee", "Full Mock Tests", "Practice", "Advanced", "Unlimited", "https://www.nta.ac.in/quiz", "Official Computer-Based Test (CBT) simulation for JEE Mains exam interface familiarity.", ["NTA", "CBT", "Mock"], False),

    # Inter — NEET UG
    ("inter-neet-bio-ncert", "NEET Biology Line-by-Line NCERT Decoded Series", "Dr. Anand Mani", "inter", "neet", "Biology", "Video", "Intermediate", "50+ Hours", "https://www.youtube.com/c/DrAnandManiBiology", "Every NCERT Botany & Zoology line, diagram and table decoded to target 360/360 in NEET Biology.", ["NEET", "Biology", "NCERT"], True),
    ("inter-neet-pw", "NEET Complete Physics & Chemistry Concept Lectures", "Physics Wallah (Yakeen/Arjuna)", "inter", "neet", "Physics & Chemistry", "Video", "Beginner", "90+ Hours", "https://www.youtube.com/c/PhysicsWallah", "High-yield Physics formulas & numerical shortcuts designed specifically for medical aspirants.", ["NEET", "Physics", "Chemistry"], True),
    ("inter-neet-pyq", "MARKS App — Free NEET Chapterwise 36-Year PYQ Bank", "MathonGo", "inter", "neet", "PCB", "Practice", "Intermediate", "8,000+ Qs", "https://web.getmarks.app", "NCERT-mapped MCQs, assertion-reason questions and speed drills for 650+ NEET scores.", ["NEET", "PYQ", "MCQ"], True),
    ("inter-neet-ncert-books", "NCERT Class 11 & 12 Biology, Chemistry & Physics PDFs", "NCERT Official", "inter", "neet", "All PCB", "Book", "Beginner", "6 Textbooks", "https://ncert.nic.in/textbook.php", "Mandatory primary textbook for NEET UG — 95%+ Biology questions come directly from NCERT.", ["NEET", "NCERT", "Official"], True),

    # B.Tech — CSE / Software Engineering
    ("btech-cse-striver", "Striver's A2Z DSA Course & Placement Sheet", "take U forward (Striver)", "btech", "cse", "DSA", "Video", "Intermediate", "450+ Problems", "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", "Complete placement DSA roadmap from arrays to graphs & DP with C++/Java/Python solutions.", ["DSA", "Placements", "LeetCode"], True),
    ("btech-cse-neetcode", "NeetCode 150 Visual Algorithms & Blind 75", "NeetCode", "btech", "cse", "Interview DSA", "Practice", "Intermediate", "150 Problems", "https://neetcode.io/practice", "Pattern-based coding interview prep trusted by FAANG and product-company candidates.", ["FAANG", "LeetCode", "Algorithms"], True),
    ("btech-cse-sysdesign", "System Design Primer & Scalable Architecture Guide", "Donne Martin / GitHub", "btech", "cse", "System Design", "Documentation", "Advanced", "Open Source", "https://github.com/donnemartin/system-design-primer", "Load balancers, sharding, caching, queues, CAP theorem & real interview architecture problems.", ["System Design", "Backend", "Interviews"], True),
    ("btech-cse-cs50", "Harvard CS50x & Full Stack Open (Helsinki)", "Harvard / Univ. of Helsinki", "btech", "cse", "Full Stack", "Course", "Beginner", "12 Weeks", "https://fullstackopen.com/en/", "Production React, Node.js, TypeScript, GraphQL, Docker & CI/CD curriculum.", ["Web Dev", "React", "Backend"], False),
    ("btech-cse-gatesmashers", "Operating Systems, DBMS & Computer Networks", "Gate Smashers", "btech", "cse", "CS Core", "Video", "Beginner", "35 Hours", "https://www.youtube.com/@GateSmashers", "High-yield semester & interview coverage of OS, SQL normalization, transactions and TCP/IP.", ["OS", "DBMS", "CN"], False),

    # B.Tech — AI / ML & Data Science
    ("btech-ai-andrewng", "Machine Learning Specialization & Deep Learning Notes", "DeepLearning.AI / Andrew Ng", "btech", "ai_ml", "Machine Learning", "Course", "Beginner", "30 Hours", "https://www.deeplearning.ai/", "Foundational supervised/unsupervised learning, neural networks and best practices.", ["ML", "AI", "Foundations"], True),
    ("btech-ai-fastai", "fast.ai Practical Deep Learning for Coders", "fast.ai", "btech", "ai_ml", "Deep Learning", "Course", "Intermediate", "25 Hours", "https://course.fast.ai/", "Code-first PyTorch, CNNs, NLP, Transformers and production model deployment.", ["PyTorch", "Deep Learning", "Free"], True),
    ("btech-ai-huggingface", "Hugging Face LLM, NLP & Agents Course", "Hugging Face", "btech", "ai_ml", "Generative AI", "Course", "Intermediate", "20 Hours", "https://huggingface.co/learn", "Hands-on Transformers, fine-tuning, embeddings, RAG pipelines & open-source LLMs.", ["LLMs", "RAG", "NLP"], True),
    ("btech-ai-kaggle", "Kaggle Learn Micro-Courses & Competitions", "Kaggle (Google)", "btech", "ai_ml", "Data Science", "Practice", "Beginner", "Hands-On", "https://www.kaggle.com/learn", "Build real Kaggle notebooks & medals to prove applied ML skills to hiring managers.", ["Kaggle", "Pandas", "Portfolio"], True),

    # B.Tech — Cybersecurity & Cloud
    ("btech-cyber-thm", "TryHackMe — Pre-Security & SOC Level 1 Pathways", "TryHackMe", "btech", "cyber_cloud", "Ethical Hacking", "Practice", "Beginner", "Interactive Labs", "https://tryhackme.com/", "Browser-based real hacking labs covering Linux, Nmap, OWASP Top 10 and blue-team SIEM.", ["Security", "Labs", "SOC"], True),
    ("btech-cyber-aws", "AWS Skill Builder — Cloud Practitioner & Solutions Architect", "AWS Training", "btech", "cyber_cloud", "Cloud", "Course", "Beginner", "40+ Hours", "https://skillbuilder.aws/", "Official free AWS fundamentals covering IAM, VPC, EC2, S3, Lambda & cloud security.", ["AWS", "Cloud", "DevOps"], True),
    ("btech-cyber-owasp", "PortSwigger Web Security Academy (Free Burp Labs)", "PortSwigger", "btech", "cyber_cloud", "AppSec", "Practice", "Intermediate", "250+ Labs", "https://portswigger.net/web-security", "Industry-standard free interactive SQLi, XSS, CSRF, SSRF & authentication vulnerability labs.", ["OWASP", "Pentesting", "Free"], True),
    ("btech-cyber-otw", "OverTheWire Bandit — Linux & Command-Line Security Game", "OverTheWire", "btech", "cyber_cloud", "Linux & CLI", "Practice", "Beginner", "34 Levels", "https://overthewire.org/wargames/bandit/", "Learn SSH, file permissions, pipes, cron and Linux security fundamentals hands-on.", ["Linux", "SSH", "Beginner"], False),
    ("btech-cyber-htb", "Hack The Box & picoCTF — Real Capture-The-Flag Practice", "HTB / CMU", "btech", "cyber_cloud", "CTFs & DFIR", "Practice", "Intermediate", "Ongoing", "https://www.hackthebox.com/", "Realistic vulnerable machines, forensics, web exploitation and blue-team challenges.", ["CTF", "Pentest", "Forensics"], True),
    ("btech-cyber-mslearn", "Microsoft Learn — SC-900 Security & Azure Fundamentals", "Microsoft", "btech", "cyber_cloud", "Cloud Security", "Course", "Beginner", "20 Hours", "https://learn.microsoft.com/en-us/training/", "Free official Zero Trust, Entra ID, Azure security, SIEM (Sentinel) & compliance prep.", ["Azure", "SC-900", "Zero Trust"], False),
    ("btech-cyber-kodekloud", "DevSecOps — Docker, Kubernetes & Terraform Free Labs", "Abhishek Veeramalla / KodeKloud", "btech", "cyber_cloud", "DevSecOps", "Video", "Intermediate", "30+ Hours", "https://www.youtube.com/@AbhishekVeeramalla", "Practical CI/CD hardening, container scanning, Kubernetes RBAC and Infrastructure as Code.", ["Docker", "Kubernetes", "DevOps"], False),

    # B.Tech — ECE
    ("btech-ece-hdlbits", "HDLBits — Interactive Verilog & Digital Design Practice", "HDLBits", "btech", "ece", "VLSI / Digital", "Practice", "Beginner", "180+ Problems", "https://hdlbits.01xz.net/wiki/Main_Page", "Hands-on Verilog coding problems essential for VLSI, ASIC & semiconductor interviews.", ["Verilog", "VLSI", "FPGA"], True),
    ("btech-ece-nptel-vlsi", "NPTEL Digital IC Design & Embedded Systems", "IIT Madras / NPTEL", "btech", "ece", "Core ECE", "Course", "Intermediate", "12 Weeks", "https://nptel.ac.in/", "Official IIT faculty lectures covering CMOS VLSI, timing analysis, ARM & DSP.", ["NPTEL", "CMOS", "Embedded"], True),
    ("btech-ece-fastbit", "FastBit Embedded Brain Academy — STM32 & Bare-Metal C", "Embedded Systems", "btech", "ece", "Embedded", "Video", "Intermediate", "30 Hours", "https://www.youtube.com/@FastBitEmbeddedBrainAcademy", "ARM Cortex-M architecture, interrupts, I2C/SPI/UART drivers & RTOS interview prep.", ["Embedded C", "ARM", "RTOS"], True),
    ("btech-ece-allaboutcircuits", "All About Circuits — Analog & RF Design Textbook", "All About Circuits", "btech", "ece", "Analog Electronics", "Documentation", "Beginner", "Complete Ref", "https://www.allaboutcircuits.com/textbook/", "Clear interactive reference for op-amps, transistors, filters and PCB basics.", ["Analog", "Circuits", "Hardware"], False),
    ("btech-ece-chipverify", "ChipVerify — SystemVerilog, Assertions & UVM Tutorials", "ChipVerify", "btech", "ece", "Verification", "Documentation", "Intermediate", "Complete Guide", "https://www.chipverify.com/", "RTL verification reference trusted by semiconductor & ASIC verification candidates.", ["SystemVerilog", "UVM", "ASIC"], False),
    ("btech-ece-kicad", "Phil's Lab — 4-Layer STM32 PCB Design in KiCad", "Phil's Lab", "btech", "ece", "PCB Design", "Video", "Intermediate", "15 Hours", "https://www.youtube.com/@PhilsLab", "Complete hardware bring-up from schematic capture to routing, DRC & Gerber export.", ["KiCad", "PCB", "Hardware"], False),

    # B.Tech — EEE
    ("btech-eee-nptel-power", "NPTEL Power Systems, Machines & Power Electronics", "IIT / NPTEL", "btech", "eee", "Power Systems", "Course", "Intermediate", "12 Weeks", "https://nptel.ac.in/", "Core EEE GATE & PSU preparation covering load flow, transformers, converters & drives.", ["NPTEL", "GATE", "Power"], True),
    ("btech-eee-matlab", "MATLAB & Simulink Onramp Free Official Certifications", "MathWorks", "btech", "eee", "Simulation", "Practice", "Beginner", "Self-Paced", "https://matlabacademy.mathworks.com/", "Earn free MathWorks certificates in Simulink, Control Design & Electrical modeling.", ["MATLAB", "Simulink", "Certificate"], True),
    ("btech-eee-ev", "Electric Vehicle Powertrain & BMS Engineering Guide", "NPTEL / EV Academy", "btech", "eee", "EV & Renewable", "Video", "Intermediate", "20 Hours", "https://nptel.ac.in/", "Battery Management Systems, BLDC motor control, solar inverters & smart grid careers.", ["EV", "BMS", "Solar"], False),
    ("btech-eee-control", "Brian Douglas — Intuitive Control Systems (PID/Bode)", "Brian Douglas", "btech", "eee", "Control Systems", "Video", "Beginner", "18 Hours", "https://www.youtube.com/@BrianBDouglas", "Visual Root Locus, Nyquist, Bode plots, gain/phase margin & PID controller tuning.", ["Control", "PID", "Bode"], True),
    ("btech-eee-plc", "RealPars — Factory PLC, VFD, Sensors & SCADA Basics", "RealPars", "btech", "eee", "Automation", "Video", "Beginner", "15 Hours", "https://www.youtube.com/@RealPars", "Practical industrial automation skills used by Siemens, ABB & Schneider Electric.", ["PLC", "SCADA", "Automation"], False),

    # B.Tech — Mechanical
    ("btech-mech-solidworks", "SolidWorks & CAD 3D Modeling Complete Mastery", "Autodesk / CAD Tutorials", "btech", "mechanical", "CAD/CAM", "Course", "Beginner", "25 Hours", "https://www.autodesk.com/education/home", "Free student license & tutorials for Fusion 360, AutoCAD, GD&T and assembly modeling.", ["CAD", "Fusion 360", "Design"], True),
    ("btech-mech-ansys", "ANSYS Free Student FEA & CFD Simulation Courses", "ANSYS Innovation Courses", "btech", "mechanical", "Simulation", "Course", "Intermediate", "20 Hours", "https://courses.ansys.com/", "Finite element analysis, structural stress & computational fluid dynamics with certificates.", ["ANSYS", "FEA", "CFD"], True),
    ("btech-mech-nptel", "NPTEL Thermodynamics, Fluid Mechanics & GATE Prep", "IIT / NPTEL", "btech", "mechanical", "Core Thermal", "Video", "Intermediate", "12 Weeks", "https://nptel.ac.in/", "Complete core mechanical preparation for Tata Motors, Bosch, ISRO, DRDO & GATE.", ["GATE", "Thermal", "NPTEL"], True),
    ("btech-mech-gdt", "GD&T Basics — ASME Y14.5 Tolerances & Fits Guide", "GD&T Basics", "btech", "mechanical", "Manufacturing", "Documentation", "Intermediate", "Self-Paced", "https://www.gdandtbasics.com/", "Datums, flatness, true position & drawing callouts asked in every core OEM interview.", ["GD&T", "Drawing", "OEM"], False),
    ("btech-mech-simscale", "SimScale Academic — Cloud FEA & CFD Practice", "SimScale", "btech", "mechanical", "CFD / Thermal", "Practice", "Intermediate", "Browser Sim", "https://www.simscale.com/academy/", "Run airflow, thermal cooling and structural stress simulations right in your browser.", ["SimScale", "CFD", "FEA"], False),

    # B.Tech — Civil
    ("btech-civil-autodesk", "Autodesk Student Access — AutoCAD, Revit BIM & Civil 3D", "Autodesk Education", "btech", "civil", "Design & BIM", "Course", "Beginner", "Free License", "https://www.autodesk.com/education/home", "Industry-standard drafting, Building Information Modeling (BIM) & structural visualization.", ["AutoCAD", "Revit", "BIM"], True),
    ("btech-civil-nptel", "NPTEL Structural Analysis, RCC & Geotechnical Engineering", "IIT / NPTEL", "btech", "civil", "Core Structural", "Video", "Intermediate", "12 Weeks", "https://nptel.ac.in/", "Design of reinforced concrete, steel structures, surveying & transportation engineering.", ["Structural", "RCC", "GATE"], True),
    ("btech-civil-pm", "Construction Project Management & Estimation Basics", "Coursera / NPTEL", "btech", "civil", "Construction Mgmt", "Course", "Beginner", "15 Hours", "https://nptel.ac.in/", "Quantity surveying, BOQ, Primavera P6 scheduling & site safety standards.", ["Primavera", "BOQ", "Site"], False),
    ("btech-civil-bentley", "Bentley Education — Free STAAD.Pro Student Access & Labs", "Bentley Systems", "btech", "civil", "Structural Tools", "Practice", "Intermediate", "Free License", "https://education.bentley.com/", "Industry-standard structural analysis, load combinations and steel/RCC modeling.", ["STAAD.Pro", "Structural", "IS 456"], True),
    ("btech-civil-site", "Civil Guruji — Practical BBS, BOQ & Site Execution", "Civil Guruji", "btech", "civil", "Site & Billing", "Video", "Beginner", "25 Hours", "https://www.youtube.com/@CivilGuruji", "Hands-on Indian site engineering, bar bending schedules, shuttering & rate analysis.", ["BBS", "Site", "Estimation"], False),
]


SEED_OPPORTUNITIES = [
    # 10th Scholarships & Olympiads
    ("SOF National Science & Math Olympiads", "Science Olympiad Foundation", "scholarship", "10th", "board", "National / Online", "Class 10 students across CBSE/ICSE/State boards", "Sept – Nov (Annual)", "Scholarships, Medals & Certificates", "https://sofworld.org/", "Prestigious national Olympiad strengthening analytical thinking for board & JEE/NEET foundations.", "10th Board"),
    ("PM YASASVI & National Means-cum-Merit Scholarship", "Ministry of Education, India", "scholarship", "10th", "board", "All India", "Meritorious Class 9–10 students meeting income criteria", "Check NSP Portal", "₹12,000 – ₹75,000 / year", "https://scholarships.gov.in/", "Government financial scholarship supporting talented secondary school students.", "10th Board"),
    ("Regional & Indian National Olympiads (IOQM / NSEJS)", "HBCSE / IAPT", "exam", "10th", "board", "All India Centers", "Class 8–10 students strong in Math & Science", "Aug – Oct (Annual)", "National Certificate & Camp", "https://olympiads.hbcse.tifr.res.in/", "Gateway to international Olympiads and top-tier analytical foundation before Inter.", "10th Board"),

    # Inter — JEE / NEET Exams & Counseling
    ("JEE Main (Session 1 & Session 2)", "National Testing Agency (NTA)", "exam", "inter", "jee", "All India (CBT)", "12th Appearing / Passed with PCM", "Jan & April Sessions", "Admission to NITs, IIITs, GFTIs", "https://jeemain.nta.ac.in/", "Primary national engineering entrance exam qualifying top 2.5 lakh students for JEE Advanced.", "JEE Main"),
    ("JEE Advanced", "IIT Organizing Institute", "exam", "inter", "jee", "All India (CBT)", "Top 2,50,000 qualifiers in JEE Main + 75% board criteria", "May (Annual)", "Admission to 23 IITs", "https://jeeadv.ac.in/", "Premier engineering entrance for B.Tech / Dual Degree programs at all IITs across India.", "JEE Advanced"),
    ("NEET UG (National Eligibility Entrance Test)", "National Testing Agency (NTA)", "exam", "inter", "neet", "All India (Pen & Paper)", "12th Appearing / Passed with PCB (50% aggregate)", "May (Annual)", "Admission to AIIMS, JIPMER & GMCs", "https://exams.nta.ac.in/NEET/", "Single national medical entrance exam for MBBS, BDS, BAMS, BHMS & allied health courses.", "NEET UG"),
    ("BITSAT & State CETs (EAMCET / MHT-CET / KCET)", "BITS Pilani & State Councils", "exam", "inter", "jee", "National / State", "12th PCM/PCB students", "April – June", "Top Private & State Engg Colleges", "https://www.bitsadmission.com/", "Crucial high-value backup entrance exams alongside JEE Mains for strong engineering seats.", "JEE Main"),
    ("KVPY / INSPIRE Scholarship for Higher Education", "DST, Govt. of India", "scholarship", "inter", "jee", "All India", "Top 1% Board / JEE / NEET rankers pursuing Basic Sciences", "Check DST Portal", "₹80,000 / year + Mentorship", "https://online-inspire.gov.in/", "Prestigious national research fellowship for top Inter science achievers.", "JEE / NEET"),

    # B.Tech — Domain-Specific Internships & Jobs
    ("Software Engineering Intern (Summer)", "Google", "internship", "btech", "cse", "Bangalore / Hyderabad / Hybrid", "B.Tech CS/IT pre-final & final year", "Rolling (Aug – Nov)", "₹1,00,000+ / month stipend", "https://careers.google.com/students/", "Flagship SWE internship testing DSA, problem-solving, code quality and CS fundamentals.", "CSE / Software"),
    ("Microsoft Explore / SWE Internship", "Microsoft", "internship", "btech", "cse", "Hyderabad / Bangalore / Noida", "B.Tech 2nd & 3rd year students", "Rolling", "₹1,00,000+ / month stipend", "https://careers.microsoft.com/students/", "High-conversion internship pathway into full-time SDE roles at Microsoft India.", "CSE / Software"),
    ("Google Summer of Code (GSoC)", "Google Open Source", "fellowship", "btech", "cse", "Remote / Global", "University students & open-source beginners", "March – April", "$1,500 – $3,300 stipend", "https://summerofcode.withgoogle.com/", "Premier global open-source program building massive credibility on engineering resumes.", "CSE / Software"),
    ("Smart India Hackathon (SIH)", "Ministry of Education & AICTE", "hackathon", "btech", "cse", "Pan-India", "Teams of 6 college students across all B.Tech domains", "Aug – Sept", "₹1,00,000+ Prize Pool", "https://www.sih.gov.in/", "National innovation hackathon solving real government & industry problem statements.", "B.Tech All"),
    ("AI/ML Research & Applied Science Intern", "NVIDIA / Amazon / Adobe", "internship", "btech", "ai_ml", "Bangalore / Pune / Remote", "B.Tech AI/ML, DS, CSE with PyTorch & projects", "Rolling", "₹75,000 – ₹1,20,000 / month", "https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/", "Work on GPU inference, computer vision, LLMs and large-scale ML pipelines.", "AI / ML"),
    ("Amazon ML Challenge (Annual Hackathon)", "Amazon India", "hackathon", "btech", "ai_ml", "Online / Pan-India", "Pre-final & final year B.Tech students", "Aug – Oct (Annual)", "₹1L + Applied Science PPIs", "https://unstop.com/", "India's flagship annual ML competition with direct Amazon interview fast-tracks.", "AI / ML"),
    ("Cybersecurity & Cloud Security Intern", "Palo Alto / CrowdStrike / AWS", "internship", "btech", "cyber_cloud", "Bangalore / Remote", "B.Tech CSE/Cyber with Linux, Networking & CTF skills", "Rolling", "₹50,000 – ₹90,000 / month", "https://jobs.paloaltonetworks.com/en/early-in-career", "Hands-on SOC monitoring, threat analysis, cloud IAM hardening and penetration testing.", "Cybersecurity"),
    ("Cloud Security & DevSecOps Intern", "Microsoft / Deloitte / Cisco", "internship", "btech", "cyber_cloud", "Hyderabad / Bangalore / Gurgaon", "B.Tech Cyber/Cloud with AWS/Azure & OWASP basics", "Aug – Jan", "₹45,000 – ₹85,000 / month", "https://www.amazon.jobs/en/teams/internships-for-students", "Secure cloud workloads, automate Trivy/SAST checks and manage IAM policies.", "Cybersecurity"),
    ("HTB Cyber Apocalypse & Pentathon CTF", "Hack The Box / AICTE NCIIPC", "hackathon", "btech", "cyber_cloud", "Global / National", "All B.Tech students practicing legal labs", "March – May (Annual)", "$50,000+ & National Awards", "https://www.hackthebox.com/", "Premier cybersecurity CTF testing web security, forensics, cloud & reverse engineering.", "Cybersecurity"),
    ("VLSI / Embedded Systems Intern", "Qualcomm / Intel / Texas Instruments", "internship", "btech", "ece", "Hyderabad / Bangalore", "B.Tech ECE 3rd/4th year with Verilog or Embedded C", "Aug – Jan", "₹45,000 – ₹80,000 / month", "https://careers.qualcomm.com/", "Core semiconductor internship in RTL verification, physical design, firmware and SoC testing.", "ECE"),
    ("e-Yantra Robotics & Embedded Competition", "IIT Bombay (MoE)", "hackathon", "btech", "ece", "Pan-India / Hybrid", "Teams of 4 ECE/EEE/Mech engineering students", "Aug – March (Annual)", "Hardware Kits & Internships", "https://www.e-yantra.org/", "India's top annual embedded systems, FPGA, ROS & IoT innovation challenge.", "ECE"),
    ("Graduate Engineer Trainee (Electrical / Power)", "Siemens / Schneider Electric / ABB", "job", "btech", "eee", "Pune / Bangalore / Chennai", "B.Tech EEE final year with Power/Control fundamentals", "Campus & Off-Campus", "₹6 – ₹12 LPA", "https://jobs.siemens.com/", "Core electrical engineering roles in power automation, smart grids, drives and EV systems.", "EEE"),
    ("EV Powertrain & BMS Intern", "Ather / Tata Motors / Bosch", "internship", "btech", "eee", "Bangalore / Pune", "B.Tech EEE with Simulink, power electronics & BMS", "Rolling", "₹25,000 – ₹50,000 / month", "https://www.bosch.in/careers/", "BLDC/PMSM motor control, battery management systems and EV charger engineering.", "EEE"),
    ("R&D / EV Design Engineer Intern", "Tata Motors / Bosch / Mahindra", "internship", "btech", "mechanical", "Pune / Bangalore / Chennai", "B.Tech Mechanical with CAD, FEA & Thermal skills", "Rolling", "₹25,000 – ₹50,000 / month", "https://www.bosch.in/careers/", "Work on CAD modeling, CFD thermal simulation, EV chassis design and manufacturing automation.", "Mechanical"),
    ("BAJA SAEINDIA & Formula Bharat (EV/ATV)", "SAEINDIA / Formula Bharat", "hackathon", "btech", "mechanical", "National Track Events", "Mechanical / Auto / EEE college teams", "June – Feb (Annual)", "₹10L+ Pool & OEM Hiring", "https://www.bajasaeindia.org/", "Build real all-terrain or formula vehicles — top OEMs hire directly from finalists.", "Mechanical"),
    ("Graduate Engineer Trainee (Infrastructure & BIM)", "L&T Construction / AECOM / Afcons", "job", "btech", "civil", "Pan-India / Middle East", "B.Tech Civil final year with AutoCAD/Revit/RCC skills", "Campus & Off-Campus", "₹5.5 – ₹10 LPA", "https://www.larsentoubro.com/corporate/careers/", "Core infrastructure engineering roles in metro rail, highways, bridges, high-rises and BIM.", "Civil"),
    ("Solar Decathlon India & Bentley BIM Challenge", "GRIHA / Bentley Systems", "hackathon", "btech", "civil", "National / Global", "Civil & Architecture engineering teams", "Aug – April (Annual)", "₹5L+ & Global Recognition", "https://solardecathlonindia.in/", "Design sustainable net-zero structures & Revit/STAAD BIM infrastructure models.", "Civil"),
]


SEED_QUESTIONS = [
    # 10th Class
    ("10th", "board", "Mathematics", "Beginner", "What is the HCF of 12 and 18 using prime factorization?", ["2", "3", "6", "12"], "6", "12 = 2² × 3 and 18 = 2 × 3². Common prime factors with lowest powers: 2 × 3 = 6."),
    ("10th", "board", "Mathematics", "Intermediate", "If the discriminant D = b² - 4ac of a quadratic equation is zero, the roots are:", ["Imaginary", "Real and distinct", "Real and equal", "Irrational only"], "Real and equal", "When D = 0, both roots equal -b / (2a)."),
    ("10th", "board", "Mathematics", "Intermediate", "What is the value of sin²(30°) + cos²(30°)?", ["0", "0.5", "1", "1.5"], "1", "Fundamental trigonometric identity: sin²θ + cos²θ = 1 for all θ."),
    ("10th", "board", "Physics", "Beginner", "According to Ohm's Law at constant temperature, V equals:", ["I / R", "I × R", "R / I", "I² × R"], "I × R", "Potential difference V is directly proportional to current I: V = IR."),
    ("10th", "board", "Chemistry", "Beginner", "What is the pH of a neutral aqueous solution at 25°C?", ["0", "5", "7", "14"], "7", "Neutral solutions like pure water have pH = 7; < 7 is acidic, > 7 is basic."),

    # Inter — JEE
    ("inter", "jee", "Mathematics", "Intermediate", "What is lim (x → 0) of (sin x) / x?", ["0", "1", "∞", "Does not exist"], "1", "Standard calculus limit: lim (x → 0) sin(x)/x = 1."),
    ("inter", "jee", "Physics", "Intermediate", "For a projectile launched at angle θ on level ground, horizontal range is maximum at:", ["30°", "45°", "60°", "90°"], "45°", "R = (u² sin 2θ)/g is maximum when sin 2θ = 1, i.e., θ = 45°."),
    ("inter", "jee", "Chemistry", "Intermediate", "What is the hybridization of carbon in methane (CH₄)?", ["sp", "sp²", "sp³", "sp³d"], "sp³", "Carbon forms 4 sigma bonds in a tetrahedral geometry with sp³ hybridization."),
    ("inter", "jee", "Physics", "Advanced", "The SI unit of electric flux is:", ["N·m/C", "N·m²/C", "J/C", "V/m"], "N·m²/C", "Electric flux Φ = E·A has units (N/C)·m² = N·m²/C."),
    ("inter", "jee", "Mathematics", "Intermediate", "If A is a 2×2 matrix with det(A) = 5, what is det(2A)?", ["10", "20", "25", "5"], "20", "det(kA) = kⁿ det(A). Here n = 2, so 2² × 5 = 20."),

    # Inter — NEET
    ("inter", "neet", "Biology", "Beginner", "Which organelle is known as the powerhouse of the cell?", ["Ribosome", "Golgi apparatus", "Mitochondria", "Lysosome"], "Mitochondria", "Mitochondria generate ATP through aerobic respiration."),
    ("inter", "neet", "Biology", "Intermediate", "In DNA, adenine pairs with thymine via how many hydrogen bonds?", ["1", "2", "3", "4"], "2", "A=T has 2 hydrogen bonds, while G≡C has 3 hydrogen bonds."),
    ("inter", "neet", "Biology", "Intermediate", "Which enzyme fixes CO₂ in the Calvin cycle (C3 pathway)?", ["Pepsin", "RuBisCO", "Amylase", "Ligase"], "RuBisCO", "RuBisCO is the most abundant enzyme in the biosphere and catalyzes carbon fixation."),
    ("inter", "neet", "Chemistry", "Intermediate", "Which vitamin deficiency causes scurvy?", ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], "Vitamin C", "Ascorbic acid (Vitamin C) deficiency causes scurvy."),
    ("inter", "neet", "Physics", "Intermediate", "What is the dimensional formula of force?", ["[MLT⁻¹]", "[MLT⁻²]", "[ML²T⁻²]", "[M⁻¹LT⁻²]"], "[MLT⁻²]", "Force = mass × acceleration = M × LT⁻²."),

    # B.Tech — CSE
    ("btech", "cse", "DSA", "Beginner", "What is the average time complexity of lookup in a Hash Table?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], "O(1)", "With a good hash function and load factor, lookups run in amortized O(1)."),
    ("btech", "cse", "DSA", "Intermediate", "What is the worst-case time complexity of Binary Search on a sorted array?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], "O(log n)", "Binary search halves the search interval on each comparison."),
    ("btech", "cse", "DBMS", "Intermediate", "Which SQL clause filters grouped aggregate results?", ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], "HAVING", "WHERE filters rows before grouping; HAVING filters groups after GROUP BY."),
    ("btech", "cse", "OS", "Intermediate", "Which condition is NOT one of Coffman's 4 deadlock conditions?", ["Mutual Exclusion", "Hold and Wait", "Preemption", "Circular Wait"], "Preemption", "Deadlock requires NO preemption (resources cannot be forcibly taken away)."),
    ("btech", "cse", "System Design", "Intermediate", "Which HTTP status code indicates a resource was successfully created?", ["200", "201", "204", "302"], "201", "HTTP 201 Created indicates a POST request resulted in a new resource."),

    # B.Tech — AI/ML
    ("btech", "ai_ml", "Machine Learning", "Intermediate", "Which technique directly helps prevent overfitting in neural networks?", ["Increasing epochs blindly", "Dropout regularization", "Removing validation split", "Using smaller test set"], "Dropout regularization", "Dropout randomly disables neurons during training to reduce co-adaptation."),
    ("btech", "ai_ml", "Data Science", "Intermediate", "For an imbalanced fraud detection dataset, which metric is most informative?", ["Accuracy only", "F1-Score / PR-AUC", "MSE", "R²"], "F1-Score / PR-AUC", "Accuracy can be misleading when 99% of cases belong to the negative class."),
    ("btech", "ai_ml", "Deep Learning", "Intermediate", "What architecture powers modern Large Language Models (LLMs)?", ["Decision Tree", "Transformer (Self-Attention)", "K-Means", "Naive Bayes"], "Transformer (Self-Attention)", "Transformers rely on self-attention to model long-range sequence dependencies."),
    ("btech", "ai_ml", "RAG", "Intermediate", "What does RAG stand for in Generative AI?", ["Random Access Generation", "Retrieval-Augmented Generation", "Recursive Attention Graph", "Rule-Aware Grading"], "Retrieval-Augmented Generation", "RAG fetches grounded context from a knowledge base/vector DB before generating."),

    # B.Tech — Cybersecurity & Cloud
    ("btech", "cyber_cloud", "Security", "Beginner", "Which attack injects malicious SQL statements via unsanitized input?", ["XSS", "SQL Injection", "DDoS", "MITM"], "SQL Injection", "Parameterized queries / prepared statements prevent SQL Injection."),
    ("btech", "cyber_cloud", "Cloud", "Beginner", "Which principle grants users only the minimum permissions needed?", ["Zero Logging", "Least Privilege", "Open Trust", "Public Bucket"], "Least Privilege", "Principle of Least Privilege minimizes blast radius if credentials leak."),
    ("btech", "cyber_cloud", "Networking", "Intermediate", "Which port is standard for HTTPS (TLS-encrypted HTTP)?", ["22", "53", "80", "443"], "443", "Port 443 is standard HTTPS; port 80 is unencrypted HTTP; port 22 is SSH."),

    # B.Tech — ECE
    ("btech", "ece", "Digital Electronics", "Beginner", "Which logic gate outputs 1 only when ALL inputs are 1?", ["OR", "AND", "XOR", "NOR"], "AND", "AND gate performs logical multiplication."),
    ("btech", "ece", "Embedded", "Intermediate", "Which communication protocol uses SDA and SCL lines?", ["SPI", "UART", "I2C", "CAN"], "I2C", "I2C is a synchronous 2-wire protocol with Serial Data (SDA) and Serial Clock (SCL)."),
    ("btech", "ece", "VLSI", "Intermediate", "What does RTL stand for in VLSI digital design?", ["Resistor Transistor Load", "Register Transfer Level", "Runtime Timing Loop", "Real Time Logic"], "Register Transfer Level", "RTL models synchronous digital circuits in Verilog/VHDL."),

    # B.Tech — EEE
    ("btech", "eee", "Power Systems", "Beginner", "A transformer works on the principle of:", ["Static electricity", "Mutual induction", "Photoelectric effect", "Seebeck effect"], "Mutual induction", "Changing flux in the primary coil induces EMF in the secondary coil."),
    ("btech", "eee", "Machines", "Intermediate", "What is the synchronous speed (RPM) of a 4-pole, 50 Hz AC motor?", ["750 RPM", "1000 RPM", "1500 RPM", "3000 RPM"], "1500 RPM", "Ns = 120 × f / P = 120 × 50 / 4 = 1500 RPM."),
    ("btech", "eee", "Power Electronics", "Intermediate", "Which device converts DC power into AC power?", ["Rectifier", "Inverter", "Chopper", "Transformer"], "Inverter", "Inverters convert DC (solar/battery) to AC power."),

    # B.Tech — Mechanical
    ("btech", "mechanical", "Mechanics", "Beginner", "Stress divided by strain within the elastic limit is called:", ["Poisson's Ratio", "Young's Modulus", "Moment of Inertia", "Factor of Safety"], "Young's Modulus", "Hooke's law defines Elastic / Young's modulus E = σ / ε."),
    ("btech", "mechanical", "Thermal", "Intermediate", "Which law of thermodynamics defines entropy?", ["Zeroth Law", "First Law", "Second Law", "Hooke's Law"], "Second Law", "The Second Law introduces entropy and direction of heat flow."),
    ("btech", "mechanical", "Manufacturing", "Beginner", "What does GD&T stand for in engineering drawings?", ["General Design & Testing", "Geometric Dimensioning & Tolerancing", "Gear Drive & Torque", "Graphic Data Transfer"], "Geometric Dimensioning & Tolerancing", "GD&T communicates allowable manufacturing variation precisely."),

    # B.Tech — Civil
    ("btech", "civil", "Structures", "Beginner", "What does RCC stand for in structural engineering?", ["Rigid Concrete Column", "Reinforced Cement Concrete", "Road Construction Code", "Recycled Cement Compound"], "Reinforced Cement Concrete", "RCC combines concrete (strong in compression) with steel rebar (strong in tension)."),
    ("btech", "civil", "Materials", "Intermediate", "What is the standard curing period typically referenced for OPC concrete strength testing?", ["3 days", "7 days", "28 days", "60 days"], "28 days", "Characteristic compressive strength fck is measured after 28 days of curing."),
    ("btech", "civil", "BIM", "Beginner", "Which software is most widely used for Building Information Modeling (BIM)?", ["Revit", "Blender", "MATLAB", "Wireshark"], "Revit", "Autodesk Revit is the industry standard for BIM workflows."),
]


def seed_database(db: Session) -> None:
    """Idempotently populate NEXORA's core academic datasets."""
    # Seed Skills
    existing_skills = {s.name for s in db.query(models.Skill.name).all()}
    for name, track, domain, desc in SEED_SKILLS:
        if name not in existing_skills:
            db.add(models.Skill(name=name, track=track, domain=domain, description=desc))

    # Seed Learning Resources
    existing_slugs = {r.slug for r in db.query(models.LearningResourceItem.slug).all()}
    for (slug, title, provider, s_class, domain, subject, r_type, diff, duration, url, summary, tags, featured) in SEED_RESOURCES:
        if slug not in existing_slugs:
            db.add(
                models.LearningResourceItem(
                    slug=slug,
                    title=title,
                    provider=provider,
                    student_class=s_class,
                    domain=domain,
                    subject=subject,
                    resource_type=r_type,
                    difficulty=diff,
                    duration=duration,
                    url=url,
                    summary=summary,
                    tags_json=json.dumps(tags),
                    is_featured=featured,
                )
            )

    # Seed Opportunities (Scholarships / Entrance Exams / Internships / Jobs)
    existing_opps = {o.title for o in db.query(models.Opportunity.title).all()}
    for (title, org, cat, s_class, domain, loc, elig, deadline, comp, url, desc, rel_goal) in SEED_OPPORTUNITIES:
        if title not in existing_opps:
            db.add(
                models.Opportunity(
                    title=title,
                    organization=org,
                    category=cat,
                    student_class=s_class,
                    domain=domain,
                    location=loc,
                    eligibility=elig,
                    deadline=deadline,
                    compensation=comp,
                    url=url,
                    description=desc,
                    related_goal=rel_goal,
                )
            )

    # Seed Assessment Questions
    existing_qs = {q.content for q in db.query(models.AssessmentQuestion.content).all()}
    for (track, domain, subject, diff, content, options, correct, explanation) in SEED_QUESTIONS:
        if content not in existing_qs:
            db.add(
                models.AssessmentQuestion(
                    track=track,
                    domain=domain,
                    subject=subject,
                    difficulty=diff,
                    content=content,
                    options=json.dumps(options),
                    correct_option=correct,
                    explanation=explanation,
                )
            )

    db.commit()
