import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { CLASS10_FLOW_NODES } from '../../data/class10StatesData';
import { useIsLightTheme } from '../../utils/theme';

const DARK = {
  sky: { fill: '#081b2e', stroke: '#38bdf8', text: '#7dd3fc' },
  cyan: { fill: '#06202a', stroke: '#22d3ee', text: '#67e8f9' },
  amber: { fill: '#221706', stroke: '#fbbf24', text: '#fcd34d' },
  emerald: { fill: '#062118', stroke: '#34d399', text: '#6ee7b7' },
  purple: { fill: '#1a0e2e', stroke: '#a78bfa', text: '#c4b5fd' },
  rose: { fill: '#240b18', stroke: '#fb7185', text: '#fda4af' },
};

const LIGHT = {
  sky: { fill: '#f0f9ff', stroke: '#0284c7', text: '#0369a1' },
  cyan: { fill: '#ecfeff', stroke: '#0891b2', text: '#0e7490' },
  amber: { fill: '#fffbeb', stroke: '#d97706', text: '#b45309' },
  emerald: { fill: '#ecfdf5', stroke: '#059669', text: '#047857' },
  purple: { fill: '#f5f3ff', stroke: '#7c3aed', text: '#6d28d9' },
  rose: { fill: '#fff1f2', stroke: '#e11d48', text: '#be123c' },
};

export const Class10JourneyFlowchart: React.FC = () => {
  const isLight = useIsLightTheme();
  const [selected, setSelected] = useState<string>('ncert');
  const PALETTE = isLight ? LIGHT : DARK;
  const info = CLASS10_FLOW_NODES[selected] || CLASS10_FLOW_NODES.ncert;

  const pos: Record<string, { x: number; y: number; w: number; h: number }> = {
    ncert: { x: 145, y: 112, w: 185, h: 68 },
    mocks: { x: 400, y: 112, w: 185, h: 68 },
    boards: { x: 655, y: 112, w: 195, h: 68 },
    mpc: { x: 145, y: 300, w: 185, h: 64 },
    bipc: { x: 380, y: 300, w: 185, h: 64 },
    mec: { x: 615, y: 300, w: 185, h: 64 },
    diploma: { x: 850, y: 300, w: 185, h: 64 },
  };

  const renderNode = (k: string) => {
    const n = CLASS10_FLOW_NODES[k];
    const p = pos[k];
    const c = PALETTE[n.accent];
    const isSel = selected === k;
    return (
      <g key={k} transform={`translate(${p.x - p.w / 2}, ${p.y - p.h / 2})`} onClick={() => setSelected(k)} style={{ cursor: 'pointer' }}>
        <rect
          width={p.w}
          height={p.h}
          rx={14}
          fill={isSel ? c.fill : isLight ? '#ffffff' : '#090d16'}
          stroke={isSel ? c.stroke : isLight ? '#cbd5e1' : 'rgba(255,255,255,0.2)'}
          strokeWidth={isSel ? 2.4 : 1.4}
        />
        <rect x={14} y={0} width={p.w - 28} height={3.5} rx={2} fill={c.stroke} />
        <text x={p.w / 2} y={28} textAnchor="middle" fill={isLight ? '#0f172a' : '#ffffff'} fontSize={12} fontWeight={800}>{n.label}</text>
        <text x={p.w / 2} y={47} textAnchor="middle" fill={isSel ? c.text : isLight ? '#475569' : '#94a3b8'} fontSize={10} fontWeight={600}>{n.subtitle}</text>
      </g>
    );
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            Class 10 Board &amp; After-10th Stream Flowchart
          </h2>
          <p className="text-xs text-slate-400">
            Click any stage or stream below to plan your boards and next step after 10th.
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 self-start">
          <Sparkles className="w-3 h-3" />
          Interactive
        </span>
      </div>

      <div className="md:hidden text-[10.5px] font-semibold text-slate-400 px-1">
        Swipe map → or tap a stage below
      </div>

      <div className={`w-full overflow-x-auto rounded-2xl border p-2.5 sm:p-3 ${isLight ? 'bg-[#f4f7fc] border-slate-200' : 'bg-[#04070e] border-white/[0.07]'}`}>
        <svg viewBox="0 0 980 365" className="w-full min-w-[680px] h-auto select-none">
          <defs>
            <marker id="k10Arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#059669' : '#34d399'} />
            </marker>
            <pattern id="k10Dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill={isLight ? '#cbd5e1' : 'rgba(255,255,255,0.06)'} />
            </pattern>
          </defs>
          <rect width="980" height="365" fill="url(#k10Dots)" />

          <g transform="translate(88, 18)">
            <rect width="114" height="30" rx="15" fill={isLight ? '#059669' : '#064e3b'} />
            <text x="57" y="19" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">CLASS 10 START</text>
          </g>
          <path d="M145,48 L145,74" stroke={isLight ? '#059669' : '#34d399'} strokeWidth="2.2" markerEnd="url(#k10Arrow)" />
          <path d="M238,112 L302,112" stroke={isLight ? '#059669' : '#34d399'} strokeWidth="2.2" markerEnd="url(#k10Arrow)" />
          <path d="M493,112 L552,112" stroke={isLight ? '#059669' : '#34d399'} strokeWidth="2.2" markerEnd="url(#k10Arrow)" />

          <path d="M655,146 C655,212 145,196 145,262" fill="none" stroke={isLight ? '#0284c7' : '#22d3ee'} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#k10Arrow)" />
          <path d="M655,146 C655,212 380,200 380,262" fill="none" stroke={isLight ? '#059669' : '#34d399'} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#k10Arrow)" />
          <path d="M655,146 C655,212 615,200 615,262" fill="none" stroke={isLight ? '#d97706' : '#fbbf24'} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#k10Arrow)" />
          <path d="M655,146 C655,212 850,196 850,262" fill="none" stroke={isLight ? '#7c3aed' : '#a78bfa'} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#k10Arrow)" />

          <g transform="translate(425, 198)">
            <rect width="130" height="22" rx="11" fill={isLight ? '#fef3c7' : '#1f1606'} stroke={isLight ? '#d97706' : '#fbbf24'} strokeWidth="1.2" />
            <text x="65" y="14" textAnchor="middle" fill={isLight ? '#b45309' : '#fde68a'} fontSize="9" fontWeight="800">CHOOSE AFTER 10TH</text>
          </g>

          {(['ncert', 'mocks', 'boards', 'mpc', 'bipc', 'mec', 'diploma'] as const).map(renderNode)}
        </svg>
      </div>

      {/* Tap-Friendly Stage Selector Chips (especially great on mobile) */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
        {(['ncert', 'mocks', 'boards', 'mpc', 'bipc', 'mec', 'diploma'] as const).map((k) => {
          const n = CLASS10_FLOW_NODES[k];
          const active = selected === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all whitespace-nowrap shrink-0 ${
                active ? 'bg-emerald-400 text-black border-emerald-400' : 'bg-black text-slate-400 border-white/[0.1] hover:text-white'
              }`}
            >
              {n.label}
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-5 rounded-2xl bg-black/75 border border-white/[0.08] space-y-3">
        <div>
          <h3 className="text-base font-black text-white">{info.label} — {info.subtitle}</h3>
          <p className="text-xs text-slate-300 mt-0.5">{info.summary}</p>
        </div>
        <ul className="space-y-1.5">
          {info.checklist.map((item) => (
            <li key={item} className="text-xs text-slate-200 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-2 rounded-xl">
          <strong>Tip:</strong> {info.tip}
        </div>
      </div>
    </div>
  );
};
