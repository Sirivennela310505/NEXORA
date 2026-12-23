import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Globe,
  MapPin,
  Rocket,
  TrendingUp,
} from 'lucide-react';
import { getOpportunities, type BackendOpportunity } from '../../api';
import type { UserProfile } from '../../engine/types';
import { BTECH_DOMAIN_DATASETS, type BTechDomainKey } from '../../data/platformDatasets';
import {
  DOMAIN_INTERNSHIP_CONFIG,
  normalizeBTechDomain,
} from '../../data/btechDomainData';

interface InternshipsJobsViewProps {
  profile: UserProfile;
  onNavigate: (tabId: string) => void;
}

export const InternshipsJobsView: React.FC<InternshipsJobsViewProps> = ({
  profile,
  onNavigate,
}) => {
  const domainKey: BTechDomainKey = normalizeBTechDomain(profile.btechDomain);
  const domain = BTECH_DOMAIN_DATASETS[domainKey];
  const internConfig = DOMAIN_INTERNSHIP_CONFIG[domainKey];

  const [opportunities, setOpportunities] = useState<BackendOpportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getOpportunities({ domain: domainKey })
      .then(setOpportunities)
      .catch(() => setOpportunities([]))
      .finally(() => setLoading(false));
  }, [domainKey]);

  const displayedOpportunities =
    opportunities.length > 0
      ? opportunities
      : internConfig.featuredOpportunities.map((f) => ({
          id: f.id as any,
          title: f.title,
          organization: f.organization,
          category: f.category,
          location: f.location,
          compensation: f.compensation,
          deadline: f.deadline,
          description: f.description,
          url: f.url,
        }));

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Header */}
      <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[10px] font-bold uppercase">
            <Briefcase className="w-3 h-3" />
            {domain.shortLabel} Internship Portals &amp; Guide
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-white">
            {domain.shortLabel} Internships &amp; How to Apply
          </h1>
          <p className="text-xs text-slate-400">
            Verified internship portals, 5-step application guide, and featured roles tailored strictly for <strong>{domain.fullName}</strong>.
          </p>
        </div>

        <button
          onClick={() => onNavigate('resume')}
          className="px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs shrink-0"
        >
          Check ATS Resume →
        </button>
      </div>

      {/* 1. WHERE REAL INTERNSHIPS ARE AVAILABLE (DOMAIN-SPECIFIC LIVE WEBSITES) */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2 px-1">
          <Globe className="w-4 h-4 text-cyan-400" />
          Best Websites for {domain.shortLabel} Internships &amp; Roles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {internConfig.portals.map((portal) => (
            <a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-2xl bg-zinc-950 border border-white/[0.08] hover:border-cyan-400/50 transition-all flex flex-col justify-between gap-3 group"
            >
              <div className="space-y-1.5">
                <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-[9px] font-bold text-cyan-300 uppercase">
                  {portal.badge}
                </span>
                <div className="text-sm font-bold text-white group-hover:text-cyan-300">{portal.name}</div>
                <p className="text-[11px] text-slate-400 leading-snug">{portal.desc}</p>
              </div>
              <div className="text-[11px] font-bold text-cyan-400 flex items-center gap-1">
                <span>Search Roles</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 2. HOW TO APPLY (DOMAIN-SPECIFIC 5-STEP GUIDE) */}
      <section className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Rocket className="w-4 h-4 text-emerald-400" />
          How to Get Shortlisted for {domain.shortLabel} Roles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {internConfig.applySteps.map((s) => (
            <div key={s.step} className="p-4 rounded-2xl bg-black/60 border border-white/[0.07] space-y-1.5">
              <span className="text-xs font-black text-emerald-400 font-mono">STEP {s.step}</span>
              <div className="text-xs font-bold text-white">{s.title}</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CURATED DOMAIN OPPORTUNITIES */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-white px-1">
          Top Featured {domain.shortLabel} Internships &amp; Programs ({displayedOpportunities.length})
        </h2>
        {loading ? (
          <div className="text-xs text-slate-400 p-6">Loading opportunities...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedOpportunities.map((opp) => (
              <div
                key={opp.id}
                className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] hover:border-cyan-400/40 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-[10px] font-bold uppercase text-cyan-300 border border-cyan-500/20">
                      {opp.category || 'Internship'}
                    </span>
                    {opp.compensation && (
                      <span className="text-[11px] font-bold text-emerald-400">{opp.compensation}</span>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white">{opp.title}</h3>
                  <div className="flex flex-wrap gap-3 text-[11px] text-slate-400">
                    {opp.organization && (
                      <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" />{opp.organization}</span>
                    )}
                    {opp.location && (
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{opp.location}</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300">{opp.description}</p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    {opp.deadline || 'Rolling'}
                  </span>
                  {opp.url && (
                    <a
                      href={opp.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-200 text-black font-bold text-xs flex items-center gap-1.5"
                    >
                      <span>Apply Official</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Target Roles & Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
          <h3 className="text-sm font-bold text-white">Target Roles & Fresher Salaries</h3>
          <div className="space-y-2">
            {domain.targetRoles.map((r) => (
              <div key={r.role} className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-white">{r.role}</div>
                  <div className="text-[11px] text-slate-400">{r.focus}</div>
                </div>
                <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1 shrink-0">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {r.salary}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
          <h3 className="text-sm font-bold text-white">Interview Readiness Checklist</h3>
          <ul className="space-y-2.5">
            {domain.interviewChecklist.map((item) => (
              <li key={item} className="text-xs text-slate-300 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
