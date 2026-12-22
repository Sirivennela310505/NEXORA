import React, { useState } from 'react';
import { BrainCircuit, ExternalLink, Target } from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import { INTER_PRACTICE_PLATFORMS, type InterTrackMode } from '../../data/class12Data';
import { BackendTrackQuiz } from '../assessment/BackendTrackQuiz';

interface Class12PracticeViewProps {
  profile: UserProfile;
}

export const Class12PracticeView: React.FC<Class12PracticeViewProps> = ({ profile }) => {
  const isNeet = `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase().includes('neet') ||
    `${profile.boardOrStream || ''}`.toLowerCase().includes('bipc');
  const [mode, setMode] = useState<InterTrackMode>(isNeet ? 'neet' : 'jee');
  const [showQuiz, setShowQuiz] = useState(false);

  const platforms = INTER_PRACTICE_PLATFORMS[mode];

  if (showQuiz) {
    return (
      <div className="space-y-4">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => setShowQuiz(false)}
            className="px-4 py-2 rounded-xl bg-zinc-900 border border-white/10 text-xs font-bold text-cyan-300"
          >
            ← Back to Practice Platforms
          </button>
        </div>
        <BackendTrackQuiz profile={profile} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[10px] font-bold uppercase">
            <Target className="w-3 h-3" />
            PYQ Engines &amp; Mock Platforms
          </span>
          <h1 className="text-2xl font-black text-white">Practice &amp; Mock Tests</h1>
          <p className="text-xs text-slate-400">
            Practice real PYQs on verified free platforms or run a server-graded diagnostic quiz right here.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-2xl bg-black border border-white/[0.1]">
            <button onClick={() => setMode('jee')} className={`px-3.5 py-2 rounded-xl text-xs font-bold ${mode === 'jee' ? 'bg-cyan-400 text-black' : 'text-slate-400'}`}>
              JEE
            </button>
            <button onClick={() => setMode('neet')} className={`px-3.5 py-2 rounded-xl text-xs font-bold ${mode === 'neet' ? 'bg-emerald-400 text-black' : 'text-slate-400'}`}>
              NEET
            </button>
          </div>
          <button
            onClick={() => setShowQuiz(true)}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-200 text-black font-extrabold text-xs flex items-center gap-1.5"
          >
            <BrainCircuit className="w-4 h-4" />
            Take Live Quiz
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {platforms.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] hover:border-amber-400/50 transition-all flex flex-col justify-between gap-4 group"
          >
            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-bold text-amber-300 uppercase">
                {p.badge}
              </span>
              <h3 className="text-base font-bold text-white group-hover:text-amber-300">{p.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
            <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
              <span>Start Practicing</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
