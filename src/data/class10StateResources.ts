import { INDIA_CLASS10_BOARDS } from './class10StatesData';

export interface StateSubjectResource {
  subject: string;
  note: string;
  languages: ('Telugu' | 'Hindi' | 'English' | 'Regional')[];
  youtubeTitle: string;
  youtubeUrl: string;
}

export interface StateBoardResourcePack {
  matchKey: string;
  boardLabel: string;
  textbookOrg: string;
  textbookPortalUrl: string;
  dikshaUrl?: string;
  mediums: string[];
  preferredLangs: ('Telugu' | 'Hindi' | 'English' | 'Regional')[];
  subjects: StateSubjectResource[];
  generalNotice: string;
}

export const STATE_BOARD_RESOURCE_PACKS: StateBoardResourcePack[] = [
  {
    matchKey: 'bse ts',
    boardLabel: 'Telangana SSC (BSE TS)',
    textbookOrg: 'SCERT Telangana Official Textbooks',
    textbookPortalUrl: 'https://scert.telangana.gov.in',
    dikshaUrl: 'https://diksha.gov.in/telangana',
    mediums: ['Telugu Medium', 'English Medium', 'Urdu Medium'],
    preferredLangs: ['Telugu', 'Hindi', 'English'],
    generalNotice: 'Telangana SSC follows the 80:20 scheme (80 Theory + 20 FA Internal = 100 per subject; Min 35% to pass). Uses SCERT Telangana textbooks — NOT CBSE NCERT! General Science is split into Physical Science (40+10=50) & Biological Science (40+10=50).',
    subjects: [
      { subject: 'Telugu (First Language)', note: 'Padyam, Gadyam, Vyakaranam & Essays (SCERT TS)', languages: ['Telugu'], youtubeTitle: 'Class 10 Telugu TS SSC Grammar & Lessons', youtubeUrl: 'https://www.youtube.com/results?search_query=class+10+telugu+ts+ssc+important+lessons+vyakaranam' },
      { subject: 'Hindi (Second Language)', note: 'SCERT TS Hindi prose, poetry & grammar', languages: ['Hindi', 'Telugu'], youtubeTitle: 'Vedantu Telugu / TS Class 10 Hindi Marathon', youtubeUrl: 'https://www.youtube.com/results?search_query=ts+ssc+class+10+hindi+one+shot+vedantu+telugu' },
      { subject: 'English (Third Language)', note: 'Units, Creative Writing, Grammar & Reading Comp.', languages: ['English', 'Telugu'], youtubeTitle: 'TS SSC Class 10 English Grammar & Writing', youtubeUrl: 'https://www.youtube.com/results?search_query=ts+ssc+class+10+english+grammar+discourses' },
      { subject: 'Mathematics (Ganitam)', note: '14 Chapters: Real Numbers, Sets, Quadratics, Trig, Mensuration', languages: ['Telugu', 'English'], youtubeTitle: 'Learn2Score Telugu & Vedantu Telugu Maths', youtubeUrl: 'https://www.youtube.com/results?search_query=learn2score+telugu+class+10+maths+ts+ssc' },
      { subject: 'Physical Science (PS)', note: 'Physics + Chemistry combined paper (Reflection, Heat, Acids, Carbon, Electricity)', languages: ['Telugu', 'English'], youtubeTitle: 'Vedantu Telugu Class 10 Physical Science', youtubeUrl: 'https://www.youtube.com/results?search_query=vedantu+telugu+class+10+physical+science+ts+ssc' },
      { subject: 'Biological Science (BS)', note: 'Separate Biology paper (Nutrition, Respiration, Transportation, Heredity)', languages: ['Telugu', 'English'], youtubeTitle: 'Vedantu Telugu Class 10 Biological Science', youtubeUrl: 'https://www.youtube.com/results?search_query=vedantu+telugu+class+10+biological+science+ts+ssc' },
      { subject: 'Social Studies', note: 'India Relief, Climate, Economy, World History & Map Pointing', languages: ['Telugu', 'English'], youtubeTitle: 'TS SSC Class 10 Social Studies & Map Work', youtubeUrl: 'https://www.youtube.com/results?search_query=ts+ssc+class+10+social+studies+important+questions+map' },
    ],
  },
  {
    matchKey: 'bseap',
    boardLabel: 'Andhra Pradesh SSC (BSEAP)',
    textbookOrg: 'SCERT Andhra Pradesh Textbooks',
    textbookPortalUrl: 'https://cse.ap.gov.in/',
    dikshaUrl: 'https://diksha.gov.in/ap',
    mediums: ['Telugu Medium', 'English Medium', 'Urdu Medium'],
    preferredLangs: ['Telugu', 'Hindi', 'English'],
    generalNotice: 'AP SSC follows SCERT AP curriculum (6 × 100 marks = 600 total). Focus on SCERT textbook exercises & public exam blueprints.',
    subjects: [
      { subject: 'Telugu (First Language)', note: 'SCERT AP prose, poetry & grammar', languages: ['Telugu'], youtubeTitle: 'AP SSC Class 10 Telugu Lessons & Grammar', youtubeUrl: 'https://www.youtube.com/results?search_query=ap+ssc+class+10+telugu+important+lessons' },
      { subject: 'Hindi (Second Language)', note: 'AP 10th Hindi text & creative writing', languages: ['Hindi', 'Telugu'], youtubeTitle: 'AP SSC Class 10 Hindi One-Shot', youtubeUrl: 'https://www.youtube.com/results?search_query=ap+ssc+class+10+hindi+one+shot' },
      { subject: 'English', note: 'AP English textbook, discourses & grammar', languages: ['English', 'Telugu'], youtubeTitle: 'AP SSC Class 10 English Grammar', youtubeUrl: 'https://www.youtube.com/results?search_query=ap+ssc+class+10+english+grammar+vedantu' },
      { subject: 'Mathematics', note: 'Complete 100-mark AP Maths syllabus', languages: ['Telugu', 'English'], youtubeTitle: 'Vedantu AP / Learn2Score Telugu Maths', youtubeUrl: 'https://www.youtube.com/results?search_query=ap+ssc+class+10+maths+marathon+telugu' },
      { subject: 'Physical Science (PS)', note: 'Separate Physics + Chemistry paper', languages: ['Telugu', 'English'], youtubeTitle: 'Vedantu Telugu Physical Science AP SSC', youtubeUrl: 'https://www.youtube.com/results?search_query=ap+ssc+class+10+physical+science+one+shot' },
      { subject: 'Biological Science (BS)', note: 'Separate Biology paper & diagrams', languages: ['Telugu', 'English'], youtubeTitle: 'AP SSC Class 10 Biology Diagrams & Marathons', youtubeUrl: 'https://www.youtube.com/results?search_query=ap+ssc+class+10+biology+important+questions' },
      { subject: 'Social Studies', note: 'History, Geography, Civics, Economics & Maps', languages: ['Telugu', 'English'], youtubeTitle: 'AP SSC Class 10 Social Studies Revision', youtubeUrl: 'https://www.youtube.com/results?search_query=ap+ssc+class+10+social+studies+revision' },
    ],
  },
  {
    matchKey: 'msbshse',
    boardLabel: 'Maharashtra SSC (MSBSHSE)',
    textbookOrg: 'Balbharati Official Textbooks (eBalbharati)',
    textbookPortalUrl: 'https://www.ebalbharati.in/',
    mediums: ['Marathi Medium', 'English Medium', 'Hindi Medium'],
    preferredLangs: ['Hindi', 'English', 'Regional'],
    generalNotice: 'Maharashtra SSC uses Balbharati textbooks — Maths has Algebra (Part 1) + Geometry (Part 2), Science has Science 1 + Science 2.',
    subjects: [
      { subject: 'Mathematics (Algebra Part 1 & Geometry Part 2)', note: 'Two separate 40-mark papers + internal', languages: ['Hindi', 'English', 'Regional'], youtubeTitle: 'Maharashtra SSC Class 10 Algebra & Geometry', youtubeUrl: 'https://www.youtube.com/results?search_query=maharashtra+board+class+10+algebra+geometry+one+shot' },
      { subject: 'Science & Tech (Part 1 & Part 2)', note: 'Physics/Chem in Part 1, Biology/Env in Part 2', languages: ['Hindi', 'English', 'Regional'], youtubeTitle: 'MH Board Class 10 Science 1 & 2 Revision', youtubeUrl: 'https://www.youtube.com/results?search_query=maharashtra+board+class+10+science+1+2+one+shot' },
      { subject: 'English, Marathi & Hindi', note: 'Best-of-5 rule applies across language papers', languages: ['Hindi', 'English', 'Regional'], youtubeTitle: 'MH SSC English & Marathi Grammar', youtubeUrl: 'https://www.youtube.com/results?search_query=maharashtra+ssc+english+marathi+writing+skills' },
      { subject: 'Social Science (History + Geography)', note: 'Balbharati History, Political Sci & Geography', languages: ['Hindi', 'English', 'Regional'], youtubeTitle: 'MH Board Class 10 History & Geography', youtubeUrl: 'https://www.youtube.com/results?search_query=maharashtra+board+class+10+history+geography+revision' },
    ],
  },
  {
    matchKey: 'tn dge',
    boardLabel: 'Tamil Nadu SSLC (TN DGE)',
    textbookOrg: 'TN Samacheer Kalvi Textbooks',
    textbookPortalUrl: 'https://textbookcorp.in/',
    dikshaUrl: 'https://tnschools.gov.in/',
    mediums: ['Tamil Medium', 'English Medium'],
    preferredLangs: ['English', 'Regional'],
    generalNotice: 'Tamil Nadu SSLC follows Samacheer Kalvi textbooks (5 subjects × 100 marks = 500). Book-back questions are super high yield!',
    subjects: [
      { subject: 'Tamil & English', note: 'Samacheer Kalvi prose, poems & grammar', languages: ['Regional', 'English'], youtubeTitle: 'TN 10th Tamil & English Public Exam Prep', youtubeUrl: 'https://www.youtube.com/results?search_query=tn+10th+samacheer+tamil+english+important+questions' },
      { subject: 'Mathematics', note: '8 Chapters with heavy theorem & graph weightage', languages: ['Regional', 'English'], youtubeTitle: 'TN 10th Samacheer Maths Chapterwise', youtubeUrl: 'https://www.youtube.com/results?search_query=tn+10th+maths+samacheer+kalvi+important+5+marks' },
      { subject: 'Science (Phy + Chem + Bio)', note: 'Unified 100-mark paper (75 Theory + 25 Practical)', languages: ['Regional', 'English'], youtubeTitle: 'TN 10th Science Book Back & One Shots', youtubeUrl: 'https://www.youtube.com/results?search_query=tn+10th+science+samacheer+book+back+revision' },
      { subject: 'Social Science', note: 'History, Geography, Civics, Economics & Maps', languages: ['Regional', 'English'], youtubeTitle: 'TN 10th Social Science Revision & Timeline', youtubeUrl: 'https://www.youtube.com/results?search_query=tn+10th+social+science+important+questions' },
    ],
  },
  {
    matchKey: 'kseab',
    boardLabel: 'Karnataka SSLC (KSEAB)',
    textbookOrg: 'Karnataka Textbook Society (KTBS)',
    textbookPortalUrl: 'https://textbooks.karnataka.gov.in/',
    mediums: ['Kannada Medium', 'English Medium', 'Urdu / Telugu / Tamil'],
    preferredLangs: ['English', 'Regional', 'Hindi'],
    generalNotice: 'Karnataka SSLC totals 625 marks across 6 subjects using KTBS textbooks aligned closely with NCERT Maths & Science.',
    subjects: [
      { subject: 'Kannada / English / Hindi Languages', note: '1st, 2nd & 3rd Language (125 + 100 + 100)', languages: ['Regional', 'Hindi', 'English'], youtubeTitle: 'Karnataka SSLC Language Grammar & Prep', youtubeUrl: 'https://www.youtube.com/results?search_query=karnataka+sslc+kannada+english+hindi+grammar' },
      { subject: 'Mathematics', note: 'NCERT-aligned KTBS Maths (100 marks)', languages: ['English', 'Regional'], youtubeTitle: 'Karnataka SSLC Maths Model Papers', youtubeUrl: 'https://www.youtube.com/results?search_query=karnataka+sslc+maths+important+questions' },
      { subject: 'Science & Social Science', note: 'KTBS Physics, Chem, Bio + Social', languages: ['English', 'Regional'], youtubeTitle: 'Karnataka SSLC Science Diagrams & Social', youtubeUrl: 'https://www.youtube.com/results?search_query=karnataka+sslc+science+social+revision' },
    ],
  },
  {
    matchKey: 'kbpe',
    boardLabel: 'Kerala SSLC (KBPE / SCERT)',
    textbookOrg: 'SCERT Kerala / Samagra Digital Portal',
    textbookPortalUrl: 'https://samagra.kite.kerala.gov.in/',
    dikshaUrl: 'https://scert.kerala.gov.in/',
    mediums: ['Malayalam Medium', 'English Medium'],
    preferredLangs: ['English', 'Regional', 'Hindi'],
    generalNotice: 'Kerala SSLC has 10 papers (Physics, Chemistry, Biology separate) with 20% Continuous Evaluation + 80% Term Exam.',
    subjects: [
      { subject: 'Physics, Chemistry & Biology (Separate)', note: 'SCERT Kerala individual science papers', languages: ['English', 'Regional'], youtubeTitle: 'Kerala SSLC Physics Chemistry Biology', youtubeUrl: 'https://www.youtube.com/results?search_query=kerala+sslc+physics+chemistry+biology+revision' },
      { subject: 'Mathematics', note: 'SCERT Kerala SSLC Maths (11 chapters)', languages: ['English', 'Regional'], youtubeTitle: 'Kerala SSLC Maths Full Revision', youtubeUrl: 'https://www.youtube.com/results?search_query=kerala+sslc+maths+revision+malayalam+english' },
      { subject: 'Social Science, Malayalam, English & Hindi', note: 'Language papers + History/Geography', languages: ['Regional', 'Hindi', 'English'], youtubeTitle: 'Kerala SSLC Social & Language Prep', youtubeUrl: 'https://www.youtube.com/results?search_query=kerala+sslc+social+science+english+revision' },
    ],
  },
  {
    matchKey: 'upmsp',
    boardLabel: 'UP Board High School (UPMSP)',
    textbookOrg: 'UPMSP NCERT-Aligned Curriculum',
    textbookPortalUrl: 'https://upmsp.edu.in/',
    mediums: ['Hindi Medium', 'English Medium'],
    preferredLangs: ['Hindi', 'English'],
    generalNotice: 'UP Board conducts 70 Theory (including 20 OMR MCQs!) + 30 Practical/Project per subject.',
    subjects: [
      { subject: 'Hindi & English', note: 'Mandatory language scoring papers', languages: ['Hindi', 'English'], youtubeTitle: 'UP Board Class 10 Hindi & English One-Shot', youtubeUrl: 'https://www.youtube.com/results?search_query=up+board+class+10+hindi+english+one+shot' },
      { subject: 'Maths (Ganit) & Science (Vigyan)', note: 'NCERT syllabus + 20 OMR MCQs', languages: ['Hindi', 'English'], youtubeTitle: 'UP Board Class 10 Maths & Science PW Hindi', youtubeUrl: 'https://www.youtube.com/results?search_query=up+board+class+10+maths+science+one+shot+hindi' },
      { subject: 'Social Science (Samajik Vigyan)', note: 'History, Civics, Geography, Eco & Maps', languages: ['Hindi', 'English'], youtubeTitle: 'UP Board Class 10 Social Science', youtubeUrl: 'https://www.youtube.com/results?search_query=up+board+class+10+social+science+map+hindi' },
    ],
  },
  {
    matchKey: 'bseb',
    boardLabel: 'Bihar Board (BSEB)',
    textbookOrg: 'SCERT Bihar / e-LOTS Digital Textbooks',
    textbookPortalUrl: 'https://bepclots.bihar.gov.in/',
    dikshaUrl: 'https://scert.bihar.gov.in/',
    mediums: ['Hindi Medium', 'English Medium'],
    preferredLangs: ['Hindi', 'English'],
    generalNotice: 'Bihar Board Matric gives 50% Objective OMR MCQs + 50% Subjective — high-accuracy objective practice is huge!',
    subjects: [
      { subject: 'Hindi / Sanskrit / Maithili / Urdu & English', note: 'Language papers + grammar', languages: ['Hindi', 'English'], youtubeTitle: 'Bihar Board Class 10 Hindi & Sanskrit', youtubeUrl: 'https://www.youtube.com/results?search_query=bihar+board+class+10+hindi+sanskrit+objective' },
      { subject: 'Maths & Science (50% OMR)', note: 'High-speed objective + written answers', languages: ['Hindi', 'English'], youtubeTitle: 'Bihar Board Class 10 Maths & Science Objective', youtubeUrl: 'https://www.youtube.com/results?search_query=bihar+board+class+10+maths+science+objective+one+shot' },
      { subject: 'Social Science', note: 'History, Civics, Geography & Economics', languages: ['Hindi', 'English'], youtubeTitle: 'Bihar Board Class 10 Social Science', youtubeUrl: 'https://www.youtube.com/results?search_query=bihar+board+class+10+social+science+objective' },
    ],
  },
  {
    matchKey: 'cbse',
    boardLabel: 'CBSE Class 10',
    textbookOrg: 'NCERT Official Textbooks & Exemplar',
    textbookPortalUrl: 'https://ncert.nic.in/textbook.php',
    dikshaUrl: 'https://cbseacademic.nic.in/',
    mediums: ['English Medium', 'Hindi Medium'],
    preferredLangs: ['English', 'Hindi'],
    generalNotice: 'CBSE follows NCERT strictly (80 Theory + 20 Internal). Sample Question Papers (SQPs) show exact competency question style.',
    subjects: [
      { subject: 'Mathematics (Standard / Basic)', note: '14 NCERT Chapters + Case Study Qs', languages: ['English', 'Hindi'], youtubeTitle: 'Dear Sir & PW Foundation CBSE 10 Maths', youtubeUrl: 'https://www.youtube.com/c/DearSir1' },
      { subject: 'Science (Phy + Chem + Bio)', note: 'Unified NCERT 80-mark paper', languages: ['English', 'Hindi'], youtubeTitle: 'PW Foundation CBSE Class 10 Science', youtubeUrl: 'https://www.youtube.com/@PW-Foundation' },
      { subject: 'Social Science (SST)', note: 'History, Geography, Pol Sci, Economics & Maps', languages: ['English', 'Hindi'], youtubeTitle: 'Magnet Brains / Digraj Sir Class 10 SST', youtubeUrl: 'https://www.youtube.com/results?search_query=cbse+class+10+sst+one+shot+revision' },
      { subject: 'English & Hindi / Sanskrit', note: 'Reading, Writing Format, Grammar & Literature', languages: ['English', 'Hindi'], youtubeTitle: 'Dear Sir English Grammar & Literature', youtubeUrl: 'https://www.youtube.com/results?search_query=cbse+class+10+english+grammar+writing+format' },
    ],
  },
  {
    matchKey: 'gseb',
    boardLabel: 'Gujarat SSC (GSEB / GSSTB)',
    textbookOrg: 'Gujarat State School Textbook Board (GSSTB)',
    textbookPortalUrl: 'https://gsstb.gujarat.gov.in/',
    dikshaUrl: 'https://www.gseb.org/',
    mediums: ['Gujarati Medium', 'English Medium', 'Hindi Medium'],
    preferredLangs: ['Hindi', 'English', 'Regional'],
    generalNotice: 'GSEB Class 10 follows GSSTB textbooks (80 Theory: Part A Objective + Part B Subjective + 20 Internal).',
    subjects: [
      { subject: 'Gujarati / English / Hindi', note: 'First, Second & Third language papers', languages: ['Regional', 'Hindi', 'English'], youtubeTitle: 'GSEB Class 10 Language Prep', youtubeUrl: 'https://www.youtube.com/results?search_query=gseb+class+10+gujarati+english+hindi+revision' },
      { subject: 'Mathematics (Standard / Basic)', note: 'GSSTB Maths — choose Standard for Science/PCM', languages: ['English', 'Hindi', 'Regional'], youtubeTitle: 'GSEB Class 10 Maths One-Shot', youtubeUrl: 'https://www.youtube.com/results?search_query=gseb+class+10+maths+one+shot' },
      { subject: 'Science & Social Science', note: 'GSSTB Physics/Chem/Bio + Social Science', languages: ['English', 'Hindi', 'Regional'], youtubeTitle: 'GSEB Class 10 Science & SS', youtubeUrl: 'https://www.youtube.com/results?search_query=gseb+class+10+science+social+science+revision' },
    ],
  },
  {
    matchKey: 'wbbse',
    boardLabel: 'West Bengal Madhyamik (WBBSE)',
    textbookOrg: 'WBBSE / Banglar Siksha Official Portal',
    textbookPortalUrl: 'https://wbbse.wb.gov.in/',
    mediums: ['Bengali Medium', 'English Medium', 'Hindi Medium'],
    preferredLangs: ['Regional', 'Hindi', 'English'],
    generalNotice: 'WBBSE Madhyamik has 7 subjects (90 Written + 10 Internal = 100 each). ABTA & WBBSE test papers are essential.',
    subjects: [
      { subject: 'First & Second Language (Bengali / English)', note: 'WBBSE prose, poems, grammar & writing', languages: ['Regional', 'English'], youtubeTitle: 'WBBSE Madhyamik Bengali & English', youtubeUrl: 'https://www.youtube.com/results?search_query=madhyamik+bengali+english+suggestion+wbbse' },
      { subject: 'Mathematics (Ganit)', note: 'Complete 90-mark written Madhyamik Maths', languages: ['Regional', 'English'], youtubeTitle: 'WBBSE Madhyamik Maths Chapterwise', youtubeUrl: 'https://www.youtube.com/results?search_query=madhyamik+maths+suggestion+wbbse' },
      { subject: 'Physical Science & Life Science', note: 'Separate papers for Physical & Life Sciences', languages: ['Regional', 'English'], youtubeTitle: 'WBBSE Physical & Life Science Revision', youtubeUrl: 'https://www.youtube.com/results?search_query=madhyamik+physical+science+life+science+wbbse' },
      { subject: 'History & Geography', note: 'Two separate social science papers + maps', languages: ['Regional', 'English'], youtubeTitle: 'WBBSE History & Geography Prep', youtubeUrl: 'https://www.youtube.com/results?search_query=madhyamik+history+geography+map+wbbse' },
    ],
  },
  {
    matchKey: 'rbse',
    boardLabel: 'Rajasthan Board (RBSE)',
    textbookOrg: 'RBSE NCERT-Aligned Textbooks',
    textbookPortalUrl: 'https://rajeduboard.rajasthan.gov.in/',
    mediums: ['Hindi Medium', 'English Medium'],
    preferredLangs: ['Hindi', 'English'],
    generalNotice: 'RBSE Class 10 follows NCERT-aligned syllabus (80 Written + 20 Sessional = 100 per subject).',
    subjects: [
      { subject: 'Hindi, English & Sanskrit/Urdu', note: 'Mandatory language scoring papers', languages: ['Hindi', 'English'], youtubeTitle: 'RBSE Class 10 Languages One-Shot', youtubeUrl: 'https://www.youtube.com/results?search_query=rbse+class+10+hindi+english+one+shot' },
      { subject: 'Mathematics & Science', note: 'NCERT chapters + RBSE model papers', languages: ['Hindi', 'English'], youtubeTitle: 'RBSE Class 10 Maths & Science', youtubeUrl: 'https://www.youtube.com/results?search_query=rbse+class+10+maths+science+important+questions' },
      { subject: 'Social Science (SST)', note: 'History, Geography, Pol Sci & Economics', languages: ['Hindi', 'English'], youtubeTitle: 'RBSE Class 10 SST Revision', youtubeUrl: 'https://www.youtube.com/results?search_query=rbse+class+10+social+science+revision' },
    ],
  },
  {
    matchKey: 'mpbse',
    boardLabel: 'MP Board (MPBSE)',
    textbookOrg: 'MPBSE Official / MP e-Pathshala',
    textbookPortalUrl: 'https://www.mpbse.nic.in/',
    mediums: ['Hindi Medium', 'English Medium'],
    preferredLangs: ['Hindi', 'English'],
    generalNotice: 'MPBSE Class 10 follows Best-of-5 rule (75 Theory + 25 Project/Practical per subject). Objective questions hold major weight.',
    subjects: [
      { subject: 'Hindi, English & Sanskrit', note: 'High-scoring language papers under Best-of-5', languages: ['Hindi', 'English'], youtubeTitle: 'MP Board Class 10 Languages', youtubeUrl: 'https://www.youtube.com/results?search_query=mp+board+class+10+hindi+english+imp' },
      { subject: 'Maths & Science', note: 'MPBSE question bank + objective MCQs', languages: ['Hindi', 'English'], youtubeTitle: 'MP Board Class 10 Maths & Science', youtubeUrl: 'https://www.youtube.com/results?search_query=mp+board+class+10+maths+science+one+shot' },
      { subject: 'Social Science', note: 'History, Civics, Geography & Economics', languages: ['Hindi', 'English'], youtubeTitle: 'MP Board Class 10 Social Science', youtubeUrl: 'https://www.youtube.com/results?search_query=mp+board+class+10+social+science+imp' },
    ],
  },
  {
    matchKey: 'icse',
    boardLabel: 'ICSE Class 10 (CISCE)',
    textbookOrg: 'CISCE Prescribed Curriculum (Selina / Concise)',
    textbookPortalUrl: 'https://cisce.org/',
    mediums: ['English Medium'],
    preferredLangs: ['English', 'Hindi'],
    generalNotice: 'ICSE emphasizes strong English, analytical writing & separate Physics, Chemistry, Biology papers (80 Theory + 20 Internal).',
    subjects: [
      { subject: 'English Language & Literature', note: 'Mandatory group I scoring core', languages: ['English'], youtubeTitle: 'ICSE Class 10 English Literature & Grammar', youtubeUrl: 'https://www.youtube.com/results?search_query=icse+class+10+english+grammar+literature+one+shot' },
      { subject: 'Mathematics (Concise / ML Aggarwal)', note: 'Full analytical maths syllabus', languages: ['English', 'Hindi'], youtubeTitle: 'ICSE Class 10 Maths (PW / Sir Tarun)', youtubeUrl: 'https://www.youtube.com/results?search_query=icse+class+10+maths+one+shot+revision' },
      { subject: 'Physics, Chemistry & Biology (Separate)', note: 'Three individual ICSE Science papers', languages: ['English', 'Hindi'], youtubeTitle: 'ICSE Class 10 PCB Complete Revision', youtubeUrl: 'https://www.youtube.com/results?search_query=icse+class+10+physics+chemistry+biology+one+shot' },
      { subject: 'History/Civics, Geography & Computer App.', note: 'Topographical maps + Java/Computer Apps', languages: ['English', 'Hindi'], youtubeTitle: 'ICSE Class 10 Computer & Geography', youtubeUrl: 'https://www.youtube.com/results?search_query=icse+class+10+geography+computer+applications' },
    ],
  },
];

