from sqlalchemy.orm import Session
from app.database import models


TRACK_ROADMAPS = {
    "board": [
        {
            "title": "1. Mathematics Core & Scoring Chapters",
            "order": 1,
            "topics": [
                "Real Numbers & Polynomials",
                "Linear & Quadratic Equations",
                "Arithmetic Progressions & Coordinate Geometry",
                "Trigonometry, Identities & Heights",
                "Triangles, Circles & Statistics",
            ],
        },
        {
            "title": "2. Science — Chemistry & Biology",
            "order": 2,
            "topics": [
                "Chemical Reactions, Acids, Bases & Salts",
                "Metals, Non-Metals & Carbon Compounds",
                "Life Processes, Control & Heredity",
            ],
        },
        {
            "title": "3. Science — Physics Foundations",
            "order": 3,
            "topics": [
                "Light: Reflection, Refraction & Human Eye",
                "Electricity, Ohm's Law & Magnetic Effects",
            ],
        },
        {
            "title": "4. Languages, SST & Board Mock Prep",
            "order": 4,
            "topics": [
                "Social Science Maps, History & Civics Revision",
                "English Grammar, Writing Formats & Literature",
                "Previous 10-Year Sample Papers & Time Strategy",
            ],
        },
    ],
    "jee": [
        {
            "title": "1. High-Yield Algebra & Calculus (Math)",
            "order": 1,
            "topics": [
                "Quadratic Equations, Sequences & Binomial",
                "Matrices, Determinants & Probability",
                "Coordinate Geometry (Straight Lines & Conics)",
                "Limits, Differentiation & Integral Calculus",
            ],
        },
        {
            "title": "2. Mechanics & Electrodynamics (Physics)",
            "order": 2,
            "topics": [
                "Kinematics, NLM, Friction & Work-Energy",
                "Rotational Dynamics, Gravitation & SHM",
                "Electrostatics, Capacitance & Current Electricity",
                "Magnetism, EMI, Optics & Modern Physics",
            ],
        },
        {
            "title": "3. Physical, Organic & Inorganic (Chemistry)",
            "order": 3,
            "topics": [
                "Mole Concept, Thermodynamics & Equilibrium",
                "Atomic Structure, Bonding & Coordination",
                "GOC, Reaction Mechanisms & Named Reactions",
            ],
        },
        {
            "title": "4. NTA PYQs, Mock Tests & Rank Boost",
            "order": 4,
            "topics": [
                "Chapterwise JEE Main PYQs (2019–2025)",
                "JEE Advanced Multi-Concept Practice",
                "Full 3-Hour CBT Mock Tests & Error Log",
            ],
        },
    ],
    "neet": [
        {
            "title": "1. Biology NCERT Mastery (360/360 Target)",
            "order": 1,
            "topics": [
                "Cell Biology, Biomolecules & Diversity",
                "Plant Physiology, Morphology & Ecology",
                "Human Physiology, Neural & Endocrine Systems",
                "Genetics, Molecular Basis & Biotechnology",
            ],
        },
        {
            "title": "2. Chemistry High-Yield Modules",
            "order": 2,
            "topics": [
                "Physical Chemistry Numericals & Equilibrium",
                "Chemical Bonding & p/d-Block Trends",
                "GOC, Hydrocarbons & Biomolecules Reactions",
            ],
        },
        {
            "title": "3. Physics Formula & Speed Drills",
            "order": 3,
            "topics": [
                "Mechanics, Properties of Matter & Thermo",
                "Electrostatics, Current & Magnetism",
                "Ray/Wave Optics, Semiconductors & Modern Physics",
            ],
        },
        {
            "title": "4. OMR Mock Tests & NCERT Revision",
            "order": 4,
            "topics": [
                "36-Year NEET PYQs & Assertion-Reason Drills",
                "Full 720-Mark Timed OMR Mock Tests",
            ],
        },
    ],
    "cse": [
        {
            "title": "1. Programming & Core CS Foundations",
            "order": 1,
            "topics": ["C++/Java/Python & OOP Mastery", "Arrays, Hashing, Two Pointers & Strings", "Git, Linux CLI & Problem Solving"],
        },
        {
            "title": "2. Placement DSA & Interview Patterns",
            "order": 2,
            "topics": ["Stacks, Linked Lists & Binary Search", "Trees, Heaps & Backtracking", "Graphs, Greedy & Dynamic Programming"],
        },
        {
            "title": "3. CS Fundamentals & Full-Stack Projects",
            "order": 3,
            "topics": ["DBMS, SQL, OS & Computer Networks", "React + FastAPI/Node Full-Stack App", "REST Auth, Caching & Deployment (Docker)"],
        },
        {
            "title": "4. System Design & Job Readiness",
            "order": 4,
            "topics": ["High-Level System Design Basics", "ATS Resume, Mock Interviews & Applications"],
        },
    ],
    "ai_ml": [
        {
            "title": "1. Math & Python Data Stack",
            "order": 1,
            "topics": ["Linear Algebra, Calculus & Probability", "Python, NumPy, Pandas & SQL", "EDA & Visualization"],
        },
        {
            "title": "2. Classical Machine Learning",
            "order": 2,
            "topics": ["Regression, Trees & XGBoost", "Cross-Validation & Feature Engineering", "End-to-End Scikit-Learn Pipeline"],
        },
        {
            "title": "3. Deep Learning & Generative AI",
            "order": 3,
            "topics": ["PyTorch Neural Networks & CNNs", "Transformers, Attention & Hugging Face", "LLM Fine-Tuning & Vector RAG Systems"],
        },
        {
            "title": "4. MLOps & AI Portfolio Jobs",
            "order": 4,
            "topics": ["FastAPI Model Serving & Docker", "Kaggle Portfolio & AI Interview Prep"],
        },
    ],
    "cyber_cloud": [
        {
            "title": "1. Linux & Networking Essentials",
            "order": 1,
            "topics": ["TCP/IP, DNS, HTTP & Firewalls", "Linux Administration & Bash Scripting", "Wireshark & Packet Analysis"],
        },
        {
            "title": "2. Cloud Infrastructure & DevOps",
            "order": 2,
            "topics": ["AWS Core (IAM, VPC, EC2, S3)", "Docker, Kubernetes & CI/CD", "Terraform IaC & Monitoring"],
        },
        {
            "title": "3. Offensive & Defensive Security",
            "order": 3,
            "topics": ["OWASP Top 10 & PortSwigger Labs", "Burp Suite, Nmap & Vulnerability Audits", "SOC, SIEM Logs & Incident Response"],
        },
        {
            "title": "4. Certifications & Placement Track",
            "order": 4,
            "topics": ["AWS CCP / Security+ Prep", "CTF Portfolio & Security Interview Drills"],
        },
    ],
    "ece": [
        {
            "title": "1. Digital & Analog Electronics Core",
            "order": 1,
            "topics": ["Boolean Logic, FSMs & Sequential Circuits", "CMOS, Op-Amps & Semiconductor Physics", "Signals, Systems & DSP Basics"],
        },
        {
            "title": "2. Embedded Systems & Firmware",
            "order": 2,
            "topics": ["Embedded C & ARM Cortex-M", "I2C, SPI, UART & Interrupt Drivers", "RTOS & IoT Hardware Project"],
        },
        {
            "title": "3. VLSI & Semiconductor Design",
            "order": 3,
            "topics": ["Verilog / SystemVerilog (HDLBits)", "RTL Synthesis & Static Timing Analysis", "FPGA Prototyping & Verification"],
        },
        {
            "title": "4. Core Hardware Placements & GATE",
            "order": 4,
            "topics": ["Resume with Silicon/IoT Projects", "Qualcomm/Intel/TI Interview & GATE ECE"],
        },
    ],
    "eee": [
        {
            "title": "1. Electrical Circuits & Machines",
            "order": 1,
            "topics": ["Network Theorems & AC Analysis", "Transformers, DC & Induction Machines", "Synchronous Machines & Testing"],
        },
        {
            "title": "2. Power Systems & Control",
            "order": 2,
            "topics": ["Load Flow, Faults & Switchgear Protection", "Control Systems, PID & Bode Plots", "Power Electronics: Converters & Inverters"],
        },
        {
            "title": "3. Modern Tools, EV & Renewables",
            "order": 3,
            "topics": ["MATLAB / Simulink & PSCAD Modeling", "EV Powertrains, BMS & Solar Microgrids", "PLC / SCADA Industrial Automation"],
        },
        {
            "title": "4. Core Placements, PSUs & GATE",
            "order": 4,
            "topics": ["Core Resume & Project Portfolio", "Siemens/ABB/PSU Interview & GATE EEE"],
        },
    ],
    "mechanical": [
        {
            "title": "1. Core Mechanics & Thermal Science",
            "order": 1,
            "topics": ["Strength of Materials & Machine Design", "Thermodynamics, Heat Transfer & Fluid Mech", "Engineering Drawing & GD&T"],
        },
        {
            "title": "2. CAD / CAM / CAE Simulation",
            "order": 2,
            "topics": ["SolidWorks / Fusion 360 3D Assemblies", "ANSYS FEA Structural Analysis", "CFD Flow & Thermal Simulations"],
        },
        {
            "title": "3. Manufacturing, EV & Robotics",
            "order": 3,
            "topics": ["CNC Machining, Quality & Lean/Six Sigma", "EV Chassis, Battery Thermal & Mechatronics"],
        },
        {
            "title": "4. Core Placements & Higher Studies",
            "order": 4,
            "topics": ["CAD Portfolio & Capstone Prototype", "Tata/Bosch/L&T/ISRO Interview & GATE ME"],
        },
    ],
    "civil": [
        {
            "title": "1. Structural & Material Foundations",
            "order": 1,
            "topics": ["Structural Analysis & Mechanics of Solids", "Concrete Technology & RCC Design", "Steel Structures & IS Codes"],
        },
        {
            "title": "2. Drafting, Modeling & BIM",
            "order": 2,
            "topics": ["AutoCAD 2D/3D Drafting", "STAAD.Pro / ETABS Structural Modeling", "Autodesk Revit & BIM Coordination"],
        },
        {
            "title": "3. Geotechnical, Survey & Site Engg",
            "order": 3,
            "topics": ["Soil Mechanics & Foundation Design", "Surveying, Total Station & Highways", "Quantity Estimation, BOQ & Primavera P6"],
        },
        {
            "title": "4. Infra Placements & Govt Exams",
            "order": 4,
            "topics": ["Site Internship & BIM Portfolio", "L&T/AECOM/PSU Interviews & GATE CE"],
        },
    ],
}


