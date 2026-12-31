import type { UserProfile } from '../engine/types';
import { normalizeBTechDomain } from './btechDomainData';
import type { JourneyNodeKey } from './btechJourneyData';

export interface StudentInterestProfile {
  completed: boolean;
  skipped?: boolean;
  goalOutcome: string;
  goalCustom?: string;
  subInterests: string[];
  customInterest?: string;
  focusOrWeakArea: string;
  biggestChallenge: string[];
  customChallenge?: string;
  preferredLanguage?: string;
  learningStyle?: string;
  dailyHours: string;
  targetTimeline?: string;
  updatedAt?: string;
}

export interface InterestQuestion {
  id:
    | 'goalOutcome'
    | 'subInterests'
    | 'focusOrWeakArea'
    | 'biggestChallenge'
    | 'preferredLanguage'
    | 'dailyHours';
  stepLabel: string;
  title: string;
  subtitle: string;
  multi?: boolean;
  allowCustom?: boolean;
  customPlaceholder?: string;
  customField?: 'goalCustom' | 'customInterest' | 'customChallenge' | 'targetTimeline';
  options: { value: string; label: string; desc?: string }[];
}

export interface PersonalizedActionCard {
  title: string;
  subtitle: string;
  badge: string;
  tabId: string;
}

export interface PersonalizedPlan {
  headline: string;
  subline: string;
  understoodPoints: { label: string; value: string }[];
  roadmapSteps: { step: string; title: string; detail: string; doneHint: string }[];
  dailySplit: { label: string; mins: number; color: string }[];
  recommendedJourneyNode?: JourneyNodeKey;
  actions: PersonalizedActionCard[];
  chips: string[];
  solveChallengeTip: string;
}

const BTECH_SUB_INTERESTS: Record<string, { value: string; label: string; desc?: string }[]> = {
  cse: [
    { value: 'DSA & Placements', label: 'DSA & Coding Interviews', desc: 'Problem solving & OAs' },
    { value: 'Full-Stack Web', label: 'Full-Stack Web Apps', desc: 'React, APIs & databases' },
    { value: 'Backend & System Design', label: 'Backend & System Design', desc: 'APIs, SQL, scaling' },
    { value: 'AI / Cloud Basics', label: 'AI / Cloud Dev', desc: 'LLMs, Docker & AWS' },
  ],
  ai_ml: [
    { value: 'Data Science & Analytics', label: 'Data Science & Analytics', desc: 'Python, SQL & insights' },
    { value: 'Classical ML & Kaggle', label: 'ML & Kaggle', desc: 'Scikit-Learn & XGBoost' },
    { value: 'Deep Learning & Vision', label: 'Deep Learning & CV', desc: 'PyTorch & neural nets' },
    { value: 'LLMs, RAG & MLOps', label: 'LLMs, RAG & Agents', desc: 'GenAI apps & serving' },
  ],
  cyber_cloud: [
    { value: 'Web Security & Bug Bounty', label: 'Web Sec & Pentesting', desc: 'OWASP, Burp, bug bounty' },
    { value: 'SOC & Blue Team', label: 'SOC & Blue Team', desc: 'SIEM, logs, incident response' },
    { value: 'Cloud Security (AWS/Azure)', label: 'Cloud Security', desc: 'IAM, VPC & Zero Trust' },
    { value: 'DevSecOps & Docker/K8s', label: 'DevSecOps & Linux', desc: 'CI/CD, containers, IaC' },
  ],
  ece: [
    { value: 'VLSI & Verilog RTL', label: 'VLSI & Verilog RTL', desc: 'ASIC, FPGA & timing' },
    { value: 'Embedded C & STM32', label: 'Embedded & Firmware', desc: 'ARM, RTOS & IoT' },
    { value: 'Analog & PCB Design', label: 'Analog & PCB Design', desc: 'Op-amps & KiCad' },
    { value: 'Signals, DSP & 5G', label: 'Signals, DSP & 5G', desc: 'RF, comm & GATE EC' },
  ],
  eee: [
    { value: 'Power Systems & PSUs', label: 'Power Systems & PSUs', desc: 'Grids, protection & GATE' },
    { value: 'EV Powertrains & BMS', label: 'EV Drives & BMS', desc: 'BLDC, motors & chargers' },
    { value: 'Power Electronics & Solar', label: 'Power Electronics', desc: 'Inverters, MPPT & converters' },
    { value: 'Control & PLC/SCADA', label: 'Automation & PLC', desc: 'PID, SCADA & factories' },
  ],
  mechanical: [
    { value: 'CAD / 3D Design & GD&T', label: 'CAD & GD&T', desc: 'Fusion 360 & SolidWorks' },
    { value: 'FEA & CFD Simulation', label: 'FEA / CFD Simulation', desc: 'ANSYS & SimScale' },
    { value: 'EV, Auto & BAJA', label: 'Automotive & EV', desc: 'Chassis, thermal & motors' },
    { value: 'Thermal & GATE ME', label: 'Thermal & PSUs', desc: 'ISRO, BHEL, NTPC, GATE' },
  ],
  civil: [
    { value: 'Structural & RCC Design', label: 'Structural & RCC', desc: 'IS 456, STAAD.Pro, ETABS' },
    { value: 'AutoCAD & Revit BIM', label: 'Revit BIM & AutoCAD', desc: '3D BIM & working sheets' },
    { value: 'Site, BOQ & PM', label: 'Site Execution & BOQ', desc: 'BBS, billing & Primavera' },
    { value: 'Geotech, Survey & GATE', label: 'Geotech & Govt Exams', desc: 'NHAI, SSC JE, GATE CE' },
  ],
};