export function resolveBoardResourcePack(boardStr?: string | null): StateBoardResourcePack {
  const raw = (boardStr || 'cbse').toLowerCase();
  const exact = STATE_BOARD_RESOURCE_PACKS.find(
    (p) => raw.includes(p.matchKey) || (p.matchKey === 'bse ts' && (raw.includes('telangana') || raw.includes('ts ')))
      || (p.matchKey === 'bseap' && raw.includes('andhra'))
      || (p.matchKey === 'msbshse' && raw.includes('maharashtra'))
      || (p.matchKey === 'tn dge' && raw.includes('tamil'))
      || (p.matchKey === 'kseab' && raw.includes('karnataka'))
      || (p.matchKey === 'kbpe' && raw.includes('kerala'))
      || (p.matchKey === 'upmsp' && raw.includes('uttar pradesh'))
      || (p.matchKey === 'bseb' && raw.includes('bihar'))
      || (p.matchKey === 'gseb' && raw.includes('gujarat'))
      || (p.matchKey === 'wbbse' && raw.includes('west bengal'))
      || (p.matchKey === 'rbse' && raw.includes('rajasthan'))
      || (p.matchKey === 'mpbse' && raw.includes('madhya pradesh'))
      || (p.matchKey === 'icse' && raw.includes('cisce'))
  );
  if (exact) return exact;

  // Dynamic pack for any other Indian State Board so EVERY state gets authentic tailored links
  const matchedMeta =
    INDIA_CLASS10_BOARDS.find(
      (b) => raw.includes(b.code.toLowerCase()) || raw.includes(b.state.toLowerCase())
    ) || INDIA_CLASS10_BOARDS[0];

  const qPrefix = encodeURIComponent(`${matchedMeta.state} ${matchedMeta.code} class 10`);
  return {
    matchKey: matchedMeta.code.toLowerCase(),
    boardLabel: `${matchedMeta.state} (${matchedMeta.code})`,
    textbookOrg: `${matchedMeta.boardName} Official Portal`,
    textbookPortalUrl: matchedMeta.officialUrl,
    dikshaUrl: 'https://diksha.gov.in/',
    mediums: ['State Regional Medium', 'English Medium', 'Hindi Medium'],
    preferredLangs: ['Hindi', 'English', 'Regional'],
    generalNotice: `Follow ${matchedMeta.state} SCERT / ${matchedMeta.code} official textbooks and model papers (${matchedMeta.pattern}).`,
    subjects: [
      { subject: 'Mathematics', note: `${matchedMeta.code} prescribed syllabus & past papers`, languages: ['English', 'Hindi', 'Regional'], youtubeTitle: `${matchedMeta.state} Class 10 Maths Videos`, youtubeUrl: `https://www.youtube.com/results?search_query=${qPrefix}+maths+one+shot` },
      { subject: 'Science (Physics, Chemistry & Biology)', note: 'Check whether your board conducts combined or separate papers', languages: ['English', 'Hindi', 'Regional'], youtubeTitle: `${matchedMeta.state} Class 10 Science Videos`, youtubeUrl: `https://www.youtube.com/results?search_query=${qPrefix}+science+one+shot` },
      { subject: 'Social Science / Studies', note: 'State History, Civics, Geography, Economics & Maps', languages: ['English', 'Hindi', 'Regional'], youtubeTitle: `${matchedMeta.state} Class 10 Social Videos`, youtubeUrl: `https://www.youtube.com/results?search_query=${qPrefix}+social+science+important+questions` },
      { subject: 'Languages (Regional / Hindi / English)', note: 'Grammar, prose, poetry & formal letter formats', languages: ['Regional', 'Hindi', 'English'], youtubeTitle: `${matchedMeta.state} Class 10 Language Prep`, youtubeUrl: `https://www.youtube.com/results?search_query=${qPrefix}+english+grammar+important+questions` },
    ],
  };
}