def _resolve_user_track(user: models.User) -> str:
    if user.student_class == "10th":
        return "board"
    if user.student_class == "inter":
        combined = f"{user.exam_track or ''} {user.board_or_stream or ''}".lower()
        return "neet" if ("neet" in combined or "bipc" in combined) else "jee"
    dom = (user.btech_domain or "cse").lower()
    return dom if dom in TRACK_ROADMAPS else "cse"


def generate_roadmap(db: Session, user_id: int) -> models.Roadmap:
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise ValueError("User not found")

    track_key = _resolve_user_track(user)
    stages_data = TRACK_ROADMAPS.get(track_key, TRACK_ROADMAPS["cse"])

    existing = db.query(models.Roadmap).filter(models.Roadmap.user_id == user_id).first()
    if existing:
        return existing

    onboarding = db.query(models.OnboardingProfile).filter(models.OnboardingProfile.user_id == user_id).first()
    goal_title = onboarding.goal if onboarding and onboarding.goal else f"NEXORA {track_key.upper()} Roadmap"

    roadmap = models.Roadmap(
        user_id=user_id,
        title=goal_title,
        goal=goal_title,
        student_class=user.student_class,
        track_key=track_key,
        progress=0,
    )
    db.add(roadmap)
    db.flush()

    for stage_info in stages_data:
        stage = models.RoadmapStage(
            roadmap_id=roadmap.id,
            title=stage_info["title"],
            order=stage_info["order"],
        )
        db.add(stage)
        db.flush()
        for idx, topic_title in enumerate(stage_info["topics"], start=1):
            topic = models.RoadmapTopic(
                stage_id=stage.id,
                title=topic_title,
                description=f"Master {topic_title} with structured study notes, practice and quizzes.",
                status="In Progress" if (stage_info["order"] == 1 and idx == 1) else ("Upcoming" if stage_info["order"] == 1 else "Locked"),
                estimated_duration_hours=10 if user.student_class == "10th" else 14,
                difficulty="Beginner" if stage_info["order"] == 1 else ("Intermediate" if stage_info["order"] <= 3 else "Advanced"),
                resources="[]",
                order=idx,
            )
            db.add(topic)

    db.commit()
    db.refresh(roadmap)
    return roadmap


def get_roadmap(db: Session, user_id: int, roadmap_id: int):
    return (
        db.query(models.Roadmap)
        .filter(models.Roadmap.id == roadmap_id, models.Roadmap.user_id == user_id)
        .first()
    )


def get_user_roadmap(db: Session, user_id: int):
    roadmap = db.query(models.Roadmap).filter(models.Roadmap.user_id == user_id).first()
    if not roadmap:
        roadmap = generate_roadmap(db, user_id)
    return roadmap
