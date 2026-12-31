import { useEffect, useState } from 'react';
import { ArrowLeft, Home, ChevronRight, Menu, ShieldCheck, Sun, Moon } from 'lucide-react';
import { applyTheme, getSavedTheme, type ThemeMode } from './utils/theme';
import { StudentPortalFrontPage } from './components/auth/StudentPortalFrontPage';
import { AppSidebar } from './components/layout/AppSidebar';
import { DashboardView } from './components/dashboard/DashboardView';
import { RoadmapView } from './components/roadmap/RoadmapView';
import { BackendTrackQuiz } from './components/assessment/BackendTrackQuiz';
import { ClassOpportunitiesView } from './components/career/ClassOpportunitiesView';
import { WhatIfView } from './components/whatif/WhatIfView';
import { AINavigatorView } from './components/ai/AINavigatorView';
import { ProfileView } from './components/profile/ProfileView';
import { StudentStudyDiary } from './components/diary/StudentStudyDiary';
import { BackendResourcesView } from './components/resources/BackendResourcesView';
import { PerformanceAnalyticsView } from './components/analytics/PerformanceAnalyticsView';
import { SkillsToLearnView } from './components/btech/SkillsToLearnView';
import { DailyRoadmapView } from './components/btech/DailyRoadmapView';
import { BTechLearningView } from './components/btech/BTechLearningView';
import { BTechResourcesHub } from './components/btech/BTechResourcesHub';
import { HackathonsView } from './components/btech/HackathonsView';
import { InternshipsJobsView } from './components/btech/InternshipsJobsView';
import { ATSResumeTemplateView } from './components/btech/ATSResumeTemplateView';
import { Class12SyllabusView } from './components/inter/Class12SyllabusView';
import { Class12ResourcesView } from './components/inter/Class12ResourcesView';
import { Class12PracticeView } from './components/inter/Class12PracticeView';
import { Class12CollegesView } from './components/inter/Class12CollegesView';
import { Class10StateBoardsView } from './components/class10/Class10StateBoardsView';
import { Class10ResourcesView } from './components/class10/Class10ResourcesView';
import { WhatNextGuideView } from './components/guidance/WhatNextGuideView';

import { getMe, getOnboardingPreferences, getToken, logoutUser, setToken, type BackendUser } from './api';
import { buildUserProfileFromBackend } from './engine/profileFactory';
import type { UserProfile } from './engine/types';
import { getUserProfile, saveUserProfile } from './engine/storage';
import { InterestSetupModal } from './components/onboarding/InterestSetupModal';
import {
  loadLocalInterests,
  parseInterestsFromOnboarding,
  saveLocalInterests,
  type StudentInterestProfile,
} from './data/interestQuestions';

