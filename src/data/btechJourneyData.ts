export type JourneyNodeKey = 'year1' | 'year2' | 'year3' | 'year4' | 'placements' | 'gate' | 'abroad';

export interface JourneyNodeInfo {
  key: JourneyNodeKey;
  label: string;
  subtitle: string;
  badge: string;
  accent: string;
  summary: string;
  checklist: string[];
  keyLinks: { label: string; url: string }[];
  tip: string;
}

export const BTECH_JOURNEY_NODES: Record<JourneyNodeKey, JourneyNodeInfo> = {
  year1: {
    key: 'year1',
    label: '1st Year',
    subtitle: 'Foundations & Exploration',
    badge: 'Base Layer',
    accent: 'sky',
    summary: 'Build rock-solid programming basics, keep your CGPA above 8.0, and explore domains without stress.',
    checklist: [
      'Master 1 programming language thoroughly (C++, Java, or Python)',
      'Learn Git, GitHub, Linux basics & VS Code workflow',
      'Maintain strong CGPA (8.0+) — it stays with you for placements & MS',
      'Join 1 coding/robotics/tech club and attend a beginner hackathon (MLH)',
      'Build 2 small mini-projects (calculator, portfolio site, CLI tool)',
    ],
    keyLinks: [
      { label: 'CS50x (Harvard Free)', url: 'https://cs50.harvard.edu/x/' },
      { label: 'Git & GitHub Handbook', url: 'https://docs.github.com/en/get-started' },
    ],
    tip: 'Don’t rush into 10 technologies in 1st year. Consistency of 1 hour/day beats panic in 3rd year.',
  },
  year2: {
    key: 'year2',
    label: '2nd Year',
    subtitle: 'Core Skills & DSA / Branch',
    badge: 'Growth Layer',
    accent: 'cyan',
    summary: 'Go deep into DSA & core subjects, ship real projects, and start participating in hackathons.',
    checklist: [
      'Start DSA consistently: Arrays, Hashing, Pointers, Stacks, Binary Search, Linked Lists',
      'Focus on core subjects: OOP, DBMS/SQL, OS, Digital Logic (for ECE) or Branch Core',
      'Build 1–2 deployed full-stack or domain projects with clean READMEs on GitHub',
      'Solve 150+ problems across LeetCode, GeeksforGeeks & CodeChef',
      'Participate in SIH (internal round), Devfolio hackathons, or GSoC prep',
    ],
    keyLinks: [
      { label: 'Striver A2Z DSA Sheet', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/' },
      { label: 'NeetCode 150 Practice', url: 'https://neetcode.io/practice' },
    ],
    tip: '2nd year is the secret weapon — students who start DSA and projects here dominate 3rd-year internships.',
  },
  year3: {
    key: 'year3',
    label: '3rd Year',
    subtitle: 'Internships, Projects & Decision Fork',
    badge: 'Crucial Year',
    accent: 'amber',
    summary: 'The turning point! Decide your primary track — Campus Placements, GATE, or Study Abroad — and secure an internship.',
    checklist: [
      'Finish Trees, Graphs, Heaps, Greedy & Dynamic Programming (300+ DSA total)',
      'Master SQL queries, OS, CN & basic System Design for technical rounds',
      'Ship 1 standout flagship/capstone project with real metrics & live demo',
      'Build a clean 1-page ATS Resume & apply early to summer internships (Aug–Jan)',
      'Choose your mid-journey path below: Placements, GATE, or Study Abroad (MS)',
    ],
    keyLinks: [
      { label: 'Smart India Hackathon', url: 'https://www.sih.gov.in/' },
      { label: 'Internshala / LinkedIn', url: 'https://www.linkedin.com/jobs/' },
    ],
    tip: 'Apply to 20–30 internships strategically with referrals. Even one startup internship multiplies your final-year offers.',
  },
  placements: {
    key: 'placements',
    label: 'Campus / Off-Campus Jobs',
    subtitle: 'SDE / Core Industry Track',
    badge: 'Career Fork',
    accent: 'emerald',
    summary: 'Direct corporate career path into product companies, startups, GCCs, or core engineering OEMs.',
    checklist: [
      'Give weekly timed LeetCode / CodeChef contests to build OA speed',
      'Prepare Computer Fundamentals (OS, DBMS, SQL, CN) & OOP LLD questions',
      'Practice 20+ behavioral questions using the STAR method',
      'Ask college alumni on LinkedIn for referrals before off-campus drives',
      'Run mock interviews with peers or AI Mentor every week',
    ],
    keyLinks: [
      { label: 'LeetCode Contests', url: 'https://leetcode.com/contest/' },
      { label: 'Wellfound Startups', url: 'https://wellfound.com/jobs' },
    ],
    tip: 'Online Assessments (OAs) are the biggest filter. Practice 2 medium coding questions under 45 minutes.',
  },
  gate: {
    key: 'gate',
    label: 'GATE Exam',
    subtitle: 'M.Tech (IIT/IISc) & PSU Jobs',
    badge: 'Exam Fork',
    accent: 'purple',
    summary: 'National exam held every February opening doors to M.Tech at IITs/IISc/NITs (with ₹12.4k/mo stipend) and ₹12–18 LPA PSU jobs.',
    checklist: [
      'Start serious prep in 3rd year (6–8 months before February exam)',
      'Target high-weightage subjects first + Engineering Math & Aptitude (28 marks free!)',
      'Solve the last 20–30 years of GATE Previous Year Questions (PYQs)',
      'Join a reliable test series (Made Easy / GoClasses / NPTEL) by October',
      'PSUs hiring via GATE: IOCL, NTPC, PowerGrid, BHEL, ONGC, GAIL, DRDO/ISRO',
    ],
    keyLinks: [
      { label: 'NPTEL Free IIT Lectures', url: 'https://nptel.ac.in/' },
      { label: 'GATE Official Portal', url: 'https://gate2025.iitr.ac.in/' },
    ],
    tip: 'Engineering Math + General Aptitude alone account for ~28% of the entire GATE paper — never skip them!',
  },
  abroad: {
    key: 'abroad',
    label: 'Study Abroad (MS)',
    subtitle: 'USA / Germany / UK / Canada',
    badge: 'Global Fork',
    accent: 'rose',
    summary: 'Pursue MS in CS/AI/Engineering at top global universities with strong research, scholarships, or co-op jobs.',
    checklist: [
      'Maintain high CGPA (8.5+ preferred) and publish 1 research paper or strong project',
      'Take English test: IELTS (7.0+ band) or TOEFL (100+) during 3rd year summer',
      'Prepare & take GRE (320+ target for top US programs; optional for many now)',
      'Line up 3 strong Letters of Recommendation (LORs) from professors/managers',
      'Draft an authentic Statement of Purpose (SOP) & apply by Oct–Dec (Fall intake)',
    ],
    keyLinks: [
      { label: 'ETS GRE Official', url: 'https://www.ets.org/gre.html' },
      { label: 'DAAD Germany (Low Tuition)', url: 'https://www.daad.de/en/' },
    ],
    tip: 'Germany public universities have zero/low tuition — start learning basic A1/A2 German in 3rd year for a huge edge!',
  },
  year4: {
    key: 'year4',
    label: '4th Year',
    subtitle: 'Offers, Capstone & Launch',
    badge: 'Finish Line',
    accent: 'emerald',
    summary: 'Convert internships to PPOs, finish your final-year major project, crack full-time drives, or finalize GATE/MS admissions.',
    checklist: [
      'Convert your 3rd-year summer internship into a Pre-Placement Offer (PPO)',
      'Sit confidently for campus placement drives + track off-campus portals weekly',
      'Complete a showcase-worthy Major Project (live deployment + clean documentation)',
      'Finalize GATE mock tests (Feb) or submit MS applications & visa prep',
      'Transition smoothly: keep learning System Design, Cloud, or research papers',
    ],
    keyLinks: [
      { label: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/' },
      { label: 'Unstop Placement Drives', url: 'https://unstop.com/' },
    ],
    tip: 'Don’t stop after 1 offer if you want higher growth — keep interviewing ethically and negotiate calmly.',
  },
};

export function detectYearKey(yearStr?: string | null): JourneyNodeKey {
  const s = (yearStr || '').toLowerCase();
  if (s.includes('1st')) return 'year1';
  if (s.includes('2nd')) return 'year2';
  if (s.includes('4th') || s.includes('final') || s.includes('grad')) return 'year4';
  return 'year3';
}

export interface TopicHub {
  key: string;
  label: string;
  tagline: string;
  flowchartSteps: { title: string; level: 'Start' | 'Core' | 'Advanced'; items: string }[];
  youtubeClasses: { title: string; channel: string; note: string; url: string }[];
  sheetsAndDocs: { title: string; provider: string; url: string }[];
  practicePortals: { name: string; badge: string; url: string }[];
}

export const BTECH_TOPIC_HUBS: TopicHub[] = [
  {
    key: 'dsa',
    label: 'DSA (Algorithms)',
    tagline: 'Follow this exact order from Arrays to Dynamic Programming — skip nothing.',
    flowchartSteps: [
      { title: '1. Time & Space Complexity', level: 'Start', items: 'Big-O, recursion tree, constraints' },
      { title: '2. Arrays & Strings', level: 'Start', items: 'Prefix sum, Kadane, matrix ops' },
      { title: '3. Hashing & Maps', level: 'Start', items: 'Two Sum, frequency count, anagrams' },
      { title: '4. Two Pointers & Sliding Window', level: 'Core', items: '3Sum, max subarray, substrings' },
      { title: '5. Stack, Queue & Monotonic', level: 'Core', items: 'Valid parens, next greater element' },
      { title: '6. Binary Search', level: 'Core', items: 'Search on answer, rotated arrays' },
      { title: '7. Linked Lists', level: 'Core', items: 'Fast/slow pointers, reverse, LRU' },
      { title: '8. Trees & BST', level: 'Core', items: 'DFS/BFS, LCA, diameter, views' },
      { title: '9. Heaps / Priority Queue', level: 'Advanced', items: 'Top-K elements, merge K lists' },
      { title: '10. Backtracking & Recursion', level: 'Advanced', items: 'Subsets, permutations, N-Queens' },
      { title: '11. Graphs (BFS/DFS/Shortest Path)', level: 'Advanced', items: 'Topo sort, Dijkstra, DSU, MST' },
      { title: '12. Dynamic Programming (DP)', level: 'Advanced', items: '1D/2D DP, knapsack, LIS, LCS' },
    ],
    youtubeClasses: [
      { title: 'Striver A2Z Complete DSA Playlist', channel: 'take U forward', note: '450+ videos • #1 for Indian placements (C++/Java/Python)', url: 'https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz' },
      { title: 'NeetCode Visual Algorithms', channel: 'NeetCode', note: 'Crystal-clear mental models for FAANG coding patterns', url: 'https://www.youtube.com/c/NeetCode' },
      { title: 'Java + DSA Bootcamp', channel: 'Kunal Kushwaha', note: 'Zero-to-hero Java programming, recursion & trees', url: 'https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7KPgonM8lZ43wCP' },
      { title: 'Algorithms Visual Lectures', channel: 'Abdul Bari', note: 'Best conceptual clarity for time complexity, Greedy & DP', url: 'https://www.youtube.com/@abdul_bari' },
    ],
    sheetsAndDocs: [
      { title: 'Striver A2Z DSA Sheet (455 Problems)', provider: 'takeUforward', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/' },
      { title: 'Striver SDE Sheet (191 Interview Must-Dos)', provider: 'takeUforward', url: 'https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/' },
      { title: 'NeetCode 150 & Blind 75', provider: 'NeetCode.io', url: 'https://neetcode.io/practice' },
      { title: 'CP-Algorithms Reference Book', provider: 'cp-algorithms.com', url: 'https://cp-algorithms.com/' },
    ],
    practicePortals: [
      { name: 'LeetCode', badge: 'Interviews', url: 'https://leetcode.com/problemset/' },
      { name: 'GeeksforGeeks', badge: 'Topic-Wise', url: 'https://www.geeksforgeeks.org/explore' },
      { name: 'CodeChef', badge: 'Contests', url: 'https://www.codechef.com/practice' },
      { name: 'Codeforces', badge: 'Competitive', url: 'https://codeforces.com/problemset' },
      { name: 'HackerRank', badge: 'Beginners', url: 'https://www.hackerrank.com/domains/data-structures' },
    ],
  },
  {
    key: 'sql_dbms',
    label: 'SQL & DBMS',
    tagline: 'Essential for every backend, data & SDE technical interview.',
    flowchartSteps: [
      { title: '1. ER Modeling & Keys', level: 'Start', items: 'PK, FK, candidate & composite keys' },
      { title: '2. Basic SQL Queries', level: 'Start', items: 'SELECT, WHERE, ORDER, LIMIT' },
      { title: '3. Joins & Subqueries', level: 'Core', items: 'INNER, LEFT, RIGHT, SELF joins' },
      { title: '4. Aggregations & Window Fns', level: 'Core', items: 'GROUP BY, HAVING, RANK, ROW_NUMBER' },
      { title: '5. Normalization (1NF–BCNF)', level: 'Core', items: 'Functional dependencies & redundancy' },
      { title: '6. Indexing & ACID Transactions', level: 'Advanced', items: 'B+ Trees, locks, isolation levels' },
    ],
    youtubeClasses: [
      { title: 'DBMS Complete Placement Course', channel: 'Gate Smashers', note: 'Covers ER, Normalization, ACID & Transactions fast', url: 'https://www.youtube.com/@GateSmashers' },
      { title: 'SQL Full Course for Beginners', channel: 'freeCodeCamp', note: '4-hour hands-on SQL practice with real databases', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY' },
    ],
    sheetsAndDocs: [
      { title: 'SQL 50 Study Plan', provider: 'LeetCode', url: 'https://leetcode.com/studyplan/top-sql-50/' },
      { title: 'DBMS Last-Minute Notes', provider: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/dbms/' },
      { title: 'PostgreSQL Official Tutorial', provider: 'PostgreSQL', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
    ],
    practicePortals: [
      { name: 'LeetCode SQL 50', badge: 'Interviews', url: 'https://leetcode.com/studyplan/top-sql-50/' },
      { name: 'HackerRank SQL', badge: 'Stars', url: 'https://www.hackerrank.com/domains/sql' },
      { name: 'SQLBolt Interactive', badge: 'Zero-to-Hero', url: 'https://sqlbolt.com/' },
    ],
  },
  {
    key: 'os_cn',
    label: 'OS & Networks',
    tagline: 'Core CS subjects frequently asked in product-company interviews & GATE.',
    flowchartSteps: [
      { title: '1. Processes & Threads', level: 'Start', items: 'Context switch, PCB, concurrency' },
      { title: '2. CPU Scheduling & Deadlocks', level: 'Core', items: 'Round Robin, Banker’s algorithm' },
      { title: '3. Memory & Virtual Paging', level: 'Core', items: 'Paging, TLB, page faults, LRU' },
      { title: '4. OSI & TCP/IP Model', level: 'Core', items: 'Packets, frames, 3-way handshake' },
      { title: '5. HTTP, DNS, TLS & REST', level: 'Advanced', items: 'How the browser loads a webpage' },
    ],
    youtubeClasses: [
      { title: 'Operating Systems Full Playlist', channel: 'Gate Smashers', note: 'Best concise exam + interview coverage', url: 'https://www.youtube.com/@GateSmashers' },
      { title: 'Computer Networks Complete Course', channel: 'Kunal Kushwaha / Gate Smashers', note: 'TCP/UDP, IP addressing, DNS & HTTP', url: 'https://www.youtube.com/watch?v=IPvYjXCsTg8' },
    ],
    sheetsAndDocs: [
      { title: 'OS Interview Questions Sheet', provider: 'InterviewBit', url: 'https://www.interviewbit.com/operating-system-interview-questions/' },
      { title: 'Computer Networks Notes', provider: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/computer-network-tutorials/' },
    ],
    practicePortals: [
      { name: 'GFG OS Quizzes', badge: 'MCQs', url: 'https://www.geeksforgeeks.org/operating-systems/' },
      { name: 'Sanfoundry CN MCQs', badge: 'GATE Prep', url: 'https://www.sanfoundry.com/computer-networks-questions-answers/' },
    ],
  },
  {
    key: 'web_sys',
    label: 'Web Dev & System Design',
    tagline: 'Build production full-stack apps and learn how large systems scale.',
    flowchartSteps: [
      { title: '1. HTML, CSS & Tailwind', level: 'Start', items: 'Semantic HTML, Flexbox, Grid' },
      { title: '2. Modern JavaScript & TS', level: 'Start', items: 'Async/await, DOM, closures, types' },
      { title: '3. React & State Management', level: 'Core', items: 'Hooks, routing, API fetching' },
      { title: '4. Backend APIs & Auth', level: 'Core', items: 'Node/FastAPI, JWT, REST, validation' },
      { title: '5. Docker & Cloud Deploy', level: 'Advanced', items: 'CI/CD, Nginx, Render/Vercel/AWS' },
      { title: '6. System Design Basics', level: 'Advanced', items: 'Load balancers, Redis, Kafka, sharding' },
    ],
    youtubeClasses: [
      { title: 'Chai aur Code Full-Stack JS & React', channel: 'Hitesh Choudhary', note: 'Practical project-first React & backend', url: 'https://www.youtube.com/@chaiaurcode' },
      { title: 'System Design for Beginners', channel: 'Gaurav Sen', note: 'Visual scaling, caching & load balancing', url: 'https://www.youtube.com/c/GauravSensei' },
    ],
    sheetsAndDocs: [
      { title: 'Full Stack Open (Helsinki)', provider: 'University of Helsinki', url: 'https://fullstackopen.com/en/' },
      { title: 'The System Design Primer', provider: 'GitHub Open Source', url: 'https://github.com/donnemartin/system-design-primer' },
      { title: 'Roadmap.sh Interactive Maps', provider: 'roadmap.sh', url: 'https://roadmap.sh/' },
    ],
    practicePortals: [
      { name: 'Frontend Mentor', badge: 'UI Builds', url: 'https://www.frontendmentor.io/' },
      { name: 'MDN Web Docs', badge: 'Reference', url: 'https://developer.mozilla.org/' },
      { name: 'freeCodeCamp', badge: 'Certificates', url: 'https://www.freecodecamp.org/' },
    ],
  },
  {
    key: 'ai_ml',
    label: 'AI / ML & Data',
    tagline: 'Python to Deep Learning, LLMs & real-world RAG deployments.',
    flowchartSteps: [
      { title: '1. Python, NumPy & Pandas', level: 'Start', items: 'Data cleaning, EDA, plotting' },
      { title: '2. Math & Statistics', level: 'Start', items: 'Vectors, probability, gradients' },
      { title: '3. Classical ML (Scikit-Learn)', level: 'Core', items: 'Regression, trees, XGBoost, F1' },
      { title: '4. Deep Learning (PyTorch)', level: 'Core', items: 'Neural nets, CNNs, backprop' },
      { title: '5. LLMs, Transformers & RAG', level: 'Advanced', items: 'Embeddings, Vector DBs, agents' },
      { title: '6. MLOps & Deployment', level: 'Advanced', items: 'FastAPI serving, Docker, evals' },
    ],
    youtubeClasses: [
      { title: 'Neural Networks: Zero to Hero', channel: 'Andrej Karpathy', note: 'Gold-standard intuition behind LLMs & GPT', url: 'https://www.youtube.com/@AndrejKarpathy' },
      { title: 'StatQuest ML Visually Explained', channel: 'Josh Starmer', note: 'Crystal-clear stats & ML algorithms', url: 'https://www.youtube.com/@statquest' },
    ],
    sheetsAndDocs: [
      { title: 'fast.ai Practical Deep Learning', provider: 'fast.ai', url: 'https://course.fast.ai/' },
      { title: 'Hugging Face LLM Course', provider: 'Hugging Face', url: 'https://huggingface.co/learn' },
      { title: 'DeepLearning.AI Courses', provider: 'Andrew Ng', url: 'https://www.deeplearning.ai/' },
    ],
    practicePortals: [
      { name: 'Kaggle Learn & Comps', badge: 'Datasets', url: 'https://www.kaggle.com/learn' },
      { name: 'Google Colab', badge: 'Free GPU', url: 'https://colab.research.google.com/' },
      { name: 'Hugging Face Spaces', badge: 'Deploy AI', url: 'https://huggingface.co/spaces' },
    ],
  },
];

export const REAL_INTERNSHIP_PORTALS = [
  { name: 'LinkedIn Jobs', desc: 'Filter by "Internship" + "Past 24 Hours" & message alumni for referrals.', url: 'https://www.linkedin.com/jobs/internship-jobs/', badge: 'Best for Referrals' },
  { name: 'Internshala', desc: 'Largest India-focused paid internship portal for 1st–4th year students.', url: 'https://internshala.com/internships/', badge: 'Beginner Friendly' },
  { name: 'Wellfound (AngelList)', desc: 'Direct applications to high-growth funded startups — talk straight to founders.', url: 'https://wellfound.com/jobs', badge: 'Startups' },
  { name: 'Unstop', desc: 'Hiring challenges, corporate internships, competitions & PPIs.', url: 'https://unstop.com/internships', badge: 'India Drives' },
  { name: 'Google Students Careers', desc: 'STEP, SWE & Research internships across Bangalore, Hyderabad & global.', url: 'https://www.google.com/about/careers/applications/students/', badge: 'FAANG' },
  { name: 'Microsoft University Careers', desc: 'Explore & SWE summer internships (apply early Aug–Nov).', url: 'https://careers.microsoft.com/v2/global/en/home.html', badge: 'FAANG' },
  { name: 'Amazon University Jobs', desc: 'SDE, Data & Cloud intern roles with high PPO conversion.', url: 'https://www.amazon.jobs/en/teams/internships-for-students', badge: 'FAANG' },
  { name: 'AICTE National Internship', desc: 'Govt. of India verified internships across all B.Tech branches (CSE/ECE/Mech/Civil).', url: 'https://internship.aicte-india.org/', badge: 'All Branches' },
  { name: 'Cuvette Tech', desc: 'Curated tech & SDE internships for college students in India.', url: 'https://cuvette.tech/', badge: 'Tech Only' },
  { name: 'Indeed Internships', desc: 'Search local, remote & hybrid internships across every city.', url: 'https://in.indeed.com/jobs?q=internship', badge: 'Wide Search' },
];
