import React from 'react';
import {
  ArrowRight,
  Clock,
  Lightbulb,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import {
  buildPersonalizedPlan,
  type StudentInterestProfile,
} from '../../data/interestQuestions';

interface ForYouRecommendationsCardProps {
  profile: UserProfile;
  interests: StudentInterestProfile | null;
  onEditInterests: () => void;
  onNavigate: (tabId: string) => void;
}

export const ForYouRecommendationsCard: React.FC<ForYouRecommendationsCardProps> = ({
  profile,
  interests,
  onEditInterests,
  onNavigate,
}) => {
  if (!interests || !interests.completed) {
    return (
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-cyan-950/45 via-zinc-950 to-indigo-950/45 border border-cyan-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            First: Let NEXORA Understand You (6 Quick Questions)
          </div>
          <h3 className="text-base sm:text-lg font-black text-white">
            Get a clean career roadmap built around your exact goal &amp; challenges.
          </h3>
          <p className="text-xs text-slate-400">
            Tap options or type your own answer — we’ll hide clutter and show only what actually helps you.
          </p>
        </div>
        <button
          type="button"
          onClick={onEditInterests}
          className="px-5 py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs inline-flex items-center gap-2 shrink-0 self-start sm:self-center shadow-lg shadow-cyan-500/20"
        >
          <Sparkles className="w-4 h-4" />
          <span>Build My Roadmap</span>
        </button>
      </div>
    );
  }

  const plan = buildPersonalizedPlan(profile, interests);
  const totalMins = plan.dailySplit.reduce((acc, s) => acc + s.mins, 0) || 1;

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-cyan-500/30 space-y-5 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/25 text-cyan-400 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            Your Personal Career Roadmap
          </div>
          <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">{plan.headline}</h2>
          <p className="text-xs text-slate-400">{plan.subline}</p>
        </div>

        <button
          type="button"
          onClick={onEditInterests}
          className="px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-[11px] font-bold text-slate-200 inline-flex items-center gap-1.5 shrink-0 self-start"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
          <span>Update My Needs</span>
        </button>
      </div>

      {/* What We Understood About You (Clean 4-box summary) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {plan.understoodPoints.map((pt) => (
          <div
            key={pt.label}
            className="p-3 rounded-2xl bg-black/55 border border-white/[0.07] space-y-0.5 min-w-0"
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{pt.label}</div>
            <div className="text-xs font-bold text-white truncate" title={pt.value}>
              {pt.value}
            </div>
          </div>
        ))}
      </div>

      {/* Clean 4-Step Personal Path (Zero Confusion!) */}
      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-slate-200">
            Follow Only These 4 Clear Steps (In Order)
          </div>
          <div className="flex items-center gap-2 text-[10.5px] text-slate-400">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>{totalMins}m/day:</span>
            <div className="w-24 h-1.5 rounded-full overflow-hidden flex bg-black/70">
              {plan.dailySplit.map((s) => (
                <div
                  key={s.label}
                  className={s.color}
                  style={{ width: `${Math.round((s.mins / totalMins) * 100)}%` }}
                  title={`${s.label}: ${s.mins} mins`}
                />
              ))}
            </div>
            <span className="hidden sm:inline">{plan.dailySplit.map((s) => `${s.mins}m`).join(' / ')}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {plan.roadmapSteps.map((st, idx) => (
            <div
              key={st.step}
              className={`p-3.5 rounded-2xl border space-y-1.5 relative ${
                idx === 0
                  ? 'bg-cyan-500/[0.08] border-cyan-400/40'
                  : 'bg-black/50 border-white/[0.07]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] font-black font-mono ${idx === 0 ? 'text-cyan-400' : 'text-slate-400'}`}>
                  STEP {st.step}
                </span>
                <span className="text-[9.5px] font-semibold text-slate-400">{st.doneHint}</span>
              </div>
              <div className="text-xs font-bold text-white leading-snug">{st.title}</div>
              <p className="text-[11px] text-slate-400 leading-snug">{st.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Focused Tip Solving Their Exact Challenge */}
      <div className="p-3.5 rounded-2xl bg-amber-500/[0.08] border border-amber-500/25 flex items-start gap-2.5 text-xs text-amber-200">
        <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span className="leading-relaxed">{plan.solveChallengeTip}</span>
      </div>

      {/* Only Top 3 Essential Action Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {plan.actions.map((act, idx) => (
          <button
            key={act.title}
            type="button"
            onClick={() => onNavigate(act.tabId)}
            className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 group ${
              idx === 0
                ? 'bg-cyan-400 hover:bg-cyan-300 border-cyan-400 text-black'
                : 'bg-black/60 hover:bg-black/90 border-white/[0.08] hover:border-cyan-400/50 text-white'
            }`}
          >
            <div className="min-w-0 space-y-0.5">
              <span
                className={`text-[9.5px] font-black uppercase ${
                  idx === 0 ? 'text-black/70' : 'text-cyan-400'
                }`}
              >
                {act.badge}
              </span>
              <div className="text-xs font-extrabold truncate">{act.title}</div>
              <div className={`text-[10.5px] truncate ${idx === 0 ? 'text-black/75' : 'text-slate-400'}`}>
                {act.subtitle}
              </div>
            </div>
            <ArrowRight className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${idx === 0 ? 'text-black' : 'text-cyan-400'}`} />
          </button>
        ))}
      </div>
    </div>
  );
};
