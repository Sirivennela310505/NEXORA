import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  PenLine,
  Sparkles,
  X,
} from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import { saveOnboardingPreferences } from '../../api';
import {
  getInterestQuestionsForProfile,
  saveLocalInterests,
  type StudentInterestProfile,
} from '../../data/interestQuestions';
import { useIsLightTheme } from '../../utils/theme';

interface InterestSetupModalProps {
  profile: UserProfile;
  initialInterests?: StudentInterestProfile | null;
  onComplete: (interests: StudentInterestProfile) => void;
  onSkip: () => void;
}

const BUILD_STAGES = [
  'Reading your goals, strengths & challenges…',
  'Removing extra roadmaps & noisy links…',
  'Matching only the best free resources for you…',
  'Generating your clean personal career roadmap…',
];

export const InterestSetupModal: React.FC<InterestSetupModalProps> = ({
  profile,
  initialInterests,
  onComplete,
  onSkip,
}) => {
  const isLight = useIsLightTheme();
  const questions = useMemo(() => getInterestQuestionsForProfile(profile), [profile]);
  const [step, setStep] = useState(0);
  const [isBuilding3D, setIsBuilding3D] = useState(false);
  const [buildStageIdx, setBuildStageIdx] = useState(0);

  const [answers, setAnswers] = useState<{
    goalOutcome: string;
    goalCustom: string;
    subInterests: string[];
    customInterest: string;
    focusOrWeakArea: string;
    biggestChallenge: string[];
    customChallenge: string;
    preferredLanguage: string;
    dailyHours: string;
    targetTimeline: string;
  }>({
    goalOutcome: initialInterests?.goalOutcome || '',
    goalCustom: initialInterests?.goalCustom || '',
    subInterests: initialInterests?.subInterests || [],
    customInterest: initialInterests?.customInterest || '',
    focusOrWeakArea: initialInterests?.focusOrWeakArea || '',
    biggestChallenge: initialInterests?.biggestChallenge || [],
    customChallenge: initialInterests?.customChallenge || '',
    preferredLanguage: initialInterests?.preferredLanguage || 'English',
    dailyHours: initialInterests?.dailyHours || '',
    targetTimeline: initialInterests?.targetTimeline || '',
  });

  useEffect(() => {
    if (!isBuilding3D) return;
    const t1 = window.setInterval(() => {
      setBuildStageIdx((prev) => (prev < BUILD_STAGES.length - 1 ? prev + 1 : prev));
    }, 650);
    return () => window.clearInterval(t1);
  }, [isBuilding3D]);

  const q = questions[step];
  const isLast = step === questions.length - 1;

  const isAnswered = () => {
    if (q.id === 'goalOutcome') return Boolean(answers.goalOutcome || answers.goalCustom.trim());
    if (q.id === 'subInterests') return answers.subInterests.length > 0 || Boolean(answers.customInterest.trim());
    if (q.id === 'biggestChallenge') return answers.biggestChallenge.length > 0 || Boolean(answers.customChallenge.trim());
    return Boolean(answers[q.id]);
  };

  const toggleOption = (val: string) => {
    if (q.id === 'subInterests') {
      setAnswers((prev) => ({
        ...prev,
        subInterests: prev.subInterests.includes(val)
          ? prev.subInterests.filter((x) => x !== val)
          : [...prev.subInterests, val].slice(0, 3),
      }));
    } else if (q.id === 'biggestChallenge') {
      setAnswers((prev) => ({
        ...prev,
        biggestChallenge: prev.biggestChallenge.includes(val)
          ? prev.biggestChallenge.filter((x) => x !== val)
          : [...prev.biggestChallenge, val].slice(0, 3),
      }));
    } else {
      setAnswers((prev) => ({ ...prev, [q.id]: val }));
    }
  };

  const persistToBackend = async (payload: StudentInterestProfile) => {
    saveLocalInterests(profile.id, payload);
    const hoursNum = payload.dailyHours.includes('5+')
      ? 35
      : payload.dailyHours.includes('3–4') || payload.dailyHours.includes('3+')
      ? 24
      : payload.dailyHours.includes('2')
      ? 14
      : 7;

    try {
      await saveOnboardingPreferences({
        goal: payload.goalCustom?.trim() || payload.goalOutcome || profile.goalTitle,
        education_stage: profile.educationLevel,
        current_skill_level: payload.focusOrWeakArea || 'Beginner',
        known_technologies: [...payload.subInterests, payload.customInterest || ''].filter(Boolean).join(', '),
        study_time_per_week: hoursNum,
        learning_style: payload.preferredLanguage || 'Mixed',
        other_answers: JSON.stringify({ interests: payload }),
      });
    } catch {
      // Keep local personalized plan smoothly working even if offline
    }
  };

  const handleFinish = async () => {
    const result: StudentInterestProfile = {
      completed: true,
      skipped: false,
      goalOutcome: answers.goalOutcome || answers.goalCustom.trim() || questions[0].options[0].value,
      goalCustom: answers.goalCustom.trim() || undefined,
      subInterests: answers.subInterests,
      customInterest: answers.customInterest.trim() || undefined,
      focusOrWeakArea: answers.focusOrWeakArea || 'Basics Done',
      biggestChallenge: answers.biggestChallenge,
      customChallenge: answers.customChallenge.trim() || undefined,
      preferredLanguage: answers.preferredLanguage || undefined,
      dailyHours: answers.dailyHours || '2 hrs',
      targetTimeline: answers.targetTimeline.trim() || undefined,
      updatedAt: new Date().toISOString(),
    };

    setBuildStageIdx(0);
    setIsBuilding3D(true);
    const minAnimation = new Promise((resolve) => window.setTimeout(resolve, 2600));
    await Promise.all([persistToBackend(result), minAnimation]);
    onComplete(result);
  };

  const handleSkipClick = async () => {
    const skipped: StudentInterestProfile = {
      completed: false,
      skipped: true,
      goalOutcome: initialInterests?.goalOutcome || '',
      subInterests: initialInterests?.subInterests || [],
      focusOrWeakArea: initialInterests?.focusOrWeakArea || '',
      biggestChallenge: initialInterests?.biggestChallenge || [],
      dailyHours: initialInterests?.dailyHours || '2 hrs',
      preferredLanguage: initialInterests?.preferredLanguage,
      updatedAt: new Date().toISOString(),
    };
    await persistToBackend(skipped);
    onSkip();
  };

  const firstName = profile.fullName.split(' ')[0];

  /* ===== CINEMATIC 3D ROADMAP CREATION LOADER ===== */
  if (isBuilding3D) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/95 backdrop-blur-xl">
        <div className="w-full max-w-md rounded-3xl border border-cyan-400/30 bg-[#070d1b]/95 p-8 sm:p-10 text-center space-y-7 shadow-[0_0_80px_-15px_rgba(34,211,238,0.35)]">
          {/* Hardware-accelerated 3D spinning emblem + dual orbital rings */}
          <div className="nexora-3d-stage relative mx-auto h-44 w-44 flex items-center justify-center">
            <div className="absolute inset-4 rounded-full bg-cyan-500/20 blur-2xl animate-pulse" />
            <div className="nexora-3d-orbit-2" />
            <div className="nexora-3d-orbit-1" />
            <div className="nexora-3d-cube">
              <div className="nexora-3d-face nexora-3d-front flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-cyan-300" />
              </div>
              <div className="nexora-3d-face nexora-3d-back" />
              <div className="nexora-3d-face nexora-3d-right" />
              <div className="nexora-3d-face nexora-3d-left" />
              <div className="nexora-3d-face nexora-3d-top" />
              <div className="nexora-3d-face nexora-3d-bottom" />
            </div>
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-[10px] font-bold uppercase tracking-widest text-cyan-300">
              NEXORA 3D Career Engine
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Creating your career roadmap…
            </h2>
            <p className="text-xs text-cyan-200/85 min-h-[20px]">
              {BUILD_STAGES[buildStageIdx]}
            </p>
          </div>

          {/* Crisp Stage Checklist */}
          <div className="space-y-2 text-left bg-black/45 border border-white/[0.08] rounded-2xl p-4">
            {BUILD_STAGES.map((stage, idx) => (
              <div
                key={stage}
                className={`flex items-center gap-2.5 text-[11px] transition-opacity ${
                  idx <= buildStageIdx ? 'text-slate-100 opacity-100' : 'text-slate-500 opacity-45'
                }`}
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 ${
                    idx < buildStageIdx
                      ? 'text-emerald-400'
                      : idx === buildStageIdx
                      ? 'text-cyan-400 animate-pulse'
                      : 'text-slate-600'
                  }`}
                />
                <span>{stage}</span>
              </div>
            ))}
          </div>

          {/* Smooth Progress Bar */}
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 transition-all duration-500 rounded-full"
              style={{ width: `${Math.round(((buildStageIdx + 1) / BUILD_STAGES.length) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  /* ===== 6-QUESTION INTERACTIVE + FREE-TEXT SETUP ===== */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md">
      <div
        className={`w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden transition-colors ${
          isLight
            ? 'bg-white border-slate-200 text-slate-900'
            : 'bg-[#090d16] border-white/[0.12] text-white'
        }`}
      >
        {/* Header & 6-Step Bar */}
        <div
          className={`px-5 sm:px-7 pt-5 pb-4 border-b shrink-0 ${
            isLight ? 'border-slate-200 bg-slate-50/80' : 'border-white/[0.08] bg-black/35'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              Step {step + 1} of {questions.length} • {q.stepLabel}
            </span>
            <button
              type="button"
              onClick={handleSkipClick}
              className={`p-1.5 rounded-xl transition-colors ${
                isLight ? 'text-slate-400 hover:bg-slate-200 hover:text-slate-700' : 'text-slate-500 hover:bg-white/[0.08] hover:text-white'
              }`}
              aria-label="Skip personalization"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3.5 flex items-center gap-1.5">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  idx <= step
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500'
                    : isLight
                    ? 'bg-slate-200'
                    : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scrollable Question Body */}
        <div className="p-5 sm:p-7 space-y-4 overflow-y-auto flex-1">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-black tracking-tight">
              {step === 0 ? `Hi ${firstName}! ` : ''}
              {q.title}
            </h2>
            <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{q.subtitle}</p>
          </div>

          {/* Option Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {q.options.map((opt) => {
              const selected =
                q.id === 'subInterests'
                  ? answers.subInterests.includes(opt.value)
                  : q.id === 'biggestChallenge'
                  ? answers.biggestChallenge.includes(opt.value)
                  : answers[q.id] === opt.value;

              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => toggleOption(opt.value)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-start justify-between gap-2.5 ${
                    selected
                      ? isLight
                        ? 'bg-sky-50 border-sky-500 text-slate-900 shadow-sm'
                        : 'bg-cyan-500/15 border-cyan-400 text-white shadow-lg shadow-cyan-500/10'
                      : isLight
                      ? 'bg-white border-slate-200 hover:border-sky-300 text-slate-800'
                      : 'bg-black/50 border-white/[0.1] hover:border-white/25 text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold">{opt.label}</div>
                    {opt.desc && (
                      <div className={`text-[11px] mt-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                        {opt.desc}
                      </div>
                    )}
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                      selected
                        ? 'bg-cyan-400 border-cyan-400 text-black'
                        : isLight
                        ? 'border-slate-300'
                        : 'border-white/20'
                    }`}
                  >
                    {selected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Custom Free-Text Input Box */}
          {q.allowCustom && q.customField && (
            <div className="pt-1 space-y-1.5">
              <label
                className={`flex items-center gap-1.5 text-[11px] font-bold ${
                  isLight ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                <PenLine className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  {q.customField === 'targetTimeline'
                    ? 'Optional: Add your target exam / internship timeline'
                    : 'Or type your own answer in your own words (optional)'}
                </span>
              </label>
              <input
                type="text"
                value={answers[q.customField]}
                onChange={(e) => {
                  const val = e.target.value;
                  setAnswers((prev) => ({ ...prev, [q.customField!]: val }));
                }}
                placeholder={q.customPlaceholder}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none transition-colors ${
                  isLight
                    ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-sky-500'
                    : 'bg-black/70 border-white/[0.14] text-white placeholder-slate-500 focus:border-cyan-400'
                }`}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className={`px-5 sm:px-7 py-4 border-t flex items-center justify-between gap-3 shrink-0 ${
            isLight ? 'border-slate-200 bg-slate-50/70' : 'border-white/[0.08] bg-black/35'
          }`}
        >
          <div className="flex items-center gap-2">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                  isLight
                    ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                    : 'bg-white/[0.06] border-white/[0.1] text-slate-200 hover:bg-white/[0.1]'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSkipClick}
                className={`text-xs font-semibold px-2 py-2 ${
                  isLight ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-white'
                }`}
              >
                Skip for now
              </button>
            )}
          </div>

          {isLast ? (
            <button
              type="button"
              disabled={!isAnswered()}
              onClick={handleFinish}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-extrabold text-xs flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/25 disabled:opacity-40"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create My Career Roadmap</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!isAnswered()}
              onClick={() => setStep((s) => s + 1)}
              className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center gap-1.5 transition-all disabled:opacity-40"
            >
              <span>Next Question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
