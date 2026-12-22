import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Layers,
  MapPin,
} from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import { BTECH_DOMAIN_DATASETS, type BTechDomainKey } from '../../data/platformDatasets';
import {
  BTECH_JOURNEY_NODES,
  detectYearKey,
  type JourneyNodeKey,
} from '../../data/btechJourneyData';
import { ConnectedTopicFlowchart, type FlowStepNode } from './ConnectedTopicFlowchart';

interface BTechLearningViewProps {
  profile: UserProfile;
  onNavigate: (tabId: string) => void;
}

export const BTechLearningView: React.FC<BTechLearningViewProps> = ({
  profile,
  onNavigate,
}) => {
  const domainKey: BTechDomainKey =
    (profile.btechDomain as BTechDomainKey) &&
    BTECH_DOMAIN_DATASETS[profile.btechDomain as BTechDomainKey]
      ? (profile.btechDomain as BTechDomainKey)
      : 'cse';
  const domain = BTECH_DOMAIN_DATASETS[domainKey];

  const myYearKey = detectYearKey(profile.yearOrGrade);
  const [selectedYear, setSelectedYear] = useState<JourneyNodeKey>(myYearKey);

  const storageKey = `nexora_checked_skills_${profile.id}_${domainKey}`;
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const yearNode = BTECH_JOURNEY_NODES[selectedYear];
  const allItems = [
    ...domain.coreSubjects.map((s) => ({ id: `sub:${s.name}`, label: s.name, desc: s.importance, tag: s.level })),
    ...domain.mustHaveTools.map((t) => ({ id: `tool:${t}`, label: t, desc: 'Industry tool & hands-on stack', tag: 'Tool' })),
  ];
  const doneCount = allItems.filter((i) => checked.includes(i.id)).length;
  const pct = allItems.length ? Math.round((doneCount / allItems.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase">
            <Layers className="w-3 h-3" />
            {domain.shortLabel} Learning Plan
          </span>
          <h1 className="text-2xl font-black text-white">What You Need to Learn</h1>
          <p className="text-xs text-slate-400">
            Clear checklist of every skill, subject & tool plus your exact {profile.yearOrGrade || 'year'} roadmap.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <div className="text-2xl font-black text-cyan-400 font-mono">{pct}%</div>
            <div className="text-[11px] text-slate-400">{doneCount}/{allItems.length} done</div>
          </div>
          <button
            onClick={() => onNavigate('resources')}
            className="px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open Resources</span>
          </button>
        </div>
      </div>

      {/* 1. Connected Visual Skill Flowchart */}
      <section className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-white">
              {domain.shortLabel} Complete Skills Flowchart
            </h2>
            <p className="text-xs text-slate-400">
              Follow arrows from Start to Interview Ready — click any box below to mark mastered.
            </p>
          </div>
          <span className="text-[11px] font-mono text-cyan-300">{doneCount}/{allItems.length} mastered</span>
        </div>

        <ConnectedTopicFlowchart
          title={domain.shortLabel}
          steps={allItems.map((it, idx): FlowStepNode => ({
            title: `${idx + 1}. ${it.label}`,
            level: it.tag === 'Critical' ? 'Start' : it.tag === 'High' || it.tag === 'Core' ? 'Core' : 'Advanced',
            items: checked.includes(it.id) ? '✓ Mastered' : it.desc,
          }))}
          onStepClick={(step) => {
            const matched = allItems.find((it, idx) => `${idx + 1}. ${it.label}` === step.title);
            if (matched) toggle(matched.id);
          }}
        />
      </section>

      {/* 2. Interactive Checklist Grid */}
      <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <h2 className="text-base font-bold text-white">
          Skill Mastery Checklist
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {allItems.map((item) => {
            const done = checked.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  done
                    ? 'bg-emerald-500/[0.07] border-emerald-500/30'
                    : 'bg-black/60 border-white/[0.08] hover:border-cyan-400/40'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs sm:text-sm font-bold ${done ? 'line-through text-slate-400' : 'text-white'}`}>
                      {item.label}
                    </span>
                    <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-300 shrink-0">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Year-by-Year Goal Roadmap */}
      <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-white">Your Year-by-Year B.Tech Goal Roadmap</h2>
            <p className="text-xs text-slate-400">
              Automatically highlighted on your current year ({profile.yearOrGrade || '3rd Year B.Tech'}).
            </p>
          </div>
          <div className="flex gap-1.5 p-1 rounded-xl bg-black border border-white/[0.1] self-start">
            {(['year1', 'year2', 'year3', 'year4'] as JourneyNodeKey[]).map((yk, idx) => (
              <button
                key={yk}
                onClick={() => setSelectedYear(yk)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                  selectedYear === yk ? 'bg-white text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                {myYearKey === yk && <MapPin className="w-3 h-3 text-cyan-500" />}
                <span>Year {idx + 1}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-black/70 border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h3 className="text-lg font-black text-white">
                {yearNode.label} — {yearNode.subtitle}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">{yearNode.summary}</p>
            </div>
            {myYearKey === selectedYear && (
              <span className="px-3 py-1 rounded-full bg-cyan-400 text-black text-[10px] font-black uppercase">
                Your Current Year
              </span>
            )}
          </div>

          <ul className="space-y-2.5">
            {yearNode.checklist.map((step) => (
              <li key={step} className="text-xs text-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={() => onNavigate('resources')}
              className="px-4 py-2 rounded-xl bg-cyan-400 text-black font-bold text-xs flex items-center gap-1.5"
            >
              <span>Start Learning in Resources</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate('internships')}
              className="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/[0.1] text-white font-semibold text-xs"
            >
              View Internships →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
