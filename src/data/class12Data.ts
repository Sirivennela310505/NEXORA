import type { FlowStepNode } from '../components/btech/ConnectedTopicFlowchart';

export type InterTrackMode = 'jee' | 'neet';

export interface InterFlowNode {
  key: string;
  label: string;
  subtitle: string;
  badge: string;
  accent: 'sky' | 'cyan' | 'amber' | 'emerald' | 'purple' | 'rose';
  summary: string;
  checklist: string[];
  links: { label: string; url: string }[];
  tip: string;
}

export const JEE_JOURNEY_NODES: Record<string, InterFlowNode> = {
  boards: {
    key: 'boards',
    label: 'Class 12 Boards',
    subtitle: '75%+ Criteria (PCM)',
    badge: 'Mandatory Base',
    accent: 'sky',
    summary: 'To enter IITs, NITs, and IIITs via JoSAA, you need at least 75% aggregate (or top 20 percentile) in your Class 12 board exam.',
    checklist: [
      'Complete 100% of NCERT textbooks — directly helps JEE Main Chemistry & Physics too',
      'Maintain English + optional subject (CS/PE) marks high to safely cross 75% aggregate',
      'Practice board derivations & 5-mark presentation along with MCQ practice',
      'Keep Class 10 & 12 mark sheets, category/EWS certs (if applicable) ready',
    ],
    links: [
      { label: 'NCERT Textbooks PDF', url: 'https://ncert.nic.in/textbook.php' },
      { label: 'CBSE Sample Papers', url: 'https://cbseacademic.nic.in/' },
    ],
    tip: 'Never ignore Boards until February — strong NCERT command easily adds 40–60 marks in JEE Main Chemistry.',
  },
  jee_main: {
    key: 'jee_main',
    label: 'JEE Main',
    subtitle: 'Session 1 (Jan) & 2 (Apr)',
    badge: '300 Marks • CBT',
    accent: 'cyan',
    summary: 'Conducted twice a year by NTA. Best of two attempts counts! 75 questions (25 each in Physics, Chemistry, Maths) • +4 / −1 marking.',
    checklist: [
      'Target Session 1 (January) seriously — competition is slightly softer for 99+ percentile',
      'Solve 2019–2025 JEE Main PYQs chapterwise (highest ROI practice)',
      'Master high-weightage easy scorers: Modern Physics, Matrices, Vectors/3D, Coordination Chem',
      'Take 15+ full 3-hour CBT mock tests and maintain a Mistake Notebook',
    ],
    links: [
      { label: 'NTA JEE Main Official', url: 'https://jeemain.nta.ac.in/' },
      { label: 'MARKS App PYQs', url: 'https://web.getmarks.app' },
    ],
    tip: '185+ / 300 typically fetches 99+ percentile. Aim to qualify safely in the top 2.5 lakh for JEE Advanced!',
  },
  iit_adv: {
    key: 'iit_adv',
    label: 'JEE Advanced → IIT',
    subtitle: '23 IITs • May Exam',
    badge: 'Top IIT Path',
    accent: 'amber',
    summary: 'Only the top 2,50,000 JEE Main qualifiers can write JEE Advanced (2 papers × 3 hours). This is the ONLY entrance into all 23 IITs.',
    checklist: [
      'Switch from speed-only to multi-concept deep problem solving after Session 1',
      'Solve 45 years of JEE Advanced PYQs (Paper 1 & 2 formats: multi-correct, matrix, numerical)',
      'Practice selected problems from H.C. Verma, Physics Galaxy Adv, M.S. Chouhan & Black Book',
      'Train stamina for 6 hours of exam focus (9 AM–12 PM & 2:30–5:30 PM on mock days)',
    ],
    links: [
      { label: 'JEE Advanced Official', url: 'https://jeeadv.ac.in/' },
      { label: 'Official Past Papers', url: 'https://jeeadv.ac.in/archive.html' },
    ],
    tip: 'Even 40–50% marks in JEE Advanced can secure a strong IIT seat! Focus on accuracy over attempting everything.',
  },
  nit_iiit: {
    key: 'nit_iiit',
    label: 'NITs / IIITs / GFTIs',
    subtitle: 'Via JEE Main Rank',
    badge: 'Premier Path',
    accent: 'emerald',
    summary: 'Direct admission to 31 NITs, 26 IIITs, and 40+ GFTIs strictly based on your JEE Main CRL / Category rank via JoSAA counseling.',
    checklist: [
      '99.3+ %ile unlocks CSE/IT in top NITs (Trichy, Surathkal, Warangal) & IIITs',
      '97.5–99 %ile unlocks top core branches in leading NITs & strong IIITs',
      'Research home-state quota — often lowers cutoff rank substantially',
      'Participate in both JoSAA (Rounds 1–5) and CSAB Special Rounds',
    ],
    links: [
      { label: 'JoSAA Official Portal', url: 'https://josaa.nic.in/' },
      { label: 'CSAB Counseling', url: 'https://csab.nic.in/' },
    ],
    tip: 'Top IIITs (Hyderabad, Bangalore, Allahabad) offer CS placements rivaling top IITs!',
  },
  backup: {
    key: 'backup',
    label: 'BITSAT & State CETs',
    subtitle: 'High-Value Backups',
    badge: 'Smart Safety Net',
    accent: 'purple',
    summary: 'Never depend on a single exam day! Write top parallel exams that reward speed and strong JEE preparation.',
    checklist: [
      'BITSAT (Pilani / Goa / Hyderabad) — add English & Logical Reasoning drills',
      'State CETs: EAMCET / MHT-CET / KCET / WBJEE (excellent ROI govt & private colleges)',
      'VITEEE / COMEDK / MET / UGEE (IIIT-Hyderabad dual degree route)',
      'Apply before March–April deadlines so you keep every strong option open',
    ],
    links: [
      { label: 'BITSAT Official', url: 'https://www.bitsadmission.com/' },
      { label: 'IIIT-H UGEE Portal', url: 'https://ugadmissions.iiit.ac.in/' },
    ],
    tip: 'Always write at least 3–4 entrance exams so one bad morning never defines your 4-year college!',
  },
  josaa: {
    key: 'josaa',
    label: 'JoSAA Counseling → IIT / NIT',
    subtitle: 'June – July Seat Allotment',
    badge: 'Final Seat Lock',
    accent: 'emerald',
    summary: 'Unified online counseling portal allocating seats across all 23 IITs, 31 NITs, IIITs & GFTIs based on your rank and preference order.',
    checklist: [
      'Check previous-year Opening & Closing Ranks (OR-CR) officially on JoSAA',
      'Order choices strictly by YOUR preference (not by guessing if you’ll get it!)',
      'Understand Freeze / Float / Slide options before locking Round 1',
      'Keep Class 10/12 marksheets, medical cert, photos & seat acceptance fee ready',
    ],
    links: [
      { label: 'JoSAA OR-CR Archives', url: 'https://josaa.admissions.nic.in/applicant/seatmatrix/openingclosingrankarchieve.aspx' },
    ],
    tip: 'Branch vs College: For tech careers, CS/ECE/AI at a slightly newer IIT/NIT/IIIT often beats lower branches unless you love the core field.',
  },
};

