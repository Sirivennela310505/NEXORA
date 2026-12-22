import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileSearch,
  FileUp,
  LayoutTemplate,
  Sparkles,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { extractResumePdf } from '../../api';
import type { UserProfile } from '../../engine/types';
import { BTECH_DOMAIN_DATASETS, type BTechDomainKey } from '../../data/platformDatasets';

interface ATSResumeTemplateViewProps {
  profile: UserProfile;
}

function evaluateResumeText(text: string, expectedKeywords: string[], pageCount?: number) {
  const lower = text.toLowerCase();
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const checks = [
    { label: 'Contact Email Address', passed: /[\w.+-]+@[\w-]+\.[\w.-]+/.test(text), fix: 'Add a clean professional email address at the top header.' },
    { label: 'Phone Number', passed: /\d{10}|\+\d{1,3}\d{7,12}/.test(text.replace(/[\s()-]/g, '')), fix: 'Include a reachable phone number in your contact header.' },
    { label: 'GitHub / Portfolio Link', passed: /github|portfolio|gitlab/.test(lower), fix: 'Add your GitHub or live portfolio link so recruiters can verify your projects.' },
    { label: 'LinkedIn Profile Link', passed: /linkedin/.test(lower), fix: 'Add your LinkedIn profile URL in the contact header.' },
    { label: 'Education Section (Branch & CGPA)', passed: /education|b\.tech|b\.e\.|cgpa|university|college|institute/.test(lower), fix: 'Add an Education section with college, B.Tech branch, graduation year & CGPA.' },
    { label: 'Technical Skills Section', passed: /skills|technologies|languages|tools/.test(lower), fix: 'Add a dedicated Skills section grouping languages, frameworks & tools.' },
    { label: 'Projects Section (with Tech Stack)', passed: /project|built|developed|architected/.test(lower), fix: 'Include 2–3 deployed projects listing technologies used.' },
    { label: 'Quantified Metrics (%, +, numbers)', passed: /\d+%|\d+\+|\d+ms|\d+x|\d+ users|\d+ problems/i.test(text), fix: 'Add numbers to prove impact (e.g., "Reduced load time by 42%", "Solved 300+ DSA").' },
    { label: 'Strong Action Verbs', passed: /(engineered|architected|built|implemented|optimized|designed|developed|led|reduced|improved|created|deployed)/i.test(text), fix: 'Start bullets with action verbs like Engineered, Built, Optimized, Deployed.' },
    { label: 'One-Page Fresher Length', passed: pageCount ? pageCount === 1 : wordCount >= 120 && wordCount <= 800, fix: pageCount && pageCount > 1 ? `Your PDF has ${pageCount} pages — trim it to 1 sharp single page for student/fresher roles.` : 'Aim for 250–650 crisp words filling 1 clean page.' },
  ];

  const foundKw = expectedKeywords.filter((k) => lower.includes(k.toLowerCase()));
  const missingKw = expectedKeywords.filter((k) => !lower.includes(k.toLowerCase()));
  const passedCount = checks.filter((c) => c.passed).length;
  const kwBonus = expectedKeywords.length ? Math.round((foundKw.length / expectedKeywords.length) * 20) : 10;
  const score = Math.min(100, Math.round((passedCount / checks.length) * 80) + kwBonus);

  return { score, wordCount, checks, foundKw, missingKw };
}

