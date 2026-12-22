import React from 'react';
import { useIsLightTheme } from '../../utils/theme';

export interface FlowStepNode {
  title: string;
  level: 'Start' | 'Core' | 'Advanced';
  items: string;
}

interface ConnectedTopicFlowchartProps {
  title: string;
  steps: FlowStepNode[];
  onStepClick?: (step: FlowStepNode) => void;
}

const DARK_LEVEL = {
  Start: { fill: '#062018', stroke: '#34d399', text: '#6ee7b7' },
  Core: { fill: '#061c29', stroke: '#22d3ee', text: '#67e8f9' },
  Advanced: { fill: '#1a0e2e', stroke: '#a78bfa', text: '#c4b5fd' },
};

const LIGHT_LEVEL = {
  Start: { fill: '#ecfdf5', stroke: '#059669', text: '#047857' },
  Core: { fill: '#f0f9ff', stroke: '#0284c7', text: '#0369a1' },
  Advanced: { fill: '#f5f3ff', stroke: '#7c3aed', text: '#6d28d9' },
};

export const ConnectedTopicFlowchart: React.FC<ConnectedTopicFlowchartProps> = ({
  title,
  steps,
  onStepClick,
}) => {
  const isLight = useIsLightTheme();
  const LEVEL_STYLES = isLight ? LIGHT_LEVEL : DARK_LEVEL;

  const cols = 3;
  const nodeW = 240;
  const nodeH = 74;
  const gapX = 68;
  const gapY = 58;
  const padX = 50;
  const padTop = 76;

  const totalRows = Math.ceil(steps.length / cols);
  const svgW = padX * 2 + cols * nodeW + (cols - 1) * gapX;
  const svgH = padTop + totalRows * nodeH + (totalRows - 1) * gapY + 86;

  const coords = steps.map((_, idx) => {
    const row = Math.floor(idx / cols);
    const colInRow = idx % cols;
    const col = row % 2 === 0 ? colInRow : cols - 1 - colInRow;
    return { x: padX + col * (nodeW + gapX), y: padTop + row * (nodeH + gapY), row, col };
  });

  const first = coords[0];
  const last = coords[coords.length - 1];

  return (
    <div
      className={`w-full overflow-x-auto rounded-2xl border p-3 transition-colors ${
        isLight ? 'bg-[#f4f7fc] border-slate-200' : 'bg-[#04070e] border-white/[0.08]'
      }`}
    >
      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[680px] h-auto select-none" role="img" aria-label={`${title} connected flowchart`}>
        <defs>
          <marker id="tfArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#0284c7' : '#22d3ee'} />
          </marker>
          <marker id="tfArrowEnd" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L8,5 L0,9 Z" fill={isLight ? '#059669' : '#34d399'} />
          </marker>
          <pattern id="tfDots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill={isLight ? '#cbd5e1' : 'rgba(255,255,255,0.05)'} />
          </pattern>
        </defs>

        <rect width={svgW} height={svgH} fill="url(#tfDots)" />

        {first && (
          <g>
            <rect x={first.x + nodeW / 2 - 52} y={14} width={104} height={30} rx={15} fill={isLight ? '#059669' : '#064e3b'} stroke={isLight ? '#047857' : '#34d399'} strokeWidth={1.6} />
            <text x={first.x + nodeW / 2} y={33} textAnchor="middle" fill="#ffffff" fontSize={10.5} fontWeight={800}>START HERE</text>
            <path d={`M ${first.x + nodeW / 2} 44 L ${first.x + nodeW / 2} ${first.y - 6}`} stroke={isLight ? '#059669' : '#34d399'} strokeWidth={2.2} markerEnd="url(#tfArrowEnd)" />
          </g>
        )}

        {steps.map((_, idx) => {
          if (idx === steps.length - 1) return null;
          const a = coords[idx];
          const b = coords[idx + 1];
          const d =
            a.row === b.row
              ? b.x > a.x
                ? `M ${a.x + nodeW} ${a.y + nodeH / 2} L ${b.x - 6} ${b.y + nodeH / 2}`
                : `M ${a.x} ${a.y + nodeH / 2} L ${b.x + nodeW + 6} ${b.y + nodeH / 2}`
              : `M ${a.x + nodeW / 2} ${a.y + nodeH} L ${b.x + nodeW / 2} ${b.y - 6}`;
          return <path key={`edge-${idx}`} d={d} fill="none" stroke={isLight ? '#0284c7' : '#22d3ee'} strokeWidth={2.3} markerEnd="url(#tfArrow)" />;
        })}

        {last && (
          <g>
            <path d={`M ${last.x + nodeW / 2} ${last.y + nodeH} L ${last.x + nodeW / 2} ${last.y + nodeH + 22}`} stroke={isLight ? '#059669' : '#34d399'} strokeWidth={2.2} markerEnd="url(#tfArrowEnd)" />
            <rect x={last.x + nodeW / 2 - 96} y={last.y + nodeH + 28} width={192} height={34} rx={17} fill={isLight ? '#059669' : '#064e3b'} stroke={isLight ? '#047857' : '#34d399'} strokeWidth={1.8} />
            <text x={last.x + nodeW / 2} y={last.y + nodeH + 49} textAnchor="middle" fill="#ffffff" fontSize={10.5} fontWeight={800}>✓ READY FOR EXAMS / JOBS!</text>
          </g>
        )}

        {steps.map((step, idx) => {
          const { x, y } = coords[idx];
          const st = LEVEL_STYLES[step.level];
          return (
            <g key={step.title} transform={`translate(${x}, ${y})`} onClick={() => onStepClick?.(step)} style={{ cursor: onStepClick ? 'pointer' : 'default' }}>
              <rect width={nodeW} height={nodeH} rx={14} fill={st.fill} stroke={st.stroke} strokeWidth={1.8} />
              <rect x={14} y={0} width={nodeW - 28} height={3} rx={2} fill={st.stroke} />
              <text x={14} y={22} fill={st.text} fontSize={9} fontWeight={800}>{step.level.toUpperCase()}</text>
              <text x={14} y={40} fill={isLight ? '#0f172a' : '#ffffff'} fontSize={11.5} fontWeight={800}>
                {step.title.length > 30 ? step.title.slice(0, 29) + '…' : step.title}
              </text>
              <text x={14} y={58} fill={isLight ? '#475569' : '#94a3b8'} fontSize={9.5}>
                {step.items.length > 36 ? step.items.slice(0, 35) + '…' : step.items}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