export const NEET_JOURNEY_NODES: Record<string, InterFlowNode> = {
  boards: {
    key: 'boards',
    label: 'Class 12 Boards (PCB)',
    subtitle: '50% PCB Criteria',
    badge: 'Mandatory Base',
    accent: 'sky',
    summary: 'NEET UG requires passing Class 12 with Physics, Chemistry, Biology & English (50% aggregate in PCB for General; 40% for reserved).',
    checklist: [
      'Master every single line, table, diagram & summary of Class 11 + 12 NCERT Biology',
      'Focus on NCERT Chemistry (especially Inorganic, Organic named reactions & Biomolecules)',
      'Keep board practicals and diagrams crisp — zero tension during May NEET month',
    ],
    links: [
      { label: 'NCERT Textbooks PDF', url: 'https://ncert.nic.in/textbook.php' },
      { label: 'CBSE Academic Portal', url: 'https://cbseacademic.nic.in/' },
    ],
    tip: 'In NEET, NCERT Biology is literally the exam paper — 90%+ of questions are direct NCERT lines or twisted statements.',
  },
  neet_exam: {
    key: 'neet_exam',
    label: 'NEET UG Exam',
    subtitle: '720 Marks • OMR Offline',
    badge: 'May (Annual)',
    accent: 'emerald',
    summary: 'Single national medical entrance exam by NTA: Biology 360 marks (50%), Chemistry 180 (25%), Physics 180 (25%). +4 correct / −1 wrong.',
    checklist: [
      'Practice bubbling real OMR sheets under a 3-hour timer (save 20 mins buffer!)',
      'Master Statement-based & Assertion-Reason questions from NCERT',
      'Build a Physics Formula & Units Handbook to solve 35+ numericals confidently',
      'Solve 36-year NEET PYQs + give 25+ full-syllabus 720-mark mock tests',
    ],
    links: [
      { label: 'NTA NEET Official', url: 'https://exams.nta.ac.in/NEET/' },
      { label: 'MARKS 36-Yr NEET PYQs', url: 'https://web.getmarks.app' },
    ],
    tip: 'Target sequence in exam: Biology (45 min) → Chemistry (45 min) → Physics (70 min) → OMR Buffer (20 min).',
  },
  aiims: {
    key: 'aiims',
    label: 'AIIMS / JIPMER',
    subtitle: '685 – 715+ / 720',
    badge: 'Elite Medical Path',
    accent: 'amber',
    summary: 'India’s premier autonomous medical institutes (AIIMS New Delhi, Jodhpur, Bhubaneswar, JIPMER Puducherry) with ₹5,856 total MBBS fee!',
    checklist: [
      'Target 350–360/360 in Biology — non-negotiable for AIIMS ranks',
      'Push Chemistry to 165–175/180 with zero silly NCERT mistakes',
      'Score 160–175/180 in Physics by mastering Modern Physics, Optics & Mechanics',
      'Zero negative marking errors: revise every wrong test question weekly',
    ],
    links: [
      { label: 'MCC All-India Counseling', url: 'https://mcc.nic.in/' },
    ],
    tip: 'Consistency beats burnout — 10 focused mock analyses are worth more than reading 500 passive pages.',
  },
  gmc: {
    key: 'gmc',
    label: 'Govt. MBBS (GMC)',
    subtitle: '620 – 665+ / 720',
    badge: 'State + AIQ Quota',
    accent: 'cyan',
    summary: 'Affordable government medical colleges across India through 15% All-India Quota (MCC) + 85% State Quota counseling.',
    checklist: [
      'Check your State Quota cutoff — often 20–40 marks lower than AIQ',
      'Apply to both MCC (AIQ) and your State Medical Counseling portal',
      'Aim for 650+ safely regardless of yearly rank inflation',
    ],
    links: [
      { label: 'MCC Counseling Portal', url: 'https://mcc.nic.in/' },
      { label: 'NMC College Directory', url: 'https://www.nmc.org.in/' },
    ],
    tip: 'Always verify college recognition on NMC official portal before locking choices.',
  },
  allied: {
    key: 'allied',
    label: 'BDS / BAMS / Allied',
    subtitle: '480 – 600+ / 720',
    badge: 'Healthcare Options',
    accent: 'purple',
    summary: 'Great medical & healthcare careers via NEET score including Dental (BDS), Ayurveda (BAMS), Homeopathy (BHMS), Veterinary & Nursing.',
    checklist: [
      'Explore AIIMS B.Sc Nursing, B.Pharm, Biotechnology & CUET B.Sc programs',
      'Check AACCC counseling for AYUSH courses (BAMS / BHMS / BUMS)',
      'Consider reputable deemed universities only after checking full 5.5-yr fees',
    ],
    links: [
      { label: 'AACCC AYUSH Portal', url: 'https://aaccc.gov.in/' },
      { label: 'CUET UG Portal', url: 'https://exams.nta.ac.in/CUET-UG/' },
    ],
    tip: 'Healthcare has huge demand beyond MBBS — pick a path that aligns with your interest and financial comfort.',
  },
  mcc: {
    key: 'mcc',
    label: 'MCC / State Counseling → MBBS',
    subtitle: 'July – Sept Seat Lock',
    badge: 'Final Admission',
    accent: 'emerald',
    summary: 'Final document verification, choice locking, seat upgradation rounds & reporting to your allotted medical college.',
    checklist: [
      'Keep NEET Scorecard, Admit Card, 10th/12th mark sheets, Domicile & Transfer Cert ready',
      'Lock college preference order carefully across Rounds 1, 2, 3 & Stray Vacancy',
      'Complete medical fitness check & fee deposit before reporting deadline',
    ],
    links: [
      { label: 'MCC Official Seat Portal', url: 'https://mcc.nic.in/' },
    ],
    tip: 'Double-check state domicile rules early in Class 12 to avoid missing your 85% state quota!',
  },
};

