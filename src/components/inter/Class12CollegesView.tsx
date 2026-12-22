import React, { useState } from 'react';
import { Building2, ExternalLink, GraduationCap } from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import { INTER_HOW_TO_GET_TOP_COLLEGE, type InterTrackMode } from '../../data/class12Data';

interface Class12CollegesViewProps {
  profile: UserProfile;
}

export const Class12CollegesView: React.FC<Class12CollegesViewProps> = ({ profile }) => {
  const isNeet = `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase().includes('neet') ||
    `${profile.boardOrStream || ''}`.toLowerCase().includes('bipc');
  const [mode, setMode] = useState<InterTrackMode>(isNeet ? 'neet' : 'jee');
  const info = INTER_HOW_TO_GET_TOP_COLLEGE[mode];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-[10px] font-bold uppercase">
            <GraduationCap className="w-3 h-3" />
            Step-by-Step Admission Guide
          </span>
          <h1 className="text-2xl font-black text-white">{info.headline}</h1>
        </div>
        <div className="inline-flex p-1 rounded-2xl bg-black border border-white/[0.1] self-start">
          <button onClick={() => setMode('jee')} className={`px-4 py-2 rounded-xl text-xs font-bold ${mode === 'jee' ? 'bg-cyan-400 text-black' : 'text-slate-400'}`}>
            IIT / NIT
          </button>
          <button onClick={() => setMode('neet')} className={`px-4 py-2 rounded-xl text-xs font-bold ${mode === 'neet' ? 'bg-emerald-400 text-black' : 'text-slate-400'}`}>
            AIIMS / MBBS
          </button>
        </div>
      </div>

      {/* 4 Step Guide */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {info.steps.map((s) => (
          <div key={s.step} className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-2">
            <span className="text-xs font-black font-mono text-cyan-400">STEP {s.step}</span>
            <h3 className="text-sm font-bold text-white">{s.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{s.detail}</p>
          </div>
        ))}
      </div>

      {/* Cutoffs Table */}
      <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Building2 className="w-4 h-4 text-emerald-400" />
          Target Colleges &amp; Expected Score / Rank Benchmarks
        </h2>
        <div className="space-y-2.5">
          {info.cutoffs.map((row) => (
            <div key={row.college} className="p-4 rounded-2xl bg-black/60 border border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-sm font-bold text-white">{row.college}</div>
                <div className="text-[11px] text-slate-400">{row.quota}</div>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full self-start sm:self-center">
                {row.target}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Official Portals & Backups */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {info.backups.map((b) => (
          <a
            key={b.name}
            href={b.url}
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-2xl bg-zinc-950 border border-white/[0.08] hover:border-cyan-400/50 text-xs font-bold text-white flex items-center justify-between"
          >
            <span>{b.name}</span>
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
          </a>
        ))}
      </div>
    </div>
  );
};
