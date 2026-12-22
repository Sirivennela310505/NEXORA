import React, { useMemo, useState } from 'react';
import { Calendar, ExternalLink, MapPin, Search, ShieldCheck } from 'lucide-react';
import { INDIA_CLASS10_BOARDS, type BoardRegion } from '../../data/class10StatesData';

const REGIONS: ('All' | BoardRegion)[] = ['All', 'National', 'South', 'North', 'West', 'East & NE'];

interface Class10StateBoardsViewProps {
  myBoardStr?: string | null;
}

export const Class10StateBoardsView: React.FC<Class10StateBoardsViewProps> = ({ myBoardStr }) => {
  const [region, setRegion] = useState<'All' | BoardRegion>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const my = (myBoardStr || '').toLowerCase();
    const list = INDIA_CLASS10_BOARDS.filter((b) => {
      const okRegion = region === 'All' || b.region === region;
      const okQ =
        !q ||
        b.state.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.boardName.toLowerCase().includes(q);
      return okRegion && okQ;
    });
    return [...list].sort((a, b) => {
      const aMatch = my && (my.includes(a.code.toLowerCase()) || my.includes(a.state.toLowerCase())) ? 1 : 0;
      const bMatch = my && (my.includes(b.code.toLowerCase()) || my.includes(b.state.toLowerCase())) ? 1 : 0;
      return bMatch - aMatch;
    });
  }, [region, search, myBoardStr]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold uppercase">
              <ShieldCheck className="w-3 h-3" />
              All-India Directory • {INDIA_CLASS10_BOARDS.length} Boards
            </span>
            <h1 className="text-2xl font-black text-white">Indian Class 10 Boards &amp; Exam Guide</h1>
            <p className="text-xs text-slate-400">
              How every major State &amp; National board conducts Class 10 exams, grading formats, usual month windows &amp; official portals.
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search state or board (e.g. AP, CBSE)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black border border-white/[0.1] text-xs text-white focus:outline-none focus:border-emerald-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {REGIONS.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                region === r ? 'bg-emerald-400 text-black border-emerald-400' : 'bg-black text-slate-400 border-white/[0.1] hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((b) => {
          const isMine = Boolean(
            myBoardStr &&
              (myBoardStr.toLowerCase().includes(b.code.toLowerCase()) ||
                myBoardStr.toLowerCase().includes(b.state.toLowerCase()))
          );
          return (
          <div
            key={`${b.state}-${b.code}`}
            className={`p-5 rounded-3xl bg-zinc-950 border transition-all flex flex-col justify-between gap-4 ${
              isMine ? 'border-emerald-400 ring-1 ring-emerald-400/30' : 'border-white/[0.08] hover:border-emerald-400/50'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-[10px] font-black text-emerald-400">
                  {isMine ? '★ YOUR BOARD • ' : ''}{b.code}
                </span>
                <span className="text-[11px] text-cyan-400 font-semibold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {b.examWindow}
                </span>
              </div>

              <div>
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {b.state} • {b.region}
                </div>
                <h3 className="text-sm font-bold text-white leading-snug mt-0.5">{b.boardName}</h3>
              </div>

              <div className="text-[11px] space-y-1 bg-black/60 p-3 rounded-xl border border-white/[0.06]">
                <div><strong className="text-slate-200">Pattern:</strong> <span className="text-slate-400">{b.pattern}</span></div>
                <div><strong className="text-slate-200">Grading:</strong> <span className="text-slate-400">{b.grading}</span></div>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed">
                <strong className="text-amber-300">Tip:</strong> {b.tip}
              </p>
            </div>

            <a
              href={b.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/[0.07] hover:bg-emerald-400 hover:text-black border border-white/[0.1] text-xs font-bold text-white flex items-center justify-between transition-colors"
            >
              <span>Official Board Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          );
        })}
      </div>
    </div>
  );
};