export const JEE_SUBJECT_FLOWCHARTS: Record<'math' | 'physics' | 'chemistry', { label: string; steps: FlowStepNode[] }> = {
  math: {
    label: 'JEE Mathematics',
    steps: [
      { title: '1. Basic Maths & Quadratics', level: 'Start', items: 'Log, inequalities, roots & graph' },
      { title: '2. Sequences & Binomial', level: 'Start', items: 'AP/GP, telescoping sums, expansion' },
      { title: '3. Matrices & Determinants', level: 'Start', items: 'High-scoring • Cramer & inverse' },
      { title: '4. Trigonometry & Complex', level: 'Core', items: 'Identities, equations, rotation' },
      { title: '5. Straight Lines & Circles', level: 'Core', items: 'Tangents, locus, family of lines' },
      { title: '6. Conic Sections', level: 'Core', items: 'Parabola, ellipse & hyperbola' },
      { title: '7. Limits, Continuity & Diff.', level: 'Core', items: 'L’Hopital, MOD, chain rule' },
      { title: '8. AOD & Definite Integration', level: 'Advanced', items: 'Maxima/minima, King rule, areas' },
      { title: '9. Vectors, 3D & Probability', level: 'Advanced', items: 'Skew lines, Bayes theorem • Must-Do' },
    ],
  },
  physics: {
    label: 'JEE Physics',
    steps: [
      { title: '1. Vectors & Kinematics', level: 'Start', items: '1D/2D motion, projectiles, relative' },
      { title: '2. NLM, Friction & WPE', level: 'Start', items: 'FBD, work-energy theorem, circular' },
      { title: '3. COM & Rotational Motion', level: 'Core', items: 'Collisions, torque, rolling motion' },
      { title: '4. Thermo, KTG & Fluids', level: 'Core', items: '1st law, cycles, Bernoulli, SHM' },
      { title: '5. Electrostatics & Capacitors', level: 'Core', items: 'Gauss law, dipole, RC circuits' },
      { title: '6. Current & Magnetism', level: 'Core', items: 'Kirchhoff, Biot-Savart, Lorentz' },
      { title: '7. EMI & Alternating Current', level: 'Advanced', items: 'Faraday, Lenz, RLC resonance' },
      { title: '8. Ray & Wave Optics', level: 'Advanced', items: 'Snell, lensmaker, YDSE, diffraction' },
      { title: '9. Modern Physics & Semicond.', level: 'Advanced', items: 'Photoelectric, Bohr, nuclei • Easy!' },
    ],
  },
  chemistry: {
    label: 'JEE Chemistry',
    steps: [
      { title: '1. Mole Concept & Atomic', level: 'Start', items: 'Stoichiometry, quantum numbers' },
      { title: '2. Bonding & Periodic Trends', level: 'Start', items: 'VSEPR, MOT, hybridization • Must-Do' },
      { title: '3. Chemical Thermo & Equil.', level: 'Core', items: 'Enthalpy, Gibbs, Kp/Kc, pH' },
      { title: '4. Electrochem & Kinetics', level: 'Core', items: 'Nernst eq., 1st order rate law' },
      { title: '5. Solutions & d/f-Block', level: 'Core', items: 'Colligative props, KMnO4/K2Cr2O7' },
      { title: '6. Coordination Compounds', level: 'Core', items: 'CFT, isomerism, VBT • High ROI' },
      { title: '7. GOC & Isomerism', level: 'Advanced', items: 'Inductive, resonance, acidic order' },
      { title: '8. Hydrocarbons & Haloalkanes', level: 'Advanced', items: 'SN1/SN2/E1/E2 mechanisms' },
      { title: '9. Carbonyls, Amines & Biomol.', level: 'Advanced', items: 'Aldol, Cannizzaro, named rxns' },
    ],
  },
};

