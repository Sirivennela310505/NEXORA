export type StudentClassType = '10th' | 'inter' | 'btech';
export type BTechDomainKey = 'cse' | 'ai_ml' | 'cyber_cloud' | 'ece' | 'eee' | 'mechanical' | 'civil';
export type InterExamKey = 'jee_main' | 'jee_adv' | 'neet';

export interface Class10Subject {
  id: string;
  name: string;
  marksWeightage: number;
  color: string;
  keyChapters: string[];
  highYieldTip: string;
  recommendedResourceUrl: string;
  resourceLabel: string;
}

export interface ScholarshipItem {
  title: string;
  organizer: string;
  benefit: string;
  eligibility: string;
  window: string;
  url: string;
}

export interface StreamOptionAfter10th {
  stream: string;
  subjects: string;
  bestFor: string;
  futurePaths: string;
  targetExams: string;
}

export const CLASS_10_DATASET = {
  boardOptions: ['CBSE', 'ICSE', 'State Board (SSC)', 'NIOS'],
  targetOptions: ['Board 95%+ Excellence', 'Foundation JEE/NEET', 'Olympiads & NTSE'],
  subjects: [
    {
      id: 'math',
      name: 'Mathematics',
      marksWeightage: 80,
      color: 'from-cyan-500/20 to-blue-600/10 border-cyan-500/30',
      keyChapters: [
        'Real Numbers & Polynomials',
        'Pair of Linear & Quadratic Equations',
        'Arithmetic Progressions',
        'Triangles & Circles (Theorems)',
        'Trigonometry & Heights/Distances',
        'Coordinate Geometry & Statistics',
      ],
      highYieldTip: 'Practice every NCERT Exemplar proof & theorem step-by-step — Board awards marks for steps!',
      recommendedResourceUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
      resourceLabel: 'Khan Academy 10th Math',
    },
    {
      id: 'physics',
      name: 'Science — Physics',
      marksWeightage: 27,
      color: 'from-amber-500/20 to-orange-600/10 border-amber-500/30',
      keyChapters: [
        'Light: Reflection & Refraction',
        'Human Eye & Colourful World',
        'Electricity & Ohm’s Law',
        'Magnetic Effects of Electric Current',
      ],
      highYieldTip: 'Draw neat labeled ray diagrams (concave/convex) and memorize lens/mirror sign conventions.',
      recommendedResourceUrl: 'https://www.youtube.com/@PW-Foundation',
      resourceLabel: 'PW Foundation Physics',
    },
    {
      id: 'chemistry',
      name: 'Science — Chemistry',
      marksWeightage: 25,
      color: 'from-emerald-500/20 to-teal-600/10 border-emerald-500/30',
      keyChapters: [
        'Chemical Reactions & Equations',
        'Acids, Bases and Salts (pH)',
        'Metals and Non-Metals',
        'Carbon and its Compounds',
      ],
      highYieldTip: 'Keep a 1-page notebook sheet of balanced equations, reactivity series & functional groups.',
      recommendedResourceUrl: 'https://ncert.nic.in/textbook.php',
      resourceLabel: 'NCERT Chemistry Book',
    },
    {
      id: 'biology',
      name: 'Science — Biology',
      marksWeightage: 28,
      color: 'from-rose-500/20 to-pink-600/10 border-rose-500/30',
      keyChapters: [
        'Life Processes (Nutrition & Circulation)',
        'Control & Coordination',
        'How Do Organisms Reproduce?',
        'Heredity & Our Environment',
      ],
      highYieldTip: 'Practice labeled diagrams of heart, nephron, brain & flower structure for full 5-mark answers.',
      recommendedResourceUrl: 'https://ncert.nic.in/textbook.php',
      resourceLabel: 'NCERT Biology Diagrams',
    },
    {
      id: 'sst',
      name: 'Social Science',
      marksWeightage: 80,
      color: 'from-purple-500/20 to-indigo-600/10 border-purple-500/30',
      keyChapters: [
        'Nationalism in Europe & India',
        'Power Sharing & Federalism',
        'Resources, Agriculture & Industries',
        'Development, Money & Globalization',
      ],
      highYieldTip: 'Write answers in crisp bullet points with underlined keywords and practice India map marking.',
      recommendedResourceUrl: 'https://cbseacademic.nic.in/SQP_CLASSX_2024-25.html',
      resourceLabel: 'Official Sample Papers',
    },
    {
      id: 'english',
      name: 'English Language & Lit.',
      marksWeightage: 80,
      color: 'from-sky-500/20 to-indigo-600/10 border-sky-500/30',
      keyChapters: [
        'Reading Comprehension (Unseen)',
        'Formal Letter & Analytical Paragraph',
        'Grammar (Tenses, Modals, Reported Speech)',
        'First Flight & Footprints Literature',
      ],
      highYieldTip: 'Strictly follow CBSE/Board formats for formal letters & stay within word limits.',
      recommendedResourceUrl: 'https://www.youtube.com/c/DearSir1',
      resourceLabel: 'Dear Sir Grammar',
    },
  ] as Class10Subject[],
  scholarships: [
    {
      title: 'SOF National Science & Math Olympiad',
      organizer: 'Science Olympiad Foundation',
      benefit: 'Scholarships, Medals & Merit Certificates',
      eligibility: 'Class 10 (All Boards)',
      window: 'Sept – Nov',
      url: 'https://sofworld.org/',
    },
    {
      title: 'PM YASASVI / NMMS Scholarship',
      organizer: 'Ministry of Education, India',
      benefit: '₹12,000 – ₹75,000 / year',
      eligibility: 'Meritorious Class 9–10 Students',
      window: 'Check NSP Portal',
      url: 'https://scholarships.gov.in/',
    },
    {
      title: 'IOQM / NSEJS Junior Science Olympiad',
      organizer: 'HBCSE / IAPT',
      benefit: 'National Camp & International Gateway',
      eligibility: 'Strong Math & Science Aptitude',
      window: 'Aug – Oct',
      url: 'https://olympiads.hbcse.tifr.res.in/',
    },
  ] as ScholarshipItem[],
  streamsAfter10th: [
    {
      stream: 'MPC (Math, Physics, Chemistry)',
      subjects: 'Maths + Physics + Chemistry',
      bestFor: 'Engineering, Architecture, Defense, CS/AI, Data Science',
      futurePaths: 'B.Tech, B.Arch, NDA, B.Sc CS/Math',
      targetExams: 'JEE Main, JEE Advanced, BITSAT, State CETs',
    },
    {
      stream: 'BiPC (Biology, Physics, Chemistry)',
      subjects: 'Botany, Zoology + Physics + Chemistry',
      bestFor: 'Medicine, Healthcare, Biotech, Pharmacy, Research',
      futurePaths: 'MBBS, BDS, B.Pharm, Biotech, Nursing',
      targetExams: 'NEET UG, AIIMS Nursing, ICAR',
    },
    {
      stream: 'MEC / Commerce',
      subjects: 'Maths/Civics + Economics + Commerce',
      bestFor: 'Finance, Business, CA, Management, Law',
      futurePaths: 'CA, B.Com, BBA, Economics, LLB',
      targetExams: 'CA Foundation, CUET, IPMAT, CLAT',
    },
    {
      stream: 'Polytechnic Diploma (3 Years)',
      subjects: 'Core Practical Engineering',
      bestFor: 'Hands-on early engineering entry & lateral B.Tech',
      futurePaths: 'Junior Engineer Jobs or 2nd Yr B.Tech',
      targetExams: 'State POLYCET, ECET',
    },
  ] as StreamOptionAfter10th[],
  boardChecklist: [
    'Complete 100% of NCERT textbook exercises & in-text questions',
    'Solve the last 10 years of board Previous Year Question Papers (PYQs)',
    'Write at least 3 full 3-hour timed mock exams before pre-boards',
    'Maintain a concise Formula & Diagram Revision Handbook',
    'Practice neat presentation: underline key terms, draw margins & boxes for answers',
  ],
};

