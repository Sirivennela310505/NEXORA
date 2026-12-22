import type { BackendUser } from '../api';
import { generatePersonalizedRoadmap } from './adaptiveEngine';
import { initializeSkillsForGoal } from './skillGapEngine';
import type { EducationLevel, GoalCategory, UserProfile } from './types';
import { mapBTechDomainLabel } from '../data/platformDatasets';

export function buildUserProfileFromBackend(user: BackendUser): UserProfile {
  const sc = user.student_class || 'btech';
  let educationLevel: EducationLevel = 'Undergraduate';
  let goalCategory: GoalCategory = 'swe';
  let goalTitle = 'B.Tech Engineering Career';
  let branchOrStream = '';

  if (sc === '10th') {
    educationLevel = 'Class 10';
    goalCategory = 'academic';
    branchOrStream = `${user.board_or_stream || 'CBSE'} Board`;
    goalTitle = `Class 10 ${user.board_or_stream || 'Board'} — ${user.exam_track || '95%+ Excellence'}`;
  } else if (sc === 'inter') {
    educationLevel = (user.year_or_grade || '').includes('11') ? 'Class 11' : 'Class 12';
    const isNeet =
      (user.exam_track || '').toLowerCase().includes('neet') ||
      (user.board_or_stream || '').toLowerCase().includes('bipc');
    goalCategory = isNeet ? 'neet' : 'jee';
    branchOrStream = `${user.board_or_stream || (isNeet ? 'BiPC' : 'MPC')} • ${user.year_or_grade || 'Inter'}`;
    goalTitle = user.exam_track || (isNeet ? 'NEET UG Medical Mastery' : 'JEE Main & Advanced');
  } else {
    educationLevel = 'Undergraduate';
    const domain = user.btech_domain || 'cse';
    const domainLabel = mapBTechDomainLabel(domain);
    branchOrStream = `${domainLabel} • ${user.year_or_grade || 'B.Tech'}`;
    if (domain === 'ai_ml') {
      goalCategory = 'ai_ml';
    } else {
      goalCategory = 'swe';
    }
    goalTitle = `${domainLabel} — Placement & Jobs`;
  }

  const skills = initializeSkillsForGoal(goalCategory, {}, educationLevel);

  const partial: Partial<UserProfile> = {
    id: `usr_${user.id}`,
    fullName: user.full_name,
    email: user.email,
    createdAt: user.created_at || new Date().toISOString(),
    onboardingCompleted: true,
    educationLevel,
    branchOrStream,
    studentClass: sc,
    rollNumber: user.roll_number || undefined,
    boardOrStream: user.board_or_stream || undefined,
    examTrack: user.exam_track || undefined,
    btechDomain: user.btech_domain || undefined,
    yearOrGrade: user.year_or_grade || undefined,
    institution: user.institution || undefined,
    goalCategory,
    goalTitle,
    goalNaturalLanguage: `NEXORA student track for ${goalTitle}.`,
    dailyAvailabilityMinutes: sc === '10th' ? 90 : 120,
    learningPreference: 'Mixed',
    struggles: [],
    skills,
    baselineDiagnosticCompleted: false,
    assessmentHistory: [],
    pathVersion: 2,
    feedbackLog: [],
  };

  const roadmap = generatePersonalizedRoadmap(partial);
  if (roadmap[0]) roadmap[0].status = 'in_progress';
  if (roadmap[1]) roadmap[1].status = 'unlocked';

  return {
    ...partial,
    activeRoadmap: roadmap,
  } as UserProfile;
}