export const NEET_SUBJECT_FLOWCHARTS: Record<'biology' | 'chemistry' | 'physics', { label: string; steps: FlowStepNode[] }> = {
  biology: {
    label: 'NEET Biology (360/720)',
    steps: [
      { title: '1. Cell Unit & Biomolecules', level: 'Start', items: 'Organelles, mitosis, enzymes' },
      { title: '2. Plant Diversity & Morph.', level: 'Start', items: 'Examples from NCERT tables!' },
      { title: '3. Plant Physiology', level: 'Core', items: 'Photosynthesis, C3/C4, hormones' },
      { title: '4. Human Physiology (All)', level: 'Core', items: 'Heart, kidney, neural, endocrine' },
      { title: '5. Reproduction (Plant & Human)', level: 'Core', items: 'Gametogenesis, menstrual cycle' },
      { title: '6. Genetics & Molecular Basis', level: 'Advanced', items: 'Mendel, DNA replication, lac operon' },
      { title: '7. Biotechnology & Health', level: 'Advanced', items: 'PCR, plasmids, immunity • High ROI' },
      { title: '8. Evolution & Ecology', level: 'Advanced', items: 'Hardy-Weinberg, biodiversity, pyramids' },
    ],
  },
  chemistry: {
    label: 'NEET Chemistry (180/720)',
    steps: [
      { title: '1. Mole & Atomic Structure', level: 'Start', items: 'Stoichiometry, Bohr, orbitals' },
      { title: '2. Periodic & Bonding', level: 'Start', items: 'NCERT trends, VSEPR, MOT' },
      { title: '3. Thermo, Equil. & Solutions', level: 'Core', items: 'Gibbs, buffer pH, colligative' },
      { title: '4. Electrochem & Kinetics', level: 'Core', items: 'Formula numericals & half-life' },
      { title: '5. p/d/f-Block & Coordination', level: 'Core', items: 'NCERT colors, CFT, magnetism' },
      { title: '6. GOC & Named Reactions', level: 'Advanced', items: 'Carbocations, Aldol, Biomolecules' },
    ],
  },
  physics: {
    label: 'NEET Physics (180/720)',
    steps: [
      { title: '1. Units, Vectors & Kinematics', level: 'Start', items: 'Dimensions, graphs, projectiles' },
      { title: '2. NLM, Work-Energy & Grav.', level: 'Start', items: 'FBD, friction, satellite orbits' },
      { title: '3. Fluids, Thermo & SHM', level: 'Core', items: 'Viscosity, Carnot, pendulum' },
      { title: '4. Electrostatics & Current', level: 'Core', items: 'Capacitors, Kirchhoff, meter bridge' },
      { title: '5. Magnetism, EMI & AC', level: 'Core', items: 'Solenoid, Faraday, LCR formula' },
      { title: '6. Optics & Modern Physics', level: 'Advanced', items: 'Mirrors, YDSE, nuclei, diodes • Easy!' },
    ],
  },
};

