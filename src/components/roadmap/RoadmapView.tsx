import React, { useState } from 'react';
import { GitBranch, Network } from 'lucide-react';
import type { Milestone, UserProfile } from '../../engine/types';
import { NeetCodeStyleRoadmapDAG } from './NeetCodeStyleRoadmapDAG';
import { NotebookLMMindMapRoadmap } from './NotebookLMMindMapRoadmap';

interface RoadmapViewProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onLaunchAssessment: (skillId: string) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  profile,
  onUpdateProfile,
  onLaunchAssessment,
}) => {
  const [viewMode, setViewMode] = useState<'mindmap' | 'flowchart'>('mindmap');

  const handleSelectMilestone = (_m: Milestone) => {
    setViewMode('flowchart');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 pb-16 text-slate-100">
      {/* Clean Mode Switcher Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 rounded-3xl bg-zinc-950 border border-white/[0.08]">
        <div>
          <h1 className="text-xl font-black text-white">Entire Journey Mind Map</h1>
          <p className="text-xs text-slate-400">
            Explore your full learning roadmap visually as an interactive Mind Map or Flowchart DAG.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-black border border-white/[0.1] self-start">
          <button
            onClick={() => setViewMode('mindmap')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              viewMode === 'mindmap' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Mind Map</span>
          </button>
          <button
            onClick={() => setViewMode('flowchart')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              viewMode === 'flowchart' ? 'bg-white text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Flowchart DAG</span>
          </button>
        </div>
      </div>

      {viewMode === 'mindmap' ? (
        <NotebookLMMindMapRoadmap
          profile={profile}
          onSelectMilestone={handleSelectMilestone}
        />
      ) : (
        <NeetCodeStyleRoadmapDAG
          profile={profile}
          onUpdateProfile={onUpdateProfile}
          onLaunchAssessment={onLaunchAssessment}
        />
      )}
    </div>
  );
};