const SAMPLE_RESUMES = [
  {
    badge: 'Best Overall • #1 Pick',
    title: 'Classic Single-Column SDE Format (Jake’s Style)',
    forWho: 'CSE, IT, Software Engg, Internships & Placements',
    name: 'ROHAN KULKARNI',
    meta: 'rohan@email.com  •  +91 98765 43210  •  github.com/rohan  •  linkedin.com/in/rohan',
    sections: [
      { h: 'EDUCATION', b: ['XYZ Institute of Technology — B.Tech CSE (2023–2027) | CGPA: 8.8/10'] },
      { h: 'TECHNICAL SKILLS', b: ['C++, Java, Python, JavaScript, TypeScript, React, FastAPI, SQL, Redis, Docker, Git'] },
      { h: 'PROJECTS', b: ['URL Shortener & Analytics | Node.js, Redis, PostgreSQL — Cut p95 latency by 62%', 'TaskFlow AI | React, FastAPI, JWT — 500+ student signups; automated CI/CD'] },
      { h: 'ACHIEVEMENTS', b: ['Solved 400+ LeetCode problems • SIH National Finalist • FlipKart GRiD Top 1%'] },
    ],
    why: 'Zero photos, zero multi-columns, crisp black/white hierarchy — 99% parsed cleanly by every ATS scanner.',
  },
  {
    badge: 'Project-First',
    title: 'AI / ML & Data Science Resume Layout',
    forWho: 'AI/ML, Data Science, GenAI & Research Interns',
    name: 'ANANYA SHARMA',
    meta: 'ananya@email.com  •  github.com/ananya  •  kaggle.com/ananya  •  linkedin.com/in/ananya',
    sections: [
      { h: 'EDUCATION', b: ['ABC University — B.Tech AI & Data Science (2023–2027) | CGPA: 9.0/10'] },
      { h: 'SKILLS', b: ['Python, PyTorch, Scikit-Learn, Pandas, SQL, Hugging Face, LangChain, FastAPI, Docker'] },
      { h: 'ML PROJECTS', b: ['RAG Study Assistant | ChromaDB, LLMs — 88% grounded answer accuracy on 120 docs', 'Medical Scan CNN | PyTorch, Transfer Learning — 94.2% F1-score on validation set'] },
      { h: 'HONORS & CERTS', b: ['Kaggle Notebook Expert • DeepLearning.AI Specialization • Amazon ML Finalist'] },
    ],
    why: 'Highlights measurable ML metrics (F1-score, accuracy, latency) and direct Kaggle/Hugging Face proof links.',
  },
  {
    badge: 'Core Hardware / Engg',
    title: 'ECE / EEE / Mechanical / Civil Core Format',
    forWho: 'VLSI, Embedded, Power Systems, CAD/FEA, BIM & PSUs',
    name: 'VIKRAM REDDY',
    meta: 'vikram@email.com  •  +91 91234 56789  •  linkedin.com/in/vikram  •  portfolio.dev',
    sections: [
      { h: 'EDUCATION', b: ['NIT / State Engg College — B.Tech ECE (2023–2027) | CGPA: 8.5/10'] },
      { h: 'CORE SKILLS & TOOLS', b: ['Verilog, SystemVerilog, Embedded C, ARM Cortex-M, STM32, I2C/SPI/UART, KiCad, MATLAB'] },
      { h: 'CORE PROJECTS', b: ['32-bit Pipelined RISC-V Core | Verilog, ModelSim — Verified with 100% testbench pass', '4-Layer Smart Sensor PCB | KiCad, STM32 — Reduced idle power draw by 28%'] },
      { h: 'TRAINING & CERTIFICATIONS', b: ['NPTEL Elite: Digital IC Design • HDLBits 180/180 Solved • Summer Core Intern'] },
    ],
    why: 'Puts branch-specific tools, standards & simulation metrics front and center for core recruiters like Qualcomm/Bosch/L&T.',
  },
];