export interface InterExamBlueprint {
  key: InterExamKey;
  label: string;
  fullName: string;
  badge: string;
  conductingBody: string;
  totalMarks: string;
  duration: string;
  markingScheme: string;
  mode: string;
  targetScoreForTop: string;
  attemptsInfo: string;
  officialUrl: string;
  subjects: {
    name: string;
    weightage: string;
    doOrDieChapters: string[];
    topBooks: string[];
  }[];
  topColleges: { name: string; target: string }[];
  resources: { title: string; provider: string; url: string; type: string }[];
}

export const INTER_EXAM_DATASETS: Record<InterExamKey, InterExamBlueprint> = {
  jee_main: {
    key: 'jee_main',
    label: 'JEE Mains',
    fullName: 'JEE Main (Session 1 & Session 2)',
    badge: 'Engineering Entrance',
    conductingBody: 'National Testing Agency (NTA)',
    totalMarks: '300 Marks (75 Qs)',
    duration: '3 Hours (180 mins)',
    markingScheme: '+4 Correct, −1 Incorrect',
    mode: 'Computer-Based Test (CBT)',
    targetScoreForTop: '185+ / 300 (99+ Percentile)',
    attemptsInfo: '2 Sessions/Year (Jan & April)',
    officialUrl: 'https://jeemain.nta.ac.in/',
    subjects: [
      {
        name: 'Mathematics (100 Marks)',
        weightage: '33%',
        doOrDieChapters: [
          'Matrices & Determinants',
          'Vectors & 3D Geometry',
          'Sequences, Series & Binomial',
          'Definite Integration & Differential Eq.',
          'Probability & Statistics',
        ],
        topBooks: ['NCERT + Exemplar', 'Cengage Algebra/Calculus', '45-Yr JEE Main PYQs (MARKS)'],
      },
      {
        name: 'Physics (100 Marks)',
        weightage: '33%',
        doOrDieChapters: [
          'Modern Physics & Semiconductors',
          'Current Electricity & Capacitors',
          'Electrostatics & Magnetism',
          'Ray Optics & Wave Optics',
          'Thermodynamics & KTG',
        ],
        topBooks: ['H.C. Verma (Vol 1 & 2)', 'Physics Galaxy Revision', 'NTA JEE Main PYQs'],
      },
      {
        name: 'Chemistry (100 Marks)',
        weightage: '33%',
        doOrDieChapters: [
          'Coordination Compounds & Bonding',
          'Electrochemistry & Chemical Kinetics',
          'Solutions & Thermodynamics',
          'GOC, Aldehydes, Ketones & Amines',
          'p/d/f-Block Periodic Trends',
        ],
        topBooks: ['NCERT Line-by-Line (Inorganic)', 'N. Avasthi (Physical)', 'M.S. Chouhan (Organic)'],
      },
    ],
    topColleges: [
      { name: 'NIT Trichy / Surathkal / Warangal', target: '99.4+ %ile (CSE) / 97.5+ (Core)' },
      { name: 'IIIT Hyderabad / Bangalore / Allahabad', target: '99.5+ %ile' },
      { name: 'DTU / NSUT / NIT Calicut', target: '98.5+ %ile' },
      { name: 'JEE Advanced Qualification Cutoff', target: '~93+ %ile (General)' },
    ],
    resources: [
      { title: 'MARKS App — Chapterwise JEE Main PYQs', provider: 'MathonGo', url: 'https://web.getmarks.app', type: 'Practice' },
      { title: 'Mohit Tyagi Full PCM Lectures', provider: 'Competishun', url: 'https://www.youtube.com/c/MohitTyagi', type: 'Video' },
      { title: 'Physics Galaxy Concept Checklist', provider: 'Ashish Arora', url: 'https://www.youtube.com/c/physicsgalaxy74', type: 'Video' },
      { title: 'NTA Official CBT Mock Portal', provider: 'NTA', url: 'https://www.nta.ac.in/quiz', type: 'Mock' },
    ],
  },
  jee_adv: {
    key: 'jee_adv',
    label: 'JEE Advanced',
    fullName: 'JEE Advanced (IIT Entrance)',
    badge: 'Premier IIT Track',
    conductingBody: 'Organizing IIT (Annual)',
    totalMarks: '360 Marks (Paper 1 + 2)',
    duration: '6 Hours (2 × 3 Hr Papers)',
    markingScheme: 'Partial + Multi-Correct + Numerical',
    mode: 'Computer-Based Test (CBT)',
    targetScoreForTop: '140–210+ / 360 (Top 5,000 AIR)',
    attemptsInfo: 'Max 2 Consecutive Years (May)',
    officialUrl: 'https://jeeadv.ac.in/',
    subjects: [
      {
        name: 'Mathematics (Multi-Concept)',
        weightage: '33%',
        doOrDieChapters: [
          'Calculus (Limits, AOD, Definite Int.)',
          'Complex Numbers & Matrices',
          'Conic Sections (Mixed Locus)',
          'Probability & Combinatorics',
        ],
        topBooks: ['Black Book (Vikas Gupta)', 'Cengage / Arihant', '45-Yr Disha Adv PYQs'],
      },
      {
        name: 'Physics (Deep Derivation)',
        weightage: '33%',
        doOrDieChapters: [
          'Rotational Dynamics & COM',
          'Electrodynamics & EMI',
          'Fluid Mechanics & Thermo',
          'Modern Physics & Optics',
        ],
        topBooks: ['I.E. Irodov (Selected)', 'Physics Galaxy (Adv)', 'Pathfinder Physics'],
      },
      {
        name: 'Chemistry (Mechanistic)',
        weightage: '33%',
        doOrDieChapters: [
          'Reaction Mechanisms & Stereochemistry',
          'Ionic & Chemical Equilibrium',
          'Coordination & Qualitative Analysis',
          'Electrochemistry & Solid State',
        ],
        topBooks: ['M.S. Chouhan (Adv)', 'Neeraj Kumar (Physical)', 'J.D. Lee (Concise)'],
      },
    ],
    topColleges: [
      { name: 'IIT Bombay / Delhi / Madras (CSE)', target: 'AIR < 150' },
      { name: 'IIT Kanpur / Kharagpur / Roorkee', target: 'AIR < 1,200 (Top Branches)' },
      { name: 'IIT Hyderabad / Guwahati / BHU', target: 'AIR < 3,500' },
      { name: 'All 23 IITs (Core Branches)', target: 'AIR < 15,000' },
    ],
    resources: [
      { title: 'JEE Advanced Official Past Papers', provider: 'IIT / JEE Adv', url: 'https://jeeadv.ac.in/archive.html', type: 'PYQ' },
      { title: 'Disha 45-Yr Chapterwise Adv Series', provider: 'Disha Publications', url: 'https://dishapublication.com/collections/iit-jee-books', type: 'Book' },
      { title: 'Physics Galaxy Advanced Illustrations', provider: 'Ashish Arora', url: 'https://www.youtube.com/c/physicsgalaxy74', type: 'Video' },
    ],
  },
  neet: {
    key: 'neet',
    label: 'NEET UG',
    fullName: 'NEET UG (National Medical Entrance)',
    badge: 'Medical / MBBS Track',
    conductingBody: 'National Testing Agency (NTA)',
    totalMarks: '720 Marks (180 Qs)',
    duration: '3 Hours 20 mins (OMR)',
    markingScheme: '+4 Correct, −1 Incorrect',
    mode: 'Offline Pen & Paper (OMR)',
    targetScoreForTop: '650+ / 720 (Govt. MBBS Seat)',
    attemptsInfo: 'Annual Exam (May)',
    officialUrl: 'https://exams.nta.ac.in/NEET/',
    subjects: [
      {
        name: 'Biology — Botany & Zoology (360 Marks)',
        weightage: '50%',
        doOrDieChapters: [
          'Molecular Basis of Inheritance & Genetics',
          'Human Physiology (Neural, Endocrine, Heart)',
          'Biotechnology & Applications',
          'Cell Cycle, Biomolecules & Plant Phys.',
          'Ecology, Evolution & Human Reproduction',
        ],
        topBooks: ['NCERT Class 11 & 12 (Bible — 95%+)', 'MTG Fingertips Biology', '36-Yr NEET PYQs'],
      },
      {
        name: 'Chemistry (180 Marks)',
        weightage: '25%',
        doOrDieChapters: [
          'Chemical Bonding & Coordination',
          'GOC, Hydrocarbons & Biomolecules',
          'Equilibrium & Electrochemistry',
          'p/d/f-Block NCERT Tables',
        ],
        topBooks: ['NCERT Text + Exemplar', 'Pankaj Sir Revision Notes', 'MTG Chemistry'],
      },
      {
        name: 'Physics (180 Marks)',
        weightage: '25%',
        doOrDieChapters: [
          'Modern Physics & Semiconductors',
          'Current Electricity & Ray Optics',
          'Kinematics, NLM & Work-Energy',
          'Electrostatics & Magnetism',
        ],
        topBooks: ['NCERT Solved Examples', 'DC Pandey (Objective)', 'PW NEET Formula Sheet'],
      },
    ],
    topColleges: [
      { name: 'AIIMS New Delhi', target: '705+ / 720 (AIR < 55)' },
      { name: 'Top AIIMS / JIPMER / MAMC', target: '680+ / 720' },
      { name: 'State Govt Medical Colleges (GMC)', target: '620–655+ / 720' },
      { name: 'BDS / BAMS / Allied Health', target: '480–580+ / 720' },
    ],
    resources: [
      { title: 'NEET Biology Line-by-Line NCERT', provider: 'Dr. Anand Mani', url: 'https://www.youtube.com/c/DrAnandManiBiology', type: 'Video' },
      { title: 'Physics Wallah NEET Crash & Concepts', provider: 'Physics Wallah', url: 'https://www.youtube.com/c/PhysicsWallah', type: 'Video' },
      { title: 'MARKS App 36-Yr NEET PYQs', provider: 'MathonGo', url: 'https://web.getmarks.app', type: 'Practice' },
      { title: 'Official NCERT Biology PDFs', provider: 'NCERT', url: 'https://ncert.nic.in/textbook.php', type: 'Book' },
    ],
  },
};

