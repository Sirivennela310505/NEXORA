import type { UserProfile } from '../engine/types';
import { normalizeBTechDomain } from './btechDomainData';
import type { JourneyNodeKey } from './btechJourneyData';

export interface StudentInterestProfile {
  completed: boolean;
  skipped?: boolean;
  goalOutcome: string;
  subInterests: string[];
  focusOrWeakArea: string;
  dailyHours: string;
  preferredLanguage?: string;
  updatedAt?: string;
}

export interface InterestQuestion {
  id: 'goalOutcome' | 'subInterests' | 'focusOrWeakArea' | 'dailyHours' | 'preferredLanguage';
  title: string;
  subtitle: string;
  multi?: boolean;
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
  dailySplit: { label: string; mins: number; color: string }[];
  recommendedJourneyNode?: JourneyNodeKey;
  actions: PersonalizedActionCard[];
  chips: string[];
}

const BTECH_SUB_INTERESTS: Record<string, { value: string; label: string; desc?: string }[]> = {
  cse: [
    { value: 'DSA & Placements', label: 'DSA & Placements', desc: 'LeetCode, contests & OAs' },
    { value: 'Full-Stack Web', label: 'Full-Stack Web', desc: 'React, APIs & real apps' },
    { value: 'Backend & System Design', label: 'Backend & System Design', desc: 'SQL, Redis, scaling' },
    { value: 'AI / Cloud Basics', label: 'AI / Cloud Basics', desc: 'LLMs, Docker & AWS' },
  ],
  ai_ml: [
    { value: 'Data Science & Analytics', label: 'Data Science & EDA', desc: 'Python, Pandas, SQL' },
    { value: 'Classical ML & Kaggle', label: 'ML & Kaggle', desc: 'Scikit-Learn & XGBoost' },
    { value: 'Deep Learning & Vision', label: 'Deep Learning & CV', desc: 'PyTorch & CNNs' },
    { value: 'LLMs, RAG & MLOps', label: 'LLMs, RAG & MLOps', desc: 'GenAI apps & serving' },
  ],
  cyber_cloud: [
    { value: 'Web Security & Bug Bounty', label: 'Web Sec & Pentesting', desc: 'OWASP, Burp, PortSwigger' },
    { value: 'SOC & Blue Team', label: 'SOC & Incident Response', desc: 'SIEM, logs, forensics' },
    { value: 'Cloud Security (AWS/Azure)', label: 'Cloud Security', desc: 'IAM, VPC, Zero Trust' },
    { value: 'DevSecOps & Docker/K8s', label: 'DevSecOps & Linux', desc: 'CI/CD, Terraform, Trivy' },
  ],
  ece: [
    { value: 'VLSI & Verilog RTL', label: 'VLSI & Verilog', desc: 'ASIC, FPGA & timing' },
    { value: 'Embedded C & STM32', label: 'Embedded & Firmware', desc: 'ARM, RTOS, IoT' },
    { value: 'Analog & PCB Design', label: 'Analog & KiCad PCB', desc: 'Op-amps & board layout' },
    { value: 'Signals, DSP & 5G', label: 'Signals, DSP & Comm', desc: 'RF, modulation & GATE EC' },
  ],
  eee: [
    { value: 'Power Systems & PSUs', label: 'Power Systems & PSUs', desc: 'Grids, protection & GATE EE' },
    { value: 'EV Powertrains & BMS', label: 'EV Drives & BMS', desc: 'BLDC, motors & chargers' },
    { value: 'Power Electronics & Solar', label: 'Power Electronics', desc: 'Converters, inverters & MPPT' },
    { value: 'Control & PLC/SCADA', label: 'Automation & PLC', desc: 'PID, SCADA & factories' },
  ],
  mechanical: [
    { value: 'CAD / 3D Design & GD&T', label: 'CAD & GD&T', desc: 'Fusion 360, SolidWorks' },
    { value: 'FEA & CFD Simulation', label: 'FEA / CFD Sim', desc: 'ANSYS & SimScale' },
    { value: 'EV, Auto & BAJA', label: 'Automotive & EV', desc: 'Chassis, thermal & motors' },
    { value: 'Thermal & GATE ME', label: 'Thermal & PSUs', desc: 'ISRO, BHEL, NTPC, GATE' },
  ],
  civil: [
    { value: 'Structural & RCC Design', label: 'Structural & RCC', desc: 'IS 456, STAAD.Pro, ETABS' },
    { value: 'AutoCAD & Revit BIM', label: 'Revit BIM & AutoCAD', desc: '3D coordination & drawings' },
    { value: 'Site, BOQ & PM', label: 'Site Execution & BOQ', desc: 'BBS, billing & Primavera' },
    { value: 'Geotech, Survey & GATE', label: 'Geotech & Govt Exams', desc: 'NHAI, SSC JE, GATE CE' },
  ],
};

