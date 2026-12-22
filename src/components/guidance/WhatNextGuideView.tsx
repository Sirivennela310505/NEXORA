import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { UserProfile } from '../../engine/types';

interface WhatNextGuideViewProps {
  profile: UserProfile;
  stage: '10th' | '12th';
  onNavigate?: (tabId: string) => void;
}

export const WhatNextGuideView: React.FC<WhatNextGuideViewProps> = ({
  profile,
  stage,
  onNavigate,
}) => {
  const is10th = stage === '10th';

  const consistentTimeline = is10th
    ? [
        { phase: 'Right After 10th', good: 'Pick your stream by YOUR strengths & curiosity (MPC, BiPC, MEC, HEC, or Diploma) and rest 2 weeks cleanly.', bad: 'Choosing MPC or BiPC blindly because friends, relatives, or hype said so.' },
        { phase: 'Class 11 (1st Yr Inter)', good: 'Build 2–3 hrs/day habit cleanly! Master Class 11 basics — 45–50% of JEE & NEET comes from Class 11.', bad: 'Thinking "11th is just a chill gap year, I’ll study in 12th" — creates massive backlogs.' },
        { phase: 'Class 12 (2nd Yr Inter)', good: 'Revise Class 11 weekly while finishing Class 12 + writing chapterwise PYQs & mock tests.', bad: 'Cramming only board answers and panicking right before Jan JEE / May NEET.' },
        { phase: 'Final Outcome', good: 'Walk calmly into IIT / NIT / AIIMS / Govt. MBBS / top CA or Law colleges with confidence & scholarships!', bad: 'Stressful forced drop year or settling for an unaligned expensive private college.' },
      ]
    : [
        { phase: 'Right After 12th', good: 'Compare BRANCH + ROI + Placements + Interest before locking a college; write 3–4 backup exams.', bad: 'Picking a college purely on ads/brand name or paying huge donations without checking real outcomes.' },
        { phase: 'College Year 1', good: 'Keep CGPA 8.0+, master 1 core skill (e.g. C++/Python or Biology research), join 1 club & build curiosity.', bad: 'Assuming "college placements will take care of everything" and wasting Year 1 completely.' },
        { phase: 'College Year 2', good: 'Go deep into DSA/core subjects, build 2 real projects, enter SIH/hackathons & earn strong fundamentals.', bad: 'Waiting until 4th year to write your first line of code or learn branch software tools.' },
        { phase: 'College Year 3 & 4', good: 'Secure summer internships, decide Jobs vs GATE vs MS Abroad, polish ATS resume & win multiple offers!', bad: 'Panicking at placement season with an empty resume and zero mock interview practice.' },
      ];

  const wrongSteps = is10th
    ? [
        { title: 'Following Peer Pressure or Hype', detail: 'Never choose MPC or BiPC just because your friend or neighbor did. Match the stream to subjects you can study 3 hours daily.' },
        { title: 'Treating Class 11 as a "Rest Year"', detail: 'Class 11 is the REAL foundation for JEE, NEET, CA & Inter Boards. Missing Class 11 makes Class 12 twice as hard.' },
        { title: 'Switching Between 5 Coaching Books', detail: 'One official textbook (NCERT / SCERT) + one good teacher + PYQs beats hoarding 10 unread books.' },
        { title: 'Ignoring Mental Health & Sleep', detail: 'Sleeping 4 hours ruins memory retention. Consistent 2–3 hrs focused daily study beats 12-hour burnout bursts.' },
        { title: 'Ignoring English & Communication', detail: 'No matter your stream (Engineer, Doctor, CA, Lawyer), clear English writing & speaking multiplies every future opportunity.' },
        { title: 'Zero Backup Awareness', detail: 'Always know 2–3 parallel options inside your stream (e.g. BITSAT/State CETs with JEE; Biotech/Nursing/CUET with NEET).' },
      ]
    : [
        { title: 'Picking College Brand Over Interest & ROI', detail: 'Check actual branch curriculum, lab facilities, median placement package & fee ROI — not just billboard banners.' },
        { title: 'Relying Only on 1 Entrance Exam', detail: 'One bad morning shouldn’t freeze your career. Always write backup exams (NITs/BITSAT/State CETs/CUET).' },
        { title: 'Taking a Drop Year Without a Written Plan', detail: 'Only drop if you know EXACTLY what went wrong last attempt and have a daily mock-test schedule.' },
        { title: 'Ignoring Skills Inside College', detail: 'Your degree gets you eligible — real projects, internships, GitHub/portfolios & problem-solving get you hired.' },
        { title: 'Paying Huge Donations Blindly', detail: 'A ₹25–40L seat without guaranteed ROI creates heavy financial stress. Compare Govt/affordable colleges + skill growth first.' },
        { title: 'Neglecting Backlogs & CGPA', detail: 'Keep CGPA ≥ 7.5–8.0 with zero active backlogs — many top companies & MS universities filter strictly by CGPA.' },
      ];

  const pathways = is10th
    ? [
        { name: 'MPC (Maths, Phy, Chem)', exams: 'JEE Main, JEE Adv, BITSAT, State CETs, NDA', careers: 'IIT/NIT B.Tech, Software/AI, Architecture, Pilot, Defense', best: 'You enjoy logic, numbers, problem-solving & technology.' },
        { name: 'BiPC (Bio, Phy, Chem)', exams: 'NEET UG, AIIMS Nursing, ICAR, CUET', careers: 'MBBS (AIIMS/GMC), BDS, Pharmacy, Biotech, Vet, Research', best: 'You enjoy biology, healthcare & helping patients.' },
        { name: 'MEC / Commerce', exams: 'CA Foundation, IPMAT, CLAT, CUET', careers: 'Chartered Accountant, Finance, MBA, Law, Banking, Startups', best: 'You enjoy business, money, economics & strategy.' },
        { name: 'HEC / Arts / Humanities', exams: 'CLAT, CUET, NID/NIFT (Design), UPSC later', careers: 'Civil Services (IAS/IPS), Lawyer, UI/UX Designer, Journalist', best: 'You enjoy society, law, creativity, writing & leadership.' },
        { name: 'Polytechnic Diploma (3 Yrs)', exams: 'State POLYCET → ECET (lateral B.Tech)', careers: 'Junior Engineer jobs or direct 2nd-year B.Tech entry', best: 'You prefer hands-on practical engineering early.' },
      ]
    : [
        { name: 'B.Tech / B.E. (Engineering)', exams: 'JEE Main/Adv, BITSAT, State CETs', careers: 'SDE, AI/ML, VLSI, Core Engg, GATE/PSU, MS Abroad', best: 'High career flexibility & global tech/core opportunities.' },
        { name: 'MBBS / BDS / Allied Medical', exams: 'NEET UG, MCC / State Counseling', careers: 'Doctor, Surgeon, Dentist, Pharmacist, Clinical Research', best: 'Long-term respected medical career helping society.' },
        { name: 'Pure Sciences & Research', exams: 'IAT (IISER), NEST, CUET, JEE Adv', careers: 'Scientist, Data Researcher, Biotech, Academia (PhD)', best: 'Deep love for Physics, Maths, Chem or Biology research.' },
        { name: 'Law / Design / Defense / Mgmt', exams: 'CLAT, UCEED/NID, NDA, IPMAT', careers: 'Corporate Lawyer, Product Designer, Officer, Business Lead', best: 'Strong non-engineering high-impact careers.' },
        { name: 'Smart Drop Year (Optional)', exams: 'Repeat JEE / NEET with strict plan', careers: 'Jump from lower score to IIT / NIT / AIIMS / Govt. MBBS', best: 'Only take if genuinely close + disciplined daily routine.' },
      ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/25 text-cyan-400 text-[10px] font-bold uppercase">
            <Compass className="w-3 h-3" />
            Don’t Make a Wrong Step Guide
          </span>
          <h1 className="text-2xl font-black text-white">
            {is10th
              ? 'After Class 10: What Next & Why Consistency Wins'
              : 'After Class 12: What Next & Why Consistency Wins'}
          </h1>
          <p className="text-xs text-slate-400 max-w-2xl">
            {is10th
              ? `Tailored decision guide for ${profile.boardOrStream || 'Class 10'} students entering Class 11 & 12 — see what happens when you stay consistent vs common traps.`
              : 'Honest roadmap for choosing your college, branch, backups & making the most of every year after Class 12.'}
          </p>
        </div>

        {onNavigate && (
          <button
            onClick={() => onNavigate(is10th ? 'resources' : 'inter-colleges')}
            className="px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs inline-flex items-center gap-1.5 shrink-0 self-start"
          >
            <span>{is10th ? 'Open My Resources' : 'See Cutoffs Guide'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 1. CONSISTENT vs INCONSISTENT TIMELINE */}
      <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <h2 className="text-base font-extrabold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          What Happens If You Stay Consistent (vs Waiting Until Late)
        </h2>

        <div className="space-y-3">
          {consistentTimeline.map((row) => (
            <div key={row.phase} className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-4 rounded-2xl bg-black/60 border border-white/[0.07]">
              <div className="lg:col-span-2 flex items-center">
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-400 text-[11px] font-black">
                  {row.phase}
                </span>
              </div>
              <div className="lg:col-span-5 text-xs flex items-start gap-2 bg-emerald-500/[0.07] border border-emerald-500/20 p-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-emerald-400 text-[10px] uppercase mb-0.5">If Consistent</div>
                  <p className="text-slate-200 leading-relaxed">{row.good}</p>
                </div>
              </div>
              <div className="lg:col-span-5 text-xs flex items-start gap-2 bg-rose-500/[0.07] border border-rose-500/20 p-3 rounded-xl">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-rose-400 text-[10px] uppercase mb-0.5">If You Skip / Delay</div>
                  <p className="text-slate-300 leading-relaxed">{row.bad}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. WRONG STEPS TO AVOID */}
      <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <h2 className="text-base font-extrabold text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          6 Wrong Steps Students Commonly Make After {is10th ? '10th' : '12th'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {wrongSteps.map((w, idx) => (
            <div key={w.title} className="p-4 rounded-2xl bg-black/60 border border-amber-500/20 space-y-1.5">
              <span className="text-[10px] font-mono font-bold text-amber-400">AVOID #{idx + 1}</span>
              <h3 className="text-sm font-bold text-white">{w.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{w.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CLEAR PATHWAYS COMPARISON */}
      <section className="space-y-3">
        <h2 className="text-base font-extrabold text-white flex items-center gap-2 px-1">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Compare Every Pathway After {is10th ? 'Class 10' : 'Class 12'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pathways.map((p) => (
            <div key={p.name} className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-2.5">
              <h3 className="text-base font-bold text-white">{p.name}</h3>
              <div className="text-[11px] text-cyan-400 font-semibold">
                <strong>Exams:</strong> {p.exams}
              </div>
              <div className="text-xs text-slate-300">
                <strong>Leads to:</strong> {p.careers}
              </div>
              <div className="text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-xl">
                <strong>Best if:</strong> {p.best}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