export function getInterestQuestionsForProfile(profile: UserProfile): InterestQuestion[] {
  const sc =
    profile.studentClass ||
    (profile.educationLevel === 'Class 10'
      ? '10th'
      : profile.educationLevel === 'Class 12' || profile.educationLevel === 'Class 11'
      ? 'inter'
      : 'btech');

  if (sc === '10th') {
    return [
      {
        id: 'goalOutcome',
        stepLabel: 'Dream Goal',
        title: 'What do you dream of becoming after school?',
        subtitle: 'Pick the closest option or type your exact dream career below.',
        allowCustom: true,
        customField: 'goalCustom',
        customPlaceholder: 'e.g. IAS officer, Aerospace engineer, Doctor, Software architect, Designer…',
        options: [
          { value: 'Engineering / Tech (MPC)', label: 'Engineer / Tech', desc: 'IIT, B.Tech, AI, Robotics' },
          { value: 'Doctor / Medical (BiPC)', label: 'Doctor / Medical', desc: 'MBBS, AIIMS, Biotech' },
          { value: 'Commerce / Law / IAS', label: 'Commerce / Law / IAS', desc: 'CA, MBA, CLAT, UPSC' },
          { value: 'Still Exploring', label: 'Still Exploring', desc: 'Help me choose confidently' },
        ],
      },
      {
        id: 'subInterests',
        stepLabel: 'Interests',
        title: 'Which subjects or topics do you enjoy most?',
        subtitle: 'Select 1–3, or type your own hobby/subject.',
        multi: true,
        allowCustom: true,
        customField: 'customInterest',
        customPlaceholder: 'e.g. Robotics, Drawing, Space, Business, Biology labs…',
        options: [
          { value: 'Mathematics', label: 'Mathematics' },
          { value: 'Physics / Science', label: 'Physics & Science' },
          { value: 'Biology', label: 'Biology' },
          { value: 'Computers / Logic', label: 'Computers & Logic' },
          { value: 'Social / History', label: 'Social & Languages' },
        ],
      },
      {
        id: 'focusOrWeakArea',
        stepLabel: 'Current Level',
        title: 'How confident are you in your Class 10 subjects right now?',
        subtitle: 'We’ll match your roadmap difficulty so you don’t feel stressed.',
        options: [
          { value: 'Basics Need Work', label: 'Need Strong Basics', desc: 'Start slow & crystal clear' },
          { value: 'Average (65–80%)', label: 'Steady / Average', desc: 'Aiming for 90%+' },
          { value: 'Strong (85%+)', label: 'Strong Student', desc: 'Aiming for 10/10 / Top Rank' },
          { value: 'Board + Foundation', label: 'Ready for JEE/NEET Base', desc: 'Want early Olympiad edge' },
        ],
      },
      {
        id: 'biggestChallenge',
        stepLabel: 'Challenges',
        title: 'What is your biggest struggle or confusion right now?',
        subtitle: 'Pick 1 or more — or write exactly what bothers you.',
        multi: true,
        allowCustom: true,
        customField: 'customChallenge',
        customPlaceholder: 'e.g. Remembering Science diagrams, Maths word problems, phone distraction…',
        options: [
          { value: 'Too many resources', label: 'Confused by too many links' },
          { value: 'Weak Maths / Science', label: 'Weak in Maths / Science' },
          { value: 'No daily routine', label: 'Can’t stay consistent' },
          { value: 'Unsure after 10th', label: 'Confused about stream after 10th' },
        ],
      },
      {
        id: 'preferredLanguage',
        stepLabel: 'Style & Language',
        title: 'How & in what language do you understand lessons best?',
        subtitle: 'We’ll keep your dashboard focused on just the best matches.',
        options: [
          { value: 'Telugu', label: 'Telugu Video Classes' },
          { value: 'Hindi', label: 'Hindi Video Classes' },
          { value: 'English', label: 'English Video Classes' },
          { value: 'Reading & Notes', label: 'Textbook & Written Notes' },
        ],
      },
      {
        id: 'dailyHours',
        stepLabel: 'Time & Plan',
        title: 'How much time can you realistically study daily?',
        subtitle: 'Add your exam target window if you like.',
        allowCustom: true,
        customField: 'targetTimeline',
        customPlaceholder: 'e.g. Boards in March, 4 months left…',
        options: [
          { value: '1 hr', label: '1 Hour / Day', desc: 'Light & consistent' },
          { value: '2 hrs', label: '2 Hours / Day', desc: 'Ideal 90%+ pace' },
          { value: '3+ hrs', label: '3+ Hours / Day', desc: 'Topper / Rank pace' },
        ],
      },
    ];
  }

  if (sc === 'inter') {
    const isNeet =
      `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase().includes('neet') ||
      `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase().includes('bipc');

    return [
      {
        id: 'goalOutcome',
        stepLabel: 'Target Goal',
        title: isNeet ? 'What is your dream medical target?' : 'What is your dream engineering target?',
        subtitle: 'Select the closest goal or write your exact dream college/rank.',
        allowCustom: true,
        customField: 'goalCustom',
        customPlaceholder: isNeet
          ? 'e.g. AIIMS Delhi, Osmania Medical College, 660+ score…'
          : 'e.g. IIT Hyderabad CSE, NIT Warangal, BITS Pilani, EAMCET Top 500…',
        options: isNeet
          ? [
              { value: 'AIIMS / Top GMC', label: 'AIIMS / Top Govt MBBS', desc: '660–700+ score target' },
              { value: 'State Govt MBBS', label: 'State Govt Medical Seat', desc: '580–650+ score target' },
              { value: 'BDS / Allied / Backup', label: 'BDS / Pharma / Allied', desc: 'Balanced low-stress path' },
              { value: 'Boards + NEET Balance', label: 'Boards + NEET Foundation', desc: 'Build concepts cleanly' },
            ]
          : [
              { value: 'IIT via JEE Advanced', label: 'IIT via JEE Advanced', desc: 'Top 23 IITs' },
              { value: 'NIT / IIIT via JEE Main', label: 'NIT / IIIT / GFTI', desc: '98+ percentile target' },
              { value: 'State CET & Backups', label: 'BITSAT / State CET', desc: 'High-value backups' },
              { value: 'Boards 90%+ + JEE', label: 'Boards 75%+ & JEE Safe', desc: 'Solid core coverage' },
            ],
      },
      {
        id: 'subInterests',
        stepLabel: 'Weak Areas',
        title: 'Which subjects need the MOST focus right now?',
        subtitle: 'Pick 1–2 weak spots or type the exact chapters troubling you.',
        multi: true,
        allowCustom: true,
        customField: 'customInterest',
        customPlaceholder: 'e.g. Rotational Motion, Organic Mechanisms, Integration, Genetics…',
        options: isNeet
          ? [
              { value: 'Physics Numericals', label: 'Physics Numericals' },
              { value: 'Organic Chemistry', label: 'Organic Chemistry' },
              { value: 'Physical / Inorganic Chem', label: 'Physical / Inorganic' },
              { value: 'Biology NCERT Lines', label: 'Biology Retention' },
            ]
          : [
              { value: 'Physics Mechanics/EM', label: 'Physics' },
              { value: 'Chemistry Mechanisms', label: 'Chemistry' },
              { value: 'Mathematics Calculus/Alg', label: 'Mathematics' },
              { value: 'Mock Speed & Accuracy', label: 'Speed & Accuracy' },
            ],
      },
      {
        id: 'focusOrWeakArea',
        stepLabel: 'Current Stage',
        title: 'Where are you in your syllabus today?',
        subtitle: 'So we don’t throw advanced mock tests at you too early.',
        options: [
          { value: 'Starting Fresh', label: 'Starting Fresh', desc: 'Need clear step-1 basics' },
          { value: 'Mid-Way Syllabus', label: 'Halfway Through', desc: 'Need topic PYQs next' },
          { value: 'Backlogs Heavy', label: 'Stuck With Backlogs', desc: 'Need high-weightage rescue plan' },
          { value: 'Revision & Mocks', label: 'Revision & Mocks', desc: 'Ready to maximize rank' },
        ],
      },
      {
        id: 'biggestChallenge',
        stepLabel: 'Challenges',
        title: 'What is holding your score back the most?',
        subtitle: 'Select all that apply, or type your exact blocker.',
        multi: true,
        allowCustom: true,
        customField: 'customChallenge',
        customPlaceholder: 'e.g. Silly calculation mistakes, forgetting formulas, exam anxiety…',
        options: [
          { value: 'Too many books / videos', label: 'Confused by too many books' },
          { value: 'Can’t solve PYQs alone', label: 'Know theory, stuck on problems' },
          { value: 'Silly mistakes / time', label: 'Time pressure & negative marks' },
          { value: 'Consistency / burnout', label: 'Low focus or burnout' },
        ],
      },
      {
        id: 'preferredLanguage',
        stepLabel: 'Study Style',
        title: 'How do you absorb concepts fastest?',
        subtitle: 'We’ll surface the right format first.',
        options: [
          { value: 'Concept Videos (English/Hindi)', label: 'Short Concept Videos' },
          { value: 'PYQ Drills First', label: 'Solve PYQs Directly' },
          { value: 'NCERT / Formula Notes', label: 'NCERT & Formula Sheets' },
          { value: 'Timed Full Mocks', label: 'CBT / Timed Mock Analysis' },
        ],
      },
      {
        id: 'dailyHours',
        stepLabel: 'Time & Target',
        title: 'Daily self-study time (outside college/coaching)?',
        subtitle: 'Optional: write your exam month below.',
        allowCustom: true,
        customField: 'targetTimeline',
        customPlaceholder: 'e.g. JEE Session 1 in Jan, NEET in May…',
        options: [
          { value: '2 hrs', label: '2 Hours / Day' },
          { value: '3–4 hrs', label: '3–4 Hours / Day' },
          { value: '5+ hrs', label: '5+ Hours / Day' },
        ],
      },
    ];
  }

  // B.Tech — 6 deep, branch-specific questions with custom free-text!
  const dom = normalizeBTechDomain(profile.btechDomain);
  return [
    {
      id: 'goalOutcome',
      stepLabel: 'Dream Career',
      title: 'What do you want to achieve after B.Tech?',
      subtitle: 'Tap the closest goal — or type your exact dream role / company / exam.',
      allowCustom: true,
      customField: 'goalCustom',
      customPlaceholder: 'e.g. SOC Analyst at CrowdStrike, Qualcomm VLSI Intern, MS in Germany, Product SDE…',
      options: [
        { value: 'High-Paying Tech Job', label: 'High-Paying Tech Job', desc: 'Campus & off-campus offers' },
        { value: 'Core Engineering OEM', label: 'Core Branch Career', desc: 'VLSI, EV, EPC, Cyber Ops' },
        { value: 'GATE & PSU', label: 'GATE / M.Tech / PSU', desc: 'IITs, IISc & ₹12–18L PSUs' },
        { value: 'MS Abroad', label: 'Study Abroad (MS)', desc: 'USA, Germany, UK, Canada' },
        { value: 'Startup / Freelance', label: 'Startup / Freelance', desc: 'Build products & earn' },
      ],
    },
    {
      id: 'subInterests',
      stepLabel: 'Branch Focus',
      title: 'Which areas inside your branch actually excite you?',
      subtitle: 'Pick 1–2 (so we hide clutter!) or type your exact niche.',
      multi: true,
      allowCustom: true,
      customField: 'customInterest',
      customPlaceholder: 'e.g. Bug Bounty, Kubernetes, RISC-V, SolidWorks EV, Revit BIM, GenAI Agents…',
      options: BTECH_SUB_INTERESTS[dom] || BTECH_SUB_INTERESTS.cse,
    },
    {
      id: 'focusOrWeakArea',
      stepLabel: 'Current Level',
      title: 'Be honest — where are you starting from today?',
      subtitle: 'No judgment — we’ll skip things too advanced or too basic.',
      options: [
        { value: 'Beginner', label: 'Complete Beginner', desc: 'Need Step-1 clear guidance' },
        { value: 'Basics Done', label: 'Knows Basics', desc: 'Need structured projects/labs' },
        { value: 'Built Projects', label: 'Built Projects / Labs', desc: 'Ready to apply for interns' },
        { value: 'Interview Ready', label: 'Interview / Placement Prep', desc: 'Resume, mocks & drives' },
      ],
    },
    {
      id: 'biggestChallenge',
      stepLabel: 'Blockers',
      title: 'What is confusing or slowing you down the most?',
      subtitle: 'Pick all that fit — or write your exact problem in your own words.',
      multi: true,
      allowCustom: true,
      customField: 'customChallenge',
      customPlaceholder: 'e.g. Don’t know which cert to do, zero projects, failing OAs, low CGPA…',
      options: [
        { value: 'Too many resources', label: 'Too many roadmaps / confusion' },
        { value: 'Don’t know what to build', label: 'No strong projects yet' },
        { value: 'Consistency / time', label: 'Hard to stay consistent' },
        { value: 'Resume & applications', label: 'Not getting shortlisted' },
      ],
    },
    {
      id: 'preferredLanguage',
      stepLabel: 'Learning Style',
      title: 'How do you learn best?',
      subtitle: 'We’ll recommend only the #1–2 best resources matching your style.',
      options: [
        { value: 'Hands-On Labs & Projects', label: 'Hands-On Labs / Building' },
        { value: 'Short Video Classes', label: 'Free YouTube Playlists' },
        { value: 'Docs & Cheat Sheets', label: 'Structured Docs & Sheets' },
        { value: 'Practice & Contests', label: 'Practice Platforms & CTFs' },
      ],
    },
    {
      id: 'dailyHours',
      stepLabel: 'Time & Goal Date',
      title: 'Realistic daily focus time (even on college days)?',
      subtitle: 'Add a timeline if you’re aiming for a specific drive or exam.',
      allowCustom: true,
      customField: 'targetTimeline',
      customPlaceholder: 'e.g. Summer internship in 4 months, GATE 2027, placements next sem…',
      options: [
        { value: '1 hr', label: '1 Hour / Day', desc: 'Busy semester sustainable' },
        { value: '2 hrs', label: '2 Hours / Day', desc: 'Best balance & results' },
        { value: '3–4 hrs', label: '3–4 Hours / Day', desc: 'Fast-track prep' },
      ],
    },
  ];
}

