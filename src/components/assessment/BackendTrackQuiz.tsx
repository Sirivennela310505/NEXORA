import React, { useEffect, useState } from 'react';
import {
  BrainCircuit,
  CheckCircle2,
  History,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  getAssessmentHistory,
  startAssessment,
  submitAssessment,
} from '../../api';
import type { UserProfile } from '../../engine/types';

interface BackendQuestion {
  id: number;
  subject?: string;
  difficulty?: string;
  content: string;
  options: string[];
}

interface ReviewItem {
  question_id: number;
  selected_answer: string;
  correct_option: string;
  is_correct: boolean;
  explanation?: string;
}

interface BackendResult {
  assessment_id: number;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  feedback: string;
  review: ReviewItem[];
}

interface BackendTrackQuizProps {
  profile: UserProfile;
}

export const BackendTrackQuiz: React.FC<BackendTrackQuizProps> = ({ profile }) => {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [assessmentId, setAssessmentId] = useState<number | null>(null);
  const [quizTitle, setQuizTitle] = useState('');
  const [questions, setQuestions] = useState<BackendQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<BackendResult | null>(null);
  const [history, setHistory] = useState<any[]>([]);

  const loadHistory = async () => {
    try {
      const h = await getAssessmentHistory();
      setHistory(h.filter((item) => item.completed_at));
    } catch {
      // ignore if offline
    }
  };

  useEffect(() => {
    loadHistory();
  }, [profile.id]);

  const handleStart = async () => {
    setErrorMsg('');
    setResult(null);
    setAnswers({});
    setLoading(true);
    try {
      const domain =
        profile.studentClass === 'btech' ? profile.btechDomain : undefined;
      const res = await startAssessment(domain);
      setAssessmentId(res.assessment_id);
      setQuizTitle(res.title);
      setQuestions(res.questions || []);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to start quiz. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!assessmentId) return;
    setSubmitting(true);
    setErrorMsg('');
    try {
      const ordered = questions.map((q) => answers[q.id] || '');
      const res = await submitAssessment(assessmentId, ordered);
      setResult(res);
      loadHistory();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to submit quiz.');
    } finally {
      setSubmitting(false);
    }
  };

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 text-slate-100">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-cyan-950/35 via-zinc-950 to-zinc-950 border border-cyan-500/25 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3 h-3" />
            Server-Graded • Zero Answer Leak
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            {profile.studentClass === '10th'
              ? 'Class 10 Board Diagnostic Quiz'
              : profile.studentClass === 'inter'
              ? `${profile.goalCategory === 'neet' ? 'NEET UG' : 'JEE Main / Adv'} Practice Quiz`
              : `${(profile.btechDomain || 'CSE').toUpperCase()} Technical Skill Quiz`}
          </h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Questions are served directly from NEXORA's database for your exact class & track and graded securely on the backend with full explanations.
          </p>
        </div>

        <button
          onClick={handleStart}
          disabled={loading}
          className="px-5 py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center gap-2 shrink-0 self-start shadow-lg shadow-cyan-500/25 disabled:opacity-60"
        >
          {questions.length > 0 && !result ? (
            <RotateCcw className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4 fill-current" />
          )}
          <span>{loading ? 'Loading Quiz...' : questions.length > 0 ? 'Start Fresh Quiz' : 'Start Live Quiz'}</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* Active Quiz Questions */}
      {questions.length > 0 && !result && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="font-bold text-white flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-cyan-400" />
              {quizTitle}
            </span>
            <span>
              Answered: <strong className="text-cyan-300">{answeredCount}/{questions.length}</strong>
            </span>
          </div>

          {questions.map((q, idx) => (
            <div key={q.id} className="p-5 sm:p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-300 uppercase">
                  Q{idx + 1} • {q.subject || 'Core'}
                </span>
                {q.difficulty && (
                  <span className="text-[10px] font-mono text-slate-400">{q.difficulty}</span>
                )}
              </div>

              <h3 className="text-sm sm:text-base font-bold text-white leading-snug">{q.content}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                      className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all ${
                        selected
                          ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-md shadow-cyan-500/15'
                          : 'bg-black/60 border-white/[0.08] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={submitting || answeredCount === 0}
              className="px-7 py-3.5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-black font-extrabold text-xs shadow-lg shadow-emerald-500/25 disabled:opacity-50"
            >
              {submitting ? 'Grading on Server...' : `Submit Quiz (${answeredCount}/${questions.length})`}
            </button>
          </div>
        </div>
      )}

      {/* Results & Detailed Explanations */}
      {result && (
        <div className="space-y-4">
          <div className={`p-6 rounded-3xl border space-y-2 ${
            result.passed
              ? 'bg-emerald-500/10 border-emerald-500/30'
              : 'bg-amber-500/10 border-amber-500/30'
          }`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Official Server Result
                </div>
                <div className="text-3xl font-black text-white mt-0.5">
                  {result.score}/{result.total} ({result.percentage}%)
                </div>
              </div>
              <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase ${
                result.passed ? 'bg-emerald-400 text-black' : 'bg-amber-400 text-black'
              }`}>
                {result.passed ? 'Passed' : 'Needs Review'}
              </span>
            </div>
            <p className="text-xs text-slate-200">{result.feedback}</p>
          </div>

          <div className="space-y-3">
            {questions.map((q, idx) => {
              const rev = result.review.find((r) => r.question_id === q.id);
              if (!rev) return null;
              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-3xl bg-zinc-950 border space-y-2 ${
                    rev.is_correct ? 'border-emerald-500/25' : 'border-rose-500/25'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {rev.is_correct ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1.5">
                      <div className="text-xs sm:text-sm font-bold text-white">
                        Q{idx + 1}. {q.content}
                      </div>
                      <div className="text-[11px] text-slate-300">
                        Your answer:{' '}
                        <strong className={rev.is_correct ? 'text-emerald-300' : 'text-rose-300'}>
                          {rev.selected_answer || 'Unanswered'}
                        </strong>
                        {!rev.is_correct && (
                          <>
                            {' '}• Correct:{' '}
                            <strong className="text-emerald-300">{rev.correct_option}</strong>
                          </>
                        )}
                      </div>
                      {rev.explanation && (
                        <p className="text-[11px] text-slate-400 bg-black/60 p-2.5 rounded-xl border border-white/[0.06]">
                          <strong className="text-cyan-300">Explanation:</strong> {rev.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Past Attempt History */}
      {history.length > 0 && (
        <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <History className="w-4 h-4 text-cyan-400" />
            Saved Quiz History
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {history.slice(0, 6).map((h) => (
              <div key={h.id} className="p-3 rounded-2xl bg-black/60 border border-white/[0.07] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{h.title}</div>
                  <div className="text-[10px] text-slate-500">
                    {new Date(h.completed_at).toLocaleDateString()}
                  </div>
                </div>
                <span className={`text-xs font-black font-mono shrink-0 ${
                  (h.score || 0) >= 60 ? 'text-emerald-400' : 'text-amber-400'
                }`}>
                  {h.score ?? 0}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
