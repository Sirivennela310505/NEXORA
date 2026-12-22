import React, { useEffect, useState } from 'react';
import { Award, Briefcase, Building2, Calendar, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { getOpportunities, type BackendOpportunity } from '../../api';
import type { UserProfile } from '../../engine/types';
import { CareerView } from './CareerView';

interface ClassOpportunitiesViewProps {
  profile: UserProfile;
}

export const ClassOpportunitiesView: React.FC<ClassOpportunitiesViewProps> = ({ profile }) => {
  const sc = profile.studentClass || 'btech';
  const [items, setItems] = useState<BackendOpportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    setLoading(true);
    getOpportunities({ domain: sc === 'btech' ? profile.btechDomain : undefined })
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [sc, profile.btechDomain]);

  if (sc === 'btech' && showResume) {
    return (
      <div className="space-y-4">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => setShowResume(false)}
            className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-xs font-bold text-cyan-300"
          >
            ← Back to Domain Opportunities
          </button>
        </div>
        <CareerView profile={profile} />
      </div>
    );
  }

  const headerTitle =
    sc === '10th'
      ? 'Class 10 Scholarships & Olympiads'
      : sc === 'inter'
      ? 'Entrance Exams & Scholarships (JEE / NEET)'
      : 'Domain Internships, Jobs & Hackathons';

  const headerSub =
    sc === '10th'
      ? 'Verified national Olympiads and government scholarships open to Class 10 students.'
      : sc === 'inter'
      ? 'Official entrance portals, exam windows, and merit fellowships for Intermediate students.'
      : `Filtered opportunities matched to your ${profile.branchOrStream || 'B.Tech'} domain.`;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16 text-slate-100">
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            {sc === 'btech' ? 'Placement & Jobs Hub' : 'Verified Academic Opportunities'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">{headerTitle}</h1>
          <p className="text-xs sm:text-sm text-slate-400">{headerSub}</p>
        </div>

        {sc === 'btech' && (
          <button
            onClick={() => setShowResume(true)}
            className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center gap-2 shrink-0 self-start"
          >
            <Briefcase className="w-4 h-4" />
            <span>Open ATS Resume Builder</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="text-xs text-slate-400 p-8 text-center">Loading opportunities...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((opp) => (
            <div
              key={opp.id}
              className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] hover:border-cyan-400/40 transition-all flex flex-col justify-between gap-4 shadow-xl"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-[10px] font-bold uppercase text-cyan-300">
                    {opp.category || 'Opportunity'}
                  </span>
                  {opp.compensation && (
                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      {opp.compensation}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white">{opp.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  {opp.organization && (
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      {opp.organization}
                    </span>
                  )}
                  {opp.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {opp.location}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{opp.description}</p>
                {opp.eligibility && (
                  <p className="text-[11px] text-slate-400">
                    <strong className="text-slate-200">Eligibility:</strong> {opp.eligibility}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  {opp.deadline || 'Open'}
                </span>
                {opp.url && (
                  <a
                    href={opp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-white hover:bg-slate-200 text-black font-bold text-xs flex items-center gap-1.5"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
