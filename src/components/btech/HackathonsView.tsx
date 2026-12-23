import React, { useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  Code2,
  ExternalLink,
  Search,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import { BTECH_DOMAIN_DATASETS } from '../../data/platformDatasets';
import {
  ALL_DOMAIN_HACKATHONS,
  getTrackerPlatformsForDomain,
  normalizeBTechDomain,
} from '../../data/btechDomainData';

interface HackathonsViewProps {
  profile?: UserProfile;
}

export const HackathonsView: React.FC<HackathonsViewProps> = ({ profile }) => {
  const domainKey = normalizeBTechDomain(profile?.btechDomain);
  const domainMeta = BTECH_DOMAIN_DATASETS[domainKey];
  const trackerPlatforms = useMemo(() => getTrackerPlatformsForDomain(domainKey), [domainKey]);

  const [scope, setScope] = useState<'my_domain' | 'all'>('my_domain');
  const [search, setSearch] = useState('');
  const [modeFilter, setModeFilter] = useState('All');

  const filtered = useMemo(() => {
    return ALL_DOMAIN_HACKATHONS.filter((h) => {
      const okDomain = scope === 'all' || h.domains.includes(domainKey);
      const okMode = modeFilter === 'All' || h.mode === modeFilter;
      const q = search.trim().toLowerCase();
      const okQ = !q || h.title.toLowerCase().includes(q) || h.organizer.toLowerCase().includes(q);
      return okDomain && okMode && okQ;
    });
  }, [scope, domainKey, search, modeFilter]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Header */}
      <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[10px] font-bold uppercase">
              <Trophy className="w-3 h-3" />
              Annual Flagship Calendar • {domainMeta.shortLabel}
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-white">
              Every Year — Top {scope === 'my_domain' ? domainMeta.shortLabel : 'Engineering'} Competitions
            </h1>
            <p className="text-xs text-slate-400">
              Showing competitions relevant to <strong>{domainMeta.fullName}</strong> by default. Bookmark their annual month windows and check the tracker portals below.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-black border border-white/[0.1] self-start shrink-0">
            <button
              onClick={() => setScope('my_domain')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                scope === 'my_domain' ? 'bg-amber-400 text-black' : 'text-slate-400 hover:text-white'
              }`}
            >
              My Domain ({domainMeta.shortLabel})
            </button>
            <button
              onClick={() => setScope('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                scope === 'all' ? 'bg-white text-black' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Branches
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search competition..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black border border-white/[0.1] text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>
          <div className="flex gap-1 bg-black p-1 rounded-xl border border-white/[0.08] overflow-x-auto no-scrollbar">
            {['All', 'National', 'Global', 'Hybrid', 'Online'].map((m) => (
              <button
                key={m}
                onClick={() => setModeFilter(m)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap ${
                  modeFilter === m ? 'bg-white text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Why Competitions Matter */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { icon: Code2, title: 'Real Portfolio Proof', desc: 'Ship working prototypes, CTF write-ups, CAD models or circuits fast.', color: 'text-cyan-400' },
          { icon: Briefcase, title: 'Direct PPIs & Hiring', desc: 'Top OEMs, cyber teams & product firms fast-track finalists.', color: 'text-emerald-400' },
          { icon: Users, title: 'Network & Teamwork', desc: 'Build alongside strong peers, mentors & judges.', color: 'text-purple-400' },
          { icon: Sparkles, title: 'Standout Resume', desc: 'National finalist badges beat ordinary course certificates.', color: 'text-amber-400' },
        ].map((w) => {
          const Icon = w.icon;
          return (
            <div key={w.title} className="p-4 rounded-2xl bg-zinc-950 border border-white/[0.08] space-y-1.5">
              <Icon className={`w-5 h-5 ${w.color}`} />
              <div className="text-xs sm:text-sm font-bold text-white">{w.title}</div>
              <p className="text-[11px] text-slate-400">{w.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Domain-Specific Tracker Portals */}
      <section className="space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
          Check Live Dates for {domainMeta.shortLabel} Competitions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {trackerPlatforms.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-zinc-950 border border-white/[0.08] hover:border-amber-400/50 transition-all space-y-1 group"
            >
              <div className="text-sm font-bold text-white flex items-center justify-between group-hover:text-amber-300">
                <span>{p.name}</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">{p.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Filtered Annual List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((h) => (
          <div key={h.id} className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] hover:border-amber-400/40 transition-all flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-[10px] font-bold text-amber-300 uppercase border border-amber-500/25">
                  {h.mustWatch ? '★ Don’t Miss • ' : ''}{h.mode}
                </span>
                <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  {h.prize}
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{h.title}</h3>
                <p className="text-xs text-slate-400">{h.organizer}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-[11px] text-cyan-300 font-semibold">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{h.usualWindow}</span>
                <span className="flex items-center gap-1 text-slate-300 font-normal"><Users className="w-3.5 h-3.5 text-slate-500" />{h.teamSize}</span>
              </div>
              <p className="text-xs text-slate-300 bg-black/60 p-3 rounded-xl border border-white/[0.06]">
                {h.whyImportant}
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 truncate">{h.eligibility}</span>
              <a
                href={h.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-white hover:bg-amber-300 text-black font-bold text-xs flex items-center gap-1.5 shrink-0"
              >
                <span>Official Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