export interface BTechDomainBlueprint {
  key: BTechDomainKey;
  shortLabel: string;
  fullName: string;
  tagline: string;
  salaryRange: string;
  demandLevel: 'Very High' | 'High' | 'Growing';
  accent: string;
  coreSubjects: { name: string; importance: string; level: 'Critical' | 'High' | 'Core' }[];
  mustHaveTools: string[];
  certifications: { name: string; provider: string; free: boolean; url: string }[];
  projectIdeas: { level: string; title: string; impact: string }[];
  howToGetJobSteps: { step: number; title: string; detail: string; timeline: string }[];
  targetRoles: { role: string; salary: string; focus: string }[];
  topCompanies: string[];
  jobPortals: { name: string; url: string }[];
  interviewChecklist: string[];
  resources: { title: string; provider: string; url: string; type: string }[];
}

export const BTECH_DOMAINS_LIST: { key: BTechDomainKey; label: string; desc: string }[] = [
  { key: 'cse', label: 'CSE / Software Engineering', desc: 'DSA, Full-Stack, System Design & Product SDE' },
  { key: 'ai_ml', label: 'AI / ML & Data Science', desc: 'Python, Deep Learning, LLMs, RAG & MLOps' },
  { key: 'cyber_cloud', label: 'Cybersecurity & Cloud', desc: 'AWS/Azure, DevOps, AppSec, SOC & Pentesting' },
  { key: 'ece', label: 'ECE (Electronics & Comm)', desc: 'VLSI, Verilog, Embedded C, ARM & Semiconductors' },
  { key: 'eee', label: 'EEE (Electrical Engg)', desc: 'Power Systems, EV Drives, Control & Automation' },
  { key: 'mechanical', label: 'Mechanical Engineering', desc: 'CAD/CAM, FEA/CFD, Thermal, EV & Robotics' },
  { key: 'civil', label: 'Civil Engineering', desc: 'Structural RCC, AutoCAD, Revit BIM & Infra' },
];

