import React, { useState } from 'react';
import { Award, CheckCircle2, ExternalLink, GraduationCap, Sparkles, Stethoscope } from 'lucide-react';
import {
  JEE_JOURNEY_NODES,
  NEET_JOURNEY_NODES,
  type InterTrackMode,
} from '../../data/class12Data';
import { useIsLightTheme } from '../../utils/theme';

interface Class12JourneyFlowchartProps {
  mode: InterTrackMode;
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

export const Class12JourneyFlowchart: React.FC<Class12JourneyFlowchartProps> = ({ mode }) => {
  const isLight = useIsLightTheme();
  const nodes = mode === 'jee' ? JEE_JOURNEY_NODES : NEET_JOURNEY_NODES;
  const keys =
    mode === 'jee'
      ? (['boards', 'jee_main', 'iit_adv', 'nit_iiit', 'backup', 'josaa'] as const)
      : (['boards', 'neet_exam', 'aiims', 'gmc', 'allied', 'mcc'] as const);

  const [selected, setSelected] = useState<string>(keys[1]);
  const info = nodes[selected] || nodes[keys[1]];
  const PALETTE = isLight ? LIGHT_COLORS : DARK_COLORS;

  const pos: Record<string, { x: number; y: number; w: number; h: number }> = {
    [keys[0]]: { x: 145, y: 118, w: 185, h: 72 },
    [keys[1]]: { x: 405, y: 118, w: 195, h: 72 },
    [keys[2]]: { x: 250, y: 315, w: 215, h: 70 },
    [keys[3]]: { x: 500, y: 315, w: 215, h: 70 },
    [keys[4]]: { x: 750, y: 315, w: 215, h: 70 },
    [keys[5]]: { x: 500, y: 448, w: 240, h: 66 },
  };

  const renderNode = (k: string) => {
    const n = nodes[k];
    const p = pos[k];
    const c = PALETTE[n.accent] || PALETTE.cyan;
    const isSel = selected === k;
    return (
      <g
        key={k}
        transform={`translate(${p.x - p.w / 2}, ${p.y - p.h / 2})`}
        onClick={() => setSelected(k)}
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
        <text x={p.w / 2} y={29} textAnchor="middle" fill={isLight ? '#0f172a' : '#ffffff'} fontSize={12.5} fontWeight={800} fontFamily="system-ui, sans-serif">
          {n.label}
        </text>
        <text x={p.w / 2} y={48} textAnchor="middle" fill={isSel ? c.text : isLight ? '#475569' : '#94a3b8'} fontSize={10} fontWeight={600} fontFamily="system-ui, sans-serif">
          {n.subtitle}
        </text>
      </g>
    );
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            {mode === 'jee' ? (
              <GraduationCap className="w-5 h-5 text-cyan-400" />
            ) : (
              <Stethoscope className="w-5 h-5 text-emerald-400" />
            )}
            {mode === 'jee'
              ? 'Complete Path to IIT / NIT Flowchart'
              : 'Complete Path to AIIMS / MBBS Flowchart'}
          </h2>
          <p className="text-xs text-slate-400">
            Click any stage to inspect eligibility, target score, checklist &amp; official links.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20 self-start">
          <Sparkles className="w-3 h-3" />
          Interactive Map
        </span>
      </div>

      <div className="md:hidden text-[10.5px] font-semibold text-slate-400 px-1">
        Swipe map → or tap a stage below
      </div>

      {/* Seamless Theme-Matched SVG Flowchart Canvas */}
      <div
        className={`w-full overflow-x-auto rounded-2xl border p-2.5 sm:p-3 transition-colors ${
          isLight
            ? 'bg-[#f4f7fc] border-slate-200'
            : 'bg-[#04070e] border-white/[0.07]'
        }`}
      >
        <svg viewBox="0 0 1000 512" className="w-full min-w-[700px] h-auto select-none">
          <defs>
            <marker id="c12Cyan" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#0284c7' : '#22d3ee'} />
            </marker>
            <marker id="c12Amber" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#d97706' : '#fbbf24'} />
            </marker>
            <marker id="c12Em" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#059669' : '#34d399'} />
            </marker>
            <marker id="c12Purp" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#7c3aed' : '#a78bfa'} />
            </marker>
            <pattern id="c12Dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill={isLight ? '#cbd5e1' : 'rgba(255,255,255,0.06)'} />
            </pattern>
          </defs>

          <rect width="1000" height="512" fill="url(#c12Dots)" />

          {/* START */}
          <g transform="translate(86, 22)">
            <rect width="118" height="32" rx="16" fill={isLight ? '#0284c7' : '#0c4a6e'} stroke={isLight ? '#0369a1' : '#38bdf8'} strokeWidth="1.5" />
            <text x="59" y="20" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
              {mode === 'jee' ? 'CLASS 12 MPC' : 'CLASS 12 BiPC'}
            </text>
          </g>
          <path d="M145,54 L145,76" stroke={isLight ? '#0284c7' : '#22d3ee'} strokeWidth="2.2" markerEnd="url(#c12Cyan)" />
          <path d="M238,118 L300,118" stroke={isLight ? '#0284c7' : '#22d3ee'} strokeWidth="2.4" markerEnd="url(#c12Cyan)" />
          <path d="M503,118 L630,118" stroke={isLight ? '#d97706' : '#fbbf24'} strokeWidth="2.4" markerEnd="url(#c12Amber)" />

          {/* DECISION DIAMOND */}
          <g transform="translate(715, 118)">
            <polygon points="0,-48 76,0 0,48 -76,0" fill={isLight ? '#fef3c7' : '#1f1606'} stroke={isLight ? '#d97706' : '#fbbf24'} strokeWidth="2.2" />
            <text x="0" y="-6" textAnchor="middle" fill={isLight ? '#b45309' : '#fde68a'} fontSize="9.5" fontWeight="800">
              {mode === 'jee' ? 'EXAM RANK' : 'NEET SCORE'}
            </text>
            <text x="0" y="10" textAnchor="middle" fill={isLight ? '#0f172a' : '#ffffff'} fontSize="11" fontWeight="900">
              TARGET
            </text>
          </g>

          {/* Branch Connectors */}
          <path d="M715,166 C715,225 250,205 250,273" fill="none" stroke={isLight ? '#d97706' : '#fbbf24'} strokeWidth={selected === keys[2] ? 3.2 : 2} strokeDasharray={selected === keys[2] ? '0' : '6 4'} markerEnd="url(#c12Amber)" />
          <path d="M715,166 C715,228 500,208 500,273" fill="none" stroke={isLight ? '#059669' : '#34d399'} strokeWidth={selected === keys[3] ? 3.2 : 2} strokeDasharray={selected === keys[3] ? '0' : '6 4'} markerEnd="url(#c12Em)" />
          <path d="M715,166 C715,215 750,215 750,273" fill="none" stroke={isLight ? '#7c3aed' : '#a78bfa'} strokeWidth={selected === keys[4] ? 3.2 : 2} strokeDasharray={selected === keys[4] ? '0' : '6 4'} markerEnd="url(#c12Purp)" />

          {/* Converge to Counseling */}
          <path d="M250,350 C250,405 380,415 380,448" fill="none" stroke={isLight ? '#d97706' : '#fbbf24'} strokeWidth="2" markerEnd="url(#c12Amber)" />
          <path d="M500,350 L500,408" fill="none" stroke={isLight ? '#059669' : '#34d399'} strokeWidth="2" markerEnd="url(#c12Em)" />
          <path d="M750,350 C750,405 620,415 620,448" fill="none" stroke={isLight ? '#7c3aed' : '#a78bfa'} strokeWidth="2" markerEnd="url(#c12Purp)" />

          {/* GOAL */}
          <path d="M620,448 L748,448" stroke={isLight ? '#059669' : '#34d399'} strokeWidth="2.5" markerEnd="url(#c12Em)" />
          <g transform="translate(754, 427)">
            <rect width="194" height="42" rx="21" fill={isLight ? '#059669' : '#064e3b'} stroke={isLight ? '#047857' : '#34d399'} strokeWidth="1.8" />
            <text x="97" y="25" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">
              {mode === 'jee' ? '🎓 IIT / NIT SEAT!' : '🩺 AIIMS / MBBS SEAT!'}
            </text>
          </g>

          {keys.map(renderNode)}
        </svg>
      </div>

      {/* Tap-Friendly Stage Selector Chips (especially great on mobile) */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
        {keys.map((k) => {
          const n = nodes[k];
          const active = selected === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all whitespace-nowrap shrink-0 ${
                active ? 'bg-cyan-400 text-black border-cyan-400' : 'bg-black text-slate-400 border-white/[0.1] hover:text-white'
              }`}
            >
              {n.label}
            </button>
          );
        })}
      </div>

      {/* Selected Stage Clean Details */}
      <div className="p-4 sm:p-5 rounded-2xl bg-black/75 border border-white/[0.08] space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
              <Award className="w-3 h-3" />
              {info.badge}
            </span>
            <h3 className="text-base font-black text-white">{info.label} — {info.subtitle}</h3>
            <p className="text-xs text-slate-300 mt-0.5">{info.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {info.links.map((lnk) => (
              <a
                key={lnk.label}
                href={lnk.url}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] text-[11px] font-bold text-white flex items-center gap-1.5"
              >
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
          <strong>Key Tip:</strong> {info.tip}
        </div>
      </div>
    </div>
  );
};
