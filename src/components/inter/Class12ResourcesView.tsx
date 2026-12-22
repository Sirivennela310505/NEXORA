import React, { useState } from 'react';
import { BookOpen, ExternalLink, Play, Sparkles } from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import { INTER_RESOURCES_LIST, type InterTrackMode } from '../../data/class12Data';

interface Class12ResourcesViewProps {
  profile: UserProfile;
}

export const Class12ResourcesView: React.FC<Class12ResourcesViewProps> = ({ profile }) => {
  const isNeet = `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase().includes('neet') ||
    `${profile.boardOrStream || ''}`.toLowerCase().includes('bipc');
  const [mode, setMode] = useState<InterTrackMode>(isNeet ? 'neet' : 'jee');
  const data = INTER_RESOURCES_LIST[mode];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase">
            <Sparkles className="w-3 h-3" />
            100% Verified Free & Standard Books
          </span>
          <h1 className="text-2xl font-black text-white">Resources, Books &amp; PYQ Archives</h1>
          <p className="text-xs text-slate-400">
            Top teachers, NCERT PDFs, reference books &amp; official past papers — zero noise.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-black border border-white/[0.1] self-start">
          <button onClick={() => setMode('jee')} className={`px-4 py-2 rounded-xl text-xs font-bold ${mode === 'jee' ? 'bg-cyan-400 text-black' : 'text-slate-400'}`}>
            MPC • JEE
          </button>
          <button onClick={() => setMode('neet')} className={`px-4 py-2 rounded-xl text-xs font-bold ${mode === 'neet' ? 'bg-emerald-400 text-black' : 'text-slate-400'}`}>
            BiPC • NEET
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Play className="w-4 h-4 text-rose-400 fill-current" />
            Best Free YouTube Lectures
          </h2>
          <div className="space-y-2.5">
            {data.youtube.map((y) => (
              <a
                key={y.title}
                href={y.url}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-black/60 border border-white/[0.08] hover:border-rose-400/50 transition-all flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs sm:text-sm font-bold text-white">{y.title}</div>
                  <div className="text-[11px] text-rose-300 font-semibold">{y.channel}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{y.note}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-rose-400 shrink-0" />
              </a>
            ))}
          </div>
        </section>

        <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-400" />
            NCERT, Books &amp; PYQ Archives
          </h2>
          <div className="space-y-2.5">
            {data.books.map((b) => (
              <a
                key={b.title}
                href={b.url}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-black/60 border border-white/[0.08] hover:border-amber-400/50 transition-all flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-amber-300">{b.subject}</span>
                  <div className="text-xs sm:text-sm font-bold text-white">{b.title}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{b.note}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-amber-400 shrink-0" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
