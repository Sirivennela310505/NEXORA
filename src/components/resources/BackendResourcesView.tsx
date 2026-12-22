import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  Search,
  Sparkles,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { fetchCatalogResources, type BackendResource } from '../../api';
import type { UserProfile } from '../../engine/types';
import { BTECH_DOMAINS_LIST } from '../../data/platformDatasets';

interface BackendResourcesViewProps {
  profile: UserProfile;
}

export const BackendResourcesView: React.FC<BackendResourcesViewProps> = ({ profile }) => {
  const defaultClass = profile.studentClass || 'btech';
  const defaultDomain =
    defaultClass === '10th'
      ? 'board'
      : defaultClass === 'inter'
      ? profile.goalCategory === 'neet'
        ? 'neet'
        : 'jee'
      : profile.btechDomain || 'cse';

  const [tab, setTab] = useState<'library' | 'playbook'>('library');
  const [studentClass, setStudentClass] = useState<string>(defaultClass);
  const [domain, setDomain] = useState<string>(defaultDomain);
  const [search, setSearch] = useState<string>('');
  const [resources, setResources] = useState<BackendResource[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchCatalogResources({ student_class: studentClass, domain, search: search.trim() || undefined })
      .then((data) => {
        if (mounted) setResources(data);
      })
      .catch(() => {
        if (mounted) setResources([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [studentClass, domain, search]);

  const domainOptions =
    studentClass === '10th'
      ? [{ key: 'board', label: '10th Board (All Subjects)' }]
      : studentClass === 'inter'
      ? [
          { key: 'jee', label: 'JEE Main & Advanced' },
          { key: 'neet', label: 'NEET UG Medical' },
          { key: 'all', label: 'All Inter Tracks' },
        ]
      : [
          ...BTECH_DOMAINS_LIST.map((d) => ({ key: d.key, label: d.label })),
          { key: 'all', label: 'All B.Tech Domains' },
        ];

  const playbookSteps =
    studentClass === '10th'
      ? [
          { step: '01', title: 'Read NCERT First (No Skipping)', desc: 'Finish every NCERT chapter example and exercise before jumping to reference guides.' },
          { step: '02', title: 'Watch One-Shot Concept Revisions', desc: 'Use Dear Sir / PW Foundation videos only for chapters where you get stuck.' },
          { step: '03', title: 'Keep a 1-Page Formula & Diagram Sheet', desc: 'Revise ray diagrams, chemical reactions & math theorems every Sunday morning.' },
          { step: '04', title: 'Solve Last 10-Year Board Papers', desc: 'Practice writing neat 3-hour timed papers with underlined keywords for step marks.' },
        ]
      : studentClass === 'inter'
      ? [
          { step: '01', title: 'Concept Lecture + Short Notes (35%)', desc: 'Finish 1 focused lecture and write only crisp formulas & tricky concepts.' },
          { step: '02', title: 'NCERT / Core Textbook Pass (15%)', desc: 'Mandatory line-by-line reading for NEET Biology and JEE/NEET Chemistry.' },
          { step: '03', title: 'Timed PYQ Drills via MARKS App (40%)', desc: 'Solve chapterwise PYQs under a timer immediately after learning the concept.' },
          { step: '04', title: 'Mistake Notebook Review (10%)', desc: 'Log every wrong/skipped MCQ and re-solve it 3 days later to stop negative marking.' },
        ]
      : [
          { step: '01', title: 'Follow 1 Primary Resource per Topic', desc: 'Do NOT juggle 5 playlists. Pick Striver A2Z / NeetCode 150 (or your domain #1 pick) and finish it.' },
          { step: '02', title: 'Apply the 30 / 60 / 10 Rule Daily', desc: '30% watching/reading docs, 60% hands-on coding/building/solving, 10% writing concise notes & revising.' },
          { step: '03', title: 'Build Immediately After Each Module', desc: 'Every completed concept should produce a GitHub commit, LeetCode log, or mini demo project.' },
          { step: '04', title: 'Weekly Sunday Review & Mock Check', desc: 'Retake a server-graded quiz, update your Daily Roadmap, and refine 1 bullet on your ATS Resume.' },
        ];

  const mistakesToAvoid =
    studentClass === 'btech'
      ? [
          'Watching hours of tutorials without writing code or solving problems yourself (Tutorial Hell).',
          'Starting 4 courses simultaneously and finishing 0 — commit to one track at a time.',
          'Waiting until final year to build projects, attend hackathons, or apply for internships.',
          'Ignoring CS fundamentals (OS, DBMS, SQL, CN) or core branch subjects during placements.',
        ]
      : [
          'Highlighting entire textbooks instead of solving practice questions actively.',
          'Skipping timed mock tests and error analysis notebooks.',
          'Buying too many books before finishing NCERT and previous year papers.',
        ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16 text-slate-100">
      {/* Clean Header with Resources vs How to Follow Switcher */}
      <div className="p-6 sm:p-7 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              Verified Resources & Guide
            </span>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Free Resources & How to Follow
            </h1>
            <p className="text-xs text-slate-400">
              Curated free links paired with a step-by-step playbook so you always know what to open next.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-2xl bg-black border border-white/[0.1] self-start">
            <button
              onClick={() => setTab('library')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                tab === 'library' ? 'bg-white text-black' : 'text-slate-400 hover:text-white'
              }`}
            >
              Resources Library
            </button>
            <button
              onClick={() => setTab('playbook')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                tab === 'playbook' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white'
              }`}
            >
              How to Follow
            </button>
          </div>
        </div>

        {tab === 'library' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
              <div className="flex flex-wrap items-center gap-2">
                {['10th', 'inter', 'btech'].map((cls) => (
                  <button
                    key={cls}
                    onClick={() => {
                      setStudentClass(cls);
                      setDomain(cls === '10th' ? 'board' : cls === 'inter' ? 'jee' : 'cse');
                    }}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase border transition-all ${
                      studentClass === cls
                        ? 'bg-white text-black border-white'
                        : 'bg-black text-slate-400 border-white/[0.1] hover:text-white'
                    }`}
                  >
                    {cls === '10th' ? '10th' : cls === 'inter' ? 'Inter (JEE/NEET)' : 'B.Tech'}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search videos, books, PYQs..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-black border border-white/[0.1] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {domainOptions.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setDomain(opt.key)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-semibold border transition-all ${
                    domain === opt.key
                      ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/50'
                      : 'bg-black text-slate-400 border-white/[0.06] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {tab === 'playbook' ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {playbookSteps.map((s) => (
              <div key={s.step} className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px] font-black font-mono">
                  <Compass className="w-3 h-3" />
                  STEP {s.step}
                </span>
                <h3 className="text-base font-bold text-white">{s.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Recommended Daily Study Split (Example: 3 Hours/Day)
            </h3>
            <div className="h-4 rounded-full overflow-hidden flex border border-white/[0.08]">
              <div className="bg-cyan-400 w-[30%]" title="30% Learn" />
              <div className="bg-emerald-400 w-[60%]" title="60% Practice" />
              <div className="bg-amber-400 w-[10%]" title="10% Revise" />
            </div>
            <div className="flex flex-wrap gap-5 text-xs text-slate-300 pt-1">
              <span><strong className="text-cyan-300">30% (~55 min):</strong> Watch 1 focused resource / read docs</span>
              <span><strong className="text-emerald-300">60% (~105 min):</strong> Solve problems, code, or build project</span>
              <span><strong className="text-amber-300">10% (~20 min):</strong> Write diary notes & log mistakes</span>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-rose-500/[0.05] border border-rose-500/20 space-y-3">
            <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Common Mistakes to Avoid
            </h3>
            <ul className="space-y-2">
              {mistakesToAvoid.map((m) => (
                <li key={m} className="text-xs text-slate-300 flex items-start gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : loading ? (
        <div className="p-10 text-center text-xs text-slate-400">Loading verified resources...</div>
      ) : resources.length === 0 ? (
        <div className="p-10 text-center rounded-3xl bg-zinc-950 border border-white/[0.08] text-xs text-slate-400">
          No resources matched your filter. Try clearing the search or switching domain.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map((res) => (
            <div
              key={res.id}
              className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] hover:border-cyan-400/40 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-300 uppercase">
                      {res.subject || res.domain}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white/[0.06] text-[10px] font-semibold text-slate-300">
                      {res.resource_type}
                    </span>
                    {res.is_featured && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-[10px] font-bold text-amber-300">
                        ★ Top Pick
                      </span>
                    )}
                  </div>
                  {res.duration && (
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {res.duration}
                    </span>
                  )}
                </div>

                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">{res.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{res.summary}</p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{res.provider}</span>
                </span>

                <a
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-xs flex items-center gap-1.5 shrink-0"
                >
                  <span>Open Free</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
