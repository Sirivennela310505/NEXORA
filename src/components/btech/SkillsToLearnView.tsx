import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Circle,
  Code2,
  ExternalLink,
  Layers,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import { BTECH_DOMAIN_DATASETS, type BTechDomainKey } from '../../data/platformDatasets';

interface SkillsToLearnViewProps {
  profile: UserProfile;
  onNavigate: (tabId: string) => void;
}

export const SkillsToLearnView: React.FC<SkillsToLearnViewProps> = ({
  profile,
  onNavigate,
}) => {
  const domainKey: BTechDomainKey =
    (profile.btechDomain as BTechDomainKey) &&
    BTECH_DOMAIN_DATASETS[profile.btechDomain as BTechDomainKey]
      ? (profile.btechDomain as BTechDomainKey)
      : 'cse';
  const domain = BTECH_DOMAIN_DATASETS[domainKey];

  const storageKey = `nexora_checked_skills_${profile.id}_${domainKey}`;
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const toggleItem = (id: string) => {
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

  const totalCheckable = domain.coreSubjects.length + domain.mustHaveTools.length + domain.projectIdeas.length;
  const completedCount = useMemo(() => {
    const valid = new Set([
      ...domain.coreSubjects.map((s) => `sub:${s.name}`),
      ...domain.mustHaveTools.map((t) => `tool:${t}`),
      ...domain.projectIdeas.map((p) => `proj:${p.title}`),
    ]);
    return checked.filter((id) => valid.has(id)).length;
  }, [checked, domain]);
  const pct = totalCheckable > 0 ? Math.round((completedCount / totalCheckable) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Clean Header */}
      <div className="p-6 sm:p-7 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
            <Layers className="w-3 h-3" />
            Skills Checklist • {domain.shortLabel}
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">Skills to Learn</h1>
          <p className="text-xs text-slate-400">
            Track every core subject, tool, and project needed to become job-ready in {domain.fullName}.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <div className="text-2xl font-black text-cyan-400 font-mono">{pct}%</div>
            <div className="text-[11px] text-slate-400">
              {completedCount}/{totalCheckable} mastered
            </div>
          </div>
          <button
            onClick={() => onNavigate('daily-roadmap')}
            className="px-4 py-2.5 rounded-xl bg-white text-black font-bold text-xs hover:bg-slate-200 transition-colors"
          >
            Plan Daily →
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 rounded-full bg-zinc-900 overflow-hidden border border-white/[0.06]">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* 1. Core Subjects */}
      <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Core Subjects (Click to mark mastered)
          </h2>
          <span className="text-[11px] text-slate-400">{domain.coreSubjects.length} subjects</span>
        </div>

        <div className="space-y-2.5">
          {domain.coreSubjects.map((sub) => {
            const id = `sub:${sub.name}`;
            const done = checked.includes(id);
            return (
              <button
                key={sub.name}
                type="button"
                onClick={() => toggleItem(id)}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-4 ${
                  done
                    ? 'bg-emerald-500/[0.07] border-emerald-500/30'
                    : 'bg-black/60 border-white/[0.07] hover:border-cyan-400/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className={`text-sm font-bold ${done ? 'line-through text-slate-400' : 'text-white'}`}>
                      {sub.name}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{sub.importance}</div>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0 border ${
                    sub.level === 'Critical'
                      ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                      : sub.level === 'High'
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                  }`}
                >
                  {sub.level}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Tools & Tech Stack */}
      <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Wrench className="w-4 h-4 text-emerald-400" />
          Tools & Technologies to Master
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {domain.mustHaveTools.map((tool) => {
            const id = `tool:${tool}`;
            const done = checked.includes(id);
            return (
              <button
                key={tool}
                type="button"
                onClick={() => toggleItem(id)}
                className={`px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all ${
                  done
                    ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                    : 'bg-black/60 border-white/[0.1] text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-slate-500" />
                )}
                <span>{tool}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Projects + Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3.5">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Code2 className="w-4 h-4 text-cyan-400" />
            Portfolio Projects to Build
          </h2>
          <div className="space-y-2.5">
            {domain.projectIdeas.map((p) => {
              const id = `proj:${p.title}`;
              const done = checked.includes(id);
              return (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => toggleItem(id)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                    done
                      ? 'bg-emerald-500/[0.07] border-emerald-500/30'
                      : 'bg-black/60 border-white/[0.07] hover:border-cyan-400/40'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                  )}
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold uppercase text-cyan-400">{p.level}</span>
                    <div className={`text-xs font-bold ${done ? 'line-through text-slate-400' : 'text-white'}`}>
                      {p.title}
                    </div>
                    <div className="text-[11px] text-slate-400">{p.impact}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3.5">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            Recommended Certifications
          </h2>
          <div className="space-y-2.5">
            {domain.certifications.map((c) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-black/60 border border-white/[0.07] hover:border-amber-400/40 flex items-center justify-between gap-3 transition-all"
              >
                <div>
                  <div className="text-xs font-bold text-white">{c.name}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {c.provider} • {c.free ? 'Free Certificate' : 'Paid Official Exam'}
                  </div>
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
