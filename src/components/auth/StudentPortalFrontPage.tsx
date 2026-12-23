import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  Film,
  GraduationCap,
  Lock,
  Mail,
  Moon,
  Pause,
  Play,
  School,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import { NexoraLogo } from '../common/NexoraLogo';
import {
  checkBackendHealth,
  getDatasetStats,
  loginUser,
  registerUser,
  type BackendUser,
} from '../../api';
import {
  BTECH_DOMAINS_LIST,
  type BTechDomainKey,
  type StudentClassType,
} from '../../data/platformDatasets';
import { INDIA_CLASS10_BOARDS } from '../../data/class10StatesData';
import { StudentPrep3DScene, type SceneMode } from './StudentPrep3DScene';

interface StudentPortalFrontPageProps {
  onLoginSuccess: (user: BackendUser) => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

const PASSWORD_RULES = [
  { label: '8+ chars', test: (p: string) => p.length >= 8 },
  { label: 'Uppercase', test: (p: string) => /[A-Z]/.test(p) },
  { label: 'Lowercase', test: (p: string) => /[a-z]/.test(p) },
  { label: 'Number', test: (p: string) => /\d/.test(p) },
  { label: 'Symbol', test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export const StudentPortalFrontPage: React.FC<StudentPortalFrontPageProps> = ({
  onLoginSuccess,
  theme = 'dark',
  onToggleTheme,
}) => {
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [regStep, setRegStep] = useState<1 | 2>(1);
  const [registeredReceipt, setRegisteredReceipt] = useState<BackendUser | null>(null);

  // Backend live indicator & dataset counts
  const [serverOnline, setServerOnline] = useState<boolean | null>(null);
  const [liveStats, setLiveStats] = useState<{
    skills: number;
    resources: number;
    opportunities: number;
    questions: number;
  } | null>(null);

  // 3D student preparation reel controls
  const [sceneMode, setSceneMode] = useState<SceneMode>('reel');
  const [scenePlaying, setScenePlaying] = useState(true);
  const [activeSceneLabel, setActiveSceneLabel] = useState('B.Tech • Coding, AI/ML & Career Studio');

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Academic fields
  const [studentClass, setStudentClass] = useState<StudentClassType>('btech');
  const [boardOrStream, setBoardOrStream] = useState<string>('CBSE');
  const [examTrack, setExamTrack] = useState<string>('JEE Main & Advanced');
  const [btechDomain, setBtechDomain] = useState<BTechDomainKey>('cse');
  const [yearOrGrade, setYearOrGrade] = useState<string>('3rd Year B.Tech');
  const [institution, setInstitution] = useState<string>('');

  // Status feedback
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Subtle 3D mouse parallax
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    checkBackendHealth().then(setServerOnline);
    getDatasetStats().then(setLiveStats).catch(() => {});
  }, []);

  // Reset contextual academic defaults when class switches
  const handleSelectClass = (next: StudentClassType) => {
    setStudentClass(next);
    if (next === '10th') {
      setBoardOrStream('CBSE (All India)');
      setExamTrack('95%+ Board Topper');
      setYearOrGrade('Class 10');
    } else if (next === 'inter') {
      setBoardOrStream('MPC');
      setExamTrack('JEE Main & Advanced');
      setYearOrGrade('2nd Year Inter (12th)');
    } else {
      setBoardOrStream('B.Tech');
      setExamTrack('Campus Placements & Jobs');
      setBtechDomain('cse');
      setYearOrGrade('3rd Year B.Tech');
    }
  };

  // Ambient 3D floating particles overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.9 + 0.7,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0) n.x = canvas.width;
        if (n.x > canvas.width) n.x = 0;
        if (n.y < 0) n.y = canvas.height;
        if (n.y > canvas.height) n.y = 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${n.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.11})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      frameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const passwordScore = useMemo(
    () => PASSWORD_RULES.filter((r) => r.test(password)).length,
    [password]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    setParallax({ x, y });
  };

  const switchMode = (nextMode: 'signin' | 'register') => {
    setMode(nextMode);
    setRegStep(1);
    setErrorMsg('');
    setSuccessMsg('');
    setRegisteredReceipt(null);
  };

