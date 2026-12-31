import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Code2,
  ExternalLink,
  FileSpreadsheet,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  DOMAIN_TOPIC_HUBS,
  normalizeBTechDomain,
} from '../../data/btechDomainData';
import { BTECH_DOMAIN_DATASETS } from '../../data/platformDatasets';
import { fetchCatalogResources, type BackendResource } from '../../api';
import type { UserProfile } from '../../engine/types';
import { ConnectedTopicFlowchart } from './ConnectedTopicFlowchart';

interface BTechResourcesHubProps {
  profile: UserProfile;
}

export const BTechResourcesHub: React.FC<BTechResourcesHubProps> = ({ profile }) => {
  const domainKey = normalizeBTechDomain(profile.btechDomain);
  const domainMeta = BTECH_DOMAIN_DATASETS[domainKey];
  const domainHubs = DOMAIN_TOPIC_HUBS[domainKey];

  const [activeKey, setActiveKey] = useState<string>(domainHubs[0].key);
  const [showDomainExtra, setShowDomainExtra] = useState(false);
  const [essentialOnly, setEssentialOnly] = useState(true);
  const [dbResources, setDbResources] = useState<BackendResource[]>([]);

  useEffect(() => {
    setActiveKey(DOMAIN_TOPIC_HUBS[domainKey][0].key);
    setShowDomainExtra(false);
    fetchCatalogResources({ student_class: 'btech', domain: domainKey })
      .then(setDbResources)
      .catch(() => setDbResources([]));
  }, [domainKey]);

  const topic = domainHubs.find((t) => t.key === activeKey) || domainHubs[0];
  const visibleYoutube = essentialOnly ? topic.youtubeClasses.slice(0, 2) : topic.youtubeClasses;
  const visibleDocs = essentialOnly ? topic.sheetsAndDocs.slice(0, 2) : topic.sheetsAndDocs;
  const visiblePractice = essentialOnly ? topic.practicePortals.slice(0, 3) : topic.practicePortals;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Clean Header & Topic Selector */}
      <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase">
              <Sparkles className="w-3 h-3" />
              100% Free • {domainMeta.shortLabel}
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-white">
              {domainMeta.shortLabel} Resources &amp; Topic Flowcharts
            </h1>
            <p className="text-xs text-slate-400">
              {essentialOnly
                ? `Showing only the top 2–3 best picks for ${domainMeta.fullName} so you never feel overwhelmed.`
                : `Showing all curated links for ${domainMeta.fullName}.`}
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-black border border-white/[0.1] self-start shrink-0">
            <button
              type="button"
              onClick={() => setEssentialOnly(true)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                essentialOnly ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white'
              }`}
            >
              Best Only
            </button>
            <button
              type="button"
              onClick={() => setEssentialOnly(false)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                !essentialOnly ? 'bg-white text-black' : 'text-slate-400 hover:text-white'
              }`}
            >
              Show All
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {domainHubs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setShowDomainExtra(false); setActiveKey(t.key); }}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                !showDomainExtra && activeKey === t.key
                  ? 'bg-cyan-400 text-black border-cyan-400'
                  : 'bg-black text-slate-300 border-white/[0.1] hover:border-white/30'
              }`}
            >
              {t.label}
            </button>
          ))}
          {dbResources.length > 0 && (
            <button
              onClick={() => setShowDomainExtra(true)}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                showDomainExtra
                  ? 'bg-white text-black border-white'
                  : 'bg-black text-slate-300 border-white/[0.1] hover:border-white/30'
              }`}
            >
              More {domainMeta.shortLabel} Links ({dbResources.length})
            </button>
          )}
        </div>
      </div>

      {showDomainExtra ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dbResources.map((r) => (
            <div key={r.id} className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-[10px] font-bold text-cyan-300 uppercase">
                  {r.subject || r.domain} • {r.resource_type}
                </span>
                <h3 className="text-sm font-bold text-white">{r.title}</h3>
                <p className="text-xs text-slate-400">{r.summary}</p>
              </div>
              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-[11px] text-slate-400">{r.provider}</span>
                <a href={r.url} target="_blank" rel="noreferrer" className="px-3.5 py-1.5 rounded-xl bg-cyan-400 text-black text-xs font-bold flex items-center gap-1">
                  Open <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          {/* 1. TOPICS CONNECTED FLOWCHART */}
          <section className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-black text-white">{topic.label} — Complete Connected Flowchart</h2>
                <p className="text-xs text-slate-400">{topic.tagline}</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">Start</span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300">Core</span>
                <span className="px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300">Advanced</span>
              </div>
            </div>

            <ConnectedTopicFlowchart title={topic.label} steps={topic.flowchartSteps} />
          </section>

          {/* 2. PRACTICE BUTTONS (LeetCode, GFG, CodeChef, etc.) */}
          <section className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-950/35 via-zinc-950 to-cyan-950/35 border border-emerald-500/25 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              Practice These Questions On:
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {visiblePractice.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-300 text-black font-extrabold text-xs inline-flex items-center gap-2 transition-colors shadow-md"
                >
                  <span>Practice on {p.name}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/15 font-bold uppercase">{p.badge}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </section>

          {/* 3. YOUTUBE CLASSES + SHEETS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Play className="w-4 h-4 text-rose-400 fill-current" />
                Best Free YouTube Classes
              </h3>
              <div className="space-y-2.5">
                {visibleYoutube.map((yt) => (
                  <a
                    key={yt.title}
                    href={yt.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-2xl bg-black/70 border border-white/[0.08] hover:border-rose-400/50 transition-all flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-white">{yt.title}</div>
                      <div className="text-[11px] text-rose-300 font-medium">{yt.channel}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{yt.note}</div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-rose-400 shrink-0" />
                  </a>
                ))}
              </div>
            </section>

            <section className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-amber-400" />
                Curated Sheets & Official Docs
              </h3>
              <div className="space-y-2.5">
                {visibleDocs.map((sh) => (
                  <a
                    key={sh.title}
                    href={sh.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-2xl bg-black/70 border border-white/[0.08] hover:border-amber-400/50 transition-all flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-white">{sh.title}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <BookOpen className="w-3 h-3 text-amber-400" />
                        {sh.provider}
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-amber-400 shrink-0" />
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};