export function App() {
  const [currentUserProfile, setCurrentUserProfile] = useState<UserProfile | null>(null);
  const [checkingSession, setCheckingSession] = useState<boolean>(Boolean(getToken()));

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [tabHistory, setTabHistory] = useState<string[]>(['dashboard']);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => getSavedTheme());
  const [studentInterests, setStudentInterests] = useState<StudentInterestProfile | null>(null);
  const [showInterestModal, setShowInterestModal] = useState<boolean>(false);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const loadInterestsForUser = async (profileId: string) => {
    const local = loadLocalInterests(profileId);
    if (local) {
      setStudentInterests(local);
    }
    try {
      const ob = await getOnboardingPreferences();
      const parsed = parseInterestsFromOnboarding(ob?.other_answers);
      if (parsed) {
        saveLocalInterests(profileId, parsed);
        setStudentInterests(parsed);
        if (!parsed.completed && !parsed.skipped) {
          setShowInterestModal(true);
        }
        return;
      }
    } catch {
      // Fallback cleanly to local state
    }
    if (!local || (!local.completed && !local.skipped)) {
      setShowInterestModal(true);
    }
  };

  const hydrateFromBackendUser = (user: BackendUser) => {
    const profileId = `usr_${user.id}`;
    const existingLocal = getUserProfile(profileId);
    const built = buildUserProfileFromBackend(user);
    if (existingLocal && existingLocal.studentClass === user.student_class && existingLocal.btechDomain === (user.btech_domain || undefined)) {
      const merged: UserProfile = {
        ...existingLocal,
        fullName: user.full_name,
        email: user.email,
        rollNumber: user.roll_number || existingLocal.rollNumber,
        studentClass: user.student_class,
        boardOrStream: user.board_or_stream || existingLocal.boardOrStream,
        examTrack: user.exam_track || existingLocal.examTrack,
        btechDomain: user.btech_domain || existingLocal.btechDomain,
        yearOrGrade: user.year_or_grade || existingLocal.yearOrGrade,
        institution: user.institution || existingLocal.institution,
      };
      saveUserProfile(merged);
      setCurrentUserProfile(merged);
    } else {
      saveUserProfile(built);
      setCurrentUserProfile(built);
    }
    loadInterestsForUser(profileId);
  };

  // Restore secure JWT session on refresh
  useEffect(() => {
    const token = getToken();
    if (!token) {
      setCheckingSession(false);
      return;
    }
    getMe()
      .then((user) => {
        hydrateFromBackendUser(user);
      })
      .catch(() => {
        setToken(null);
        setCurrentUserProfile(null);
      })
      .finally(() => setCheckingSession(false));
  }, []);

  const handleLoginSuccess = (user: BackendUser) => {
    hydrateFromBackendUser(user);
    setActiveTab('dashboard');
    setTabHistory(['dashboard']);
    triggerToast(
      `Welcome, ${user.full_name}! Opening your ${user.student_class.toUpperCase()} portal${user.roll_number ? ` (${user.roll_number})` : ''}.`
    );
  };

  const handleSignOut = async () => {
    await logoutUser();
    setCurrentUserProfile(null);
    setStudentInterests(null);
    setShowInterestModal(false);
    setActiveTab('dashboard');
    setTabHistory(['dashboard']);
    triggerToast('You have been securely signed out.');
  };

  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    saveUserProfile(updatedProfile);
    setCurrentUserProfile(updatedProfile);
    if (updatedProfile.lastPathUpdateReason) {
      triggerToast(updatedProfile.lastPathUpdateReason);
    }
  };

  const handleNavigateWithPayload = (tabId: string, _payload?: any) => {
    setTabHistory((prev) => (prev[prev.length - 1] === tabId ? prev : [...prev, tabId]));
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBack = () => {
    if (tabHistory.length > 1) {
      const next = [...tabHistory];
      next.pop();
      setTabHistory(next);
      setActiveTab(next[next.length - 1]);
    } else {
      setActiveTab('dashboard');
    }
  };

  const getTabLabel = (id: string) => {
    switch (id) {
      case 'dashboard': return 'Dashboard';
      case 'learning': return 'Learning';
      case 'skills': return 'Skills to Learn';
      case 'daily-roadmap': return 'Daily Roadmap';
      case 'roadmap': return 'Journey Mind Map';
      case 'resources': return currentUserProfile?.studentClass === 'btech' ? 'Free Resources' : 'Free Resources & Guide';
      case 'hackathons': return 'Hackathons';
      case 'internships': return 'Internships';
      case 'resume': return 'ATS Resume';
      case 'inter-syllabus': return 'Roadmap & Syllabus';
      case 'inter-resources': return 'Resources & PYQs';
      case 'inter-practice': return 'Practice & Mocks';
      case 'inter-colleges': return currentUserProfile?.goalCategory === 'neet' ? 'How to Get AIIMS' : 'How to Get IIT';
      case 'c10-boards': return 'All-India Class 10 Boards';
      case 'c10-next-steps': return 'What Next After 10th?';
      case 'inter-next-steps': return 'What Next After 12th?';
      case 'diary': return 'Study Diary & Notes';
      case 'analytics': return 'Quizzes & Progress';
      case 'assessments': return 'Skill Quizzes';
      case 'career': return currentUserProfile?.studentClass === 'btech' ? 'Jobs & Internships' : 'Exams & Scholarships';
      case 'whatif': return 'What-If Simulator';
      case 'ai-navigator': return 'AI Tutor';
      case 'profile': return 'Profile & Security';
      default: return id;
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#03060d] flex items-center justify-center text-slate-300 text-xs font-semibold gap-3">
        <ShieldCheck className="w-5 h-5 text-cyan-400 animate-pulse" />
        <span>Verifying secure student session...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-slate-100 selection:bg-cyan-500 selection:text-black">
      {toastMessage && (
        <div className="fixed bottom-4 left-3 right-3 sm:left-auto sm:bottom-6 sm:right-6 z-50 sm:max-w-md p-3.5 sm:p-4 rounded-2xl bg-zinc-900 border border-cyan-400/40 text-xs text-slate-200 shadow-2xl shadow-cyan-500/20 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <strong className="text-white font-semibold">NEXORA Portal</strong>
          </div>
          <p className="mt-1 text-slate-300">{toastMessage}</p>
        </div>
      )}

      {!currentUserProfile ? (
        <StudentPortalFrontPage
          onLoginSuccess={handleLoginSuccess}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      ) : (
        <div className="flex h-[100dvh] w-full overflow-hidden bg-black text-slate-100">
          <AppSidebar
            activeTab={activeTab}
            onSelectTab={handleNavigateWithPayload}
            profile={currentUserProfile}
            onSignOut={handleSignOut}
            isOpenMobile={isMobileMenuOpen}
            onCloseMobile={() => setIsMobileMenuOpen(false)}
          />

          <main className="flex-1 h-[100dvh] overflow-y-auto overflow-x-hidden bg-black flex flex-col min-w-0">
            {/* Top Workspace Bar */}
            <div className="sticky top-0 z-40 h-14 shrink-0 bg-black/90 backdrop-blur-md border-b border-white/[0.08] px-3 sm:px-7 flex items-center justify-between gap-2 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="md:hidden p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/[0.1] text-slate-300 shrink-0"
                  aria-label="Open menu"
                >
                  <Menu className="w-4 h-4 text-cyan-400" />
                </button>

                {activeTab !== 'dashboard' ? (
                  <button
                    onClick={handleGoBack}
                    className="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/[0.1] hover:border-cyan-400 text-xs font-bold text-white flex items-center gap-1 sm:gap-1.5 transition-all shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4 text-cyan-400" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium shrink-0">
                    <Home className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="font-bold text-white sm:font-medium sm:text-slate-400">NEXORA</span>
                    <span className="hidden sm:inline text-slate-500">• Dashboard</span>
                  </div>
                )}

                {activeTab !== 'dashboard' && (
                  <>
                    <span className="sm:hidden text-xs font-bold text-cyan-400 truncate max-w-[140px]">
                      {getTabLabel(activeTab)}
                    </span>
                    <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
                      <button onClick={() => handleNavigateWithPayload('dashboard')} className="hover:text-white">
                        Dashboard
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                      <span className="text-cyan-400 font-bold">{getTabLabel(activeTab)}</span>
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 sm:gap-3 text-[11px] shrink-0">
                <button
                  onClick={toggleTheme}
                  className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/[0.1] text-slate-200 font-bold flex items-center gap-1.5 transition-colors"
                  title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
                  aria-label="Toggle light and dark theme"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-sky-600" />}
                  <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
                </button>
                {currentUserProfile.rollNumber && (
                  <span className="hidden sm:inline font-mono text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                    {currentUserProfile.rollNumber}
                  </span>
                )}
                <span className="hidden lg:inline text-slate-400 truncate max-w-[240px]">
                  {currentUserProfile.goalTitle}
                </span>
              </div>
            </div>

            <div className="px-3 sm:px-7 py-4 sm:py-6 flex-1 min-w-0">
              {activeTab === 'dashboard' && (
                <DashboardView
                  profile={currentUserProfile}
                  onNavigate={handleNavigateWithPayload}
                  onUpdateProfile={handleUpdateProfile}
                  interests={studentInterests}
                  onEditInterests={() => setShowInterestModal(true)}
                />
              )}

              {activeTab === 'learning' && (
                <BTechLearningView
                  profile={currentUserProfile}
                  onNavigate={handleNavigateWithPayload}
                />
              )}

              {activeTab === 'skills' && (
                <SkillsToLearnView
                  profile={currentUserProfile}
                  onNavigate={handleNavigateWithPayload}
                />
              )}

              {activeTab === 'daily-roadmap' && (
                <DailyRoadmapView
                  profile={currentUserProfile}
                  onNavigate={handleNavigateWithPayload}
                />
              )}

              {activeTab === 'hackathons' && (
                <HackathonsView profile={currentUserProfile} />
              )}

              {activeTab === 'internships' && (
                <InternshipsJobsView
                  profile={currentUserProfile}
                  onNavigate={handleNavigateWithPayload}
                />
              )}

              {activeTab === 'resume' && (
                <ATSResumeTemplateView
                  profile={currentUserProfile}
                />
              )}

              {activeTab === 'inter-syllabus' && (
                <Class12SyllabusView profile={currentUserProfile} />
              )}

              {activeTab === 'inter-resources' && (
                <Class12ResourcesView profile={currentUserProfile} />
              )}

              {activeTab === 'inter-practice' && (
                <Class12PracticeView profile={currentUserProfile} />
              )}

              {activeTab === 'inter-colleges' && (
                <Class12CollegesView profile={currentUserProfile} />
              )}

              {activeTab === 'c10-boards' && (
                <Class10StateBoardsView myBoardStr={currentUserProfile.boardOrStream} />
              )}

              {activeTab === 'c10-next-steps' && (
                <WhatNextGuideView
                  profile={currentUserProfile}
                  stage="10th"
                  onNavigate={handleNavigateWithPayload}
                />
              )}

              {activeTab === 'inter-next-steps' && (
                <WhatNextGuideView
                  profile={currentUserProfile}
                  stage="12th"
                  onNavigate={handleNavigateWithPayload}
                />
              )}

              {activeTab === 'roadmap' && (
                <RoadmapView
                  profile={currentUserProfile}
                  onUpdateProfile={handleUpdateProfile}
                  onLaunchAssessment={(skillId) => handleNavigateWithPayload('assessments', { autoStartSkillId: skillId })}
                />
              )}

              {activeTab === 'resources' && (
                currentUserProfile.studentClass === 'btech'
                  ? <BTechResourcesHub profile={currentUserProfile} />
                  : currentUserProfile.studentClass === '10th'
                  ? <Class10ResourcesView profile={currentUserProfile} />
                  : <BackendResourcesView profile={currentUserProfile} />
              )}

              {activeTab === 'diary' && (
                <StudentStudyDiary profile={currentUserProfile} />
              )}

              {activeTab === 'analytics' && (
                <PerformanceAnalyticsView
                  profile={currentUserProfile}
                  onLaunchAssessment={(skillId) => handleNavigateWithPayload('assessments', { autoStartSkillId: skillId })}
                />
              )}

              {activeTab === 'assessments' && (
                <BackendTrackQuiz profile={currentUserProfile} />
              )}

              {activeTab === 'career' && (
                <ClassOpportunitiesView profile={currentUserProfile} />
              )}

              {activeTab === 'whatif' && (
                <WhatIfView profile={currentUserProfile} />
              )}

              {activeTab === 'ai-navigator' && (
                <AINavigatorView
                  profile={currentUserProfile}
                  onNavigate={handleNavigateWithPayload}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileView
                  profile={currentUserProfile}
                  onUpdateProfile={handleUpdateProfile}
                  onResetOnboarding={handleSignOut}
                />
              )}
            </div>
          </main>
          {showInterestModal && currentUserProfile && (
            <InterestSetupModal
              profile={currentUserProfile}
              initialInterests={studentInterests}
              onComplete={(saved) => {
                setStudentInterests(saved);
                setShowInterestModal(false);
                triggerToast('Personalized roadmap & "For You" recommendations updated!');
              }}
              onSkip={() => {
                setStudentInterests((prev) => ({
                  completed: false,
                  skipped: true,
                  goalOutcome: prev?.goalOutcome || '',
                  subInterests: prev?.subInterests || [],
                  focusOrWeakArea: prev?.focusOrWeakArea || '',
                  biggestChallenge: prev?.biggestChallenge || [],
                  dailyHours: prev?.dailyHours || '2 hrs',
                }));
                setShowInterestModal(false);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