  const validateStep1 = (): boolean => {
    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return false;
    }
    if (passwordScore < 5) {
      setErrorMsg('Please create a strong password meeting all 5 requirements.');
      return false;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return false;
    }
    if (!agreeTerms) {
      setErrorMsg('Please accept the academic privacy and security terms.');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    setErrorMsg('');
    if (validateStep1()) {
      setRegStep(2);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!validateStep1()) {
      setRegStep(1);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await registerUser({
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
        confirm_password: confirmPassword,
        student_class: studentClass,
        board_or_stream: boardOrStream,
        exam_track: examTrack,
        btech_domain: studentClass === 'btech' ? btechDomain : undefined,
        year_or_grade: yearOrGrade,
        institution: institution.trim() || undefined,
      });

      setRegisteredReceipt(res.user);
      setSuccessMsg(res.message);
      setPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setErrorMsg(err?.message || 'Registration failed. Please check if the backend server is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim() || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await loginUser({
        email: email.trim().toLowerCase(),
        password,
      });
      onLoginSuccess(res.user);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to sign in. Please verify your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLight = theme === 'light';

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative min-h-screen w-full overflow-x-hidden flex flex-col transition-colors duration-300 ${
        isLight
          ? 'bg-gradient-to-br from-[#e8f4ff] via-[#f5f3ff] to-[#e6fffa] text-slate-900'
          : 'bg-[#03060d] text-slate-100'
      }`}
    >
      {/* 3D Student Preparation Video Background (Real-Time WebGL Three.js Reel + Studio Depth Backdrop) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {isLight ? (
          <>
            {/* Bright Colorful Daylight Gradient Orbs */}
            <div className="absolute -top-32 -left-24 w-[620px] h-[620px] rounded-full bg-sky-300/45 blur-[110px]" />
            <div className="absolute top-1/4 -right-24 w-[580px] h-[580px] rounded-full bg-indigo-300/40 blur-[110px]" />
            <div className="absolute -bottom-32 left-1/3 w-[560px] h-[560px] rounded-full bg-emerald-200/45 blur-[110px]" />
          </>
        ) : (
          <div
            className="absolute -inset-6 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${-parallax.x * 0.6}px, ${-parallax.y * 0.6}px, 0)`,
            }}
          >
            <img
              src="/nexora-3d-campus.jpg"
              alt="NEXORA 3D Campus Backdrop"
              className="w-full h-full object-cover object-center animate-ken-burns opacity-28"
            />
          </div>
        )}

        {/* Cinematic Real-Time 3D Student Preparation Scene */}
        <div className={`absolute inset-0 w-full h-full ${isLight ? 'opacity-90' : 'opacity-100'}`}>
          <StudentPrep3DScene
            mode={sceneMode}
            isPlaying={scenePlaying}
            theme={theme}
            onAutoSceneChange={setActiveSceneLabel}
          />
        </div>

        {/* Theme-aware Scrim */}
        {isLight ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-sky-50/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-white/45" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#02050c]/94 via-[#030712]/62 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#02050c]/88 via-transparent to-[#02050c]/55" />
          </>
        )}
        <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full ${isLight ? 'opacity-20' : 'opacity-35'}`} />
      </div>

      {/* Minimal Clean Top Header */}
      <header
        className={`sticky top-0 z-30 w-full border-b backdrop-blur-xl transition-colors ${
          isLight
            ? 'bg-white/85 border-slate-200/90 shadow-sm'
            : 'bg-black/45 border-white/[0.08]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 shrink-0 scale-90 sm:scale-100 origin-left">
            <NexoraLogo size="md" />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div
              className={`hidden md:flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold border ${
                isLight
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {serverOnline === false ? 'API Offline' : 'Secure Student Portal'}
              </span>
            </div>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                  isLight
                    ? 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-700'
                    : 'bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.1] text-slate-200'
                }`}
                title={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
                aria-label="Toggle theme"
              >
                {isLight ? <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />}
                <span className="hidden sm:inline">{isLight ? 'Dark' : 'Light'}</span>
              </button>
            )}

            <button
              onClick={() => switchMode('signin')}
              className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition-all border whitespace-nowrap ${
                mode === 'signin'
                  ? isLight
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-black border-white shadow-lg'
                  : isLight
                  ? 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  : 'text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border-white/[0.1]'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => switchMode('register')}
              className="px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 whitespace-nowrap"
            >
              Register
            </button>
          </div>
        </div>
      </header>

      {/* Main Clean Centered Auth Stage */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-3 sm:px-8 py-5 sm:py-8 lg:py-10 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 w-full items-center">
          {/* Mobile-only compact branded header + 3D mode switcher */}
          <div className="lg:hidden w-full max-w-lg mx-auto text-center space-y-2.5 pt-1">
            <h2
              className={`text-2xl font-black tracking-tight leading-tight ${
                isLight ? 'text-slate-900' : 'text-white'
              }`}
            >
              One platform.{' '}
              <span
                className={`bg-clip-text text-transparent ${
                  isLight
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600'
                    : 'bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300'
                }`}
              >
                Built for your class.
              </span>
            </h2>
            <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-black/65 backdrop-blur-xl border border-white/[0.12] overflow-x-auto no-scrollbar max-w-full">
              <button
                type="button"
                onClick={() => setScenePlaying((p) => !p)}
                className="p-1.5 rounded-xl bg-cyan-400 text-black shrink-0"
                aria-label={scenePlaying ? 'Pause 3D Scene' : 'Play 3D Scene'}
              >
                {scenePlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
              </button>
              {[
                { id: 'reel' as SceneMode, label: 'Auto 3D' },
                { id: 'boards' as SceneMode, label: '10th' },
                { id: 'jee_neet' as SceneMode, label: 'JEE/NEET' },
                { id: 'btech' as SceneMode, label: 'B.Tech' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSceneMode(tab.id)}
                  className={`px-2.5 py-1 rounded-xl text-[10.5px] font-bold whitespace-nowrap transition-all ${
                    sceneMode === tab.id ? 'bg-white text-black' : 'text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* LEFT: Clean Glassmorphic Sign In / Register Portal */}
          <div className="lg:col-span-6 xl:col-span-5 w-full max-w-lg mx-auto lg:mx-0">
            <div className="rounded-2xl sm:rounded-3xl bg-[#070b14]/88 backdrop-blur-2xl border border-white/[0.12] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)] p-4 sm:p-8 space-y-4 sm:space-y-5 animate-fade-in">
              {/* Portal Header */}
              <div className="space-y-1.5 text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
                  <Lock className="w-3 h-3" />
                  <span>Encrypted Academic Access</span>
                </div>
                <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-white">
                  {registeredReceipt
                    ? 'Registration Complete'
                    : mode === 'signin'
                    ? 'Sign in to NEXORA'
                    : regStep === 1
                    ? 'Create Student Account'
                    : 'Select Your Class & Track'}
                </h1>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {registeredReceipt
                    ? 'Your personalized academic dashboard and student ID are ready.'
                    : mode === 'signin'
                    ? 'Access your personalized 10th, Inter (JEE/NEET), or B.Tech workspace.'
                    : regStep === 1
                    ? 'Register once with a strong password. Next, choose your class for a tailored portal.'
                    : 'We customize your entire dashboard, roadmap, quizzes, and resources strictly for your class.'}
                </p>
              </div>

              {/* Segmented Sign In / Register Switcher */}
              {!registeredReceipt && (
                <div className="grid grid-cols-2 p-1 rounded-2xl bg-black/60 border border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => switchMode('signin')}
                    className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
                      mode === 'signin'
                        ? 'bg-white text-black shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className={`py-2.5 text-xs font-bold rounded-xl transition-all ${
                      mode === 'register'
                        ? 'bg-cyan-400 text-black shadow-md shadow-cyan-500/25'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Register
                  </button>
                </div>
              )}

              {/* Alerts */}
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/12 border border-rose-500/35 text-rose-200 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {successMsg && !registeredReceipt && (
                <div className="p-3 rounded-xl bg-emerald-500/12 border border-emerald-500/35 text-emerald-200 text-xs flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* REGISTRATION SUCCESS RECEIPT -> SIGN IN NEXT */}
              {registeredReceipt ? (
                <div className="space-y-4 animate-fade-in">
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{registeredReceipt.full_name}</div>
                        <div className="text-[11px] text-emerald-300">{registeredReceipt.email}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-emerald-500/20">
                      <div className="p-2 rounded-xl bg-black/40">
                        <div className="text-slate-400">Student ID</div>
                        <div className="font-mono font-bold text-cyan-300">
                          {registeredReceipt.roll_number || 'Assigned'}
                        </div>
                      </div>
                      <div className="p-2 rounded-xl bg-black/40">
                        <div className="text-slate-400">Class / Track</div>
                        <div className="font-bold text-white uppercase">
                          {registeredReceipt.student_class}
                          {registeredReceipt.btech_domain
                            ? ` • ${registeredReceipt.btech_domain}`
                            : registeredReceipt.exam_track
                            ? ` • ${registeredReceipt.exam_track}`
                            : ''}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const savedEmail = registeredReceipt.email;
                      setRegisteredReceipt(null);
                      setMode('signin');
                      setEmail(savedEmail);
                      setErrorMsg('');
                      setSuccessMsg('Account verified! Enter your password below to sign in.');
                    }}
                    className="w-full py-3.5 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/25"
                  >
                    <span>Proceed to Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : mode === 'signin' ? (
                /* SIGN IN FORM */
                <form onSubmit={handleSignInSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                      <input
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="student@college.edu"
                        className="w-full pl-10 pr-3 py-2.5 text-xs bg-black/60 border border-white/[0.12] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Password</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full pl-10 pr-10 py-2.5 text-xs bg-black/60 border border-white/[0.12] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/25 disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'Verifying Credentials...' : 'Sign In to Student Portal'}</span>
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      Rate-limited & bcrypt protected
                    </span>
                    <button
                      type="button"
                      onClick={() => switchMode('register')}
                      className="text-cyan-400 hover:text-cyan-300 font-semibold"
                    >
                      New student? Register
                    </button>
                  </div>
                </form>
              ) : (
                /* 2-STEP REGISTER FORM */
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  {/* Step Progress Indicator */}
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                    <div
                      className={`flex-1 h-1.5 rounded-full transition-colors ${
                        regStep >= 1 ? 'bg-cyan-400' : 'bg-white/10'
                      }`}
                    />
                    <div
                      className={`flex-1 h-1.5 rounded-full transition-colors ${
                        regStep >= 2 ? 'bg-cyan-400' : 'bg-white/10'
                      }`}
                    />
                    <span className="text-slate-400 shrink-0">Step {regStep}/2</span>
                  </div>

                  {regStep === 1 ? (
                    <div className="space-y-3.5 animate-fade-in">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-300">Full Name</label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="e.g. Ananya Reddy"
                            className="w-full pl-10 pr-3 py-2.5 text-xs bg-black/60 border border-white/[0.12] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-300">Email Address</label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full pl-10 pr-3 py-2.5 text-xs bg-black/60 border border-white/[0.12] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-300">Password</label>
                          <div className="relative">
                            <Lock className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
                            <input
                              type={showPassword ? 'text' : 'password'}
                              required
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Strong password"
                              className="w-full pl-9 pr-8 py-2.5 text-xs bg-black/60 border border-white/[0.12] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
                            >
                              {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-300">Confirm Password</label>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter password"
                            className="w-full px-3 py-2.5 text-xs bg-black/60 border border-white/[0.12] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>

                      {/* Real-time Password Strength Meter */}
                      <div className="space-y-1.5">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <div
                              key={lvl}
                              className={`h-1 flex-1 rounded-full transition-colors ${
                                passwordScore >= lvl
                                  ? passwordScore <= 2
                                    ? 'bg-rose-500'
                                    : passwordScore <= 4
                                    ? 'bg-amber-400'
                                    : 'bg-emerald-400'
                                  : 'bg-white/10'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px]">
                          {PASSWORD_RULES.map((rule) => {
                            const ok = rule.test(password);
                            return (
                              <span
                                key={rule.label}
                                className={ok ? 'text-emerald-400 font-semibold' : 'text-slate-500'}
                              >
                                {ok ? '✓' : '•'} {rule.label}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <label className="flex items-center gap-2 text-[11px] text-slate-400 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={agreeTerms}
                          onChange={(e) => setAgreeTerms(e.target.checked)}
                          className="rounded border-zinc-700 bg-zinc-900 accent-cyan-400"
                        />
                        <span>I agree to the secure Student Data & Privacy Policy.</span>
                      </label>

                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="w-full py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/25"
                      >
                        <span>Continue: Select Class (10th / Inter / B.Tech)</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    /* STEP 2: CLASS & DOMAIN SELECTION */
                    <div className="space-y-3.5 animate-fade-in">
                      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                        {[
                          { id: '10th' as StudentClassType, label: '10th', sub: 'Boards', icon: BookOpen },
                          { id: 'inter' as StudentClassType, label: '12th / Inter', sub: 'JEE / NEET', icon: Award },
                          { id: 'btech' as StudentClassType, label: 'B.Tech', sub: 'Jobs & Skills', icon: Cpu },
                        ].map((item) => {
                          const Icon = item.icon;
                          const active = studentClass === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelectClass(item.id)}
                              className={`p-2 sm:p-3 rounded-2xl border text-left transition-all flex flex-col gap-1 sm:gap-1.5 min-w-0 ${
                                active
                                  ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-lg shadow-cyan-500/15'
                                  : 'bg-black/50 border-white/[0.1] text-slate-400 hover:border-white/25 hover:text-white'
                              }`}
                            >
                              <Icon className={`w-4 h-4 ${active ? 'text-cyan-400' : 'text-slate-500'}`} />
                              <div>
                                <div className="text-xs font-extrabold leading-tight">{item.label}</div>
                                <div className="text-[10px] opacity-80">{item.sub}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Conditional Fields for 10th */}
                      {studentClass === '10th' && (
                        <div className="grid grid-cols-1 gap-3">
                          <div className="space-y-1">
                            <label className="text-[11px] font-semibold text-slate-300">
                              Select Your Exact Board (National / State)
                            </label>
                            <select
                              value={boardOrStream}
                              onChange={(e) => setBoardOrStream(e.target.value)}
                              className="w-full px-3 py-2.5 text-xs bg-black/70 border border-white/[0.12] rounded-xl text-white focus:border-cyan-400 outline-none"
                            >
                              {INDIA_CLASS10_BOARDS.map((b) => {
                                const val = `${b.code} (${b.state})`;
                                return (
                                  <option key={`${b.state}-${b.code}`} value={val}>
                                    {b.state} — {b.code} ({b.examWindow})
                                  </option>
                                );
                              })}
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[11px] font-semibold text-slate-300">Set Your Board Exam Target</label>
                            <select
                              value={examTrack}
                              onChange={(e) => setExamTrack(e.target.value)}
                              className="w-full px-3 py-2.5 text-xs bg-black/70 border border-white/[0.12] rounded-xl text-white focus:border-cyan-400 outline-none"
                            >
                              <option value="95%+ Board Topper">95%+ / State Topper Target</option>
                              <option value="90%+ Distinction">90%+ / Distinction Target</option>
                              <option value="10/10 GPA Target">10 / 10 GPA Target</option>
                              <option value="Foundation JEE/NEET">Board + JEE / NEET Foundation</option>
                              <option value="Olympiads & Scholarships">Board + Olympiads &amp; Scholarships</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Conditional Fields for 12th / Inter */}
                      {studentClass === 'inter' && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[11px] font-semibold text-slate-300">Stream &amp; Goal</label>
                              <select
                                value={boardOrStream}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setBoardOrStream(val);
                                  if (val === 'BiPC') setExamTrack('NEET UG (AIIMS / MBBS)');
                                  else if (val === 'MPC') setExamTrack('JEE Main & Advanced (IIT / NIT)');
                                  else setExamTrack('Inter Boards + State CET');
                                }}
                                className="w-full px-3 py-2.5 text-xs bg-black/70 border border-white/[0.12] rounded-xl text-white focus:border-cyan-400 outline-none"
                              >
                                <option value="MPC">MPC — JEE (IIT / NIT)</option>
                                <option value="BiPC">BiPC — NEET (AIIMS / MBBS)</option>
                                <option value="MEC">MEC / Commerce / CET</option>
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[11px] font-semibold text-slate-300">Current Class</label>
                              <select
                                value={yearOrGrade}
                                onChange={(e) => setYearOrGrade(e.target.value)}
                                className="w-full px-3 py-2.5 text-xs bg-black/70 border border-white/[0.12] rounded-xl text-white focus:border-cyan-400 outline-none"
                              >
                                <option value="Class 12 (2nd Yr Inter)">Class 12 (2nd Yr Inter)</option>
                                <option value="Class 11 (1st Yr Inter)">Class 11 (1st Yr Inter)</option>
                                <option value="Dropper / Long-Term">Dropper / Long-Term</option>
                              </select>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[11px] font-semibold text-slate-300">Target Exam</label>
                            <select
                              value={examTrack}
                              onChange={(e) => setExamTrack(e.target.value)}
                              className="w-full px-3 py-2.5 text-xs bg-black/70 border border-white/[0.12] rounded-xl text-white focus:border-cyan-400 outline-none"
                            >
                              <option value="JEE Main & Advanced (IIT / NIT)">JEE Main &amp; Advanced (IIT / NIT)</option>
                              <option value="JEE Main">JEE Main Only (NIT / IIIT)</option>
                              <option value="NEET UG (AIIMS / MBBS)">NEET UG (AIIMS / MBBS)</option>
                              <option value="Inter Boards + EAMCET/CET">Inter Boards + State CET</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Conditional Fields for B.Tech */}
                      {studentClass === 'btech' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1 sm:col-span-2">
                            <label className="text-[11px] font-semibold text-slate-300">Engineering Domain / Branch</label>
                            <select
                              value={btechDomain}
                              onChange={(e) => setBtechDomain(e.target.value as BTechDomainKey)}
                              className="w-full px-3 py-2.5 text-xs bg-black/70 border border-white/[0.12] rounded-xl text-white focus:border-cyan-400 outline-none"
                            >
                              {BTECH_DOMAINS_LIST.map((d) => (
                                <option key={d.key} value={d.key}>
                                  {d.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="space-y-1 sm:col-span-2">
                            <label className="text-[11px] font-semibold text-slate-300">Current Year</label>
                            <select
                              value={yearOrGrade}
                              onChange={(e) => setYearOrGrade(e.target.value)}
                              className="w-full px-3 py-2.5 text-xs bg-black/70 border border-white/[0.12] rounded-xl text-white focus:border-cyan-400 outline-none"
                            >
                              <option value="1st Year B.Tech">1st Year B.Tech</option>
                              <option value="2nd Year B.Tech">2nd Year B.Tech</option>
                              <option value="3rd Year B.Tech">3rd Year B.Tech</option>
                              <option value="4th Year B.Tech">4th Year B.Tech</option>
                              <option value="Recent Graduate">Recent Graduate</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Institution (optional) */}
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-slate-300">
                          School / College Name <span className="text-slate-500">(optional)</span>
                        </label>
                        <div className="relative">
                          <School className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                          <input
                            type="text"
                            value={institution}
                            onChange={(e) => setInstitution(e.target.value)}
                            placeholder={studentClass === '10th' ? 'e.g. Kendriya Vidyalaya' : 'e.g. JNTU / VIT / Narayana'}
                            className="w-full pl-9 pr-3 py-2 text-xs bg-black/60 border border-white/[0.12] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setRegStep(1)}
                          className="px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-semibold text-slate-200 flex items-center gap-1.5"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/25 disabled:opacity-60"
                        >
                          <GraduationCap className="w-4 h-4" />
                          <span>{isSubmitting ? 'Creating Student ID...' : 'Complete Registration'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* RIGHT: Clean Open Showcase over Live 3D Student Preparation Video */}
          <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-between items-end text-right min-h-[540px] py-2 select-none">
            {/* Subtle Live Platform Metrics Pill */}
            <div className="flex flex-wrap justify-end gap-2 pointer-events-none">
              {[
                { label: 'Skills', val: liveStats?.skills ?? 38 },
                { label: 'Resources', val: liveStats?.resources ?? 42 },
                { label: 'Opportunities', val: liveStats?.opportunities ?? 18 },
                { label: 'Quiz Qs', val: liveStats?.questions ?? 39 },
              ].map((s) => (
                <div
                  key={s.label}
                  className="px-3 py-1.5 rounded-2xl bg-black/55 backdrop-blur-xl border border-white/[0.12] flex items-center gap-1.5"
                >
                  <span className="text-xs font-black text-cyan-300 font-mono">{s.val}+</span>
                  <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wide">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Bottom Live 3D Scene Caption & Reel Controls */}
            <div className="max-w-lg space-y-4">
              <div className="space-y-2.5 pointer-events-none animate-float-slow">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-xl border border-cyan-400/35 text-[11px] font-bold text-cyan-300 shadow-lg shadow-cyan-500/10">
                  <Film className="w-3.5 h-3.5 animate-pulse" />
                  <span>{activeSceneLabel}</span>
                </div>

                <h2
                  className={`text-3xl xl:text-4xl font-black tracking-tight leading-tight ${
                    isLight
                      ? 'text-slate-900 drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)]'
                      : 'text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]'
                  }`}
                >
                  One platform.<br />
                  <span
                    className={`bg-clip-text text-transparent ${
                      isLight
                        ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600'
                        : 'bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300'
                    }`}
                  >
                    Built for your exact class.
                  </span>
                </h2>
              </div>

              {/* Interactive 3D Video Reel Controller */}
              <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/[0.14] shadow-2xl">
                <button
                  type="button"
                  onClick={() => setScenePlaying((p) => !p)}
                  className="p-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black transition-colors"
                  title={scenePlaying ? 'Pause 3D Scene' : 'Play 3D Scene'}
                  aria-label={scenePlaying ? 'Pause 3D Scene' : 'Play 3D Scene'}
                >
                  {scenePlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                </button>

                {[
                  { id: 'reel' as SceneMode, label: 'Auto 3D' },
                  { id: 'boards' as SceneMode, label: '10th' },
                  { id: 'jee_neet' as SceneMode, label: 'JEE / NEET' },
                  { id: 'btech' as SceneMode, label: 'B.Tech' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSceneMode(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                      sceneMode === tab.id
                        ? 'bg-white text-black shadow-md'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* SCROLLABLE DETAILED "ABOUT NEXORA" GUIDE (Multi-Section Showcase) */}
      <div
        className={`relative z-10 border-t backdrop-blur-xl transition-colors ${
          isLight
            ? 'bg-white/92 border-slate-200 text-slate-900'
            : 'bg-[#050912]/90 border-white/[0.08] text-slate-100'
        }`}
      >
        {/* SECTION 1: HOW IT WORKS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span
              className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                isLight
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25'
              }`}
            >
              How NEXORA Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Your complete academic journey, crystal clear.
            </h2>
            <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              No random playlists, no confusion. Scroll down to explore everything inside NEXORA before you register.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Register Your Class & Goal',
                desc: 'Create a secure account and choose your exact stage: Class 10 Board, Class 12 / Inter (MPC • JEE or BiPC • NEET), or B.Tech (7 engineering domains).',
                color: isLight ? 'from-sky-50 to-blue-50 border-sky-200 text-sky-700' : 'from-sky-950/50 to-zinc-950 border-sky-500/25 text-sky-300',
              },
              {
                num: '02',
                title: 'Follow Connected Flowcharts',
                desc: 'Open your dashboard to see your entire journey as a clickable SVG flowchart — from 1st Year to 4th Year, Boards to IIT/AIIMS, and DSA to Interviews.',
                color: isLight ? 'from-purple-50 to-indigo-50 border-purple-200 text-purple-700' : 'from-purple-950/50 to-zinc-950 border-purple-500/25 text-purple-300',
              },
              {
                num: '03',
                title: 'Practice, Check Resume & Launch',
                desc: 'Study verified free resources, practice on LeetCode/GFG/MARKS, upload your PDF resume for ATS scoring, track hackathons & land opportunities.',
                color: isLight ? 'from-emerald-50 to-teal-50 border-emerald-200 text-emerald-700' : 'from-emerald-950/50 to-zinc-950 border-emerald-500/25 text-emerald-300',
              },
            ].map((step) => (
              <div
                key={step.num}
                className={`p-7 rounded-3xl bg-gradient-to-br border space-y-3 ${step.color}`}
              >
                <div className="text-3xl font-black font-mono opacity-85">{step.num}</div>
                <h3 className={`text-lg font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  {step.title}
                </h3>
                <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: THREE DETAILED TRACK PORTALS */}
        <section className={`border-t ${isLight ? 'border-slate-200 bg-gradient-to-b from-sky-50/60 to-purple-50/50' : 'border-white/[0.06] bg-black/40'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span
                className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                  isLight
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                }`}
              >
                3 Tailored Student Portals
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Everything You Get — By Class
              </h2>
            </div>

            <div className="space-y-6">
              {/* CLASS 10 */}
              <div
                className={`p-7 sm:p-9 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${
                  isLight
                    ? 'bg-white border-emerald-200 shadow-lg shadow-emerald-500/5'
                    : 'bg-zinc-950/90 border-emerald-500/25'
                }`}
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 font-bold text-xs">
                    <BookOpen className="w-4 h-4" />
                    Class 10 Board Portal
                  </div>
                  <h3 className="text-2xl font-black">Score 95%+ &amp; Choose Your Stream Wisely</h3>
                  <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Strictly focused on 10th board preparation — no distracting college or job jargon.
                  </p>
                </div>
                <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  {[
                    'Subject cards with Marks Weightage (Math, Phy, Chem, Bio, SST, English)',
                    'High-yield NCERT chapters & 95%+ presentation checklist',
                    'National Scholarships & Olympiads (SOF, NMMS, IOQM)',
                    'After-10th Stream Advisor: MPC vs BiPC vs MEC vs Diploma',
                    'Synced Daily Study Targets & Pomodoro Focus Timer',
                    'Free NCERT PDFs, Dear Sir & PW Foundation lectures',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                      <span className={isLight ? 'text-slate-700' : 'text-slate-200'}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CLASS 12 / INTER */}
              <div
                className={`p-7 sm:p-9 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${
                  isLight
                    ? 'bg-white border-sky-200 shadow-lg shadow-sky-500/5'
                    : 'bg-zinc-950/90 border-cyan-500/25'
                }`}
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 text-sky-600 font-bold text-xs">
                    <Award className="w-4 h-4" />
                    Class 12 / Inter (JEE &amp; NEET)
                  </div>
                  <h3 className="text-2xl font-black">Complete Path to IIT / NIT &amp; AIIMS / MBBS</h3>
                  <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Pick <strong>MPC (JEE)</strong> or <strong>BiPC (NEET)</strong> at registration for a laser-focused competitive exam workspace.
                  </p>
                </div>
                <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  {[
                    'Connected IIT/NIT flowchart (Boards → Main → Advanced → JoSAA)',
                    'Connected AIIMS/MBBS flowchart (PCB → NEET 720 → MCC Quota)',
                    'Chapterwise flowcharts for Maths, Physics, Chemistry & Biology',
                    'Top teachers: Mohit Tyagi, Physics Galaxy, PW, Dr. Anand Mani',
                    'Practice portals: MARKS App PYQs, NTA CBT Mock, ExamSide',
                    'Rank & score cutoff tables + backup exams (BITSAT / CETs)',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-1" />
                      <span className={isLight ? 'text-slate-700' : 'text-slate-200'}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* B.TECH */}
              <div
                className={`p-7 sm:p-9 rounded-3xl border grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${
                  isLight
                    ? 'bg-white border-purple-200 shadow-lg shadow-purple-500/5'
                    : 'bg-zinc-950/90 border-purple-500/25'
                }`}
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 text-purple-600 font-bold text-xs">
                    <Cpu className="w-4 h-4" />
                    B.Tech Portal (7 Engineering Domains)
                  </div>
                  <h3 className="text-2xl font-black">From 1st Year to Placements, GATE or Abroad</h3>
                  <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Covers CSE, AI/ML, Cybersecurity &amp; Cloud, ECE, EEE, Mechanical, and Civil Engineering.
                  </p>
                </div>
                <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  {[
                    'Full 4-year B.Tech flowchart with Jobs / GATE / MS Abroad forks',
                    'Interactive DSA, SQL/DBMS, OS/CN, Web & AI/ML topic flowcharts',
                    'Best YouTube playlists, sheets & LeetCode / GFG / CodeChef buttons',
                    '10 real internship portals + 5-step application & referral guide',
                    '12 annual flagship hackathons (SIH, Flipkart GRiD, GSoC, ICPC)',
                    'Real PDF upload ATS Resume Checker + Best Sample Layouts',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-1" />
                      <span className={isLight ? 'text-slate-700' : 'text-slate-200'}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: PLATFORM CAPABILITIES GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-black tracking-tight">Built Like a Real Production Platform</h2>
            <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              Full-stack FastAPI + SQLAlchemy backend paired with React, TypeScript &amp; Three.js.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Interactive SVG Flowcharts', desc: 'Every learning roadmap — B.Tech 4 years, DSA topics, IIT & AIIMS — is drawn as a clean clickable flowchart.', bg: isLight ? 'bg-cyan-50 border-cyan-200' : 'bg-cyan-950/25 border-cyan-500/20' },
              { title: 'Server-Graded Quizzes', desc: 'Zero answer leakage! Quizzes grade strictly on the FastAPI backend with explanations & saved score history.', bg: isLight ? 'bg-emerald-50 border-emerald-200' : 'bg-emerald-950/25 border-emerald-500/20' },
              { title: 'In-Memory PDF ATS Scanner', desc: 'Upload any resume PDF (never saved to disk) to extract real text, score ATS readiness & spot missing keywords.', bg: isLight ? 'bg-rose-50 border-rose-200' : 'bg-rose-950/25 border-rose-500/20' },
              { title: 'Enterprise Auth Security', desc: 'bcrypt 12-round password hashing, JWT tokens, rate-limiting, 5-attempt lockout & strict HTTP security headers.', bg: isLight ? 'bg-indigo-50 border-indigo-200' : 'bg-indigo-950/25 border-indigo-500/20' },
              { title: 'AI Mentor & Study Diary', desc: 'Context-aware AI tutor tailored to your class track alongside persistent daily targets & focus timer.', bg: isLight ? 'bg-amber-50 border-amber-200' : 'bg-amber-950/25 border-amber-500/20' },
              { title: 'Colorful Light & Dark Themes', desc: 'Switch effortlessly between bright daylight mode and cosmic dark obsidian mode anytime.', bg: isLight ? 'bg-violet-50 border-violet-200' : 'bg-violet-950/25 border-violet-500/20' },
            ].map((cap) => (
              <div key={cap.title} className={`p-6 rounded-3xl border space-y-2 ${cap.bg}`}>
                <h3 className={`text-base font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>{cap.title}</h3>
                <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>{cap.desc}</p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            className={`p-8 sm:p-10 rounded-3xl text-center space-y-4 border ${
              isLight
                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-transparent shadow-xl shadow-indigo-500/25'
                : 'bg-gradient-to-r from-cyan-950/70 via-blue-950/70 to-purple-950/70 text-white border-cyan-400/25'
            }`}
          >
            <h2 className="text-2xl sm:text-3xl font-black">Ready to start your personalized roadmap?</h2>
            <p className="text-sm text-white/85 max-w-xl mx-auto">
              Register in 30 seconds, pick Class 10, Class 12 (JEE / NEET), or B.Tech, and get your unique Student ID immediately.
            </p>
            <button
              type="button"
              onClick={() => {
                switchMode('register');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-sm inline-flex items-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
            >
              <span>Create Free Student Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>

      {/* Ultra-minimal Footer */}
      <footer
        className={`relative z-10 border-t backdrop-blur-md ${
          isLight ? 'bg-white border-slate-200 text-slate-500' : 'bg-black/60 border-white/[0.06] text-slate-400'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400 text-center">
          <span>© {new Date().getFullYear()} NEXORA Student Management Platform</span>
          <span className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span>Class-Adaptive Learning</span>
            <span className="hidden sm:inline">•</span>
            <span>JWT + bcrypt Security</span>
            <span className="hidden sm:inline">•</span>
            <span>Verified Academic Datasets</span>
          </span>
        </div>
      </footer>
    </div>
  );
};
