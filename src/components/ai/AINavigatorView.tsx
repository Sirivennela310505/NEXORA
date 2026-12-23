import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Key,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import type { UserProfile } from '../../engine/types';
import {
  generateContextAwareAIResponse,
  getGoalAwareNavigatorConfig,
  type AIMessage,
} from '../../engine/aiNavigator';
import {
  getGeminiApiKey,
  isGeminiConfigured,
  setGeminiApiKey,
  testGeminiConnection,
} from '../../engine/geminiAI';
import { useIsLightTheme } from '../../utils/theme';

interface AINavigatorViewProps {
  profile: UserProfile;
  onNavigate: (tabId: string, payload?: any) => void;
}

function buildLocalClass10Reply(question: string, profile: UserProfile): string | null {
  if (profile.studentClass !== '10th' && profile.educationLevel !== 'Class 10') return null;
  const q = question.toLowerCase();
  const board = profile.boardOrStream || 'CBSE';
  const isTS = board.toLowerCase().includes('ts') || board.toLowerCase().includes('telangana');
  const isAP = board.toLowerCase().includes('ap') || board.toLowerCase().includes('andhra');

  if (q.includes('youtube') || q.includes('channel') || q.includes('telugu') || q.includes('hindi')) {
    if (isTS || isAP) {
      return `Here are the best free YouTube resources for **${board}**:\n\n` +
        `• **All Subjects (Telugu & English):** Vedantu Telugu 8, 9 & 10 (*Mission 600 & Agni one-shot marathons*)\n` +
        `• **Mathematics (Telugu):** Learn2Score Telugu — step-by-step textbook exercises & theorems\n` +
        `• **Physical & Biological Science:** Vedantu Telugu chapter marathons + diagram drills\n` +
        `• **Hindi & Telugu Languages:** Search lesson name + "${isTS ? 'TS SSC' : 'AP SSC'} Class 10" for Vyakaranam & prose\n` +
        `• **Official Textbooks:** Download free PDFs from **${isTS ? 'scert.telangana.gov.in' : 'cse.ap.gov.in'}** (also in **Subjects & Resources** tab).`;
    }
    return `For **${board} Class 10**, start with:\n\n` +
      `• **Hindi & English:** Physics Wallah Foundation & Dear Sir\n` +
      `• **Mathematics:** Khan Academy India & chapterwise State Board one-shots\n` +
      `• **Science & Social:** Search your exact board code + subject name on YouTube alongside your official SCERT/NCERT textbook.\n\n` +
      `Open the **Subjects & Resources** tab on the left to filter videos directly by **Telugu / Hindi / English**!`;
  }

  if (q.includes('mpc') || q.includes('bipc') || q.includes('mec') || q.includes('after 10')) {
    return `Choosing your stream after Class 10 depends on your interest:\n\n` +
      `• **MPC (Maths, Physics, Chemistry):** Best for Engineering (B.Tech / IIT / NIT via JEE), Software/AI, Architecture & Defense.\n` +
      `• **BiPC (Biology, Physics, Chemistry):** Best for Doctor/MBBS (AIIMS / GMC via NEET), BDS, Pharmacy, Biotech & Nursing.\n` +
      `• **MEC / Commerce:** Best for CA, Finance, Business, Economics, Law (CLAT) & Management (IPMAT).\n` +
      `• **Polytechnic Diploma (3 Yrs):** Practical engineering route leading to early jobs or direct 2nd-year B.Tech entry.\n\n` +
      `Check the **After-10th Stream Flowchart** on your Dashboard for a visual comparison!`;
  }

  if (q.includes('timetable') || q.includes('daily') || q.includes('schedule')) {
    return `Here is a balanced **Class 10 Daily Study Timetable (3 Hours/Day)**:\n\n` +
      `• **6:00 – 7:00 AM (60 min):** Hardest concept (Mathematics problems or Physical Science derivations)\n` +
      `• **5:30 – 6:30 PM (60 min):** Biological Science diagrams / Social Studies notes & maps\n` +
      `• **7:30 – 8:00 PM (30 min):** Telugu / Hindi / English grammar & creative writing\n` +
      `• **8:15 – 8:45 PM (30 min):** Revise formulas + solve 5 previous-year board questions\n\n` +
      `Use the **Focus Timer** and **Today's Targets** on your Dashboard to stay consistent!`;
  }

  if (q.includes('10/10') || q.includes('top marks') || q.includes('score') || q.includes('gpa') || q.includes('maths') || q.includes('science')) {
    return `How to hit **${profile.examTrack || 'Top Marks / 10/10 GPA'}** in **${board}**:\n\n` +
      `1. **Stick strictly to your official board textbook** (${isTS ? 'SCERT Telangana' : isAP ? 'SCERT AP' : 'SCERT / NCERT'}) — avoid mixing unrelated board books.\n` +
      `2. **Keep FA / Internal Marks at 100%:** Clean lab records, assignments & projects easily lock 20% of your final score!\n` +
      `3. **Separate Physical & Biological Science Prep:** Practice ray diagrams, balanced equations & labeled heart/nephron diagrams neatly.\n` +
      `4. **Write 5 Past-Year Papers** under a 3-hour timer with underlined keywords for step marks.`;
  }

  return null;
}

