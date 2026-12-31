import React, { useCallback, useEffect, useState } from 'react';
import { getDashboardSummary, type DashboardSummary } from '../../api';
import type { UserProfile } from '../../engine/types';
import { Class10Dashboard } from './Class10Dashboard';
import { InterDashboard } from './InterDashboard';
import { BTechDashboard } from './BTechDashboard';

import type { StudentInterestProfile } from '../../data/interestQuestions';

interface DashboardViewProps {
  profile: UserProfile;
  onNavigate: (tabId: string, payload?: any) => void;
  onUpdateProfile?: (updated: UserProfile) => void;
  interests?: StudentInterestProfile | null;
  onEditInterests?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  onNavigate,
  interests = null,
  onEditInterests,
}) => {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  const loadSummary = useCallback(async () => {
    try {
      const data = await getDashboardSummary();
      setSummary(data);
    } catch {
      // Keep UI functional with fallback counts if API is unreachable
    }
  }, []);

  useEffect(() => {
    loadSummary();
  }, [loadSummary, profile.id]);

  const studentClass =
    profile.studentClass ||
    (profile.educationLevel === 'Class 10'
      ? '10th'
      : profile.educationLevel === 'Class 11' || profile.educationLevel === 'Class 12'
      ? 'inter'
      : 'btech');

  if (studentClass === '10th') {
    return (
      <Class10Dashboard
        profile={profile}
        summary={summary}
        onNavigate={onNavigate}
        onRefreshSummary={loadSummary}
        interests={interests}
        onEditInterests={onEditInterests}
      />
    );
  }

  if (studentClass === 'inter') {
    return (
      <InterDashboard
        profile={profile}
        summary={summary}
        onNavigate={onNavigate}
        onRefreshSummary={loadSummary}
        interests={interests}
        onEditInterests={onEditInterests}
      />
    );
  }

  return (
    <BTechDashboard
      profile={profile}
      summary={summary}
      onNavigate={onNavigate}
      onRefreshSummary={loadSummary}
      interests={interests}
      onEditInterests={onEditInterests}
    />
  );
};
