import React from 'react';
import {
  LayoutDashboard,
  GitBranch,
  BookOpen,
  BarChart3,
  Bot,
  Sliders,
  LogOut,
  Trophy,
  Award,
  Briefcase,
  ShieldCheck,
  Layers,
  FileText,
  Globe2,
  Compass,
  X,
} from 'lucide-react';
import { NexoraLogo } from '../common/NexoraLogo';
import type { UserProfile } from '../../engine/types';

interface NavGroup {
  title: string;
  items: {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[];
}

interface AppSidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  profile: UserProfile;
  onSignOut: () => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({
  activeTab,
  onSelectTab,
  profile,
  onSignOut,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const studentClass =
    profile.studentClass ||
    (profile.educationLevel === 'Class 10'
      ? '10th'
      : profile.educationLevel === 'Class 11' || profile.educationLevel === 'Class 12'
      ? 'inter'
      : 'btech');

  const navGroups: NavGroup[] =
    studentClass === '10th'
      ? [
          {
            title: 'Class 10 Workspace',
            items: [
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'c10-boards', label: 'All-India Boards', icon: Globe2, badge: '31' },
              { id: 'resources', label: 'Subjects & Resources', icon: BookOpen },
              { id: 'c10-next-steps', label: 'What Next? (11th/12th)', icon: Compass, badge: 'Guide' },
              { id: 'career', label: 'Scholarships', icon: Trophy },
              { id: 'ai-navigator', label: 'AI Mentor', icon: Bot },
            ],
          },
          {
            title: 'Account',
            items: [{ id: 'profile', label: 'Profile & Security', icon: Sliders }],
          },
        ]
      : studentClass === 'inter'
      ? [
          {
            title: 'Class 12 Workspace',
            items: [
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'inter-syllabus', label: 'Roadmap & Syllabus', icon: GitBranch, badge: profile.goalCategory === 'neet' ? 'NEET' : 'JEE' },
              { id: 'inter-resources', label: 'Resources & PYQs', icon: BookOpen },
              { id: 'inter-practice', label: 'Practice & Mocks', icon: BarChart3 },
              { id: 'inter-colleges', label: profile.goalCategory === 'neet' ? 'How to Get AIIMS' : 'How to Get IIT', icon: Award },
              { id: 'inter-next-steps', label: 'What Next? (After 12th)', icon: Compass, badge: 'Guide' },
              { id: 'ai-navigator', label: 'AI Mentor', icon: Bot },
            ],
          },
          {
            title: 'Account',
            items: [{ id: 'profile', label: 'Profile & Security', icon: Sliders }],
          },
        ]
      : [
          {
            title: 'B.Tech Workspace',
            items: [
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'learning', label: 'Learning', icon: Layers },
              { id: 'resources', label: 'Resources', icon: BookOpen },
              { id: 'internships', label: 'Internships', icon: Briefcase },
              { id: 'hackathons', label: 'Hackathons', icon: Trophy },
              { id: 'resume', label: 'ATS Resume', icon: FileText },
              { id: 'ai-navigator', label: 'AI Mentor', icon: Bot },
            ],
          },
          {
            title: 'Account',
            items: [
              { id: 'profile', label: 'Profile & Security', icon: Sliders },
            ],
          },
        ];

  const handleTabClick = (id: string) => {
    onSelectTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  const sidebarContent = (
    <div className="w-[260px] h-full bg-[#06080f] border-r border-white/[0.08] flex flex-col justify-between p-3.5 overflow-y-auto">
      <div className="space-y-5">
        {/* Brand */}
        <div className="px-2 py-2.5 flex items-center justify-between border-b border-white/[0.06]">
          <NexoraLogo size="sm" />
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1 whitespace-nowrap">
              <ShieldCheck className="w-2.5 h-2.5" />
              Portal
            </span>
            {onCloseMobile && (
              <button onClick={onCloseMobile} className="md:hidden p-1 text-slate-400 hover:text-white" aria-label="Close menu">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Profile pill */}
        <div className="px-3 py-2.5 rounded-2xl bg-zinc-950/90 border border-white/[0.07] flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-black text-xs shrink-0">
            {profile.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-white truncate">{profile.fullName}</div>
            <div className="text-[10px] font-mono text-cyan-300 truncate">
              {profile.rollNumber || studentClass.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-5">
          {navGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {group.title}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between gap-2 text-left ${
                      isActive
                        ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30 font-bold'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-300' : 'text-slate-500'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase shrink-0 ${
                        isActive ? 'bg-cyan-400 text-black' : 'bg-white/[0.06] text-slate-400'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      <div className="pt-3 border-t border-white/[0.06]">
        <button
          onClick={onSignOut}
          className="w-full py-2.5 rounded-xl bg-black/60 hover:bg-rose-500/10 border border-white/[0.07] hover:border-rose-500/30 text-xs font-semibold text-slate-400 hover:text-rose-400 transition-colors flex items-center justify-center gap-2"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:flex h-screen shrink-0 sticky top-0 z-30">{sidebarContent}</aside>
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative z-50 h-full max-w-[85vw] shadow-2xl">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
