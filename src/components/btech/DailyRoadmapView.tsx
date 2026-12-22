import React, { useMemo, useState } from 'react';
import { CalendarDays, Clock, Sparkles, CheckCircle2 } from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import { BTECH_DOMAIN_DATASETS, type BTechDomainKey } from '../../data/platformDatasets';
import { SyncedTasksPanel } from '../dashboard/SyncedTasksPanel';

interface DailyRoadmapViewProps {
  profile: UserProfile;
  onNavigate: (tabId: string) => void;
}

export const DailyRoadmapView: React.FC<DailyRoadmapViewProps> = ({
  profile,
  onNavigate,
}) => {
  const domainKey: BTechDomainKey =
    (profile.btechDomain as BTechDomainKey) &&
    BTECH_DOMAIN_DATASETS[profile.btechDomain as BTechDomainKey]
      ? (profile.btechDomain as BTechDomainKey)
      : 'cse';
  const domain = BTECH_DOMAIN_DATASETS[domainKey];

  const [hoursPerDay, setHoursPerDay] = useState<number>(3);
  const [totalWeeks, setTotalWeeks] = useState<number>(12);
  const [completedDays, setCompletedDays] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(`nexora_daily_plan_${profile.id}`);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const toggleDay = (week: number) => {
    setCompletedDays((prev) => {
      const next = prev.includes(week) ? prev.filter((d) => d !== week) : [...prev, week];
      try {
        localStorage.setItem(`nexora_daily_plan_${profile.id}`, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const weeklyPlan = useMemo(() => {
    const coreMins = Math.round(hoursPerDay * 60 * 0.5);
    const practiceMins = Math.round(hoursPerDay * 60 * 0.35);
    const reviewMins = Math.max(15, hoursPerDay * 60 - coreMins - practiceMins);

    const blocks = domain.howToGetJobSteps;
    return Array.from({ length: totalWeeks }, (_, idx) => {
      const weekNum = idx + 1;
      const stepIndex = Math.min(blocks.length - 1, Math.floor((idx / totalWeeks) * blocks.length));
      const step = blocks[stepIndex];
      const coreTopic = domain.coreSubjects[idx % domain.coreSubjects.length]?.name || domain.shortLabel;
      const toolFocus = domain.mustHaveTools[idx % domain.mustHaveTools.length] || 'Git';
      return {
        week: weekNum,
        phaseTitle: `Phase 0${step.step}: ${step.title}`,
        coreTopic,
        toolFocus,
        dailySplit: `${coreMins}m Learn • ${practiceMins}m Practice • ${reviewMins}m Revise`,
        goal: step.detail,
      };
    });
  }, [domain, hoursPerDay, totalWeeks]);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Header & Controls */}
      <div className="p-6 sm:p-7 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
              <CalendarDays className="w-3 h-3" />
              Interactive Schedule Builder
            </span>
            <h1 className="text-2xl font-black text-white tracking-tight">Daily Roadmap Creator</h1>
            <p className="text-xs text-slate-400">
              Adjust your daily hours & timeline to generate a realistic {domain.shortLabel} execution plan.
            </p>
          </div>
          <button
            onClick={() => onNavigate('roadmap')}
            className="px-4 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-bold text-white shrink-0"
          >
            View Mind Map →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/[0.06]">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                Daily Study Hours
              </span>
              <span className="font-mono font-bold text-cyan-300">{hoursPerDay} hrs / day</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs text-slate-300 font-semibold block">Target Timeline</span>
            <div className="grid grid-cols-4 gap-2">
              {[4, 8, 12, 16].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setTotalWeeks(w)}
                  className={`py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    totalWeeks === w
                      ? 'bg-cyan-400 text-black border-cyan-400'
                      : 'bg-black text-slate-400 border-white/[0.1] hover:text-white'
                  }`}
                >
                  {w} Wks
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Synced Daily Tasks (Backend DB) */}
      <SyncedTasksPanel
        heading="Today's Live Action Targets (Saved to DB)"
        accentClass="text-cyan-400"
      />

      {/* Generated Week-by-Week Daily Schedule */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2 px-1">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Generated {totalWeeks}-Week Routine ({hoursPerDay}h/day • {hoursPerDay * 7 * totalWeeks} total hours)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {weeklyPlan.map((w) => {
            const done = completedDays.includes(w.week);
            return (
              <div
                key={w.week}
                onClick={() => toggleDay(w.week)}
                className={`p-5 rounded-3xl border cursor-pointer transition-all space-y-2.5 ${
                  done
                    ? 'bg-emerald-500/[0.07] border-emerald-500/30'
                    : 'bg-zinc-950 border-white/[0.08] hover:border-cyan-400/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-bold font-mono text-cyan-300">
                    WEEK {String(w.week).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] flex items-center gap-1 font-semibold text-slate-400">
                    {done ? (
                      <><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span className="text-emerald-400">Done</span></>
                    ) : (
                      w.dailySplit
                    )}
                  </span>
                </div>

                <div className="text-xs font-bold text-white">{w.phaseTitle}</div>
                <div className="text-[11px] text-slate-300">
                  <strong className="text-cyan-300">Core:</strong> {w.coreTopic} •{' '}
                  <strong className="text-emerald-300">Tool:</strong> {w.toolFocus}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{w.goal}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
