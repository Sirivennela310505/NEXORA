import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Languages, Play, Sparkles } from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import {
  resolveBoardResourcePack,
  STATE_BOARD_RESOURCE_PACKS,
} from '../../data/class10StateResources';

interface Class10ResourcesViewProps {
  profile: UserProfile;
}

const LANG_OPTIONS = ['All', 'Telugu', 'Hindi', 'English', 'Regional'] as const;

export const Class10ResourcesView: React.FC<Class10ResourcesViewProps> = ({ profile }) => {
  const defaultPack = useMemo(() => resolveBoardResourcePack(profile.boardOrStream), [profile.boardOrStream]);
  const [selectedKey, setSelectedKey] = useState<string>(defaultPack.matchKey);
  const [lang, setLang] = useState<(typeof LANG_OPTIONS)[number]>('All');

  const pack = useMemo(() => {
    if (selectedKey === defaultPack.matchKey) return defaultPack;
    return STATE_BOARD_RESOURCE_PACKS.find((p) => p.matchKey === selectedKey) || defaultPack;
  }, [selectedKey, defaultPack]);

  const filteredSubjects = useMemo(() => {
    if (lang === 'All') return pack.subjects;
    return pack.subjects.filter((s) => s.languages.includes(lang));
  }, [pack, lang]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold uppercase">
              <Sparkles className="w-3 h-3" />
              State-Specific Textbooks &amp; Regional YouTube
            </span>
            <h1 className="text-2xl font-black text-white">{pack.boardLabel} — Subjects &amp; Resources</h1>
            <p className="text-xs text-slate-400 max-w-2xl">{pack.generalNotice}</p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={pack.textbookPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-extrabold text-xs inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Official Textbooks PDF</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {pack.dikshaUrl && (
              <a
                href={pack.dikshaUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.12] text-white font-bold text-xs inline-flex items-center gap-1.5"
              >
                <span>DIKSHA Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              </a>
            )}
          </div>
        </div>

        {/* Switch Board Preview + Language Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold shrink-0">Board:</span>
            <select
              value={selectedKey}
              onChange={(e) => setSelectedKey(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-black border border-white/[0.12] text-xs font-semibold text-white outline-none focus:border-emerald-400"
            >
              {!STATE_BOARD_RESOURCE_PACKS.some((p) => p.matchKey === defaultPack.matchKey) && (
                <option value={defaultPack.matchKey}>★ {defaultPack.boardLabel} (Your Board)</option>
              )}
              {STATE_BOARD_RESOURCE_PACKS.map((p) => (
                <option key={p.matchKey} value={p.matchKey}>
                  {p.matchKey === defaultPack.matchKey ? `★ ${p.boardLabel} (Your Board)` : p.boardLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-400 font-semibold inline-flex items-center gap-1 mr-1">
              <Languages className="w-3.5 h-3.5 text-cyan-400" />
              Language:
            </span>
            {LANG_OPTIONS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all ${
                  lang === l
                    ? 'bg-cyan-400 text-black border-cyan-400'
                    : 'bg-black text-slate-400 border-white/[0.1] hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mediums Pills */}
      <div className="flex flex-wrap items-center gap-2 px-1 text-[11px]">
        <span className="text-slate-400 font-semibold">Official Textbook Org:</span>
        <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.1] font-bold text-white">
          {pack.textbookOrg}
        </span>
        {pack.mediums.map((m) => (
          <span key={m} className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold">
            {m}
          </span>
        ))}
      </div>

      {/* Subject-Wise Regional YouTube Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSubjects.length === 0 ? (
          <div className="md:col-span-2 p-8 text-center rounded-3xl bg-zinc-950 border border-white/[0.08] text-xs text-slate-400">
            No {lang} resources listed for this specific board — switch Language filter to <strong>All</strong> or pick Telugu/Hindi/English.
          </div>
        ) : (
          filteredSubjects.map((sub) => (
            <div
              key={sub.subject}
              className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] hover:border-emerald-400/50 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {sub.languages.map((lg) => (
                    <span
                      key={lg}
                      className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-400"
                    >
                      {lg}
                    </span>
                  ))}
                </div>
                <h3 className="text-base font-bold text-white">{sub.subject}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{sub.note}</p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold text-slate-300 truncate">{sub.youtubeTitle}</span>
                <a
                  href={sub.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs inline-flex items-center gap-1.5 shrink-0"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