export const INTER_PRACTICE_PLATFORMS = {
  jee: [
    { name: 'MARKS App (MathonGo)', badge: '#1 PYQs', desc: 'Free chapterwise JEE Main & Adv PYQs (2019–2025) with timer & accuracy stats.', url: 'https://web.getmarks.app' },
    { name: 'NTA Official CBT Mock', badge: 'Official', desc: 'Practice on the exact NTA computer-based exam interface.', url: 'https://www.nta.ac.in/quiz' },
    { name: 'ExamSide Free PYQs', badge: 'Chapterwise', desc: 'Clean, zero-distraction past papers with step-by-step solutions.', url: 'https://questions.examside.com/' },
    { name: 'JEE Advanced Archives', badge: 'IIT Official', desc: 'Download official Paper 1 & 2 question papers and answer keys.', url: 'https://jeeadv.ac.in/archive.html' },
    { name: 'Physics Galaxy Boosters', badge: 'Video Drills', desc: 'Ashish Arora checklist & advanced illustration series.', url: 'https://www.youtube.com/c/physicsgalaxy74' },
    { name: 'Khan Academy India', badge: 'Basics', desc: 'Interactive visual foundation drills for Maths, Physics & Chem.', url: 'https://www.khanacademy.org/math' },
  ],
  neet: [
    { name: 'MARKS App (MathonGo)', badge: '#1 PYQs', desc: 'Free 36-year NEET chapterwise PYQs & NCERT assertion-reason drills.', url: 'https://web.getmarks.app' },
    { name: 'NTA Abhyas / Quiz Portal', badge: 'Official', desc: 'NTA-curated full-length mock test questions for exam temperament.', url: 'https://www.nta.ac.in/quiz' },
    { name: 'ExamSide NEET Archive', badge: 'Free PYQs', desc: 'Topic-by-topic NEET Biology, Physics & Chemistry solved papers.', url: 'https://questions.examside.com/' },
    { name: 'NCERT Official PDFs', badge: 'Mandatory', desc: 'Download latest rationalized Class 11 & 12 Biology/Chem/Phy PDFs.', url: 'https://ncert.nic.in/textbook.php' },
    { name: 'Dr. Anand Mani NCERT', badge: 'Biology 360', desc: 'Line-by-line NCERT Biology decoding & rapid-fire quizzes.', url: 'https://www.youtube.com/c/DrAnandManiBiology' },
    { name: 'Physics Wallah NEET', badge: 'PCB Lectures', desc: 'Free concept marathons, formula sheets & mock discussions.', url: 'https://www.youtube.com/c/PhysicsWallah' },
  ],
};

