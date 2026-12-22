import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer, Volume2 } from 'lucide-react';

interface FocusTimerCardProps {
  accent?: 'cyan' | 'emerald' | 'amber';
  trackLabel?: string;
}

const PRESETS = [
  { label: '25m Focus', minutes: 25 },
  { label: '45m Deep', minutes: 45 },
  { label: '50m Sprint', minutes: 50 },
  { label: '5m Break', minutes: 5 },
];

export const FocusTimerCard: React.FC<FocusTimerCardProps> = ({
  accent = 'cyan',
  trackLabel = 'Study Session',
}) => {
  const [selectedMinutes, setSelectedMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('nexora_pomodoro_count');
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setCompletedSessions((c) => {
            const next = c + 1;
            try {
              localStorage.setItem('nexora_pomodoro_count', String(next));
            } catch {
              // ignore
            }
            return next;
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const selectPreset = (mins: number) => {
    setRunning(false);
    setSelectedMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft(selectedMinutes * 60);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const totalSecs = selectedMinutes * 60;
  const progress = totalSecs > 0 ? ((totalSecs - secondsLeft) / totalSecs) * 100 : 0;

  const ringColor =
    accent === 'emerald'
      ? '#34d399'
      : accent === 'amber'
      ? '#fbbf24'
      : '#22d3ee';

  const badgeClass =
    accent === 'emerald'
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
      : accent === 'amber'
      ? 'bg-amber-500/15 text-amber-300 border-amber-500/25'
      : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/25';

  const btnClass =
    accent === 'emerald'
      ? 'bg-emerald-400 hover:bg-emerald-300 text-black'
      : accent === 'amber'
      ? 'bg-amber-400 hover:bg-amber-300 text-black'
      : 'bg-cyan-400 hover:bg-cyan-300 text-black';

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] shadow-xl flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm sm:text-base font-bold text-white">Focus Timer</h3>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badgeClass}`}>
          {completedSessions} done
        </span>
      </div>

      <div className="flex items-center gap-5">
        {/* Radial Progress Clock */}
        <div className="relative w-24 h-24 shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="6"
              fill="transparent"
            />
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke={ringColor}
              strokeWidth="6"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-base font-black text-white tracking-tight">
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider">
              {running ? 'Focus' : secondsLeft === 0 ? 'Done!' : 'Ready'}
            </span>
          </div>
        </div>

        <div className="flex-1 space-y-3 min-w-0">
          <div className="text-[11px] text-slate-400 truncate flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>{trackLabel}</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => selectPreset(p.minutes)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors border ${
                  selectedMinutes === p.minutes
                    ? 'bg-white text-black border-white'
                    : 'bg-black/60 text-slate-400 border-white/[0.08] hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all ${btnClass}`}
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{running ? 'Pause' : 'Start'}</span>
            </button>
            <button
              type="button"
              onClick={reset}
              className="p-2 rounded-xl bg-black border border-white/[0.1] text-slate-300 hover:text-white hover:border-white/25"
              aria-label="Reset timer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
