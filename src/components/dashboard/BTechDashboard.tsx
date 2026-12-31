import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  FileText,
  GitBranch,
  Layers,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import type { DashboardSummary } from '../../api';
import type { UserProfile } from '../../engine/types';
import { mapBTechDomainLabel } from '../../data/platformDatasets';
import { BTechJourneyFlowchart } from '../btech/BTechJourneyFlowchart';
import { SyncedTasksPanel } from './SyncedTasksPanel';
import { FocusTimerCard } from './FocusTimerCard';
import { ForYouRecommendationsCard } from './ForYouRecommendationsCard';
import { buildPersonalizedPlan, type StudentInterestProfile } from '../../data/interestQuestions';

interface BTechDashboardProps {
  profile: UserProfile;
  summary: DashboardSummary | null;
  onNavigate: (tabId: string, payload?: any) => void;
  onRefreshSummary?: () => void;
  interests?: StudentInterestProfile | null;
  onEditInterests?: () => void;
}

export const BTechDashboard: React.FC<BTechDashboardProps> = ({
  profile,
  summary,
  onNavigate,
  onRefreshSummary,
  interests = null,
  onEditInterests,
}) => {
  const [showFullMap, setShowFullMap] = useState<boolean>(!(interests && interests.completed));
  const recommendedNode =
    interests && interests.completed
      ? buildPersonalizedPlan(profile, interests).recommendedJourneyNode
      : undefined;
  const domainLabel = mapBTechDomainLabel(profile.btechDomain);
  const firstName = profile.fullName.split(' ')[0];

  const kpis = [
    {
      label: 'Roadmap Progress',
      value: summary ? `${summary.completed_items}/${summary.total_items}` : '0/11',
      sub: 'Modules completed',
      icon: GitBranch,
      color: 'bg-sky-500/15 text-sky-400',
    },
    {
      label: 'Daily Targets',
      value: summary ? `${summary.tasks_completed}/${summary.tasks_total}` : '0/3',
      sub: 'Saved to account',
      icon: CheckSquare,
      color: 'bg-emerald-500/15 text-emerald-400',
    },
    {
      label: 'Open Opportunities',
      value: summary ? `${summary.opportunities_available}` : '10+',
      sub: 'Internships & roles',
      icon: Briefcase,
      color: 'bg-purple-500/15 text-purple-400',
    },
    {
      label: 'Skill Quiz Avg',
      value: summary?.average_score != null ? `${summary.average_score}%` : '—',
      sub: summary?.assessments_taken ? `${summary.assessments_taken} completed` : 'Take first quiz',
      icon: TrendingUp,
      color: 'bg-amber-500/15 text-amber-400',
    },
  ];

  return (
    <div className="max-w-[1380px] mx-auto space-y-6 pb-12 text-slate-100">
      {/* 1. Clean SaaS Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/25 text-cyan-400 font-bold">
              {domainLabel}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400 font-medium">{profile.yearOrGrade || 'B.Tech'}</span>
          </div>
          <h1 className="text-2xl sm:text-[28px] font-black text-white tracking-tight">
            Welcome back, {firstName}
          </h1>
          <p className="text-xs text-slate-400">
            Your complete B.Tech roadmap, domain resources, internships, hackathons &amp; ATS resume hub.
          </p>
        </div>

        <button
          onClick={() => onNavigate('resume')}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-200 text-black font-extrabold text-xs inline-flex items-center gap-2 self-start sm:self-auto shadow-sm transition-colors"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>ATS Resume Check</span>
        </button>
      </div>

      {/* 2. Personalized "For You" Career Roadmap (HERO — Clean & First!) */}
      <ForYouRecommendationsCard
        profile={profile}
        interests={interests}
        onEditInterests={() => onEditInterests?.()}
        onNavigate={(tabId) => onNavigate(tabId)}
      />

      {/* 2.5 Compact KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="p-3.5 sm:p-5 rounded-2xl bg-zinc-950 border border-white/[0.08] flex items-start justify-between gap-2 sm:gap-3 min-w-0">
              <div className="space-y-1 min-w-0">
                <div className="text-[10.5px] sm:text-[11px] font-semibold text-slate-400 leading-snug">{k.label}</div>
                <div className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight">{k.value}</div>
                <div className="text-[10px] sm:text-[10.5px] text-slate-500 truncate">{k.sub}</div>
              </div>
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${k.color}`}>
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Balanced 2-Column Workspace (Full Flowchart expandable to stay clutter-free!) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="rounded-3xl bg-zinc-950 border border-white/[0.08] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowFullMap((v) => !v)}
              className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] transition-colors"
            >
              <div>
                <div className="text-sm font-extrabold text-white flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-cyan-400" />
                  <span>Full 4-Year B.Tech Flowchart (Optional Reference)</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {showFullMap ? 'Click to hide the big diagram and keep your workspace clean.' : 'Expand anytime to inspect Year 1–4, GATE, MS Abroad & Placements.'}
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-[11px] font-bold text-cyan-300 inline-flex items-center gap-1 shrink-0">
                {showFullMap ? 'Hide Map' : 'View Map'}
                {showFullMap ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </span>
            </button>
            {showFullMap && (
              <div className="p-3 sm:p-4 border-t border-white/[0.06]">
                <BTechJourneyFlowchart
                  yearOrGrade={profile.yearOrGrade}
                  domain={profile.btechDomain}
                  preferredNode={recommendedNode}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { id: 'learning', title: 'Learning', icon: Layers, tint: 'text-sky-400' },
              { id: 'resources', title: 'Resources', icon: BookOpen, tint: 'text-emerald-400' },
              { id: 'internships', title: 'Internships', icon: Briefcase, tint: 'text-purple-400' },
              { id: 'hackathons', title: 'Hackathons', icon: Trophy, tint: 'text-amber-400' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="p-4 rounded-2xl bg-zinc-950 border border-white/[0.08] hover:border-cyan-400/50 text-left flex items-center justify-between gap-2 group transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${item.tint}`} />
                    <span className="text-xs font-bold text-white truncate">{item.title}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-4 space-y-5 min-w-0">
          <SyncedTasksPanel
            heading="Today's Study Targets"
            accentClass="text-cyan-400"
            onTasksChange={onRefreshSummary}
          />
          <FocusTimerCard accent="cyan" trackLabel={`${domainLabel} Focus`} />
        </div>
      </div>
    </div>
  );
};
