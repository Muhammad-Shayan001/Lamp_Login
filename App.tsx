import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppStage, BirthdayWish, SpecialMessage } from './types';
import { generateBirthdayContent } from './services/geminiService';
import { trackVisit } from './services/dbService';
import FloatingHearts from './components/FloatingHearts';
import Intro from './components/Intro';
import LoadingScreen from './components/LoadingScreen';
import Countdown from './components/Countdown';
import GiftBox from './components/GiftBox';
import CelebrateButton from './components/CelebrateButton';
import BirthdayCard from './components/BirthdayCard';
import MessagesStack from './components/MessagesStack';
import Moments from './components/Moments';
import FinalLetter from './components/FinalLetter';
import ProposalCard from './components/ProposalCard';
import Wishlist from './components/Wishlist';
import MagicWand from './components/MagicWand';
import MusicPlayer from './components/MusicPlayer';
import GlobalHeader from './components/GlobalHeader';
import BackgroundEffects from './components/BackgroundEffects';
import confetti from 'canvas-confetti';
import { Sparkles, Trash2, X } from 'lucide-react';

const SparkleCursor: React.FC = () => {
  const [points, setPoints] = useState<{ x: number, y: number, id: number }[]>([]);
  
  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const id = Date.now();
      setPoints(prev => [...prev.slice(-15), { x, y, id }]);
    };
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchstart', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchstart', handleMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {points.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 0, opacity: 0 }}
          className="absolute text-pink-400"
          style={{ left: p.x, top: p.y }}
        >
          <Sparkles size={12 + i} />
        </motion.div>
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.INTRO);
  const [wish, setWish] = useState<BirthdayWish | null>(null);
  const [messages, setMessages] = useState<SpecialMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [secretCount, setSecretCount] = useState(0);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const fetchContent = useCallback(async () => {
    // Track visit silently
    trackVisit();

    setLoading(true);
    try {
      const result = await generateBirthdayContent("Tahhiya Zahra");
      setWish(result.letter);
      setMessages(result.messages);
    } catch (err) {
      console.error("Error generating content:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent, refreshKey]);

  const handleStartSurprise = () => {
    setIsMusicPlaying(true); // Music starts on user click
    setStage(AppStage.LOADING);
    setTimeout(() => {
      setStage(AppStage.COUNTDOWN);
    }, 2500);
  };

  const handleCelebrate = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ec4899', '#8b5cf6', '#ffffff']
    });
    setStage(AppStage.MAIN_CARD);
  };

  const handleRestart = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStage(AppStage.INTRO);
    setRefreshKey(prev => prev + 1);
    setIsMusicPlaying(false);
  };

  const handleSecretTap = () => {
    setSecretCount(prev => {
      if (prev + 1 >= 5) {
        setShowAdmin(true);
        return 0;
      }
      return prev + 1;
    });
  };

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
  };

  const savedMessages = JSON.parse(localStorage.getItem('heart_messages') || '[]');

  return (
    <div className="relative min-h-screen w-full bg-[#050510] overflow-x-hidden text-slate-50 selection:bg-pink-500/30">
      <SparkleCursor />
      <GlobalHeader isPlaying={isMusicPlaying} onToggleMusic={toggleMusic} />
      <MusicPlayer isPlaying={isMusicPlaying} />
      
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.15),transparent_80%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
      </div>
      
      <BackgroundEffects />
      <FloatingHearts />

      <main className="relative pt-20">
        <AnimatePresence mode="wait">
          {stage === AppStage.INTRO && <Intro key={`intro-${refreshKey}`} onNext={handleStartSurprise} />}
          {stage === AppStage.LOADING && <LoadingScreen key="loading" />}
          {stage === AppStage.COUNTDOWN && <Countdown key="countdown" onComplete={() => setStage(AppStage.MAGIC_WAND)} />}
          {stage === AppStage.MAGIC_WAND && <MagicWand key="wand" onRest={() => setStage(AppStage.GIFT)} />}
          {stage === AppStage.GIFT && <GiftBox key="gift" onNext={() => setStage(AppStage.CELEBRATE_TRIGGER)} />}
          {stage === AppStage.CELEBRATE_TRIGGER && <CelebrateButton key="celebrate" onClick={handleCelebrate} />}
          {stage === AppStage.MAIN_CARD && <BirthdayCard key="card" onNext={() => setStage(AppStage.MESSAGES)} />}
          {stage === AppStage.MESSAGES && <MessagesStack key="messages" messages={messages} onFinish={() => setStage(AppStage.MOMENTS)} />}
          {stage === AppStage.MOMENTS && <Moments key="moments" onNext={() => setStage(AppStage.LETTER)} />}
          {stage === AppStage.LETTER && <FinalLetter key="letter" wish={wish} loading={loading} onNext={() => setStage(AppStage.PROPOSAL)} />}
          {stage === AppStage.PROPOSAL && <ProposalCard key="proposal" onRestart={handleRestart} onNext={() => setStage(AppStage.WISHLIST)} />}
          {stage === AppStage.WISHLIST && <Wishlist key="wishlist" onRestart={handleRestart} />}
        </AnimatePresence>
      </main>
      
      <AnimatePresence>
        {showAdmin && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <div className="glass max-w-lg w-full p-8 rounded-3xl border border-white/20">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2 text-pink-400">
                  <Sparkles size={20} /> Messages from Tahhiya Zahra
                </h2>
                <button onClick={() => setShowAdmin(false)} className="p-2 hover:bg-white/10 rounded-full">
                  <X />
                </button>
              </div>
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                {savedMessages.length === 0 ? (
                  <p className="text-slate-500 italic text-center py-10">No messages found yet...</p>
                ) : (
                  savedMessages.map((m: any, i: number) => (
                    <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <p className="text-pink-100 italic">"{m.text}"</p>
                      <p className="text-[10px] text-slate-500 mt-2">{new Date(m.date).toLocaleString()}</p>
                    </div>
                  ))
                )}
              </div>
              <button 
                onClick={() => { localStorage.removeItem('heart_messages'); setShowAdmin(false); }}
                className="mt-6 w-full py-3 flex items-center justify-center gap-2 text-red-400 hover:text-red-300 transition-colors text-sm"
              >
                <Trash2 size={16} /> Clear All History
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div 
        onClick={handleSecretTap}
        className="fixed bottom-4 right-4 text-white/20 text-[10px] font-light z-50 cursor-pointer select-none hover:text-white/40 transition-colors"
      >
        Created for Tahhiya Zahra ✨
      </div>
    </div>
  );
};

export default App;