export const BTECH_DOMAIN_DATASETS: Record<BTechDomainKey, BTechDomainBlueprint> = {
  cse: {
    key: 'cse',
    shortLabel: 'CSE / Software',
    fullName: 'Computer Science & Software Engineering',
    tagline: 'Master problem-solving, core CS fundamentals, production projects & crack top SDE offers.',
    salaryRange: '₹6 – ₹45+ LPA (Fresher)',
    demandLevel: 'Very High',
    accent: 'cyan',
    coreSubjects: [
      { name: 'Data Structures & Algorithms', importance: 'Mandatory for 90% of coding rounds & product interviews', level: 'Critical' },
      { name: 'DBMS & SQL', importance: 'Indexing, ACID, joins, normalization & schema design', level: 'Critical' },
      { name: 'Operating Systems', importance: 'Processes, threads, deadlocks, paging & scheduling', level: 'High' },
      { name: 'Computer Networks', importance: 'HTTP/HTTPS, TCP/UDP, DNS, REST & sockets', level: 'High' },
      { name: 'OOP & Design Patterns', importance: 'SOLID principles, clean code & LLD interviews', level: 'Core' },
    ],
    mustHaveTools: ['Git & GitHub', 'TypeScript / React', 'Node.js or FastAPI', 'PostgreSQL / Redis', 'Docker', 'Linux CLI'],
    certifications: [
      { name: 'CS50x Introduction to CS', provider: 'Harvard', free: true, url: 'https://cs50.harvard.edu/x/' },
      { name: 'Full Stack Open', provider: 'Univ. of Helsinki', free: true, url: 'https://fullstackopen.com/en/' },
      { name: 'AWS Certified Cloud Practitioner', provider: 'AWS', free: false, url: 'https://aws.amazon.com/certification/' },
    ],
    projectIdeas: [
      { level: 'Beginner', title: 'Full-Stack Task Manager with JWT Auth & PostgreSQL', impact: 'Proves CRUD, auth & deployment skills' },
      { level: 'Intermediate', title: 'Real-Time Collaborative Code/Notes App (WebSockets)', impact: 'Shows concurrency, state sync & scaling' },
      { level: 'Capstone', title: 'Distributed URL Shortener or SaaS with Redis Caching & CI/CD', impact: 'Stands out in SDE backend interviews' },
    ],
    howToGetJobSteps: [
      { step: 1, title: 'Master 1 Language + DSA Patterns', detail: 'Pick C++/Java/Python and solve 250–350 curated problems (Striver A2Z / NeetCode 150).', timeline: 'Months 1–4' },
      { step: 2, title: 'Build 2–3 Deployed Full-Stack Projects', detail: 'Ship real apps with authentication, databases, clean UI, READMEs & live URLs.', timeline: 'Months 3–6' },
      { step: 3, title: 'Lock In CS Fundamentals + System Design', detail: 'Prepare OS, DBMS, SQL queries, CN and high-level design basics (caching, queues).', timeline: 'Months 5–7' },
      { step: 4, title: 'Win Internships, GSoC or Hackathons', detail: 'Apply early for summer internships, Smart India Hackathon & open-source contributions.', timeline: 'Pre-Final Yr' },
      { step: 5, title: 'Optimize Resume, Referrals & Apply Daily', detail: 'Use 1-page ATS resume with metrics; ask alumni on LinkedIn for referrals & run mock interviews.', timeline: 'Final Year' },
    ],
    targetRoles: [
      { role: 'Software Development Engineer (SDE-1)', salary: '₹10 – ₹35 LPA', focus: 'DSA + System Design + Backend' },
      { role: 'Full-Stack Web Developer', salary: '₹6 – ₹20 LPA', focus: 'React + APIs + Databases' },
      { role: 'Backend / Platform Engineer', salary: '₹8 – ₹28 LPA', focus: 'Microservices + SQL + Docker' },
      { role: 'QA Automation / SDET', salary: '₹5 – ₹14 LPA', focus: 'Testing + CI/CD + Scripting' },
    ],
    topCompanies: ['Google', 'Microsoft', 'Amazon', 'Razorpay', 'Atlassian', 'Flipkart', 'Adobe', 'Infosys / TCS Digital'],
    jobPortals: [
      { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
      { name: 'Wellfound (Startups)', url: 'https://wellfound.com/jobs' },
      { name: 'Internshala', url: 'https://internshala.com/' },
      { name: 'Unstop Hackathons & Jobs', url: 'https://unstop.com/' },
    ],
    interviewChecklist: [
      'Solve 150+ LeetCode Mediums covering Arrays, Trees, Graphs & DP',
      'Explain time & space complexity clearly while coding out loud',
      'Write clean SQL queries (JOINs, GROUP BY, Window Functions)',
      'Be ready to deep-dive every bullet point on your 1-page resume',
      'Prepare 5 STAR-format behavioral stories (conflict, bug, leadership)',
    ],
    resources: [
      { title: 'Striver A2Z DSA Sheet', provider: 'take U forward', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/', type: 'Course' },
      { title: 'NeetCode 150 Practice', provider: 'NeetCode', url: 'https://neetcode.io/practice', type: 'Practice' },
      { title: 'System Design Primer', provider: 'GitHub', url: 'https://github.com/donnemartin/system-design-primer', type: 'Docs' },
    ],
  },
  ai_ml: {
    key: 'ai_ml',
    shortLabel: 'AI / ML & DS',
    fullName: 'AI, Machine Learning & Data Science',
    tagline: 'From math & Python pipelines to deep learning, LLMs, RAG systems and production MLOps.',
    salaryRange: '₹8 – ₹40+ LPA (Fresher)',
    demandLevel: 'Very High',
    accent: 'purple',
    coreSubjects: [
      { name: 'Linear Algebra, Calculus & Probability', importance: 'Core intuition behind gradients, matrices & Bayes', level: 'Critical' },
      { name: 'Python, Pandas & SQL', importance: 'Daily toolkit for cleaning & analyzing real datasets', level: 'Critical' },
      { name: 'Supervised & Unsupervised ML', importance: 'Trees, XGBoost, SVMs, clustering & eval metrics', level: 'Critical' },
      { name: 'Deep Learning & Transformers', importance: 'PyTorch, CNNs, self-attention & fine-tuning', level: 'High' },
      { name: 'MLOps & GenAI / RAG', importance: 'Vector DBs, FastAPI serving & monitoring drift', level: 'High' },
    ],
    mustHaveTools: ['Python', 'PyTorch', 'Scikit-Learn', 'Pandas / SQL', 'Hugging Face', 'LangChain / ChromaDB', 'Docker'],
    certifications: [
      { name: 'Machine Learning Specialization', provider: 'DeepLearning.AI', free: true, url: 'https://www.deeplearning.ai/' },
      { name: 'Hugging Face LLM & Agents', provider: 'Hugging Face', free: true, url: 'https://huggingface.co/learn' },
      { name: 'Kaggle Micro-Courses', provider: 'Kaggle', free: true, url: 'https://www.kaggle.com/learn' },
    ],
    projectIdeas: [
      { level: 'Beginner', title: 'End-to-End Customer Churn Predictor + Streamlit UI', impact: 'Shows EDA, feature eng & deployment' },
      { level: 'Intermediate', title: 'Medical Image Classifier using Transfer Learning (PyTorch)', impact: 'Proves deep learning evaluation skills' },
      { level: 'Capstone', title: 'Document QA Assistant using Vector RAG + FastAPI', impact: 'Directly matches current GenAI hiring' },
    ],
    howToGetJobSteps: [
      { step: 1, title: 'Build Rock-Solid Python, SQL & Stats', detail: 'Complete Pandas, NumPy, SQL joins and probability basics with mini notebooks.', timeline: 'Months 1–2' },
      { step: 2, title: 'Master Classical ML + Kaggle Projects', detail: 'Train, cross-validate and interpret XGBoost/Scikit-learn models on real datasets.', timeline: 'Months 3–5' },
      { step: 3, title: 'Ship PyTorch & GenAI / RAG Apps', detail: 'Deploy an LLM RAG app or CV model with FastAPI, Docker & evaluation benchmarks.', timeline: 'Months 5–8' },
      { step: 4, title: 'Publish Portfolio, Blogs & Kaggle Medals', detail: 'Recruiters verify applied ML via GitHub notebooks, demos & Hugging Face Spaces.', timeline: 'Pre-Final Yr' },
      { step: 5, title: 'Target Analyst -> ML Engineer Roles', detail: 'Apply to Data Analyst, Junior DS & Applied AI internships across startups & GCCs.', timeline: 'Final Year' },
    ],
    targetRoles: [
      { role: 'Machine Learning Engineer', salary: '₹10 – ₹35 LPA', focus: 'PyTorch + MLOps + Software Engg' },
      { role: 'Generative AI / LLM Engineer', salary: '₹12 – ₹38 LPA', focus: 'RAG + Fine-Tuning + Agents' },
      { role: 'Data Scientist', salary: '₹8 – ₹24 LPA', focus: 'Statistics + ML + Storytelling' },
      { role: 'Data Analyst / BI Engineer', salary: '₹5 – ₹12 LPA', focus: 'SQL + Python + PowerBI/Tableau' },
    ],
    topCompanies: ['NVIDIA', 'Microsoft', 'Amazon', 'Google DeepMind', 'Fractal', 'Mu Sigma', 'Swiggy AI', 'Adobe Research'],
    jobPortals: [
      { name: 'Kaggle Jobs / Competitions', url: 'https://www.kaggle.com/' },
      { name: 'Hugging Face Careers', url: 'https://huggingface.co/jobs' },
      { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
      { name: 'Wellfound AI Startups', url: 'https://wellfound.com/jobs' },
    ],
    interviewChecklist: [
      'Explain bias-variance tradeoff, regularization & overfitting clearly',
      'Compare Precision, Recall, F1, ROC-AUC on imbalanced datasets',
      'Code basic SQL aggregations & Python algorithmic problems',
      'Walk through Transformer self-attention & RAG retrieval step-by-step',
      'Present business impact metrics from your deployed ML projects',
    ],
    resources: [
      { title: 'fast.ai Deep Learning for Coders', provider: 'fast.ai', url: 'https://course.fast.ai/', type: 'Course' },
      { title: 'Hugging Face Learn', provider: 'Hugging Face', url: 'https://huggingface.co/learn', type: 'Course' },
      { title: 'Kaggle Learn', provider: 'Kaggle', url: 'https://www.kaggle.com/learn', type: 'Practice' },
    ],
  },
  cyber_cloud: {
    key: 'cyber_cloud',
    shortLabel: 'Cyber & Cloud',
    fullName: 'Cybersecurity, Cloud & DevOps Engineering',
    tagline: 'Defend infrastructure, automate scalable cloud systems & launch high-demand security careers.',
    salaryRange: '₹7 – ₹30+ LPA (Fresher)',
    demandLevel: 'Very High',
    accent: 'emerald',
    coreSubjects: [
      { name: 'Linux & Networking (TCP/IP)', importance: 'Non-negotiable foundation for cloud & security ops', level: 'Critical' },
      { name: 'OWASP Top 10 & AppSec', importance: 'SQLi, XSS, CSRF, SSRF & authentication defenses', level: 'Critical' },
      { name: 'AWS / Azure Cloud Architecture', importance: 'IAM, VPC, EC2, S3, Lambda & least-privilege security', level: 'Critical' },
      { name: 'Docker, Kubernetes & CI/CD', importance: 'Container orchestration & automated secure deploys', level: 'High' },
      { name: 'SIEM & Incident Response', importance: 'Log analysis, detection engineering & SOC workflows', level: 'High' },
    ],
    mustHaveTools: ['Linux', 'Wireshark / Nmap', 'Burp Suite', 'AWS / Terraform', 'Docker / K8s', 'GitHub Actions', 'Splunk'],
    certifications: [
      { name: 'AWS Cloud Practitioner / Solutions Architect', provider: 'AWS', free: false, url: 'https://skillbuilder.aws/' },
      { name: 'TryHackMe SOC Level 1', provider: 'TryHackMe', free: true, url: 'https://tryhackme.com/' },
      { name: 'CompTIA Security+ (Industry Standard)', provider: 'CompTIA', free: false, url: 'https://www.comptia.org/' },
    ],
    projectIdeas: [
      { level: 'Beginner', title: 'Hardened Linux Web Server + Automated Backup Scripts', impact: 'Shows sysadmin & firewall mastery' },
      { level: 'Intermediate', title: 'CI/CD Pipeline with Security Scanning (Trivy + GitHub Actions)', impact: 'Demonstrates DevSecOps maturity' },
      { level: 'Capstone', title: 'Terraform Multi-Tier AWS VPC + SIEM Log Alert Dashboard', impact: 'Interview-ready cloud security architecture' },
    ],
    howToGetJobSteps: [
      { step: 1, title: 'Master Linux, Bash & Networking', detail: 'Practice subnetting, DNS, HTTP, SSH and daily Linux CLI operations.', timeline: 'Months 1–2' },
      { step: 2, title: 'Complete Interactive Security Labs', detail: 'Finish TryHackMe Pre-Security and PortSwigger Web Security Academy labs.', timeline: 'Months 3–5' },
      { step: 3, title: 'Build Cloud & DevOps Automation', detail: 'Deploy Dockerized apps on AWS with Terraform & GitHub Actions pipelines.', timeline: 'Months 5–7' },
      { step: 4, title: 'Earn 1 Recognized Certification + CTFs', detail: 'Add AWS CCP/SAA or Security+ plus active CTF write-ups on GitHub.', timeline: 'Pre-Final Yr' },
      { step: 5, title: 'Apply to SOC, Cloud & DevOps Trainee Roles', detail: 'Target cybersecurity consultancies, fintechs & cloud-native product teams.', timeline: 'Final Year' },
    ],
    targetRoles: [
      { role: 'SOC Analyst / Blue Team', salary: '₹5 – ₹12 LPA', focus: 'SIEM + Threat Monitoring' },
      { role: 'Cloud / DevOps Engineer', salary: '₹7 – ₹22 LPA', focus: 'AWS + Docker + K8s + IaC' },
      { role: 'AppSec / Penetration Tester', salary: '₹8 – ₹24 LPA', focus: 'OWASP + Burp Suite + Audits' },
      { role: 'Site Reliability Engineer (SRE)', salary: '₹10 – ₹28 LPA', focus: 'Observability + Linux + Scale' },
    ],
    topCompanies: ['Palo Alto Networks', 'CrowdStrike', 'AWS', 'Cloudflare', 'Zscaler', 'Deloitte Cyber', 'EY', 'Cisco'],
    jobPortals: [
      { name: 'TryHackMe / CTFtime', url: 'https://ctftime.org/' },
      { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
      { name: 'Bugcrowd / HackerOne', url: 'https://www.hackerone.com/' },
      { name: 'AWS Student Careers', url: 'https://www.amazon.jobs/' },
    ],
    interviewChecklist: [
      'Explain HTTPS TLS handshake, DNS resolution & TCP 3-way handshake',
      'Describe how to prevent SQLi, XSS, CSRF & IDOR attacks',
      'Design a least-privilege IAM policy & secure VPC subnet architecture',
      'Troubleshoot Docker container crashes, Linux permissions & ports',
      'Present 2 detailed write-ups from PortSwigger or CTF labs',
    ],
    resources: [
      { title: 'PortSwigger Web Security Academy', provider: 'PortSwigger', url: 'https://portswigger.net/web-security', type: 'Labs' },
      { title: 'TryHackMe Pathways', provider: 'TryHackMe', url: 'https://tryhackme.com/', type: 'Labs' },
      { title: 'AWS Skill Builder', provider: 'AWS', url: 'https://skillbuilder.aws/', type: 'Course' },
    ],
  },
  ece: {
    key: 'ece',
    shortLabel: 'ECE Core',
    fullName: 'Electronics & Communication Engineering',
    tagline: 'Bridge silicon hardware, VLSI chip design, embedded firmware & high-paying semiconductor roles.',
    salaryRange: '₹6 – ₹32 LPA (Core / VLSI)',
    demandLevel: 'High',
    accent: 'amber',
    coreSubjects: [
      { name: 'Digital Electronics & FSMs', importance: 'Core backbone of VLSI, ASIC & FPGA interviews', level: 'Critical' },
      { name: 'Verilog / SystemVerilog', importance: 'Essential HDL for RTL design & verification jobs', level: 'Critical' },
      { name: 'Embedded C & Microcontrollers', importance: 'Firmware drivers, ARM Cortex, interrupts & RTOS', level: 'Critical' },
      { name: 'Analog Electronics & CMOS', importance: 'Op-amps, MOSFETs, timing analysis & IC basics', level: 'High' },
      { name: 'Signals, Systems & Comm.', importance: 'DSP, FFT, modulation & 5G/RF fundamentals', level: 'Core' },
    ],
    mustHaveTools: ['Verilog / ModelSim', 'STM32 / Arduino / ESP32', 'Embedded C', 'MATLAB', 'KiCad (PCB)', 'Linux'],
    certifications: [
      { name: 'HDLBits Verilog Mastery', provider: 'HDLBits', free: true, url: 'https://hdlbits.01xz.net/wiki/Main_Page' },
      { name: 'NPTEL Digital IC / VLSI Design', provider: 'IIT Madras', free: true, url: 'https://nptel.ac.in/' },
      { name: 'MathWorks Signal Processing Onramp', provider: 'MathWorks', free: true, url: 'https://matlabacademy.mathworks.com/' },
    ],
    projectIdeas: [
      { level: 'Beginner', title: 'STM32 / ESP32 Smart Sensor Node with I2C/SPI + MQTT', impact: 'Proves real peripheral driver coding' },
      { level: 'Intermediate', title: 'Custom 4-Layer PCB Power & Sensor Board in KiCad', impact: 'Differentiates hardware resumes immediately' },
      { level: 'Capstone', title: '32-bit Pipelined RISC-V Processor Core in Verilog HDL', impact: 'Gold-standard VLSI interview project' },
    ],
    howToGetJobSteps: [
      { step: 1, title: 'Choose Your Lane: VLSI vs Embedded vs IT', detail: 'Decide early between silicon/RTL, firmware/IoT, or software SDE tracks.', timeline: '2nd Year' },
      { step: 2, title: 'Master Digital Logic + C / Verilog', detail: 'Solve all 180+ HDLBits problems or master bare-metal Embedded C pointers & registers.', timeline: 'Months 3–6' },
      { step: 3, title: 'Build 2 Real Hardware / RTL Projects', detail: 'Verify designs with testbenches, waveforms, or working microcontroller prototypes.', timeline: 'Months 5–8' },
      { step: 4, title: 'Prepare STA, Protocols & GATE ECE', detail: 'Review setup/hold violations, I2C/SPI/UART/AXI & optionally target GATE for M.Tech/PSUs.', timeline: 'Pre-Final Yr' },
      { step: 5, title: 'Apply to Semiconductor & Core Internships', detail: 'Track Qualcomm, Intel, TI, AMD, Nvidia Hardware & Bosch campus/off-campus drives.', timeline: 'Final Year' },
    ],
    targetRoles: [
      { role: 'VLSI Design / Verification Engineer', salary: '₹10 – ₹32 LPA', focus: 'Verilog / UVM / STA' },
      { role: 'Embedded Firmware Engineer', salary: '₹6 – ₹20 LPA', focus: 'C / ARM / RTOS / Drivers' },
      { role: 'SoC / Silicon Validation Engineer', salary: '₹8 – ₹24 LPA', focus: 'Hardware Debug + Python' },
      { role: 'IoT / Hardware Design Engineer', salary: '₹5 – ₹15 LPA', focus: 'PCB + Sensors + Protocols' },
    ],
    topCompanies: ['Qualcomm', 'Intel', 'Texas Instruments', 'AMD', 'NVIDIA', 'Synopsys', 'Bosch', 'Samsung R&D'],
    jobPortals: [
      { name: 'Qualcomm University Careers', url: 'https://careers.qualcomm.com/' },
      { name: 'Intel Student Jobs', url: 'https://jobs.intel.com/' },
      { name: 'LinkedIn Core ECE Jobs', url: 'https://www.linkedin.com/jobs/' },
      { name: 'GATE / PSU Opportunities', url: 'https://nptel.ac.in/' },
    ],
    interviewChecklist: [
      'Solve setup/hold time violation & clock-domain crossing problems',
      'Write clean synthesizable Verilog for FSMs, counters & FIFOs',
      'Explain volatile keyword, bit manipulation & ISRs in Embedded C',
      'Compare SPI vs I2C vs UART timing, wires & use cases',
      'Showcase simulation waveforms or PCB schematics from your projects',
    ],
    resources: [
      { title: 'HDLBits Verilog Practice', provider: 'HDLBits', url: 'https://hdlbits.01xz.net/wiki/Main_Page', type: 'Practice' },
      { title: 'FastBit Embedded Brain Academy', provider: 'YouTube', url: 'https://www.youtube.com/@FastBitEmbeddedBrainAcademy', type: 'Video' },
      { title: 'All About Circuits Textbook', provider: 'AAC', url: 'https://www.allaboutcircuits.com/textbook/', type: 'Docs' },
    ],
  },
  eee: {
    key: 'eee',
    shortLabel: 'EEE Core',
    fullName: 'Electrical & Electronics Engineering',
    tagline: 'Power the future with smart grids, EV powertrains, industrial automation & PSU/core careers.',
    salaryRange: '₹5.5 – ₹18 LPA (Core / PSU)',
    demandLevel: 'High',
    accent: 'sky',
    coreSubjects: [
      { name: 'Electrical Machines', importance: 'Transformers, induction motors & synchronous machines', level: 'Critical' },
      { name: 'Power Systems & Protection', importance: 'Load flow, fault analysis, relays & smart grids', level: 'Critical' },
      { name: 'Power Electronics & Drives', importance: 'Converters, inverters, PWM & EV motor control', level: 'Critical' },
      { name: 'Control Systems', importance: 'Transfer functions, Bode/Nyquist & PID tuning', level: 'High' },
      { name: 'Circuit Theory & Networks', importance: 'Foundation for every EEE exam & core interview', level: 'Core' },
    ],
    mustHaveTools: ['MATLAB / Simulink', 'ETAP / PSCAD', 'AutoCAD Electrical', 'PLC / SCADA', 'Embedded C'],
    certifications: [
      { name: 'MATLAB & Simulink Onramp', provider: 'MathWorks', free: true, url: 'https://matlabacademy.mathworks.com/' },
      { name: 'NPTEL Power Systems & EV Drives', provider: 'IIT / NPTEL', free: true, url: 'https://nptel.ac.in/' },
    ],
    projectIdeas: [
      { level: 'Beginner', title: 'Solar MPPT Charge Controller Simulation in Simulink', impact: 'Shows renewable & power electronics skills' },
      { level: 'Intermediate', title: 'BLDC Motor Control & EV Battery Management System (BMS)', impact: 'Targets India’s booming EV industry' },
      { level: 'Capstone', title: 'Microgrid Fault Detection & Protection Relay Prototype', impact: 'Ideal for Siemens/ABB/PSU interviews' },
    ],
    howToGetJobSteps: [
      { step: 1, title: 'Solidify Machines, Power & Circuits', detail: 'Build visual clarity on phasor diagrams, equivalent circuits & power equations.', timeline: '2nd–3rd Year' },
      { step: 2, title: 'Master MATLAB / Simulink + PLC', detail: 'Simulate real converters, solar inverters & PID controllers with certificates.', timeline: 'Months 3–6' },
      { step: 3, title: 'Build 1 EV / Renewable / Automation Project', detail: 'Document waveforms, efficiency metrics & hardware/simulation trade-offs.', timeline: 'Months 5–8' },
      { step: 4, title: 'Prepare GATE EEE for PSUs & Top M.Tech', detail: 'Top GATE scores unlock PowerGrid, NTPC, BHEL, IOCL & IISc/IIT roles.', timeline: 'Pre-Final Yr' },
      { step: 5, title: 'Apply to Core OEMs & EV Startups', detail: 'Target Siemens, Schneider, ABB, Ather, Ola Electric & L&T Energy.', timeline: 'Final Year' },
    ],
    targetRoles: [
      { role: 'Electrical Design / GET Engineer', salary: '₹5.5 – ₹12 LPA', focus: 'Power Systems + AutoCAD' },
      { role: 'EV Powertrain / BMS Engineer', salary: '₹7 – ₹18 LPA', focus: 'Power Electronics + Simulink' },
      { role: 'Automation / PLC Engineer', salary: '₹5 – ₹12 LPA', focus: 'PLC + SCADA + Control' },
      { role: 'PSU Executive Trainee (GATE)', salary: '₹12 – ₹18 LPA', focus: 'NTPC / PowerGrid / BHEL' },
    ],
    topCompanies: ['Siemens', 'Schneider Electric', 'ABB', 'NTPC', 'PowerGrid', 'Ather Energy', 'GE Vernova', 'L&T Energy'],
    jobPortals: [
      { name: 'Siemens Careers', url: 'https://jobs.siemens.com/' },
      { name: 'Schneider Electric Careers', url: 'https://www.se.com/ww/en/about-us/careers/' },
      { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
      { name: 'NPTEL / GATE Portal', url: 'https://nptel.ac.in/' },
    ],
    interviewChecklist: [
      'Draw & explain transformer, induction motor & synchronous equivalent circuits',
      'Explain buck/boost converters, inverters & PWM duty cycle',
      'Differentiate MCB, MCCB, relays & protection zones',
      'Walk through PID controller tuning & stability criteria',
      'Prepare safety standards (IS/IEC) & energy efficiency basics',
    ],
    resources: [
      { title: 'MathWorks Free Certifications', provider: 'MathWorks', url: 'https://matlabacademy.mathworks.com/', type: 'Practice' },
      { title: 'NPTEL Electrical Courses', provider: 'IIT / NPTEL', url: 'https://nptel.ac.in/', type: 'Course' },
    ],
  },
  mechanical: {
    key: 'mechanical',
    shortLabel: 'Mechanical Core',
    fullName: 'Mechanical Engineering',
    tagline: 'Design real machines, master CAD/FEA/CFD simulations & break into automotive, EV & aerospace.',
    salaryRange: '₹5 – ₹16+ LPA (Core / PSU)',
    demandLevel: 'High',
    accent: 'rose',
    coreSubjects: [
      { name: 'Strength of Materials & Machine Design', importance: 'Stress, strain, fatigue & failure theories', level: 'Critical' },
      { name: 'Thermodynamics & Heat Transfer', importance: 'Power cycles, cooling, HVAC & EV thermal design', level: 'Critical' },
      { name: 'Fluid Mechanics & CFD', importance: 'Aerodynamics, pumps, pipes & flow simulation', level: 'High' },
      { name: 'Manufacturing & GD&T', importance: 'CNC, casting, tolerances & quality control', level: 'High' },
      { name: 'Theory of Machines & Kinematics', importance: 'Gears, cams, vibrations & balancing', level: 'Core' },
    ],
    mustHaveTools: ['SolidWorks / Fusion 360', 'AutoCAD', 'ANSYS (FEA/CFD)', 'CATIA', 'MATLAB', 'Python (Automation)'],
    certifications: [
      { name: 'ANSYS Innovation Courses', provider: 'ANSYS', free: true, url: 'https://courses.ansys.com/' },
      { name: 'Autodesk Fusion 360 Student Track', provider: 'Autodesk', free: true, url: 'https://www.autodesk.com/education/home' },
    ],
    projectIdeas: [
      { level: 'Beginner', title: '3D Gearbox / Suspension Assembly with GD&T Drawings', impact: 'Proves practical CAD drafting fluency' },
      { level: 'Intermediate', title: 'EV Battery Pack Thermal Cooling CFD Study in ANSYS', impact: 'Directly aligns with EV R&D hiring' },
      { level: 'Capstone', title: 'Lightweight Drone Frame / FSAE Chassis FEA Optimization', impact: 'Standout portfolio piece with mass savings %' },
    ],
    howToGetJobSteps: [
      { step: 1, title: 'Master Core Mechanics, Thermal & GD&T', detail: 'Build strong physical intuition rather than memorizing formulas.', timeline: '2nd–3rd Year' },
      { step: 2, title: 'Become Proficient in 1 CAD + 1 CAE Tool', detail: 'Learn SolidWorks/Fusion 360 AND ANSYS FEA/CFD with real models.', timeline: 'Months 3–6' },
      { step: 3, title: 'Build a Visual Engineering Portfolio', detail: 'Compile PDF renders, stress contours, BOMs & tolerance stacks from 2–3 builds.', timeline: 'Months 5–8' },
      { step: 4, title: 'Join Formula Student / Robotics / GATE', detail: 'Hands-on team projects or GATE ME open Bosch, Tata, ISRO, DRDO & PSUs.', timeline: 'Pre-Final Yr' },
      { step: 5, title: 'Apply to Automotive, EV & Aero Firms', detail: 'Target Tata Motors, Mahindra, Bosch, Honeywell, Caterpillar & L&T.', timeline: 'Final Year' },
    ],
    targetRoles: [
      { role: 'CAD / Mechanical Design Engineer', salary: '₹5 – ₹12 LPA', focus: 'SolidWorks + GD&T + Tolerance' },
      { role: 'CAE / FEA / CFD Simulation Engineer', salary: '₹7 – ₹16 LPA', focus: 'ANSYS + Thermal + Fluids' },
      { role: 'Manufacturing / Quality Engineer', salary: '₹4.5 – ₹10 LPA', focus: 'CNC + Lean / Six Sigma' },
      { role: 'PSU / ISRO / DRDO Scientist', salary: '₹12 – ₹18 LPA', focus: 'GATE ME + Core Fundamentals' },
    ],
    topCompanies: ['Tata Motors', 'Bosch', 'Mahindra EV', 'L&T', 'Honeywell', 'Caterpillar', 'ISRO / DRDO', 'Mercedes R&D'],
    jobPortals: [
      { name: 'Bosch India Careers', url: 'https://www.bosch.in/careers/' },
      { name: 'Tata Motors Careers', url: 'https://www.tatamotors.com/careers/' },
      { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
      { name: 'ANSYS Academy', url: 'https://courses.ansys.com/' },
    ],
    interviewChecklist: [
      'Draw Stress-Strain curves for ductile vs brittle materials & explain FOS',
      'Explain 4-stroke, Rankine, Brayton cycles & conduction/convection/radiation',
      'Read & interpret GD&T symbols (flatness, concentricity, datum)',
      'Explain mesh quality, boundary conditions & convergence in FEA',
      'Bring rendered screenshots of your CAD/ANSYS projects to interviews',
    ],
    resources: [
      { title: 'ANSYS Free Simulation Courses', provider: 'ANSYS', url: 'https://courses.ansys.com/', type: 'Course' },
      { title: 'Autodesk Free Student Access', provider: 'Autodesk', url: 'https://www.autodesk.com/education/home', type: 'Software' },
      { title: 'NPTEL Mechanical / GATE Prep', provider: 'IIT / NPTEL', url: 'https://nptel.ac.in/', type: 'Course' },
    ],
  },
  civil: {
    key: 'civil',
    shortLabel: 'Civil Core',
    fullName: 'Civil & Infrastructure Engineering',
    tagline: 'Build modern structures, master AutoCAD/Revit BIM & accelerate into mega-infra & PSU roles.',
    salaryRange: '₹5 – ₹15+ LPA (Core / Infra)',
    demandLevel: 'Growing',
    accent: 'teal',
    coreSubjects: [
      { name: 'Structural Analysis & RCC Design', importance: 'Beams, slabs, columns, seismic & IS 456 codes', level: 'Critical' },
      { name: 'Geotechnical & Soil Mechanics', importance: 'Bearing capacity, foundations & retaining walls', level: 'Critical' },
      { name: 'AutoCAD & Revit BIM', importance: 'Modern drafting & 3D coordination standard', level: 'Critical' },
      { name: 'Concrete Tech & Materials', importance: 'Mix design, curing, NDT & quality assurance', level: 'High' },
      { name: 'Estimation, BOQ & Surveying', importance: 'Quantity surveying, costing & site execution', level: 'High' },
    ],
    mustHaveTools: ['AutoCAD', 'Revit (BIM)', 'STAAD.Pro / ETABS', 'Primavera P6', 'MS Project', 'MS Excel (BOQ)'],
    certifications: [
      { name: 'Autodesk Student AutoCAD & Revit', provider: 'Autodesk', free: true, url: 'https://www.autodesk.com/education/home' },
      { name: 'NPTEL Structural & Geotechnical', provider: 'IIT / NPTEL', free: true, url: 'https://nptel.ac.in/' },
    ],
    projectIdeas: [
      { level: 'Beginner', title: 'Complete G+3 Residential Structural Plan in AutoCAD + BOQ', impact: 'Shows end-to-end drawing & estimation' },
      { level: 'Intermediate', title: 'Seismic-Resistant Building Model in ETABS / STAAD.Pro', impact: 'Targets structural consultancy firms' },
      { level: 'Capstone', title: '4D BIM Coordination & Construction Schedule (Revit + P6)', impact: 'High demand across metro & Gulf infra' },
    ],
    howToGetJobSteps: [
      { step: 1, title: 'Master IS Codes, RCC & Soil Mechanics', detail: 'Know IS 456, concrete grades, rebar detailing & foundation types thoroughly.', timeline: '2nd–3rd Year' },
      { step: 2, title: 'Get Hands-On with AutoCAD + ETABS/Revit', detail: 'Create real structural layouts, rebar schedules & BIM 3D models.', timeline: 'Months 3–6' },
      { step: 3, title: 'Complete a Live Site Internship', detail: 'Experience bar-bending schedules, curing, pouring, leveling & site safety.', timeline: 'Pre-Final Yr' },
      { step: 4, title: 'Learn Estimation / BOQ & Primavera P6', detail: 'Costing & scheduling skills unlock higher-paid planning engineer roles.', timeline: 'Months 6–8' },
      { step: 5, title: 'Target Infra Giants, BIM Firms & GATE CE', detail: 'Apply to L&T, AECOM, Afcons, Jacobs, Tata Projects & PSU exams.', timeline: 'Final Year' },
    ],
    targetRoles: [
      { role: 'Structural Design Engineer', salary: '₹5.5 – ₹14 LPA', focus: 'ETABS + STAAD.Pro + IS 456' },
      { role: 'BIM Modeler / Coordinator', salary: '₹6 – ₹15 LPA', focus: 'Revit + Navisworks + AutoCAD' },
      { role: 'Site / Planning Engineer (GET)', salary: '₹4.5 – ₹10 LPA', focus: 'Execution + BOQ + Primavera' },
      { role: 'PSU / ESE Civil Engineer', salary: '₹12 – ₹18 LPA', focus: 'GATE CE / UPSC ESE' },
    ],
    topCompanies: ['L&T Construction', 'AECOM', 'Afcons', 'Tata Projects', 'Jacobs', 'Shapoorji Pallonji', 'NHAI / CPWD'],
    jobPortals: [
      { name: 'L&T Careers', url: 'https://www.larsentoubro.com/corporate/careers/' },
      { name: 'AECOM Careers', url: 'https://aecom.com/careers/' },
      { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
      { name: 'Autodesk Education', url: 'https://www.autodesk.com/education/home' },
    ],
    interviewChecklist: [
      'Differentiate working stress vs limit state design & singly vs doubly reinforced beams',
      'Explain standard concrete mix ratios, slump test & 28-day curing strength',
      'Compare isolated, raft, combined & pile foundations by soil condition',
      'Calculate steel weight (D²/162) & read structural drawings confidently',
      'Demonstrate your BOQ sheet, ETABS model or Revit BIM sample',
    ],
    resources: [
      { title: 'Autodesk Free Student BIM Tools', provider: 'Autodesk', url: 'https://www.autodesk.com/education/home', type: 'Software' },
      { title: 'NPTEL Structural & RCC Series', provider: 'IIT / NPTEL', url: 'https://nptel.ac.in/', type: 'Course' },
    ],
  },
};

export function mapBTechDomainLabel(key?: string | null): string {
  const found = BTECH_DOMAINS_LIST.find(d => d.key === key);
  return found ? found.label : 'CSE / Software Engineering';
}
