import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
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

export const InterestSetupModal: React.FC<InterestSetupModalProps> = ({
  profile,
  initialInterests,
  onComplete,
  onSkip,
}) => {
  const isLight = useIsLightTheme();
  const questions = useMemo(() => getInterestQuestionsForProfile(profile), [profile]);
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  const [answers, setAnswers] = useState<{
    goalOutcome: string;
    subInterests: string[];
    focusOrWeakArea: string;
    dailyHours: string;
    preferredLanguage: string;
  }>({
    goalOutcome: initialInterests?.goalOutcome || '',
    subInterests: initialInterests?.subInterests || [],
    focusOrWeakArea: initialInterests?.focusOrWeakArea || '',
    dailyHours: initialInterests?.dailyHours || '',
    preferredLanguage: initialInterests?.preferredLanguage || 'English',
  });

  const q = questions[step];
  const isLast = step === questions.length - 1;

  const isAnswered = () => {
    if (q.id === 'subInterests') return answers.subInterests.length > 0;
    return Boolean(answers[q.id]);
  };

  const toggleOption = (val: string) => {
    if (q.multi && q.id === 'subInterests') {
      setAnswers((prev) => ({
        ...prev,
        subInterests: prev.subInterests.includes(val)
          ? prev.subInterests.filter((x) => x !== val)
          : [...prev.subInterests, val].slice(0, 3),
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
        goal: payload.goalOutcome || profile.goalTitle,
        education_stage: profile.educationLevel,
        current_skill_level: payload.focusOrWeakArea || 'Beginner',
        known_technologies: payload.subInterests.join(', '),
        study_time_per_week: hoursNum,
        learning_style: payload.preferredLanguage || 'Mixed',
        other_answers: JSON.stringify({ interests: payload }),
      });
    } catch {
      // Keep local personalized plan working smoothly even if network is offline
    }
  };

  const handleFinish = async () => {
    setSaving(true);
    const result: StudentInterestProfile = {
      completed: true,
      skipped: false,
      goalOutcome: answers.goalOutcome || questions[0].options[0].value,
      subInterests: answers.subInterests.length > 0 ? answers.subInterests : [questions[1]?.options[0]?.value || 'Core'],
      focusOrWeakArea: answers.focusOrWeakArea || 'Basics Done',
      dailyHours: answers.dailyHours || '2 hrs',
      preferredLanguage: answers.preferredLanguage || undefined,
      updatedAt: new Date().toISOString(),
    };
    await persistToBackend(result);
    setSaving(false);
    onComplete(result);
  };

  const handleSkipClick = async () => {
    const skipped: StudentInterestProfile = {
      completed: false,
      skipped: true,
      goalOutcome: initialInterests?.goalOutcome || '',
      subInterests: initialInterests?.subInterests || [],
      focusOrWeakArea: initialInterests?.focusOrWeakArea || '',
      dailyHours: initialInterests?.dailyHours || '2 hrs',
      preferredLanguage: initialInterests?.preferredLanguage,
      updatedAt: new Date().toISOString(),
    };
    await persistToBackend(skipped);
    onSkip();
  };

  const firstName = profile.fullName.split(' ')[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md">
      <div
        className={`w-full max-w-xl rounded-3xl border shadow-2xl overflow-hidden transition-colors ${
          isLight
            ? 'bg-white border-slate-200 text-slate-900'
            : 'bg-[#090d16] border-white/[0.12] text-white'
        }`}
      >
        {/* Top Progress Header */}
        <div className={`px-5 sm:px-7 pt-5 pb-4 border-b ${isLight ? 'border-slate-200 bg-slate-50/70' : 'border-white/[0.08] bg-black/30'}`}>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              Personalize NEXORA for {firstName}
            </span>
            <button
              type="button"
              onClick={handleSkipClick}
              className={`p-1.5 rounded-xl transition-colors ${isLight ? 'text-slate-400 hover:bg-slate-200 hover:text-slate-700' : 'text-slate-500 hover:bg-white/[0.08] hover:text-white'}`}
              aria-label="Skip personalization"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-1.5">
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
            <span className={`ml-2 text-[10.5px] font-mono font-bold shrink-0 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              {step + 1}/{questions.length}
            </span>
          </div>
        </div>

        {/* Question Body */}
        <div className="p-5 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-black tracking-tight">{q.title}</h2>
            <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{q.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {q.options.map((opt) => {
              const selected =
                q.multi && q.id === 'subInterests'
                  ? answers.subInterests.includes(opt.value)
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

          {/* Footer Buttons */}
          <div className={`pt-4 border-t flex items-center justify-between gap-3 ${isLight ? 'border-slate-200' : 'border-white/[0.08]'}`}>
            <div className="flex items-center gap-2">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                    isLight
                      ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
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
                  className={`text-xs font-semibold px-2 py-2 ${isLight ? 'text-slate-500 hover:text-slate-800' : 'text-slate-400 hover:text-white'}`}
                >
                  Explore all instead
                </button>
              )}
            </div>

            {isLast ? (
              <button
                type="button"
                disabled={!isAnswered() || saving}
                onClick={handleFinish}
                className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-40"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{saving ? 'Building Plan...' : 'Build My Personalized Plan'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={!isAnswered()}
                onClick={() => setStep((s) => s + 1)}
                className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center gap-1.5 transition-all disabled:opacity-40"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
