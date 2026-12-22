import React, { useState } from 'react';
import { GitBranch, CheckCircle2 } from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import {
  JEE_SUBJECT_FLOWCHARTS,
  NEET_SUBJECT_FLOWCHARTS,
  type InterTrackMode,
} from '../../data/class12Data';
import { ConnectedTopicFlowchart } from '../btech/ConnectedTopicFlowchart';

interface Class12SyllabusViewProps {
  profile: UserProfile;
}

export const Class12SyllabusView: React.FC<Class12SyllabusViewProps> = ({ profile }) => {
  const isNeet = `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase().includes('neet') ||
    `${profile.boardOrStream || ''}`.toLowerCase().includes('bipc');
  const [mode, setMode] = useState<InterTrackMode>(isNeet ? 'neet' : 'jee');
  const [subject, setSubject] = useState<string>(isNeet ? 'biology' : 'math');

  const storeKey = `nexora_c12_done_${profile.id}_${mode}`;
  const [done, setDone] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(storeKey) || '[]');
    } catch {
      return [];
    }
  });

  const toggle = (title: string) => {
    setDone((prev) => {
      const next = prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title];
      try { localStorage.setItem(storeKey, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const map = mode === 'jee' ? JEE_SUBJECT_FLOWCHARTS : NEET_SUBJECT_FLOWCHARTS;
  const activeKey = subject in map ? subject : Object.keys(map)[0];
  const activeData = (map as Record<string, { label: string; steps: any[] }>)[activeKey];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase">
              <GitBranch className="w-3 h-3" />
              Connected Chapter Flowcharts
            </span>
            <h1 className="text-2xl font-black text-white mt-1">Roadmap &amp; Syllabus Order</h1>
            <p className="text-xs text-slate-400">
              Follow chapters in exact prerequisite order — click any chapter box in the flowchart to mark it completed.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-2xl bg-black border border-white/[0.1] self-start">
            <button
              onClick={() => { setMode('jee'); setSubject('math'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${mode === 'jee' ? 'bg-cyan-400 text-black' : 'text-slate-400'}`}
            >
              JEE (PCM)
            </button>
            <button
              onClick={() => { setMode('neet'); setSubject('biology'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${mode === 'neet' ? 'bg-emerald-400 text-black' : 'text-slate-400'}`}
            >
              NEET (PCB)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.entries(map).map(([k, val]) => (
            <button
              key={k}
              onClick={() => setSubject(k)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                activeKey === k ? 'bg-white text-black border-white' : 'bg-black text-slate-300 border-white/[0.1]'
              }`}
            >
              {val.label}
            </button>
          ))}
        </div>
      </div>

      <section className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-base font-bold text-white">{activeData.label} — Complete Flowchart</h2>
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            {activeData.steps.filter((s) => done.includes(s.title)).length}/{activeData.steps.length} done
          </span>
        </div>

        <ConnectedTopicFlowchart
          title={activeData.label}
          steps={activeData.steps.map((s) => ({
            ...s,
            items: done.includes(s.title) ? `✓ Done • ${s.items}` : s.items,
          }))}
          onStepClick={(s) => toggle(s.title)}
        />
      </section>
    </div>
  );
};
