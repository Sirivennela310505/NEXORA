export type BoardRegion = 'National' | 'South' | 'North' | 'West' | 'East & NE';

export interface StateBoardInfo {
  state: string;
  code: string;
  boardName: string;
  region: BoardRegion;
  examWindow: string;
  pattern: string;
  grading: string;
  tip: string;
  officialUrl: string;
}

export const INDIA_CLASS10_BOARDS: StateBoardInfo[] = [
  // NATIONAL
  { state: 'All India', code: 'CBSE', boardName: 'Central Board of Secondary Education', region: 'National', examWindow: 'Feb – Mar', pattern: '80 Marks Theory + 20 Internal (5–6 Subjects)', grading: 'Marks + Positional Grade (A1–E)', tip: 'NCERT + Exemplar + Official SQPs cover 95%+ of the exam.', officialUrl: 'https://www.cbse.gov.in/' },
  { state: 'All India', code: 'ICSE', boardName: 'CISCE (Indian Certificate of Secondary Education)', region: 'National', examWindow: 'Feb – Mar', pattern: '80 Marks Theory + 20 Internal (6+ Subjects)', grading: 'Percentage + Grade Scale (1–9)', tip: 'Focus heavily on English Literature, analytical writing & Selina/Concise texts.', officialUrl: 'https://cisce.org/' },
  { state: 'All India', code: 'NIOS', boardName: 'National Institute of Open Schooling', region: 'National', examWindow: 'Apr–May / Oct–Nov', pattern: 'Flexible On-Demand + Public Exams', grading: 'Credits & Percentage (Min 33%)', tip: 'Great flexible option for athletes, homeschoolers & skill-track students.', officialUrl: 'https://www.nios.ac.in/' },

  // SOUTH
  { state: 'Andhra Pradesh', code: 'BSEAP', boardName: 'AP SSC Board (Directorate of Govt. Exams)', region: 'South', examWindow: 'March', pattern: '6 Papers × 100 Marks (600 Total)', grading: 'Percentage + Subject Grades', tip: 'Practice SCERT AP textbook problems & previous 5-year blue-prints.', officialUrl: 'https://www.bse.ap.gov.in/' },
  { state: 'Telangana', code: 'BSE TS', boardName: 'Telangana SSC Board', region: 'South', examWindow: 'Mar – Apr', pattern: '6 Subjects (80 Theory + 20 FA/Internal)', grading: '10-Point CGPA (GPA) + Grade', tip: 'Strong FA-1 to FA-4 internal scores easily lock a 10/10 GPA.', officialUrl: 'https://www.bse.telangana.gov.in/' },
  { state: 'Tamil Nadu', code: 'TN DGE', boardName: 'Tamil Nadu SSLC State Board', region: 'South', examWindow: 'Mar – Apr', pattern: '5 Subjects × 100 Marks (500 Total)', grading: 'Percentage (Min 35 per subject)', tip: 'Master Samacheer Kalvi book-back questions & solved examples.', officialUrl: 'https://www.dge.tn.gov.in/' },
  { state: 'Karnataka', code: 'KSEAB', boardName: 'Karnataka SSLC Examination Board', region: 'South', examWindow: 'Mar – Apr', pattern: '6 Subjects (625 Total Marks)', grading: 'Percentage + Grade (A+ to C)', tip: 'Focus on KSEAB official model papers & diagram labeling.', officialUrl: 'https://kseab.karnataka.gov.in/' },
  { state: 'Kerala', code: 'KBPE', boardName: 'Kerala Pareeksha Bhavan (SSLC)', region: 'South', examWindow: 'March', pattern: '10 Papers (CE 20% + TE 80%)', grading: '9-Point Grading (A+ to E)', tip: 'Consistent Continuous Evaluation (CE) projects secure top A+ grades.', officialUrl: 'https://sslcexam.kerala.gov.in/' },

  // NORTH
  { state: 'Uttar Pradesh', code: 'UPMSP', boardName: 'UP Board High School Examination', region: 'North', examWindow: 'Feb – Mar', pattern: '6 Subjects (70 Theory + 30 Project/Practical)', grading: 'Percentage (OMR 20 MCQs + Written)', tip: 'Practice the new 20-mark OMR MCQ section + neat long answers.', officialUrl: 'https://upmsp.edu.in/' },
  { state: 'Delhi', code: 'DBSE / CBSE', boardName: 'Delhi Board of School Education', region: 'North', examWindow: 'Feb – Mar', pattern: 'Continuous + Term-End Assessments', grading: 'Criterion-Referenced Grades', tip: 'Focus on competency-based application & project portfolios.', officialUrl: 'https://www.edudel.nic.in/' },
  { state: 'Rajasthan', code: 'RBSE', boardName: 'Board of Secondary Education, Rajasthan', region: 'North', examWindow: 'March', pattern: '6 Subjects (80 Written + 20 Sessional)', grading: 'Percentage & Division', tip: 'NCERT-aligned RBSE textbooks + model papers from rajeduboard.', officialUrl: 'https://rajeduboard.rajasthan.gov.in/' },
  { state: 'Punjab', code: 'PSEB', boardName: 'Punjab School Education Board', region: 'North', examWindow: 'Feb – Mar', pattern: 'Theory + CCE / Internal Assessment', grading: 'Percentage + Letter Grades', tip: 'Download official PSEB sample papers and revise Punjabi/English grammar.', officialUrl: 'https://www.pseb.ac.in/' },
  { state: 'Haryana', code: 'HBSE / BSEH', boardName: 'Board of School Education Haryana', region: 'North', examWindow: 'Feb – Mar', pattern: '80 Theory + 20 Internal (NCERT Pattern)', grading: 'Percentage + Grade', tip: 'HBSE uses NCERT syllabus; practice objective 1-mark questions thoroughly.', officialUrl: 'https://bseh.org.in/' },
  { state: 'Himachal Pradesh', code: 'HPBOSE', boardName: 'HP Board of School Education', region: 'North', examWindow: 'March', pattern: 'Theory + Internal (85/15 or 80/20)', grading: 'Percentage + Grade', tip: 'Solve HPBOSE previous 5-year series sets A, B & C.', officialUrl: 'https://www.hpbose.org/' },
  { state: 'Uttarakhand', code: 'UBSE', boardName: 'Uttarakhand Board of School Education', region: 'North', examWindow: 'Feb – Mar', pattern: '80 Theory + 20 Project/Internal', grading: 'Percentage + Division', tip: 'NCERT textbooks & UBSE blueprint weightage cover nearly the whole paper.', officialUrl: 'https://ubse.uk.gov.in/' },
  { state: 'Jammu & Kashmir', code: 'JKBOSE', boardName: 'J&K Board of School Education', region: 'North', examWindow: 'Feb – Mar', pattern: '80 Theory + 20 Internal (Unified Session)', grading: 'Percentage + Grade', tip: 'Follow latest rationalized JKBOSE syllabus & model question papers.', officialUrl: 'https://jkbose.nic.in/' },

  // WEST
  { state: 'Maharashtra', code: 'MSBSHSE', boardName: 'Maharashtra State Board (SSC)', region: 'West', examWindow: 'Feb – Mar', pattern: '5 Core Subjects (80 Written + 20 Internal)', grading: 'Percentage (Best-of-5 Rule)', tip: 'Master Balbharati textbooks & solve 21-set / previous board papers.', officialUrl: 'https://mahahsscboard.in/' },
  { state: 'Gujarat', code: 'GSEB', boardName: 'Gujarat Secondary & Higher Sec. Board', region: 'West', examWindow: 'Feb – Mar', pattern: '80 Theory (Part A MCQ + B) + 20 Internal', grading: 'Percentile + Grade (A1–E)', tip: 'Strong accuracy on objective Part-A MCQs pushes scores past 95%ile.', officialUrl: 'https://www.gseb.org/' },
  { state: 'Madhya Pradesh', code: 'MPBSE', boardName: 'MP Board of Secondary Education', region: 'West', examWindow: 'Feb – Mar', pattern: '6 Subjects (75 Theory + 25 Project)', grading: 'Percentage (Best-of-5 Scheme)', tip: 'Revise MPBSE question bank & objective fill-in-the-blanks daily.', officialUrl: 'https://mpbse.nic.in/' },
  { state: 'Goa', code: 'GBSHSE', boardName: 'Goa Board of Secondary & Higher Sec. Ed.', region: 'West', examWindow: 'Mar – Apr', pattern: '6 Subjects (80 Theory + 20 Internal)', grading: 'Percentage + Grade', tip: 'Use Goa Board official model papers and sample marking keys.', officialUrl: 'https://www.gbshse.in/' },

  // EAST & NORTH-EAST
  { state: 'West Bengal', code: 'WBBSE', boardName: 'West Bengal Board (Madhyamik Pariksha)', region: 'East & NE', examWindow: 'February', pattern: '7 Subjects (90 Written + 10 Internal)', grading: 'Percentage + AA/A+/A Grades', tip: 'ABTA / WBBSE test papers are gold for Madhyamik 90%+ scores.', officialUrl: 'https://wbbse.wb.gov.in/' },
  { state: 'Bihar', code: 'BSEB', boardName: 'Bihar School Examination Board', region: 'East & NE', examWindow: 'February', pattern: '50% Objective MCQs + 50% Subjective', grading: 'Percentage & Division (1st–3rd)', tip: '50% of the paper is OMR objective — practice speed & NCERT facts.', officialUrl: 'https://biharboardonline.bihar.gov.in/' },
  { state: 'Odisha', code: 'BSE Odisha', boardName: 'Board of Secondary Education, Odisha (HSC)', region: 'East & NE', examWindow: 'Feb – Mar', pattern: '6 Subjects × 100 (50% Obj + 50% Subj)', grading: 'Grade (A1–F) + Percentage', tip: 'Focus equally on 50-mark OMR MCQs and descriptive answers.', officialUrl: 'https://www.bseodisha.ac.in/' },
  { state: 'Jharkhand', code: 'JAC', boardName: 'Jharkhand Academic Council', region: 'East & NE', examWindow: 'Feb – Mar', pattern: '80 Written + 20 Internal (NCERT Based)', grading: 'Percentage + Division', tip: 'Solve official JAC 5-set model papers before final exams.', officialUrl: 'https://jac.jharkhand.gov.in/' },
  { state: 'Chhattisgarh', code: 'CGBSE', boardName: 'Chhattisgarh Board of Secondary Education', region: 'East & NE', examWindow: 'March', pattern: '6 Subjects (75 Theory + 25 Project)', grading: 'Percentage + Grade', tip: 'Follow SCERT CG textbooks and CGBSE past-year papers.', officialUrl: 'https://cgbse.nic.in/' },
  { state: 'Assam', code: 'SEBA / ASSEB', boardName: 'Assam State School Education Board (HSLC)', region: 'East & NE', examWindow: 'Feb – Mar', pattern: '6 Subjects (90 Written / MCQ + 10 Internal)', grading: 'Percentage + Distinction/Star', tip: 'Practice SEBA objective question banks and blueprint derivations.', officialUrl: 'https://sebaonline.org/' },
  { state: 'Tripura', code: 'TBSE', boardName: 'Tripura Board of Secondary Education', region: 'East & NE', examWindow: 'Feb – Mar', pattern: '80 Theory + 20 Internal', grading: 'Percentage + Division', tip: 'NCERT syllabus + TBSE sample question papers.', officialUrl: 'https://tbse.tripura.gov.in/' },
  { state: 'Meghalaya', code: 'MBOSE', boardName: 'Meghalaya Board of School Education (SSLC)', region: 'East & NE', examWindow: 'Feb – Mar', pattern: '6 Subjects (80 Written + 20 Internal)', grading: 'Percentage + Division', tip: 'Check official MBOSE blueprint & previous question archives.', officialUrl: 'https://www.mbose.in/' },
  { state: 'Manipur', code: 'BOSEM', boardName: 'Board of Secondary Education, Manipur', region: 'East & NE', examWindow: 'Feb – Mar', pattern: 'Theory + Internal (6 Subjects)', grading: 'Percentage + Letter Grades', tip: 'Solve BOSEM past 5-year papers under timed exam settings.', officialUrl: 'https://bsem.nic.in/' },
  { state: 'Nagaland', code: 'NBSE', boardName: 'Nagaland Board of School Education (HSLC)', region: 'East & NE', examWindow: 'February', pattern: '80 Theory + 20 Internal', grading: 'Percentage + Grade (A1–E)', tip: 'Review NBSE textbook exercises & official exam blueprints.', officialUrl: 'https://nbsenl.edu.in/' },
  { state: 'Mizoram', code: 'MBSE', boardName: 'Mizoram Board of School Education (HSLC)', region: 'East & NE', examWindow: 'Feb – Mar', pattern: '80 Written + 20 Internal', grading: 'Percentage + Division', tip: 'Practice MBSE model papers and NCERT Math/Science concepts.', officialUrl: 'https://www.mbse.edu.in/' },
];

