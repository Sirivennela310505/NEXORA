import React from 'react';
import {
  ArrowRight,
  Clock,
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
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-zinc-950 to-indigo-950/40 border border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            Personalize Your Roadmap (30 sec)
          </div>
          <h3 className="text-sm sm:text-base font-black text-white">
            Tell us your interests &amp; goal — we’ll prioritize what actually matters for you.
          </h3>
          <p className="text-xs text-slate-400">
            4 quick taps so NEXORA highlights the right roadmap fork, resources &amp; daily time plan.
          </p>
        </div>
        <button
          type="button"
          onClick={onEditInterests}
          className="px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs inline-flex items-center gap-2 shrink-0 self-start sm:self-center shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Personalize Now</span>
        </button>
      </div>
    );
  }

  const plan = buildPersonalizedPlan(profile, interests);
  const totalMins = plan.dailySplit.reduce((acc, s) => acc + s.mins, 0) || 1;

  return (
    <div className="p-4 sm:p-6 rounded-3xl bg-zinc-950 border border-cyan-500/25 space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/25 text-cyan-400 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            For You • Tailored To Your Interests
          </div>
          <h2 className="text-base sm:text-lg font-black text-white">{plan.headline}</h2>
          <p className="text-xs text-slate-400">{plan.subline}</p>
        </div>

        <button
          type="button"
          onClick={onEditInterests}
          className="px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-[11px] font-bold text-slate-200 inline-flex items-center gap-1.5 shrink-0 self-start"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
          <span>Edit Interests</span>
        </button>
      </div>

      {/* Selected Chips + Daily Split Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {plan.chips.map((chip) => (
            <span
              key={chip}
              className="px-2.5 py-1 rounded-full bg-black/60 border border-white/[0.1] text-[10.5px] font-semibold text-slate-200"
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="w-full lg:w-72 space-y-1 shrink-0">
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-cyan-400" />
              Daily Split ({totalMins}m)
            </span>
            <span>{plan.dailySplit.map((s) => `${s.mins}m`).join(' / ')}</span>
          </div>
          <div className="h-2 w-full rounded-full overflow-hidden flex bg-black/60">
            {plan.dailySplit.map((s) => (
              <div
                key={s.label}
                className={s.color}
                style={{ width: `${Math.round((s.mins / totalMins) * 100)}%` }}
                title={`${s.label}: ${s.mins} mins`}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[9.5px] text-slate-400">
            {plan.dailySplit.map((s) => (
              <span key={s.label} className="inline-flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${s.color}`} />
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Top 3 Personalized Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {plan.actions.map((act) => (
          <button
            key={act.title}
            type="button"
            onClick={() => onNavigate(act.tabId)}
            className="p-3.5 rounded-2xl bg-black/60 hover:bg-black/90 border border-white/[0.08] hover:border-cyan-400/50 text-left transition-all flex flex-col justify-between gap-2 group"
          >
            <div className="space-y-1">
              <span className="inline-block px-2 py-0.5 rounded-md bg-cyan-500/15 text-[9.5px] font-bold uppercase text-cyan-300">
                {act.badge}
              </span>
              <div className="text-xs sm:text-[13px] font-bold text-white group-hover:text-cyan-300">
                {act.title}
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">{act.subtitle}</p>
            </div>
            <div className="text-[11px] font-bold text-cyan-400 inline-flex items-center gap-1">
              <span>Open</span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