export function getInterestQuestionsForProfile(profile: UserProfile): InterestQuestion[] {
  const sc = profile.studentClass || (profile.educationLevel === 'Class 10' ? '10th' : profile.educationLevel === 'Class 12' || profile.educationLevel === 'Class 11' ? 'inter' : 'btech');

  if (sc === '10th') {
    return [
      {
        id: 'goalOutcome',
        title: 'What are you curious about becoming after 10th?',
        subtitle: 'We’ll highlight the right stream & early roadmap — no pressure to lock in forever.',
        options: [
          { value: 'Engineering / Tech (MPC)', label: 'Engineer / Tech', desc: 'IIT, B.Tech, AI, Robotics' },
          { value: 'Doctor / Medical (BiPC)', label: 'Doctor / Medical', desc: 'MBBS, AIIMS, Biotech' },
          { value: 'Business / Finance / Law', label: 'Commerce / Law / IAS', desc: 'CA, MBA, CLAT, UPSC' },
          { value: 'Still Exploring', label: 'Still Exploring', desc: 'Show me a balanced overview' },
        ],
      },
      {
        id: 'subInterests',
        title: 'Which subjects do you enjoy most?',
        subtitle: 'Pick 1 or more.',
        multi: true,
        options: [
          { value: 'Mathematics', label: 'Mathematics' },
          { value: 'Physics / Science', label: 'Physics & Science' },
          { value: 'Biology', label: 'Biology' },
          { value: 'Social / History', label: 'Social & Languages' },
          { value: 'Computers / Logic', label: 'Computers & Coding' },
        ],
      },
      {
        id: 'preferredLanguage',
        title: 'Which language do you prefer for video classes?',
        subtitle: 'We’ll guide you toward the best free playlists for your board.',
        options: [
          { value: 'English', label: 'English' },
          { value: 'Telugu', label: 'Telugu' },
          { value: 'Hindi', label: 'Hindi' },
          { value: 'Any / Regional', label: 'Mix / Any Language' },
        ],
      },
      {
        id: 'dailyHours',
        title: 'How much time can you study daily after school?',
        subtitle: 'We’ll size your daily plan realistically.',
        options: [
          { value: '1 hr', label: '1 Hour / Day', desc: 'Steady & stress-free' },
          { value: '2 hrs', label: '2 Hours / Day', desc: 'Balanced topper pace' },
          { value: '3+ hrs', label: '3+ Hours / Day', desc: 'State rank / Foundation' },
        ],
      },
    ];
  }

  if (sc === 'inter') {
    const isNeet = `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase().includes('neet') || `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase().includes('bipc');
    return [
      {
        id: 'goalOutcome',
        title: isNeet ? 'What is your dream medical goal?' : 'What is your dream engineering goal?',
        subtitle: 'We’ll prioritize the exact exams, score targets & backups.',
        options: isNeet
          ? [
              { value: 'AIIMS / Top GMC', label: 'AIIMS / Top Govt MBBS', desc: '660–700+ score target' },
              { value: 'State Govt MBBS', label: 'State Govt Medical Seat', desc: '580–650+ score target' },
              { value: 'BDS / Allied / Biotech', label: 'BDS / Pharma / Allied', desc: 'Balanced low-stress path' },
              { value: 'Boards + NEET Balance', label: 'Boards + NEET First', desc: 'Strong foundation first' },
            ]
          : [
              { value: 'IIT via JEE Advanced', label: 'IIT via JEE Advanced', desc: 'Top 23 IITs target' },
              { value: 'NIT / IIIT via JEE Main', label: 'NIT / IIIT / GFTI', desc: '98+ percentile target' },
              { value: 'State CET & Backups', label: 'BITSAT / State CET', desc: 'High-ROI backup tracks' },
              { value: 'Boards 90%+ First', label: 'Inter Boards + JEE', desc: 'Clear 75% criteria safely' },
            ],
      },
      {
        id: 'subInterests',
        title: 'Which subject feels weakest right now?',
        subtitle: 'We’ll push this to the top of your daily focus plan.',
        multi: true,
        options: isNeet
          ? [
              { value: 'Physics Numericals', label: 'Physics Numericals' },
              { value: 'Organic Chemistry', label: 'Organic Chemistry' },
              { value: 'Physical / Inorganic Chem', label: 'Physical / Inorganic' },
              { value: 'Biology Retention', label: 'Biology NCERT Lines' },
            ]
          : [
              { value: 'Physics Mechanics/EM', label: 'Physics' },
              { value: 'Chemistry Mechanisms', label: 'Chemistry' },
              { value: 'Mathematics Calculus/Alg', label: 'Mathematics' },
              { value: 'Time Mgmt & Mocks', label: 'Mock Speed & Accuracy' },
            ],
      },
      {
        id: 'focusOrWeakArea',
        title: 'Where are you in your preparation?',
        subtitle: 'Helps us avoid overwhelming you with the wrong level.',
        options: [
          { value: 'Starting Fresh', label: 'Starting Fresh', desc: 'Need clear basics first' },
          { value: 'Mid-Way Syllabus', label: 'Halfway Through', desc: 'Need structured PYQs' },
          { value: 'Revision & Mocks', label: 'Revision & Mocks', desc: 'Focus on score boosts' },
        ],
      },
      {
        id: 'dailyHours',
        title: 'Daily self-study time (outside classes)?',
        subtitle: 'Consistency beats marathon cramming.',
        options: [
          { value: '2 hrs', label: '2 Hours / Day' },
          { value: '3–4 hrs', label: '3–4 Hours / Day' },
          { value: '5+ hrs', label: '5+ Hours / Day' },
        ],
      },
    ];
  }

  // B.Tech — strictly branch-tailored!
  const dom = normalizeBTechDomain(profile.btechDomain);
  return [
    {
      id: 'goalOutcome',
      title: 'What do you want to achieve after B.Tech?',
      subtitle: 'We’ll highlight your exact path on the B.Tech flowchart & tailor every recommendation.',
      options: [
        { value: 'Product / Tech Job', label: 'High-Paying Tech Job', desc: 'Campus & off-campus offers' },
        { value: 'Core Engineering OEM', label: 'Core Branch Career', desc: 'Semiconductors, EV, EPC, SOC' },
        { value: 'GATE & PSU', label: 'GATE / M.Tech / PSU', desc: 'IITs, IISc & ₹12–18L PSUs' },
        { value: 'MS Abroad', label: 'Study Abroad (MS)', desc: 'USA, Germany, UK, Canada' },
        { value: 'Startup / Freelance', label: 'Startup / Builder', desc: 'Ship products & freelance' },
      ],
    },
    {
      id: 'subInterests',
      title: 'Which areas inside your branch excite you most?',
      subtitle: 'Pick 1–3 so we surface only relevant resources & internships first.',
      multi: true,
      options: BTECH_SUB_INTERESTS[dom] || BTECH_SUB_INTERESTS.cse,
    },
    {
      id: 'focusOrWeakArea',
      title: 'What is your current skill level right now?',
      subtitle: 'Be honest — we’ll give you the right starting step.',
      options: [
        { value: 'Beginner', label: 'Complete Beginner', desc: 'Just starting out' },
        { value: 'Basics Done', label: 'Knows Basics', desc: 'Need structured roadmap' },
        { value: 'Built Projects', label: 'Built Mini-Projects', desc: 'Ready for internships' },
        { value: 'Interview Ready', label: 'Placement / Interview Prep', desc: 'Mocks, resume & drives' },
      ],
    },
    {
      id: 'dailyHours',
      title: 'How much time can you give each day?',
      subtitle: 'We’ll split your time into Learning, Practice & Projects.',
      options: [
        { value: '1 hr', label: '1 Hour / Day', desc: 'Busy semester mode' },
        { value: '2 hrs', label: '2 Hours / Day', desc: 'Sweet spot for results' },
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
  return `nexora_interests_v1_${userId}`;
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
  const sc = profile.studentClass || (profile.educationLevel === 'Class 10' ? '10th' : profile.educationLevel === 'Class 12' || profile.educationLevel === 'Class 11' ? 'inter' : 'btech');
  const chips = [
    interests.goalOutcome,
    ...interests.subInterests.slice(0, 2),
    interests.preferredLanguage || interests.focusOrWeakArea,
    `${interests.dailyHours}/day`,
  ].filter(Boolean);

  if (sc === '10th') {
    const lang = interests.preferredLanguage || 'English';
    return {
      headline: `Your Personalized Class 10 Plan • ${interests.goalOutcome}`,
      subline: `Built around ${lang} resources and ${interests.dailyHours}/day study time (${profile.boardOrStream || 'Board'}).`,
      dailySplit: [
        { label: 'Core Textbook', mins: Math.round(totalMins * 0.45), color: 'bg-emerald-400' },
        { label: 'Questions / PYQs', mins: Math.round(totalMins * 0.35), color: 'bg-sky-400' },
        { label: 'Revision / Notes', mins: Math.max(15, totalMins - Math.round(totalMins * 0.8)), color: 'bg-amber-400' },
      ],
      actions: [
        {
          title: `${lang} Subject Resources`,
          subtitle: `Focus on ${interests.subInterests[0] || 'Maths & Science'} using your exact state textbook.`,
          badge: 'Start Here',
          tabId: 'resources',
        },
        {
          title: 'Plan After 10th Early',
          subtitle: `See how ${interests.goalOutcome} connects to Class 11 & 12 streams.`,
          badge: 'Stream Guide',
          tabId: 'c10-next-steps',
        },
        {
          title: 'Ask Your AI Mentor',
          subtitle: `Get a custom ${interests.dailyHours}/day timetable for ${profile.boardOrStream || 'your board'}.`,
          badge: 'AI Help',
          tabId: 'ai-navigator',
        },
      ],
      chips,
    };
  }

  if (sc === 'inter') {
    const weak = interests.subInterests[0] || 'Weakest Subject';
    return {
      headline: `Your Personalized ${interests.goalOutcome} Plan`,
      subline: `Prioritizing ${weak} first • Stage: ${interests.focusOrWeakArea || 'Active Prep'} • ${interests.dailyHours}/day.`,
      dailySplit: [
        { label: `Fix ${weak.split(' ')[0]}`, mins: Math.round(totalMins * 0.45), color: 'bg-cyan-400' },
        { label: 'PYQ Drills', mins: Math.round(totalMins * 0.35), color: 'bg-emerald-400' },
        { label: 'Error Log', mins: Math.max(20, totalMins - Math.round(totalMins * 0.8)), color: 'bg-amber-400' },
      ],
      actions: [
        {
          title: `Strengthen ${weak}`,
          subtitle: 'Open chapterwise roadmap & high-weightage syllabus order.',
          badge: 'Top Priority',
          tabId: 'inter-syllabus',
        },
        {
          title: 'Matched PYQs & Lectures',
          subtitle: 'Practice past-year questions at your exact preparation stage.',
          badge: 'Resources',
          tabId: 'inter-resources',
        },
        {
          title: 'Target College Blueprint',
          subtitle: `See exact score targets & steps for ${interests.goalOutcome}.`,
          badge: 'Goal Map',
          tabId: 'inter-colleges',
        },
      ],
      chips,
    };
  }

  // B.Tech
  const dom = normalizeBTechDomain(profile.btechDomain);
  const focus = interests.subInterests[0] || 'Core Foundations';
  let recommendedJourneyNode: JourneyNodeKey = 'placements';
  if (interests.goalOutcome.includes('GATE')) recommendedJourneyNode = 'gate';
  else if (interests.goalOutcome.includes('Abroad')) recommendedJourneyNode = 'abroad';

  const isBeginner = interests.focusOrWeakArea === 'Beginner' || interests.focusOrWeakArea === 'Basics Done';

  return {
    headline: `Your Personalized ${dom.toUpperCase().replace('_', '/')} Plan • ${interests.goalOutcome}`,
    subline: `Focused on ${interests.subInterests.join(', ') || 'branch core'} • Level: ${interests.focusOrWeakArea || 'Active'} • ${interests.dailyHours}/day.`,
    dailySplit: [
      { label: isBeginner ? 'Core Learning' : 'Deep Prep', mins: Math.round(totalMins * 0.4), color: 'bg-cyan-400' },
      { label: 'Hands-On Labs', mins: Math.round(totalMins * 0.4), color: 'bg-emerald-400' },
      { label: 'Projects / Apply', mins: Math.max(15, totalMins - Math.round(totalMins * 0.8)), color: 'bg-purple-400' },
    ],
    recommendedJourneyNode,
    actions: [
      {
        title: `Start With ${focus}`,
        subtitle: 'Follow your domain’s connected flowchart, free classes & labs.',
        badge: 'For You #1',
        tabId: 'resources',
      },
      {
        title: recommendedJourneyNode === 'gate'
          ? 'GATE & PSU Checklist'
          : recommendedJourneyNode === 'abroad'
          ? 'MS Abroad Checklist'
          : 'Internships & Apply Guide',
        subtitle: recommendedJourneyNode === 'gate'
          ? 'Exact GATE paper, NPTEL lectures & target PSU roadmap.'
          : recommendedJourneyNode === 'abroad'
          ? 'IELTS/GRE timeline, LORs, SOP & DAAD/US deadlines.'
          : 'Branch-specific portals & 5-step shortlisting guide.',
        badge: 'Career Fork',
        tabId: recommendedJourneyNode === 'placements' ? 'internships' : 'learning',
      },
      {
        title: isBeginner ? 'Track Your Skill Checklist' : 'ATS Resume PDF Check',
        subtitle: isBeginner
          ? 'Check off skills step-by-step so you never feel lost.'
          : 'Upload your resume PDF to verify readiness before applying.',
        badge: isBeginner ? 'Roadmap' : 'Next Step',
        tabId: isBeginner ? 'learning' : 'resume',
      },
    ],
    chips,
  };
}
