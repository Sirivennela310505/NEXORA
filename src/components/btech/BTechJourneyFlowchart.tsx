import React, { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Globe2,
  GraduationCap,
  MapPin,
  Rocket,
  Sparkles,
} from 'lucide-react';
import {
  detectYearKey,
  type JourneyNodeKey,
} from '../../data/btechJourneyData';
import { getDomainJourneyNodes } from '../../data/btechDomainData';
import { useIsLightTheme } from '../../utils/theme';

interface BTechJourneyFlowchartProps {
  yearOrGrade?: string | null;
  domain?: string | null;
  preferredNode?: JourneyNodeKey;
}

const DARK_COLORS: Record<string, { fill: string; stroke: string; text: string }> = {
  sky: { fill: '#081b2e', stroke: '#38bdf8', text: '#7dd3fc' },
  cyan: { fill: '#06202a', stroke: '#22d3ee', text: '#67e8f9' },
  amber: { fill: '#221706', stroke: '#fbbf24', text: '#fcd34d' },
  emerald: { fill: '#062118', stroke: '#34d399', text: '#6ee7b7' },
  purple: { fill: '#1a0e2e', stroke: '#a78bfa', text: '#c4b5fd' },
  rose: { fill: '#240b18', stroke: '#fb7185', text: '#fda4af' },
};

const LIGHT_COLORS: Record<string, { fill: string; stroke: string; text: string }> = {
  sky: { fill: '#f0f9ff', stroke: '#0284c7', text: '#0369a1' },
  cyan: { fill: '#ecfeff', stroke: '#0891b2', text: '#0e7490' },
  amber: { fill: '#fffbeb', stroke: '#d97706', text: '#b45309' },
  emerald: { fill: '#ecfdf5', stroke: '#059669', text: '#047857' },
  purple: { fill: '#f5f3ff', stroke: '#7c3aed', text: '#6d28d9' },
  rose: { fill: '#fff1f2', stroke: '#e11d48', text: '#be123c' },
};