export const INTER_RESOURCES_LIST = {
  jee: {
    youtube: [
      { title: 'Mohit Tyagi (Competishun) — Full PCM', channel: 'Mohit Tyagi', note: 'Complete IIT-Advanced level classroom lectures (free)', url: 'https://www.youtube.com/c/MohitTyagi' },
      { title: 'Physics Galaxy Concept & Revision', channel: 'Ashish Arora', note: 'Best visual physics clarity for JEE Main & Advanced', url: 'https://www.youtube.com/c/physicsgalaxy74' },
      { title: 'Physics Wallah JEE One-Shots', channel: 'Physics Wallah', note: 'Fast chapter revisions & PYQ solving marathons', url: 'https://www.youtube.com/c/PhysicsWallah' },
      { title: 'Organic Chemistry Mechanisms', channel: 'Pankaj Sir Chemistry', note: 'Clear GOC, SN1/SN2 & named reactions tricks', url: 'https://www.youtube.com/c/PankajsirChemistry' },
    ],
    books: [
      { title: 'NCERT Class 11 & 12 (Chem, Phy, Math)', subject: 'Must-Do Base', note: 'Read Inorganic Chemistry line-by-line!', url: 'https://ncert.nic.in/textbook.php' },
      { title: 'Concepts of Physics (Vol 1 & 2) — H.C. Verma', subject: 'Physics', note: 'Gold standard for deep physics intuition & solved examples.', url: 'https://conceptsofphysics.com' },
      { title: 'Disha 45-Years JEE Adv & Main PYQs', subject: 'All PCM', note: 'Topic-wise solved past papers archive.', url: 'https://dishapublication.com/collections/iit-jee-books' },
      { title: 'Cengage / Black Book / M.S. Chouhan / N. Avasthi', subject: 'Adv Practice', note: 'Pick ONE per subject — finish thoroughly, don’t hoard.', url: 'https://web.getmarks.app' },
    ],
  },
  neet: {
    youtube: [
      { title: 'Line-by-Line NCERT Biology Decoded', channel: 'Dr. Anand Mani', note: 'Every diagram, table & line explained for 360/360 target', url: 'https://www.youtube.com/c/DrAnandManiBiology' },
      { title: 'NEET Physics & Chemistry Complete', channel: 'Physics Wallah', note: 'Intuitive numerical shortcuts built for medical aspirants', url: 'https://www.youtube.com/c/PhysicsWallah' },
      { title: 'Organic Chemistry Revision Series', channel: 'Pankaj Sir Chemistry', note: 'Fast named reaction maps & exception sheets', url: 'https://www.youtube.com/c/PankajsirChemistry' },
      { title: 'NCERT Animated Concepts', channel: 'Khan Academy India', note: 'Visual clarity for Genetics, Physiology & Optics', url: 'https://www.youtube.com/c/KhanAcademyIndia' },
    ],
    books: [
      { title: 'NCERT Class 11 & 12 Biology (Bible)', subject: 'Biology 360', note: 'Read minimum 8–10 revisions before May exam!', url: 'https://ncert.nic.in/textbook.php' },
      { title: 'MTG Objective NCERT at Your Fingertips', subject: 'Bio / Chem / Phy', note: 'Best chapterwise statement & MCQ practice book.', url: 'https://web.getmarks.app' },
      { title: '36-Year NEET Chapterwise PYQs', subject: 'All PCB', note: 'Understand exact repeated NTA question patterns.', url: 'https://questions.examside.com/' },
      { title: 'DC Pandey Objective Physics (NEET)', subject: 'Physics', note: 'Clean graded numericals matched to NEET difficulty.', url: 'https://ncert.nic.in/textbook.php' },
    ],
  },
};

