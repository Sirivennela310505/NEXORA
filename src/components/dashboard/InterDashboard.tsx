import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  GitBranch,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { DashboardSummary } from '../../api';
import type { UserProfile } from '../../engine/types';
import { Class12JourneyFlowchart } from '../inter/Class12JourneyFlowchart';
import { SyncedTasksPanel } from './SyncedTasksPanel';
import { FocusTimerCard } from './FocusTimerCard';
import { ForYouRecommendationsCard } from './ForYouRecommendationsCard';
import type { StudentInterestProfile } from '../../data/interestQuestions';
import type { InterTrackMode } from '../../data/class12Data';

interface InterDashboardProps {
  profile: UserProfile;
  summary: DashboardSummary | null;
  onNavigate: (tabId: string, payload?: any) => void;
  onRefreshSummary?: () => void;
  interests?: StudentInterestProfile | null;
  onEditInterests?: () => void;
}

export const InterDashboard: React.FC<InterDashboardProps> = ({
  profile,
  summary,
  onNavigate,
  onRefreshSummary,
  interests = null,
  onEditInterests,
}) => {
  const registeredMode: InterTrackMode = (() => {
    const t = `${profile.examTrack || ''} ${profile.boardOrStream || ''}`.toLowerCase();
    return t.includes('neet') || t.includes('bipc') ? 'neet' : 'jee';
  })();

  const [mode, setMode] = useState<InterTrackMode>(registeredMode);
  const [showFullMap, setShowFullMap] = useState<boolean>(!(interests && interests.completed));
  const firstName = profile.fullName.split(' ')[0];

  const kpis = [
    {
      label: 'Syllabus Completed',
      value: summary ? `${summary.completed_items}/${summary.total_items}` : '0/12',
      sub: 'Topics finished',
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
      label: 'Mock Quiz Avg',
      value: summary?.average_score != null ? `${summary.average_score}%` : '—',
      sub: summary?.assessments_taken ? `${summary.assessments_taken} completed` : 'Take first quiz',
      icon: TrendingUp,
      color: 'bg-amber-500/15 text-amber-400',
    },
    {
      label: 'Verified Resources',
      value: summary ? `${summary.resources_available}` : '10+',
      sub: mode === 'jee' ? 'JEE PYQs & books' : 'NEET NCERT & PYQs',
      icon: BookOpen,
      color: 'bg-purple-500/15 text-purple-400',
    },
  ];

  const examDates =
    mode === 'jee'
      ? [
          { title: 'JEE Main Session 1', when: 'January', note: 'First attempt • Highest ROI' },
          { title: 'Class 12 Board Exams', when: 'Feb – March', note: '75%+ aggregate criteria' },
          { title: 'JEE Main Session 2', when: 'April', note: 'Best of two ranks counts' },
          { title: 'JEE Advanced (IIT)', when: 'May', note: 'Top 2.5 Lakh qualifiers' },
          { title: 'JoSAA Counseling', when: 'June – July', note: 'IIT / NIT seat allotment' },
        ]
      : [
          { title: 'Class 12 Board Exams', when: 'Feb – March', note: '50% PCB aggregate needed' },
          { title: 'NEET Registration', when: 'Feb – March', note: 'exams.nta.ac.in/NEET' },
          { title: 'NEET UG Exam', when: 'May (Sunday)', note: '720 Marks • OMR Offline' },
          { title: 'Result & Cutoffs', when: 'June', note: 'AIQ & State Rank list' },
          { title: 'MCC / State Counseling', when: 'July – Sept', note: 'AIIMS / GMC MBBS Lock' },
        ];

  return (
    <div className="max-w-[1380px] mx-auto space-y-6 pb-12 text-slate-100">
      {/* 1. Clean SaaS Greeting Header (never clipped!) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/25 text-cyan-400 font-bold">
              <Award className="w-3 h-3" />
              {mode === 'jee' ? 'MPC • JEE Track' : 'BiPC • NEET Track'}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400 font-medium">{profile.yearOrGrade || 'Class 12'}</span>
          </div>
          <h1 className="text-2xl sm:text-[28px] font-black text-white tracking-tight">
            Welcome back, {firstName}
          </h1>
          <p className="text-xs text-slate-400">
            Track your {mode === 'jee' ? 'IIT / NIT preparation' : 'AIIMS / MBBS preparation'}, daily tasks &amp; exam milestones in one place.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-zinc-950 border border-white/[0.1] self-start shrink-0 shadow-sm">
          <button
            onClick={() => setMode('jee')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              mode === 'jee' ? 'bg-cyan-400 text-black shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            MPC • JEE
          </button>
          <button
            onClick={() => setMode('neet')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              mode === 'neet' ? 'bg-emerald-400 text-black shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            BiPC • NEET
          </button>
        </div>
      </div>

      {/* 2. 4 Crisp SaaS KPI Cards */}
      {/* 2. Personalized Career Roadmap FIRST (Clean & Zero Clutter!) */}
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

      {/* 3. Balanced 2-Column Real Application Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT 8 COLS: Collapsible Full Flowchart + Quick Launch Strip */}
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
                  <span>Full {mode === 'jee' ? 'IIT / NIT' : 'AIIMS / MBBS'} Journey Flowchart</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {showFullMap ? 'Hide diagram anytime to keep your dashboard clean.' : 'Optional overview map — click to expand.'}
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-[11px] font-bold text-cyan-300 inline-flex items-center gap-1 shrink-0">
                {showFullMap ? 'Hide Map' : 'View Map'}
                {showFullMap ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </span>
            </button>
            {showFullMap && (
              <div className="p-3 sm:p-4 border-t border-white/[0.06]">
                <Class12JourneyFlowchart mode={mode} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { id: 'inter-syllabus', title: 'Syllabus Maps', icon: GitBranch, tint: 'text-sky-400' },
              { id: 'inter-resources', title: 'Books & PYQs', icon: BookOpen, tint: 'text-emerald-400' },
              { id: 'inter-practice', title: 'Practice & Mocks', icon: Target, tint: 'text-amber-400' },
              { id: 'inter-colleges', title: mode === 'jee' ? 'IIT Cutoffs' : 'AIIMS Cutoffs', icon: Building2, tint: 'text-purple-400' },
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

        {/* RIGHT 4 COLS: Tasks + Focus Timer + Annual Timeline */}
        <div className="xl:col-span-4 space-y-5 min-w-0">
          <SyncedTasksPanel
            heading={`Today's ${mode === 'jee' ? 'JEE' : 'NEET'} Targets`}
            accentClass={mode === 'jee' ? 'text-cyan-400' : 'text-emerald-400'}
            onTasksChange={onRefreshSummary}
          />

          <FocusTimerCard
            accent={mode === 'jee' ? 'cyan' : 'emerald'}
            trackLabel={`${mode === 'jee' ? 'JEE' : 'NEET'} Deep Focus`}
          />

          <div className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              Key Exam Timeline
            </h3>
            <div className="space-y-2.5">
              {examDates.map((d) => (
                <div key={d.title} className="flex items-start justify-between gap-3 text-xs pb-2.5 border-b border-white/[0.06] last:border-0 last:pb-0">
                  <div>
                    <div className="font-bold text-white">{d.title}</div>
                    <div className="text-[11px] text-slate-400">{d.note}</div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md shrink-0">
                    {d.when}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