export const BTechJourneyFlowchart: React.FC<BTechJourneyFlowchartProps> = ({
  yearOrGrade,
  domain,
  preferredNode,
}) => {
  const isLight = useIsLightTheme();
  const journeyNodes = getDomainJourneyNodes(domain);
  const currentYearKey = detectYearKey(yearOrGrade);
  const [selected, setSelected] = useState<JourneyNodeKey>(preferredNode || currentYearKey);

  useEffect(() => {
    if (preferredNode) {
      setSelected(preferredNode);
    }
  }, [preferredNode]);

  const info = journeyNodes[selected];
  const PALETTE = isLight ? LIGHT_COLORS : DARK_COLORS;

  const pos: Record<JourneyNodeKey, { x: number; y: number; w: number; h: number }> = {
    year1: { x: 140, y: 120, w: 170, h: 72 },
    year2: { x: 380, y: 120, w: 170, h: 72 },
    year3: { x: 620, y: 120, w: 170, h: 72 },
    placements: { x: 250, y: 315, w: 200, h: 68 },
    gate: { x: 500, y: 315, w: 200, h: 68 },
    abroad: { x: 750, y: 315, w: 200, h: 68 },
    year4: { x: 500, y: 448, w: 220, h: 68 },
  };

  const renderSvgNode = (key: JourneyNodeKey) => {
    const node = journeyNodes[key];
    const p = pos[key];
    const c = PALETTE[node.accent] || PALETTE.cyan;
    const isSel = selected === key;
    const isYou = currentYearKey === key;

    return (
      <g
        key={key}
        transform={`translate(${p.x - p.w / 2}, ${p.y - p.h / 2})`}
        onClick={() => setSelected(key)}
        style={{ cursor: 'pointer' }}
      >
        {isSel && (
          <rect x={-4} y={-4} width={p.w + 8} height={p.h + 8} rx={18} fill="none" stroke={c.stroke} strokeWidth={2} opacity={isLight ? 0.35 : 0.6} />
        )}
        <rect
          width={p.w}
          height={p.h}
          rx={14}
          fill={isSel ? c.fill : isLight ? '#ffffff' : '#090d16'}
          stroke={isSel ? c.stroke : isLight ? '#cbd5e1' : 'rgba(255,255,255,0.22)'}
          strokeWidth={isSel ? 2.4 : 1.4}
        />
        <rect x={14} y={0} width={p.w - 28} height={3.5} rx={2} fill={c.stroke} opacity={isSel ? 1 : 0.65} />

        {isYou && (
          <g transform={`translate(${p.w - 84}, -11)`}>
            <rect width={76} height={19} rx={9.5} fill={isLight ? '#0284c7' : '#22d3ee'} />
            <text x={38} y={13} textAnchor="middle" fill={isLight ? '#ffffff' : '#000000'} fontSize={8.8} fontWeight={900} fontFamily="system-ui, sans-serif">
              YOU ARE HERE
            </text>
          </g>
        )}

        <text x={p.w / 2} y={28} textAnchor="middle" fill={isLight ? '#0f172a' : '#ffffff'} fontSize={13.5} fontWeight={800} fontFamily="system-ui, sans-serif">
          {node.label}
        </text>
        <text x={p.w / 2} y={47} textAnchor="middle" fill={isSel ? c.text : isLight ? '#475569' : '#94a3b8'} fontSize={10} fontWeight={600} fontFamily="system-ui, sans-serif">
          {node.subtitle.length > 26 ? node.subtitle.slice(0, 26) + '…' : node.subtitle}
        </text>
      </g>
    );
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            Complete B.Tech Journey Flowchart
          </h2>
          <p className="text-xs text-slate-400">
            Click any stage to view checklists, GATE &amp; Abroad steps, and official links.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20 self-start">
          <Sparkles className="w-3 h-3" />
          Interactive Map
        </span>
      </div>

      <div className="md:hidden text-[10.5px] font-semibold text-slate-400 flex items-center justify-between px-1">
        <span>Swipe map → or tap a stage below</span>
      </div>

      <div
        className={`w-full overflow-x-auto rounded-2xl border p-2.5 sm:p-3 transition-colors ${
          isLight ? 'bg-[#f4f7fc] border-slate-200' : 'bg-[#04070e] border-white/[0.07]'
        }`}
      >
        <svg viewBox="0 0 1000 515" className="w-full min-w-[700px] h-auto select-none">
          <defs>
            <marker id="arrowCyan" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#0284c7' : '#22d3ee'} />
            </marker>
            <marker id="arrowAmber" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#d97706' : '#fbbf24'} />
            </marker>
            <marker id="arrowEmerald" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#059669' : '#34d399'} />
            </marker>
            <marker id="arrowPurple" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#7c3aed' : '#a78bfa'} />
            </marker>
            <marker id="arrowRose" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#e11d48' : '#fb7185'} />
            </marker>
            <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill={isLight ? '#cbd5e1' : 'rgba(255,255,255,0.06)'} />
            </pattern>
          </defs>

          <rect width="1000" height="515" fill="url(#dotGrid)" />

          <g transform="translate(86, 22)">
            <rect width="108" height="34" rx="17" fill={isLight ? '#0284c7' : '#0c4a6e'} stroke={isLight ? '#0369a1' : '#38bdf8'} strokeWidth="1.5" />
            <text x="54" y="21" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">START B.TECH</text>
          </g>
          <path d="M140,56 L140,78" stroke={isLight ? '#0284c7' : '#22d3ee'} strokeWidth="2.2" markerEnd="url(#arrowCyan)" />
          <path d="M225,120 L289,120" stroke={isLight ? '#0284c7' : '#22d3ee'} strokeWidth="2.5" markerEnd="url(#arrowCyan)" />
          <path d="M465,120 L529,120" stroke={isLight ? '#0284c7' : '#22d3ee'} strokeWidth="2.5" markerEnd="url(#arrowCyan)" />
          <path d="M705,120 C755,120 790,120 825,120" stroke={isLight ? '#d97706' : '#fbbf24'} strokeWidth="2.4" markerEnd="url(#arrowAmber)" />

          <g transform="translate(895, 120)">
            <polygon points="0,-52 68,0 0,52 -68,0" fill={isLight ? '#fef3c7' : '#1f1606'} stroke={isLight ? '#d97706' : '#fbbf24'} strokeWidth="2.2" />
            <text x="0" y="-8" textAnchor="middle" fill={isLight ? '#b45309' : '#fde68a'} fontSize="10" fontWeight="800">CHOOSE</text>
            <text x="0" y="7" textAnchor="middle" fill={isLight ? '#0f172a' : '#ffffff'} fontSize="11" fontWeight="900">YOUR</text>
            <text x="0" y="22" textAnchor="middle" fill={isLight ? '#b45309' : '#fde68a'} fontSize="10" fontWeight="800">PATH</text>
          </g>

          <path d="M895,172 C895,232 250,210 250,275" fill="none" stroke={isLight ? '#059669' : '#34d399'} strokeWidth={selected === 'placements' ? 3.2 : 2} strokeDasharray={selected === 'placements' ? '0' : '6 4'} markerEnd="url(#arrowEmerald)" />
          <path d="M895,172 C895,238 500,215 500,275" fill="none" stroke={isLight ? '#7c3aed' : '#a78bfa'} strokeWidth={selected === 'gate' ? 3.2 : 2} strokeDasharray={selected === 'gate' ? '0' : '6 4'} markerEnd="url(#arrowPurple)" />
          <path d="M895,172 C895,220 750,220 750,275" fill="none" stroke={isLight ? '#e11d48' : '#fb7185'} strokeWidth={selected === 'abroad' ? 3.2 : 2} strokeDasharray={selected === 'abroad' ? '0' : '6 4'} markerEnd="url(#arrowRose)" />

          <g transform="translate(214, 240)">
            <rect width="74" height="19" rx="9" fill={isLight ? '#d1fae5' : '#052e1e'} stroke={isLight ? '#059669' : '#34d399'} strokeWidth="1" />
            <text x="37" y="13" textAnchor="middle" fill={isLight ? '#047857' : '#6ee7b7'} fontSize="9" fontWeight="700">Jobs Path</text>
          </g>
          <g transform="translate(463, 240)">
            <rect width="74" height="19" rx="9" fill={isLight ? '#ede9fe' : '#211038'} stroke={isLight ? '#7c3aed' : '#a78bfa'} strokeWidth="1" />
            <text x="37" y="13" textAnchor="middle" fill={isLight ? '#6d28d9' : '#c4b5fd'} fontSize="9" fontWeight="700">GATE / PSU</text>
          </g>
          <g transform="translate(713, 240)">
            <rect width="74" height="19" rx="9" fill={isLight ? '#ffe4e6' : '#350c1f'} stroke={isLight ? '#e11d48' : '#fb7185'} strokeWidth="1" />
            <text x="37" y="13" textAnchor="middle" fill={isLight ? '#be123c' : '#fda4af'} fontSize="9" fontWeight="700">MS Abroad</text>
          </g>

          <path d="M250,349 C250,400 390,415 390,448" fill="none" stroke={isLight ? '#059669' : '#34d399'} strokeWidth="2" markerEnd="url(#arrowEmerald)" />
          <path d="M500,349 L500,408" fill="none" stroke={isLight ? '#7c3aed' : '#a78bfa'} strokeWidth="2" markerEnd="url(#arrowPurple)" />
          <path d="M750,349 C750,400 610,415 610,448" fill="none" stroke={isLight ? '#e11d48' : '#fb7185'} strokeWidth="2" markerEnd="url(#arrowRose)" />

          <path d="M610,448 L742,448" stroke={isLight ? '#059669' : '#34d399'} strokeWidth="2.5" markerEnd="url(#arrowEmerald)" />
          <g transform="translate(748, 427)">
            <rect width="186" height="42" rx="21" fill={isLight ? '#059669' : '#064e3b'} stroke={isLight ? '#047857' : '#34d399'} strokeWidth="1.8" />
            <text x="93" y="25" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">🚀 DREAM CAREER / MS</text>
          </g>

          {(['year1', 'year2', 'year3', 'placements', 'gate', 'abroad', 'year4'] as JourneyNodeKey[]).map(renderSvgNode)}
        </svg>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['year1', 'year2', 'year3', 'placements', 'gate', 'abroad', 'year4'] as JourneyNodeKey[]).map((k) => {
          const n = journeyNodes[k];
          const active = selected === k;
          return (
            <button
              key={k}
              onClick={() => setSelected(k)}
              className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all flex items-center gap-1 ${
                active ? 'bg-cyan-400 text-black border-cyan-400' : 'bg-black text-slate-400 border-white/[0.1] hover:text-white'
              }`}
            >
              {currentYearKey === k && <MapPin className="w-3 h-3" />}
              {n.label}
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-5 rounded-2xl bg-black/75 border border-white/[0.08] space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
              {selected === 'placements' ? <Briefcase className="w-3 h-3" /> : selected === 'gate' ? <Award className="w-3 h-3" /> : selected === 'abroad' ? <Globe2 className="w-3 h-3" /> : <Rocket className="w-3 h-3" />}
              {info.badge}
            </span>
            <h3 className="text-base font-black text-white">{info.label} — {info.subtitle}</h3>
            <p className="text-xs text-slate-300 mt-0.5">{info.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {info.keyLinks.map((lnk) => (
              <a key={lnk.label} href={lnk.url} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/[0.12] text-[11px] font-bold text-white flex items-center gap-1.5">
                <span>{lnk.label}</span>
                <ExternalLink className="w-3 h-3 text-cyan-400" />
              </a>
            ))}
          </div>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {info.checklist.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-slate-200 bg-zinc-950/80 p-2.5 rounded-xl border border-white/[0.06]">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-2 rounded-xl">
          <strong>Pro Tip:</strong> {info.tip}
        </div>
      </div>
    </div>
  );
};