export interface Class10FlowNode {
  key: string;
  label: string;
  subtitle: string;
  accent: 'sky' | 'cyan' | 'amber' | 'emerald' | 'purple' | 'rose';
  summary: string;
  checklist: string[];
  tip: string;
}

export const CLASS10_FLOW_NODES: Record<string, Class10FlowNode> = {
  ncert: {
    key: 'ncert',
    label: 'NCERT & Syllabus',
    subtitle: 'Finish Core Chapters',
    accent: 'sky',
    summary: 'Build crystal-clear basics in Maths, Science (Phy/Chem/Bio), SST, English & your State/2nd Language.',
    checklist: [
      'Complete 100% of NCERT / SCERT textbook exercises & in-text questions',
      'Maintain a 1-page formula & diagram sheet per subject',
      'Focus early on Trigonometry, Quadratics, Light, Electricity & Carbon Compounds',
    ],
    tip: 'Over 85% of Class 10 board questions come straight from textbook concepts and examples.',
  },
  mocks: {
    key: 'mocks',
    label: 'PYQs & Pre-Boards',
    subtitle: 'Last 10-Yr Papers',
    accent: 'cyan',
    summary: 'Switch to solving timed 3-hour papers, sample question papers (SQPs) and writing neat step-by-step answers.',
    checklist: [
      'Solve at least 5–10 previous year board question papers per subject',
      'Practice OMR/MCQ speed + 5-mark structured answers with underlined keywords',
      'Target 90%+ in pre-boards to build calm final-exam confidence',
    ],
    tip: 'In board exams, step-marking matters — always write the formula before substituting numbers!',
  },
  boards: {
    key: 'boards',
    label: 'Class 10 Board Exam',
    subtitle: 'Feb – Apr (State / CBSE)',
    accent: 'emerald',
    summary: 'Your first major national/state board exam. Aim for strong fundamentals and 85–95%+ aggregate.',
    checklist: [
      'Verify exact timetable & admit card from your official state/CBSE portal',
      'Draw neat labeled ray diagrams (Physics) and biological diagrams',
      'Check question numbers & review calculations in the last 15 minutes',
    ],
    tip: 'Good sleep before exam day boosts accuracy far more than late-night cramming.',
  },
  mpc: {
    key: 'mpc',
    label: 'MPC → JEE / B.Tech',
    subtitle: 'Engineering & Tech',
    accent: 'cyan',
    summary: 'Best if you enjoy Maths, Physics, problem-solving, software, AI, robotics, architecture or defense.',
    checklist: ['Leads to JEE Main, JEE Advanced (IITs), BITSAT, State CETs & NDA'],
    tip: 'Opens B.Tech, B.Arch, Data Science, Pilot, Defense & even Finance/MBA paths later!',
  },
  bipc: {
    key: 'bipc',
    label: 'BiPC → NEET / MBBS',
    subtitle: 'Medicine & Healthcare',
    accent: 'emerald',
    summary: 'Best if you love Biology, helping patients, medicine, pharmacy, biotechnology or research.',
    checklist: ['Leads to NEET UG (AIIMS, JIPMER, GMCs), BDS, B.Pharm, Nursing & Biotech'],
    tip: 'Start reading Class 11 NCERT Biology deeply right after 10th for a huge edge.',
  },
  mec: {
    key: 'mec',
    label: 'MEC / Commerce',
    subtitle: 'Finance, CA & Law',
    accent: 'amber',
    summary: 'Best if you enjoy business, economics, accounting, startups, management, banking or law.',
    checklist: ['Leads to CA Foundation, IPMAT (IIMs), CLAT (Law), CUET & B.Com/BBA'],
    tip: 'Keeping Maths with Commerce keeps Economics & top MBA/FinTech paths wide open!',
  },
  diploma: {
    key: 'diploma',
    label: 'Polytechnic Diploma',
    subtitle: '3-Yr Practical Engg',
    accent: 'purple',
    summary: 'Hands-on 3-year engineering course leading to early junior engineer jobs or direct 2nd-year B.Tech entry.',
    checklist: ['Write State POLYCET after 10th; lateral entry to B.Tech via ECET later'],
    tip: 'Ideal for students who prefer practical workshops over theoretical Inter studies.',
  },
};