export const INTER_HOW_TO_GET_TOP_COLLEGE = {
  jee: {
    headline: 'Complete Guide: How to Get Into an IIT College',
    steps: [
      { step: '01', title: 'Clear 75% in Class 12 Boards', detail: 'Score 75%+ aggregate (or top 20%ile) in CBSE/ICSE/State Board with Physics, Chemistry & Maths.' },
      { step: '02', title: 'Crack JEE Main (Jan / Apr)', detail: 'Write Session 1 & 2. Best percentile counts! Secure rank inside top 2,50,000 qualifiers for JEE Advanced.' },
      { step: '03', title: 'Dominate JEE Advanced (May)', detail: '6-hour CBT (Paper 1 + 2). Even 130–200/360 fetches strong IIT seats & top branches depending on paper toughness.' },
      { step: '04', title: 'JoSAA Counseling & Seat Lock', detail: 'Register free in June, study official Opening/Closing Ranks (OR-CR), fill preferred IITs/NITs & lock your dream seat!' },
    ],
    cutoffs: [
      { college: 'IIT Bombay / Delhi / Madras (CSE)', target: 'AIR < 150 (Adv)', quota: '23 IITs • JoSAA' },
      { college: 'IIT Kanpur / Kharagpur / Roorkee', target: 'AIR < 1,200 (Adv)', quota: 'Top Branches' },
      { college: 'All 23 IITs (Core Branches)', target: 'AIR < 15,000 (Adv)', quota: 'JoSAA Rounds 1–5' },
      { college: 'NIT Trichy / Surathkal / Warangal', target: '99.4+ %ile (Main)', quota: 'AIQ + Home State' },
      { college: 'IIIT Hyderabad / Bangalore / Allahabad', target: '99.5+ %ile (Main)', quota: 'Direct / UGEE' },
      { college: 'JEE Advanced Eligibility Cutoff', target: '~93+ %ile (General)', quota: 'Top 2.5 Lakh' },
    ],
    backups: [
      { name: 'BITSAT (Pilani/Goa/Hyd)', url: 'https://www.bitsadmission.com/' },
      { name: 'JoSAA Official Ranks', url: 'https://josaa.admissions.nic.in/applicant/seatmatrix/openingclosingrankarchieve.aspx' },
      { name: 'IIIT-H UGEE', url: 'https://ugadmissions.iiit.ac.in/' },
      { name: 'State CETs (EAMCET/MHT/KCET)', url: 'https://jeemain.nta.ac.in/' },
    ],
  },
  neet: {
    headline: 'Complete Guide: How to Get Into AIIMS / Govt. MBBS',
    steps: [
      { step: '01', title: 'Pass Class 12 with PCB (50%+)', detail: 'Score minimum 50% aggregate in Physics, Chemistry & Biology (40% reserved) + English.' },
      { step: '02', title: 'Apply & Write NEET UG (May)', detail: '720 marks offline OMR exam (3h 20m). Biology is half the entire exam — target 345–360/360!' },
      { step: '03', title: 'Join MCC (15% AIQ) + State (85%)', detail: 'AIIMS & JIPMER seats are filled 100% via MCC All-India counseling. State GMCs use your domicile state quota.' },
      { step: '04', title: 'Verify Documents & Report', detail: 'Complete online choice filling, freeze/upgrade allotment & finish admission verification on campus.' },
    ],
    cutoffs: [
      { college: 'AIIMS New Delhi', target: '705+ / 720 (AIR < 55)', quota: '100% MCC AIQ' },
      { college: 'Top AIIMS (Jodhpur / BBSR) & JIPMER', target: '680+ / 720', quota: '100% MCC AIQ' },
      { college: 'MAMC / IMS-BHU / VMMC Delhi', target: '675+ / 720', quota: 'MCC + DU/IPU' },
      { college: 'State Govt Medical Colleges (GMC)', target: '620 – 660+ / 720', quota: '85% State Quota' },
      { college: 'BDS / BAMS / BHMS (AYUSH)', target: '480 – 590+ / 720', quota: 'MCC / AACCC' },
    ],
    backups: [
      { name: 'MCC Counseling Portal', url: 'https://mcc.nic.in/' },
      { name: 'NMC Medical Directory', url: 'https://www.nmc.org.in/' },
      { name: 'AACCC AYUSH Portal', url: 'https://aaccc.gov.in/' },
      { name: 'CUET UG Portal', url: 'https://exams.nta.ac.in/CUET-UG/' },
    ],
  },
};
