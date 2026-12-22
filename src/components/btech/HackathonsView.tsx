import React, { useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  Code2,
  ExternalLink,
  Search,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';

interface AnnualHackathon {
  id: string;
  title: string;
  organizer: string;
  usualWindow: string;
  mode: 'National' | 'Online' | 'Hybrid' | 'Global';
  prize: string;
  teamSize: string;
  eligibility: string;
  whyImportant: string;
  officialUrl: string;
  mustWatch?: boolean;
}

const TRACKER_PLATFORMS = [
  { name: 'Unstop', desc: 'Track upcoming India college & corporate hackathons', url: 'https://unstop.com/hackathons' },
  { name: 'Devfolio', desc: 'Browse active & upcoming builder hackathons', url: 'https://devfolio.co/hackathons' },
  { name: 'MLH', desc: 'Monthly beginner-friendly global hackathons', url: 'https://mlh.io/events' },
  { name: 'Devpost', desc: 'Global AI/Cloud sponsored challenges', url: 'https://devpost.com/hackathons' },
  { name: 'HackerEarth', desc: 'Corporate hiring hackathons & code sprints', url: 'https://www.hackerearth.com/challenges/hackathon/' },
];

const ANNUAL_MUST_WATCH_HACKATHONS: AnnualHackathon[] = [
  { id: 'sih', title: 'Smart India Hackathon (SIH)', organizer: 'Ministry of Education & AICTE', usualWindow: 'Every Year: Aug – Dec', mode: 'National', prize: '₹1,00,000+ per PS', teamSize: '6 Members', eligibility: 'All B.Tech Students in India', whyImportant: 'India’s biggest student hackathon — huge resume weight for campus placements & Govt recognition.', officialUrl: 'https://www.sih.gov.in/', mustWatch: true },
  { id: 'flipkart-grid', title: 'Flipkart GRiD', organizer: 'Flipkart', usualWindow: 'Every Year: July – Sept', mode: 'Hybrid', prize: '₹1.5L+ & Direct PPIs', teamSize: '2 – 3 Members', eligibility: 'B.Tech / M.Tech All Branches', whyImportant: 'Top performers directly land SDE internships & full-time interviews at Flipkart.', officialUrl: 'https://unstop.com/', mustWatch: true },
  { id: 'amazon-ml', title: 'Amazon ML Challenge', organizer: 'Amazon India', usualWindow: 'Every Year: Aug – Oct', mode: 'Online', prize: '₹1L + Applied Science PPIs', teamSize: '3 – 4 Members', eligibility: 'Pre-Final & Final Year', whyImportant: 'The #1 annual ML hackathon in India with direct interview fast-tracks at Amazon.', officialUrl: 'https://unstop.com/', mustWatch: true },
  { id: 'hackwithinfy', title: 'HackWithInfy', organizer: 'Infosys', usualWindow: 'Every Year: March – July', mode: 'Hybrid', prize: '₹2L + SP / DSE Roles', teamSize: 'Individual / Team', eligibility: 'Final Year B.Tech', whyImportant: 'Opens ₹9.5+ LPA Specialist Programmer offers directly via coding rounds.', officialUrl: 'https://www.infosys.com/careers/hackwithinfy.html', mustWatch: true },
  { id: 'tcs-codevita', title: 'TCS CodeVita', organizer: 'Tata Consultancy Services', usualWindow: 'Every Year: Aug – Jan', mode: 'Global', prize: '$20,000+ & Direct Offers', teamSize: 'Individual', eligibility: 'All Engineering Students', whyImportant: 'World’s largest coding competition — strong global rank gets TCS Digital/Prime interviews.', officialUrl: 'https://codevita.tcsapps.com/', mustWatch: true },
  { id: 'google-sol', title: 'Google Solution Challenge', organizer: 'Google Developer Groups (GDG)', usualWindow: 'Every Year: Jan – April', mode: 'Global', prize: '$3,000+ & Google Mentors', teamSize: '1 – 4 Members', eligibility: 'University Students Worldwide', whyImportant: 'Global Google recognition + strong portfolio project aligned with real impact.', officialUrl: 'https://developers.google.com/community/gdsc-solution-challenge' },
  { id: 'imagine-cup', title: 'Microsoft Imagine Cup', organizer: 'Microsoft', usualWindow: 'Every Year: Oct – May', mode: 'Global', prize: '$100,000 + Azure Credits', teamSize: 'Up to 4 Members', eligibility: 'Students Age 18+', whyImportant: 'Global startup-style showcase for AI, Cloud & student-built products.', officialUrl: 'https://imaginecup.microsoft.com/' },
  { id: 'nasa-space', title: 'NASA Space Apps Challenge', organizer: 'NASA & Global Partners', usualWindow: 'Every Year: October', mode: 'Global', prize: 'Global Awards & Badges', teamSize: '1 – 6 Members', eligibility: 'Open to All Students', whyImportant: 'Prestigious 48-hour global innovation hackathon great for AI, data & hardware.', officialUrl: 'https://www.spaceappschallenge.org/' },
  { id: 'gsoc', title: 'Google Summer of Code (GSoC)', organizer: 'Google Open Source', usualWindow: 'Every Year: Feb – Aug', mode: 'Global', prize: '$1,500 – $3,300 Stipend', teamSize: 'Individual', eligibility: 'Students & Beginners 18+', whyImportant: 'Gold-standard global open-source program — makes your resume stand out worldwide.', officialUrl: 'https://summerofcode.withgoogle.com/', mustWatch: true },
  { id: 'ethindia', title: 'ETHIndia & Devfolio Season', organizer: 'Devfolio', usualWindow: 'Every Year: Rolling / Dec', mode: 'Hybrid', prize: '$100,000+ Sponsor Bounties', teamSize: '1 – 4 Members', eligibility: 'Students & Builders', whyImportant: 'Travel grants, mentorship, sponsor bounties & startup founder networking.', officialUrl: 'https://devfolio.co/hackathons' },
  { id: 'meta-hc', title: 'Meta Hacker Cup', organizer: 'Meta', usualWindow: 'Every Year: Sept – Nov', mode: 'Global', prize: '$20,000+ & Finalist Badges', teamSize: 'Individual', eligibility: 'Open Worldwide', whyImportant: 'Premier algorithmic contest sharpening competitive programming speed.', officialUrl: 'https://www.facebook.com/codingcompetitions/hacker-cup' },
  { id: 'icpc', title: 'ICPC (Intl. Collegiate Programming)', organizer: 'ICPC Foundation', usualWindow: 'Every Year: Sept – Dec', mode: 'Global', prize: 'Global Prestige & Medals', teamSize: '3 Members', eligibility: 'University Students', whyImportant: 'The "Olympics of Programming" — respected by every FAANG & HFT recruiter.', officialUrl: 'https://icpc.global/' },
];

export const HackathonsView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [modeFilter, setModeFilter] = useState('All');

  const filtered = useMemo(() => {
    return ANNUAL_MUST_WATCH_HACKATHONS.filter((h) => {
      const okMode = modeFilter === 'All' || h.mode === modeFilter;
      const q = search.trim().toLowerCase();
      const okQ = !q || h.title.toLowerCase().includes(q) || h.organizer.toLowerCase().includes(q);
      return okMode && okQ;
    });
  }, [search, modeFilter]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-slate-100">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-zinc-950 border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[10px] font-bold uppercase">
            <Trophy className="w-3 h-3" />
            Annual Flagship Calendar
          </span>
          <h1 className="text-2xl font-black text-white">Every Year — Don’t Miss These Top Hackathons</h1>
          <p className="text-xs text-slate-400">
            Bookmark these recurring flagship competitions by their usual month window and check the tracker portals below for exact registration dates.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search event..."
              className="w-full sm:w-44 pl-9 pr-3 py-2 rounded-xl bg-black border border-white/[0.1] text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>
          <div className="flex gap-1 bg-black p-1 rounded-xl border border-white/[0.08]">
            {['All', 'National', 'Global', 'Hybrid', 'Online'].map((m) => (
              <button
                key={m}
                onClick={() => setModeFilter(m)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${modeFilter === m ? 'bg-white text-black' : 'text-slate-400 hover:text-white'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Why Hackathons Matter */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          { icon: Code2, title: 'Real Projects Fast', desc: 'Ship a full working prototype in 24–48 hours.', color: 'text-cyan-400' },
          { icon: Briefcase, title: 'Direct PPIs & Offers', desc: 'Many flagship contests directly unlock SDE/ML interviews.', color: 'text-emerald-400' },
          { icon: Users, title: 'Network & Teamwork', desc: 'Build with strong peers, mentors & recruiters.', color: 'text-purple-400' },
          { icon: Sparkles, title: 'Resume Proof', desc: 'Finalist badges stand out over ordinary course certificates.', color: 'text-amber-400' },
        ].map((w) => {
          const Icon = w.icon;
          return (
            <div key={w.title} className="p-4 rounded-2xl bg-zinc-950 border border-white/[0.08] space-y-1.5">
              <Icon className={`w-5 h-5 ${w.color}`} />
              <div className="text-sm font-bold text-white">{w.title}</div>
              <p className="text-[11px] text-slate-400">{w.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Where to Check Exact Live Opening Dates */}
      <section className="space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
          Check Currently Open Registrations On These Platforms
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TRACKER_PLATFORMS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 rounded-2xl bg-zinc-950 border border-white/[0.08] hover:border-amber-400/50 transition-all space-y-1 group"
            >
              <div className="text-sm font-bold text-white flex items-center justify-between group-hover:text-amber-300">
                <span>{p.name}</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">{p.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Annual Must-Watch List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((h) => (
          <div key={h.id} className="p-5 rounded-3xl bg-zinc-950 border border-white/[0.08] hover:border-amber-400/40 transition-all flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-[10px] font-bold text-amber-300 uppercase border border-amber-500/25">
                  {h.mustWatch ? '★ Don’t Miss • ' : ''}{h.mode}
                </span>
                <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  {h.prize}
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{h.title}</h3>
                <p className="text-xs text-slate-400">{h.organizer}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-[11px] text-cyan-300 font-semibold">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{h.usualWindow}</span>
                <span className="flex items-center gap-1 text-slate-300 font-normal"><Users className="w-3.5 h-3.5 text-slate-500" />{h.teamSize}</span>
              </div>
              <p className="text-xs text-slate-300 bg-black/60 p-3 rounded-xl border border-white/[0.06]">
                {h.whyImportant}
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 truncate">{h.eligibility}</span>
              <a
                href={h.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-white hover:bg-amber-300 text-black font-bold text-xs flex items-center gap-1.5 shrink-0"
              >
                <span>Official Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
