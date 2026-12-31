import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  Globe2,
  Target,
  Trophy,
} from 'lucide-react';
import type { DashboardSummary } from '../../api';
import type { UserProfile } from '../../engine/types';
import { CLASS_10_DATASET } from '../../data/platformDatasets';
import { INDIA_CLASS10_BOARDS } from '../../data/class10StatesData';
import { Class10JourneyFlowchart } from '../class10/Class10JourneyFlowchart';
import { SyncedTasksPanel } from './SyncedTasksPanel';
import { FocusTimerCard } from './FocusTimerCard';
import { ForYouRecommendationsCard } from './ForYouRecommendationsCard';
import type { StudentInterestProfile } from '../../data/interestQuestions';

interface Class10DashboardProps {
  profile: UserProfile;
  summary: DashboardSummary | null;
  onNavigate: (tabId: string, payload?: any) => void;
  onRefreshSummary?: () => void;
  interests?: StudentInterestProfile | null;
  onEditInterests?: () => void;
}

export const Class10Dashboard: React.FC<Class10DashboardProps> = ({
  profile,
  summary,
  onNavigate,
  onRefreshSummary,
  interests = null,
  onEditInterests,
}) => {
  const firstName = profile.fullName.split(' ')[0];
  const [showFullMap, setShowFullMap] = useState<boolean>(!(interests && interests.completed));

  // Automatically match student's registered State / National board
  const myBoard = React.useMemo(() => {
    const raw = (profile.boardOrStream || 'CBSE').toLowerCase();
    return (
      INDIA_CLASS10_BOARDS.find(
        (b) =>
          raw.includes(b.code.toLowerCase()) ||
          raw.includes(b.state.toLowerCase())
      ) || INDIA_CLASS10_BOARDS[0]
    );
  }, [profile.boardOrStream]);

  const myTarget = profile.examTrack || '95%+ Board Topper';

  const kpis = [
    {
      label: 'All-India Boards',
      value: `${INDIA_CLASS10_BOARDS.length}`,
      sub: 'States + National',
      icon: Globe2,
      color: 'bg-emerald-500/15 text-emerald-400',
    },
    {
      label: 'Daily Targets',
      value: summary ? `${summary.tasks_completed}/${summary.tasks_total}` : '0/3',
      sub: 'Saved to account',
      icon: CheckSquare,
      color: 'bg-sky-500/15 text-sky-400',
    },
    {
      label: 'Scholarships Open',
      value: `${CLASS_10_DATASET.scholarships.length}+`,
      sub: 'SOF, NMMS, IOQM',
      icon: Trophy,
      color: 'bg-amber-500/15 text-amber-400',
    },
    {
      label: 'Free Resources',
      value: summary ? `${summary.resources_available}` : '7+',
      sub: 'NCERT & one-shots',
      icon: BookOpen,
      color: 'bg-purple-500/15 text-purple-400',
    },
  ];

  return (
    <div className="max-w-[1380px] mx-auto space-y-6 pb-12 text-slate-100">
      {/* 1. Clean Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 font-bold">
              <BookOpen className="w-3 h-3" />
              Class 10 Board Portal
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400 font-medium">{profile.boardOrStream || 'CBSE'} Board</span>
          </div>
          <h1 className="text-2xl sm:text-[28px] font-black text-white tracking-tight">
            Welcome back, {firstName}
          </h1>
          <p className="text-xs text-slate-400">
            Explore all Indian state boards, exam patterns, NCERT resources &amp; plan what to choose after 10th.
          </p>
        </div>

        <button
          onClick={() => onNavigate('c10-boards')}
          className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-extrabold text-xs inline-flex items-center gap-2 self-start sm:self-auto shadow-sm"
        >
          <Globe2 className="w-4 h-4" />
          <span>Explore All State Boards</span>
        </button>
      </div>

      {/* 1.5 PERSONALIZED REGISTERED STATE BOARD SNAPSHOT */}
      <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-emerald-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-[10.5px]">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 font-black uppercase">
              Your Board: {myBoard.code} • {myBoard.state}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/25 text-amber-400 font-bold">
              <Target className="w-3 h-3" />
              Target: {myTarget}
            </span>
            <span className="inline-flex items-center gap-1 text-cyan-400 font-semibold">
              <Calendar className="w-3 h-3" />
              Exams: {myBoard.examWindow}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-white">{myBoard.boardName}</h2>
          <p className="text-xs text-slate-400">
            <strong className="text-slate-200">Pattern:</strong> {myBoard.pattern} &nbsp;•&nbsp;{' '}
            <strong className="text-slate-200">Grading:</strong> {myBoard.grading}
          </p>
          <p className="text-[11px] text-amber-300">
            <strong>Board Tip:</strong> {myBoard.tip}
          </p>
        </div>

        <a
          href={myBoard.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-emerald-400 hover:text-black border border-white/[0.12] text-xs font-bold text-white flex items-center gap-1.5 shrink-0 self-start lg:self-center transition-colors"
        >
          <span>Official {myBoard.code} Portal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* 2. Personalized Roadmap FIRST (Clean & Zero Clutter!) */}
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
                <div className="text-xl sm:text-2xl font-black text-white font-mono">{k.value}</div>
                <div className="text-[10px] sm:text-[10.5px] text-slate-500 truncate">{k.sub}</div>
              </div>
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${k.color}`}>
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Balanced 2-Column Workspace */}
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
                  <Compass className="w-4 h-4 text-emerald-400" />
                  <span>Full Class 10 &amp; After-10th Stream Flowchart</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {showFullMap ? 'Hide diagram anytime to keep your dashboard clean.' : 'Optional overview map — click to expand.'}
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1 shrink-0">
                {showFullMap ? 'Hide Map' : 'View Map'}
                {showFullMap ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </span>
            </button>
            {showFullMap && (
              <div className="p-3 sm:p-4 border-t border-white/[0.06]">
                <Class10JourneyFlowchart />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { id: 'c10-boards', title: 'State Boards', icon: Globe2, tint: 'text-emerald-400' },
              { id: 'resources', title: 'Subjects & YT', icon: BookOpen, tint: 'text-sky-400' },
              { id: 'c10-next-steps', title: 'What Next?', icon: Compass, tint: 'text-amber-400' },
              { id: 'career', title: 'Scholarships', icon: Trophy, tint: 'text-purple-400' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="p-4 rounded-2xl bg-zinc-950 border border-white/[0.08] hover:border-emerald-400/50 text-left flex items-center justify-between gap-2 group transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${item.tint}`} />
                    <span className="text-xs font-bold text-white truncate">{item.title}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-4 space-y-5 min-w-0">
          <SyncedTasksPanel
            heading="Today's 10th Study Targets"
            accentClass="text-emerald-400"
            onTasksChange={onRefreshSummary}
          />

          <FocusTimerCard accent="emerald" trackLabel="Class 10 Board Focus" />

          <div className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              Top Scholarships &amp; Olympiads
            </h3>
            <div className="space-y-2.5">
              {CLASS_10_DATASET.scholarships.map((s) => (
                <a
                  key={s.title}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-3 rounded-xl bg-black/60 border border-white/[0.06] hover:border-emerald-400/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{s.title}</span>
                    <ExternalLink className="w-3 h-3 text-emerald-400 shrink-0" />
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-0.5">{s.benefit}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