function renderFormattedText(text: string, isLight: boolean) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={i} className={line.trim() === '' ? 'h-2' : 'leading-relaxed'}>
        {parts.map((part, idx) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={idx} className={isLight ? 'font-bold text-slate-900' : 'font-bold text-white'}>
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={idx}>{part}</span>
          )
        )}
      </p>
    );
  });
}

export const AINavigatorView: React.FC<AINavigatorViewProps> = ({ profile, onNavigate }) => {
  const isLight = useIsLightTheme();
  const goalConfig = getGoalAwareNavigatorConfig(profile);

  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      content: goalConfig.greeting,
      timestamp: 'Just now',
      suggestedActions: goalConfig.suggestedActions,
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(getGeminiApiKey());
  const [keyTestStatus, setKeyTestStatus] = useState<{ testing: boolean; success?: boolean; message?: string }>({ testing: false });
  const [isLiveActive, setIsLiveActive] = useState(isGeminiConfigured());

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: 'init-1',
        sender: 'assistant',
        content: getGoalAwareNavigatorConfig(profile).greeting,
        timestamp: 'Just now',
        suggestedActions: getGoalAwareNavigatorConfig(profile).suggestedActions,
      },
    ]);
  }, [profile.id, profile.boardOrStream, profile.studentClass, profile.btechDomain]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleReset = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'assistant',
        content: goalConfig.greeting,
        timestamp: 'Just now',
        suggestedActions: goalConfig.suggestedActions,
      },
    ]);
  };

  const handleToggleVoice = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    if (isListening) {
      setIsListening(false);
      return;
    }
    try {
      const rec = new SpeechRecognition();
      rec.lang = 'en-IN';
      rec.onstart = () => setIsListening(true);
      rec.onend = () => setIsListening(false);
      rec.onerror = () => setIsListening(false);
      rec.onresult = (e: any) => {
        const transcript = e.results?.[0]?.[0]?.transcript || '';
        setInputVal((prev) => (prev ? `${prev} ${transcript}` : transcript));
      };
      rec.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleSend = async (textOverride?: string) => {
    const text = (textOverride ?? inputVal).trim();
    if (!text || isTyping) return;

    const userMsg: AIMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    try {
      const localC10 = !isLiveActive ? buildLocalClass10Reply(text, profile) : null;
      if (localC10) {
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              sender: 'assistant',
              content: localC10,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
          setIsTyping(false);
        }, 350);
        return;
      }

      const reply = await generateContextAwareAIResponse(text, profile);
      setMessages((prev) => [...prev, reply]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          content: 'Sorry, I hit a quick snag responding. Try asking again or open your track resources from the sidebar.',
          timestamp: 'Now',
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSaveKey = async () => {
    setKeyTestStatus({ testing: true });
    setGeminiApiKey(apiKeyInput.trim());
    const res = await testGeminiConnection();
    setKeyTestStatus({ testing: false, success: res.success, message: res.message });
    setIsLiveActive(res.success);
    if (res.success) {
      setTimeout(() => setShowKeyModal(false), 900);
    }
  };

  const shellClass = isLight
    ? 'bg-white border-slate-200 shadow-lg shadow-slate-200/60'
    : 'bg-zinc-950 border-white/[0.08] shadow-2xl';

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100dvh-96px)] sm:h-[calc(100dvh-116px)] min-h-[420px] gap-3 sm:gap-4">
      {/* Crisp Modern Chat Header */}
      <div className={`p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border flex items-center justify-between gap-2.5 sm:gap-4 shrink-0 ${shellClass}`}>
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 shrink-0">
            <Bot className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className={`text-base sm:text-lg font-black tracking-tight truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>
                NEXORA AI Mentor
              </h1>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                  isLiveActive
                    ? 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30'
                    : isLight
                    ? 'bg-sky-50 text-sky-700 border-sky-200'
                    : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/25'
                }`}
              >
                {isLiveActive ? 'Live Gemini AI' : 'Smart Guide Mode'}
              </span>
            </div>
            <p className={`text-xs truncate ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              Calibrated for {profile.boardOrStream || profile.educationLevel} • {profile.goalTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowKeyModal(true)}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              isLight
                ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                : 'bg-black/60 hover:bg-zinc-900 border-white/[0.1] text-slate-300'
            }`}
            title="Connect Gemini API Key"
          >
            <Key className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">API Key</span>
          </button>
          <button
            onClick={handleReset}
            className={`p-2 rounded-xl border transition-colors ${
              isLight
                ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
                : 'bg-black/60 hover:bg-zinc-900 border-white/[0.1] text-slate-300'
            }`}
            title="Restart Chat"
            aria-label="Restart chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Clean Chat Messages Viewport */}
      <div className={`flex-1 rounded-3xl border overflow-y-auto p-4 sm:p-6 space-y-5 ${shellClass}`}>
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div key={msg.id} className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[78%] space-y-2.5 ${isUser ? 'items-end flex flex-col' : ''}`}>
                <div
                  className={`px-4 py-3.5 rounded-2xl text-xs sm:text-[13px] space-y-1.5 ${
                    isUser
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-tr-sm shadow-md'
                      : isLight
                      ? 'bg-slate-100 text-slate-800 border border-slate-200 rounded-tl-sm'
                      : 'bg-zinc-900 text-slate-200 border border-white/[0.08] rounded-tl-sm'
                  }`}
                >
                  {isUser ? msg.content : renderFormattedText(msg.content, isLight)}
                </div>

                {/* Suggested Action Chips */}
                {!isUser && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {msg.suggestedActions.map((act) => (
                      <button
                        key={act.label}
                        type="button"
                        onClick={() => {
                          if (act.actionType === 'NAVIGATE' && act.payload) onNavigate(act.payload);
                          else handleSend(act.payload || act.label);
                        }}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all ${
                          isLight
                            ? 'bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-800'
                            : 'bg-cyan-500/10 hover:bg-cyan-500/20 border-cyan-500/25 text-cyan-300'
                        }`}
                      >
                        {act.label} →
                      </button>
                    ))}
                  </div>
                )}

                <span className={`text-[10px] ${isLight ? 'text-slate-400' : 'text-slate-500'}`}>
                  {msg.timestamp}
                </span>
              </div>

              {isUser && (
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${isLight ? 'bg-slate-200 text-slate-700' : 'bg-zinc-800 text-slate-200'}`}>
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className={`px-4 py-2.5 rounded-2xl text-xs font-medium ${isLight ? 'bg-slate-100 text-slate-500' : 'bg-zinc-900 text-slate-400'}`}>
              Thinking...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Crisp Floating Composer Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className={`p-2.5 rounded-2xl border flex items-center gap-2 shrink-0 ${shellClass}`}
      >
        <button
          type="button"
          onClick={handleToggleVoice}
          className={`p-2.5 rounded-xl transition-colors ${
            isListening
              ? 'bg-rose-500 text-white'
              : isLight
              ? 'text-slate-500 hover:bg-slate-100'
              : 'text-slate-400 hover:bg-zinc-900'
          }`}
          title="Voice Input"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <input
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={goalConfig.inputPlaceholder}
          className={`flex-1 bg-transparent px-2 py-2 text-xs sm:text-sm outline-none border-0 ${
            isLight ? 'text-slate-900 placeholder-slate-400' : 'text-white placeholder-slate-500'
          }`}
          style={{ backgroundColor: 'transparent', border: 'none', boxShadow: 'none' }}
        />

        <button
          type="submit"
          disabled={!inputVal.trim() || isTyping}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 shadow-md"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* Optional Gemini Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-6 rounded-3xl border space-y-4 ${shellClass}`}>
            <div className="flex items-center justify-between">
              <h3 className={`text-base font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>Connect Live Gemini AI</h3>
              <button onClick={() => setShowKeyModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              Optional: paste your Google Gemini API key for live open-ended answers. Leave empty to use NEXORA’s built-in smart mentor.
            </p>
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="AIza..."
              className="w-full px-3.5 py-2.5 rounded-xl border text-xs outline-none focus:border-cyan-400"
            />
            {keyTestStatus.message && (
              <div className={`text-xs p-2.5 rounded-xl ${keyTestStatus.success ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'}`}>
                {keyTestStatus.message}
              </div>
            )}
            <button
              onClick={handleSaveKey}
              disabled={keyTestStatus.testing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs"
            >
              {keyTestStatus.testing ? 'Testing Connection...' : 'Save & Test Key'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