function parseHoursToMins(dailyHours?: string): number {
  const s = (dailyHours || '').toLowerCase();
  if (s.includes('5+')) return 300;
  if (s.includes('3–4') || s.includes('3+')) return 180;
  if (s.includes('2')) return 120;
  return 60;
}

export function parseInterestsFromOnboarding(otherAnswers?: string | null): StudentInterestProfile | null {
  if (!otherAnswers) return null;
  try {
    const parsed = JSON.parse(otherAnswers);
    if (parsed && typeof parsed === 'object' && parsed.interests && parsed.interests.completed !== undefined) {
      return parsed.interests as StudentInterestProfile;
    }
    if (parsed && typeof parsed === 'object' && parsed.completed !== undefined && parsed.goalOutcome !== undefined) {
      return parsed as StudentInterestProfile;
    }
  } catch {
    return null;
  }
  return null;
}

export function getLocalInterestsKey(userId: string): string {
  return `nexora_interests_v2_${userId}`;
}

export function loadLocalInterests(userId: string): StudentInterestProfile | null {
  try {
    const raw = localStorage.getItem(getLocalInterestsKey(userId));
    return raw ? (JSON.parse(raw) as StudentInterestProfile) : null;
  } catch {
    return null;
  }
}

export function saveLocalInterests(userId: string, data: StudentInterestProfile): void {
  try {
    localStorage.setItem(getLocalInterestsKey(userId), JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

export function buildPersonalizedPlan(
  profile: UserProfile,
  interests: StudentInterestProfile
): PersonalizedPlan {
  const totalMins = parseHoursToMins(interests.dailyHours);
  const sc =
    profile.studentClass ||
    (profile.educationLevel === 'Class 10'
      ? '10th'
      : profile.educationLevel === 'Class 12' || profile.educationLevel === 'Class 11'
      ? 'inter'
      : 'btech');

  const displayGoal = interests.goalCustom?.trim() || interests.goalOutcome || 'Your Career Goal';
  const mergedInterests = [
    ...interests.subInterests,
    ...(interests.customInterest?.trim() ? [interests.customInterest.trim()] : []),
  ];
  const mergedChallenge = [
    ...(interests.biggestChallenge || []),
    ...(interests.customChallenge?.trim() ? [interests.customChallenge.trim()] : []),
  ];
  const topFocus = mergedInterests[0] || 'Core Foundations';
  const topChallenge = mergedChallenge[0] || 'Staying consistent';

  const understoodPoints = [
    { label: 'Goal', value: displayGoal },
    { label: 'Focus', value: mergedInterests.slice(0, 2).join(', ') || 'Essentials' },
    { label: 'Solving', value: topChallenge },
    { label: 'Pace', value: `${interests.dailyHours}/day${interests.targetTimeline ? ` • ${interests.targetTimeline}` : ''}` },
  ];

  const chips = [displayGoal, ...mergedInterests.slice(0, 2), `${interests.dailyHours}/day`].filter(Boolean);

  if (sc === '10th') {
    const lang = interests.preferredLanguage || 'English';
    return {
      headline: displayGoal,
      subline: `Clean ${profile.boardOrStream || 'Board'} plan • ${lang} • ${interests.dailyHours}/day — zero extra clutter.`,
      understoodPoints,
      solveChallengeTip: `Since you flagged "${topChallenge}", stick strictly to ONE official textbook (${profile.boardOrStream || 'SCERT/NCERT'}) + 1 curated playlist until you finish each chapter.`,
      roadmapSteps: [
        { step: '01', title: `Lock ${topFocus} Basics`, detail: `Use your official textbook + ${lang} one-shot.`, doneHint: '1 chapter/week' },
        { step: '02', title: 'Master Diagrams & Formulas', detail: 'Maintain 1 clean formula/diagram sheet.', doneHint: 'Revise weekly' },
        { step: '03', title: 'Solve 5 Past Board Papers', detail: 'Time yourself for 3 hrs & check step marks.', doneHint: 'Exam ready' },
        { step: '04', title: 'Choose Stream Confidently', detail: `Explore how ${displayGoal} maps to 11th/12th.`, doneHint: 'No wrong step' },
      ],
      dailySplit: [
        { label: 'Official Book', mins: Math.round(totalMins * 0.45), color: 'bg-emerald-400' },
        { label: 'Questions / PYQs', mins: Math.round(totalMins * 0.35), color: 'bg-sky-400' },
        { label: 'Quick Revision', mins: Math.max(15, totalMins - Math.round(totalMins * 0.8)), color: 'bg-amber-400' },
      ],
      actions: [
        { title: `Best ${lang} Resources`, subtitle: `Only the top playlists for ${topFocus}.`, badge: 'Step 1', tabId: 'resources' },
        { title: 'What Next After 10th?', subtitle: `Exact stream guide for ${displayGoal}.`, badge: 'Step 2', tabId: 'c10-next-steps' },
        { title: 'Ask AI Mentor', subtitle: `Get a custom ${interests.dailyHours}/day timetable.`, badge: 'Help', tabId: 'ai-navigator' },
      ],
      chips,
    };
  }

  if (sc === 'inter') {
    return {
      headline: displayGoal,
      subline: `Prioritizing ${topFocus} first • ${interests.focusOrWeakArea || 'Active Prep'} • ${interests.dailyHours}/day.`,
      understoodPoints,
      solveChallengeTip: `To beat "${topChallenge}", stop collecting extra books — finish chapter theory once, then spend 70% of time on PYQs & your error notebook.`,
      roadmapSteps: [
        { step: '01', title: `Fix ${topFocus}`, detail: 'Clear high-weightage concepts first.', doneHint: 'Weeks 1–3' },
        { step: '02', title: 'Solve Chapterwise PYQs', detail: 'Use MARKS / official past papers.', doneHint: 'Daily habit' },
        { step: '03', title: 'Run Timed Mock Tests', detail: 'Log every silly mistake in 1 sheet.', doneHint: 'Weekly' },
        { step: '04', title: 'Target Seat Blueprint', detail: `Hit score cutoff for ${displayGoal}.`, doneHint: 'Final goal' },
      ],
      dailySplit: [
        { label: 'Weak Spot', mins: Math.round(totalMins * 0.45), color: 'bg-cyan-400' },
        { label: 'PYQ Drills', mins: Math.round(totalMins * 0.35), color: 'bg-emerald-400' },
        { label: 'Error Log', mins: Math.max(20, totalMins - Math.round(totalMins * 0.8)), color: 'bg-amber-400' },
      ],
      actions: [
        { title: `Start ${topFocus}`, subtitle: 'High-weightage syllabus order only.', badge: 'Step 1', tabId: 'inter-syllabus' },
        { title: 'Best PYQs & Lectures', subtitle: 'Cut clutter — top verified links only.', badge: 'Step 2', tabId: 'inter-resources' },
        { title: 'College Cutoff Map', subtitle: `Score targets for ${displayGoal}.`, badge: 'Goal', tabId: 'inter-colleges' },
      ],
      chips,
    };
  }

  // B.Tech — ultra-focused personalized career plan
  const dom = normalizeBTechDomain(profile.btechDomain);
  let recommendedJourneyNode: JourneyNodeKey = 'placements';
  if (displayGoal.toLowerCase().includes('gate') || displayGoal.toLowerCase().includes('psu')) {
    recommendedJourneyNode = 'gate';
  } else if (displayGoal.toLowerCase().includes('abroad') || displayGoal.toLowerCase().includes('ms')) {
    recommendedJourneyNode = 'abroad';
  }

  const isBeginner =
    interests.focusOrWeakArea === 'Beginner' || interests.focusOrWeakArea === 'Basics Done';

  return {
    headline: displayGoal,
    subline: `${dom.toUpperCase().replace('_', '/')} • Focused on ${mergedInterests.slice(0, 2).join(' & ') || 'Essentials'} • ${interests.dailyHours}/day.`,
    understoodPoints,
    solveChallengeTip: `To solve "${topChallenge}", ignore random playlists — complete Step 1 below using ONLY the 2 best resources in our Essential view, then build 1 real proof project.`,
    roadmapSteps: [
      {
        step: '01',
        title: `Master ${topFocus}`,
        detail: `Stick to ${interests.preferredLanguage || 'hands-on labs'} — skip extra links.`,
        doneHint: isBeginner ? 'Weeks 1–4' : 'Weeks 1–2',
      },
      {
        step: '02',
        title: 'Build 1 Real Proof Project',
        detail: 'Deployed app, lab write-up, PCB, CAD model, or BIM sheet with metrics.',
        doneHint: 'Portfolio proof',
      },
      {
        step: '03',
        title: recommendedJourneyNode === 'gate' ? 'Solve 20-Yr GATE PYQs' : 'Check Resume & Apply',
        detail:
          recommendedJourneyNode === 'gate'
            ? 'Core subjects + Engg Math & Aptitude (28 free marks).'
            : 'Verify 1-page ATS PDF & apply weekly on branch portals.',
        doneHint: recommendedJourneyNode === 'gate' ? 'Exam track' : '5 apps/week',
      },
      {
        step: '04',
        title: displayGoal,
        detail:
          recommendedJourneyNode === 'abroad'
            ? 'IELTS/GRE, LORs, SOP & fall deadlines.'
            : 'Crack interviews, internships, or PSU selection.',
        doneHint: interests.targetTimeline || 'Target milestone',
      },
    ],
    dailySplit: [
      { label: isBeginner ? 'Core Study' : 'Deep Prep', mins: Math.round(totalMins * 0.4), color: 'bg-cyan-400' },
      { label: 'Hands-On Labs', mins: Math.round(totalMins * 0.4), color: 'bg-emerald-400' },
      { label: 'Project / Apply', mins: Math.max(15, totalMins - Math.round(totalMins * 0.8)), color: 'bg-purple-400' },
    ],
    recommendedJourneyNode,
    actions: [
      { title: `Essential ${topFocus}`, subtitle: 'Only the top 2 classes & labs — zero noise.', badge: 'Start Here', tabId: 'resources' },
      {
        title:
          recommendedJourneyNode === 'gate'
            ? 'GATE Roadmap Checklist'
            : recommendedJourneyNode === 'abroad'
            ? 'MS Abroad Checklist'
            : 'Matched Internships',
        subtitle:
          recommendedJourneyNode === 'gate'
            ? 'Your branch paper, NPTEL & target PSUs.'
            : recommendedJourneyNode === 'abroad'
            ? 'IELTS/GRE, LORs & university deadlines.'
            : 'Only your domain portals & 5-step apply guide.',
        badge: 'Step 2',
        tabId: recommendedJourneyNode === 'placements' ? 'internships' : 'learning',
      },
      {
        title: isBeginner ? 'Track Skills Checklist' : 'ATS Resume PDF Check',
        subtitle: isBeginner ? 'Check off 1 skill at a time.' : 'Upload PDF & fix missing keywords.',
        badge: 'Step 3',
        tabId: isBeginner ? 'learning' : 'resume',
      },
    ],
    chips,
  };
}