export const ATSResumeTemplateView: React.FC<ATSResumeTemplateViewProps> = ({
  profile,
}) => {
  const domainKey: BTechDomainKey =
    (profile.btechDomain as BTechDomainKey) &&
    BTECH_DOMAIN_DATASETS[profile.btechDomain as BTechDomainKey]
      ? (profile.btechDomain as BTechDomainKey)
      : 'cse';
  const domain = BTECH_DOMAIN_DATASETS[domainKey];

  const [tab, setTab] = useState<'checker' | 'samples'>('checker');
  const [resumeText, setResumeText] = useState('');
  const [uploadedMeta, setUploadedMeta] = useState<{ filename: string; pages: number; wordCount: number } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const expectedKeywords = useMemo(() => {
    const base = [
      ...domain.mustHaveTools.map((t) => t.split(' ')[0]),
      ...domain.coreSubjects.map((s) => s.name.split(' ')[0]),
    ];
    return Array.from(new Set(base)).slice(0, 10);
  }, [domain]);

  const result = useMemo(
    () =>
      resumeText.trim()
        ? evaluateResumeText(resumeText, expectedKeywords, uploadedMeta?.pages)
        : null,
    [resumeText, expectedKeywords, uploadedMeta]
  );

  const processFile = async (file: File) => {
    setUploadError('');
    setUploading(true);
    try {
      if (file.name.toLowerCase().endsWith('.txt')) {
        const text = await file.text();
        setResumeText(text);
        setUploadedMeta({ filename: file.name, pages: 1, wordCount: text.trim().split(/\s+/).length });
        return;
      }
      if (!file.name.toLowerCase().endsWith('.pdf')) {
        throw new Error('Please upload a .pdf (recommended) or .txt resume file.');
      }
      const data = await extractResumePdf(file);
      setResumeText(data.text);
      setUploadedMeta({ filename: data.filename, pages: data.pages, wordCount: data.word_count });
    } catch (err: any) {
      setUploadError(err?.message || 'Unable to parse resume PDF. Please try another PDF or paste text below.');
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) processFile(f);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) processFile(f);
  };

  const clearResume = () => {
    setResumeText('');
    setUploadedMeta(null);
    setUploadError('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Header + 2 Clean Tabs (Checker & Best Samples — NO Creator) */}
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase">
            <FileSearch className="w-3 h-3" />
            PDF Upload & Instant ATS Audit
          </span>
          <h1 className="text-2xl font-black text-white">ATS Resume Checker</h1>
          <p className="text-xs text-slate-400">
            Upload your existing resume PDF to check its ATS pass score, spot missing keywords & see best resume examples.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-black border border-white/[0.1] self-start shrink-0">
          <button
            onClick={() => setTab('checker')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              tab === 'checker' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileUp className="w-3.5 h-3.5" />
            Check My Resume
          </button>
          <button
            onClick={() => setTab('samples')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              tab === 'samples' ? 'bg-white text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutTemplate className="w-3.5 h-3.5" />
            Best Resume Samples
          </button>
        </div>
      </div>

      {/* TAB 1: UPLOAD PDF & CHECK ATS */}
      {tab === 'checker' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Upload + Paste Column */}
          <div className="lg:col-span-5 space-y-4">
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-8 rounded-3xl border-2 border-dashed cursor-pointer text-center transition-all space-y-3 ${
                isDragging
                  ? 'border-cyan-400 bg-cyan-500/10'
                  : 'border-white/[0.18] bg-zinc-950 hover:border-cyan-400/60'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center mx-auto text-cyan-300">
                <Upload className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold text-white">
                  {uploading ? 'Scanning PDF text securely...' : 'Upload Your Resume PDF'}
                </div>
                <p className="text-[11px] text-slate-400">
                  Drag &amp; drop or click to choose a <strong className="text-slate-200">.pdf</strong> or .txt file (max 5 MB). Parsed in-memory — never stored.
                </p>
              </div>
            </div>

            {uploadError && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{uploadError}</span>
              </div>
            )}

            {uploadedMeta && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-emerald-300 truncate">✓ {uploadedMeta.filename}</div>
                  <div className="text-[11px] text-slate-300">
                    {uploadedMeta.pages} page{uploadedMeta.pages > 1 ? 's' : ''} • {uploadedMeta.wordCount} words extracted
                  </div>
                </div>
                <button
                  onClick={clearResume}
                  className="p-1.5 rounded-lg hover:bg-black/40 text-slate-300 hover:text-white"
                  aria-label="Remove uploaded resume"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="p-4 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Or paste resume text manually</span>
                {resumeText && (
                  <button onClick={clearResume} className="text-[11px] text-rose-400 hover:underline">Clear</button>
                )}
              </div>
              <textarea
                rows={7}
                value={resumeText}
                onChange={(e) => {
                  setResumeText(e.target.value);
                  if (uploadedMeta) setUploadedMeta(null);
                }}
                placeholder="Extracted PDF text appears here automatically, or paste text manually..."
                className="w-full p-3 rounded-2xl bg-black border border-white/[0.1] text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Instant Score & Feedback Column */}
          <div className="lg:col-span-7 space-y-4">
            {!result ? (
              <div className="p-10 rounded-3xl bg-zinc-950 border border-white/[0.08] text-center space-y-3">
                <FileSearch className="w-10 h-10 text-cyan-400 mx-auto opacity-80" />
                <h2 className="text-lg font-bold text-white">Ready to Scan Your Resume</h2>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Upload your resume PDF on the left to instantly see your ATS score out of 100, exact pass/fail checks, missing keywords for <strong>{domain.shortLabel}</strong>, and actionable fixes.
                </p>
                <button
                  onClick={() => setTab('samples')}
                  className="px-4 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-bold text-cyan-300"
                >
                  First see Best Resume Sample Layouts →
                </button>
              </div>
            ) : (
              <>
                <div className={`p-6 rounded-3xl border flex items-center justify-between gap-4 ${
                  result.score >= 75 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-amber-500/10 border-amber-500/30'
                }`}>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      ATS Scan Result ({domain.shortLabel})
                    </div>
                    <div className="text-3xl font-black text-white mt-0.5">{result.score} / 100</div>
                    <p className="text-xs text-slate-200 mt-1">
                      {result.score >= 75
                        ? 'Great! Your resume looks strong enough to pass standard ATS filters.'
                        : 'Needs improvements — fix the red items below before applying.'}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-xs font-black uppercase shrink-0 ${
                    result.score >= 75 ? 'bg-emerald-400 text-black' : 'bg-amber-400 text-black'
                  }`}>
                    {result.score >= 75 ? 'PASS' : 'IMPROVE'}
                  </span>
                </div>

                <div className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-2">
                  <h3 className="text-sm font-bold text-white mb-2">Exact Check Breakdown</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {result.checks.map((c) => (
                      <div key={c.label} className="p-3 rounded-xl bg-black/60 border border-white/[0.06] flex items-start gap-2 text-xs">
                        {c.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className={`font-bold ${c.passed ? 'text-white' : 'text-rose-200'}`}>{c.label}</div>
                          {!c.passed && <div className="text-[11px] text-slate-400 mt-0.5">{c.fix}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-2.5">
                  <h3 className="text-sm font-bold text-white">What You Have vs What to Add ({domain.shortLabel} Keywords)</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {result.foundKw.map((k) => (
                      <span key={k} className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-bold text-emerald-300">✓ {k}</span>
                    ))}
                    {result.missingKw.map((k) => (
                      <span key={k} className="px-2.5 py-1 rounded-lg bg-rose-500/12 border border-rose-500/30 text-[11px] font-bold text-rose-300">+ Add {k}</span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: BEST VISUAL RESUME SAMPLE LAYOUTS & HOW TO CREATE */}
      {tab === 'samples' && (
        <div className="space-y-6">
          <div className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Best Free Tools to Build These Exact Layouts
              </h2>
              <p className="text-xs text-slate-400">
                Avoid fancy Canva 2-column graphics — use clean single-column templates on Overleaf (LaTeX) or Google Docs.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href="https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-bold text-xs flex items-center gap-1.5"
              >
                <span>Jake’s Resume (Overleaf)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://docs.google.com/document/u/0/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] text-white font-bold text-xs flex items-center gap-1.5"
              >
                <span>Google Docs</span>
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {SAMPLE_RESUMES.map((s) => (
              <div key={s.title} className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px] font-bold uppercase">
                      {s.badge}
                    </span>
                    <h3 className="text-sm font-bold text-white leading-snug">{s.title}</h3>
                    <p className="text-[11px] text-slate-400">{s.forWho}</p>
                  </div>

                  {/* Crisp Mini White-Paper Resume Visual Preview */}
                  <div className="bg-white text-slate-900 rounded-xl p-4 shadow-xl space-y-2 text-[9px] leading-snug font-sans border border-slate-200">
                    <div className="text-center border-b border-slate-800 pb-1.5">
                      <div className="text-[11px] font-black tracking-wide">{s.name}</div>
                      <div className="text-[7.5px] text-slate-600">{s.meta}</div>
                    </div>
                    {s.sections.map((sec) => (
                      <div key={sec.h}>
                        <div className="font-extrabold text-[8px] tracking-wider border-b border-slate-300 text-slate-900 mb-0.5">
                          {sec.h}
                        </div>
                        {sec.b.map((line) => (
                          <div key={line} className="text-slate-700 text-[8px]">• {line}</div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
                  <strong>Why it passes ATS:</strong> {s.why}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
