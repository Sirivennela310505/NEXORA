import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Clock, Plus, Trash2, Target } from 'lucide-react';
import {
  createStudyTask,
  deleteStudyTask,
  fetchStudyTasks,
  updateStudyTask,
  type BackendTask,
} from '../../api';

interface SyncedTasksPanelProps {
  heading?: string;
  accentClass?: string;
  onTasksChange?: () => void;
}

export const SyncedTasksPanel: React.FC<SyncedTasksPanelProps> = ({
  heading = "Today's Study Targets",
  accentClass = 'text-cyan-400',
  onTasksChange,
}) => {
  const [tasks, setTasks] = useState<BackendTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState('');
  const [newMinutes, setNewMinutes] = useState(30);
  const [adding, setAdding] = useState(false);

  const load = async () => {
    try {
      const data = await fetchStudyTasks();
      setTasks(data);
    } catch {
      // ignore silently if offline
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleToggle = async (task: BackendTask) => {
    const next = !task.completed;
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: next } : t)));
    try {
      await updateStudyTask(task.id, { completed: next });
      onTasksChange?.();
    } catch {
      setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: !next } : t)));
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setAdding(true);
    try {
      const created = await createStudyTask({
        title: newTitle.trim(),
        category: 'custom',
        duration_minutes: newMinutes,
      });
      setTasks((prev) => [...prev, created]);
      setNewTitle('');
      onTasksChange?.();
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (taskId: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    try {
      await deleteStudyTask(taskId);
      onTasksChange?.();
    } catch {
      load();
    }
  };

  const completed = tasks.filter((t) => t.completed).length;
  const pct = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Target className={`w-4 h-4 ${accentClass}`} />
            <h3 className="text-base font-bold text-white">{heading}</h3>
          </div>
          <p className="text-xs text-slate-400">
            Synced securely to your student account • {completed}/{tasks.length} completed ({pct}%)
          </p>
        </div>

        <div className="w-full sm:w-44 h-2 rounded-full bg-zinc-900 overflow-hidden border border-white/[0.06]">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-xs text-slate-500 py-4">Loading your saved targets...</div>
      ) : (
        <div className="space-y-2.5">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                task.completed
                  ? 'bg-emerald-500/[0.06] border-emerald-500/25'
                  : 'bg-black/60 border-white/[0.07] hover:border-white/[0.16]'
              }`}
            >
              <button
                type="button"
                onClick={() => handleToggle(task)}
                className="flex items-center gap-3 text-left flex-1 min-w-0"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-500 shrink-0" />
                )}
                <span
                  className={`text-xs sm:text-sm font-medium truncate ${
                    task.completed ? 'line-through text-slate-400' : 'text-slate-100'
                  }`}
                >
                  {task.title}
                </span>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-900 text-[10px] text-slate-400 border border-white/[0.06]">
                  <Clock className="w-3 h-3" />
                  {task.duration_minutes}m
                </span>
                <button
                  type="button"
                  onClick={() => handleDelete(task.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  aria-label="Delete task"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a custom study target..."
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-black border border-white/[0.1] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
        />
        <select
          value={newMinutes}
          onChange={(e) => setNewMinutes(Number(e.target.value))}
          className="px-3 py-2.5 rounded-xl bg-black border border-white/[0.1] text-xs text-slate-200 focus:border-cyan-400 outline-none"
        >
          <option value={20}>20 min</option>
          <option value={30}>30 min</option>
          <option value={45}>45 min</option>
          <option value={60}>60 min</option>
          <option value={90}>90 min</option>
        </select>
        <button
          type="submit"
          disabled={adding || !newTitle.trim()}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </form>
    </div>
  );
};
