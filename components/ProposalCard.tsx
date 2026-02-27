
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Stars, RefreshCw, Send, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import SlidingText from './SlidingText';
import { saveUserMessage } from '../services/dbService';

interface ProposalCardProps {
  onRestart?: () => void;
  onNext?: () => void;
}

const ProposalCard: React.FC<ProposalCardProps> = ({ onRestart, onNext }) => {
  const [answered, setAnswered] = useState<boolean>(false);
  const [messageSent, setMessageSent] = useState<boolean>(false);
  const [userMessage, setUserMessage] = useState<string>('');
  const [noButtonState, setNoButtonState] = useState({ x: 0, y: 0, rotate: 0, scale: 1 });

  // REPLACE THIS with your actual WhatsApp number (include country code, no + sign)
  const YOUR_PHONE_NUMBER = "923001234567";

  const moveNoButton = () => {
    const rangeX = window.innerWidth < 768 ? 80 : 150;
    const rangeY = window.innerHeight < 768 ? 60 : 100;

    const newX = Math.random() * (rangeX * 2) - rangeX;
    const newY = Math.random() * (rangeY * 2) - rangeY;
    const newRotate = (Math.random() - 0.5) * 40;
    const newScale = 0.8 + Math.random() * 0.3;

    setNoButtonState({
      x: newX,
      y: newY,
      rotate: newRotate,
      scale: newScale
    });
  };

  const handleYes = () => {
    setAnswered(true);
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff', '#ffd700']
    });

    // Multiple confetti bursts
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 60,
        origin: { x: 0.2, y: 0.5 },
        colors: ['#ff69b4', '#ff1493']
      });
    }, 300);

    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 60,
        origin: { x: 0.8, y: 0.5 },
        colors: ['#ff69b4', '#ff1493']
      });
    }, 600);
  };

  const handleSendMessage = async () => {
    if (userMessage.trim().length > 0) {
      // 1. Save to localStorage for the Secret View
      const existing = JSON.parse(localStorage.getItem('heart_messages') || '[]');
      const newMessage = {
        text: userMessage.trim(),
        date: new Date().toISOString()
      };
      localStorage.setItem('heart_messages', JSON.stringify([...existing, newMessage]));

      // 2. Save to Appwrite Database
      try {
        await saveUserMessage({
          text: userMessage.trim()
        });
        console.log("Message saved to database");
      } catch (error: any) {
        console.error("Failed to save message to database", error);
        alert(`Failed to save message: ${error.message}`);
        // Continue anyway to show success state to user
      }

      // 3. Visual Feedback
      setMessageSent(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#fb7185', '#fda4af', '#fce7f3']
      });
    }
  };

  const internalRestart = () => {
    if (onRestart) {
      onRestart();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500 rounded-full blur-3xl"
        />
      </div>

      <div className="glass p-8 md:p-16 rounded-[3rem] border-2 border-pink-500/30 max-w-2xl w-full relative bg-slate-950/40 shadow-[0_0_80px_rgba(236,72,153,0.2)] overflow-hidden z-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent"></div>

        {/* Floating sparkles */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-10 -right-10 opacity-10"
        >
          <Stars className="w-32 h-32 text-pink-400" />
        </motion.div>

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="mb-8"
        >
          <Stars className="w-12 h-12 text-pink-400 mx-auto animate-pulse" />
        </motion.div>

        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="ask-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
            >
              <SlidingText text="My Heart's Desire..." className="text-4xl md:text-5xl font-serif italic text-white mb-8 block" />

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mb-8"
              >
                <p className="text-xl md:text-2xl font-light leading-relaxed text-pink-100 italic block">
                  You are the most beautiful gift that God created just for me. Without you, every path feels incomplete and every destination meaningless.
                </p>
              </motion.div>

              <div className="border-t border-white/10 pt-8 mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2 }}
                >
                  <p className="text-lg font-cursive text-pink-400 mb-4 tracking-wide block uppercase">
                    "TUM BAAT KARO YA NA KARO PASAND ME TUMHE HI KRTA RAHUN GA"
                  </p>
                  <p className="text-sm font-bold text-slate-300 text-right mt-2 pr-4">
                    From ALI
                  </p>
                </motion.div>
              </div>

              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="text-3xl font-serif italic text-white mb-10"
              >
                Do you love me?
              </motion.h3>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3.5 }}
                className="flex flex-row gap-6 relative h-32 items-center justify-center w-full"
              >
                <motion.button
                  onClick={handleYes}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ 
                    boxShadow: [
                      "0 0 0 0px rgba(225, 29, 72, 0.4)",
                      "0 0 0 20px rgba(225, 29, 72, 0)",
                    ],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    boxShadow: { duration: 1.5, repeat: Infinity },
                    scale: { duration: 1.5, repeat: Infinity }
                  }}
                  className="px-10 py-3 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold rounded-full shadow-[0_0_30px_rgba(236,72,153,0.6)] z-20 relative overflow-hidden"
                >
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Yes, I do ❤️
                  </motion.div>
                </motion.button>

                <motion.button
                  animate={{
                    x: noButtonState.x,
                    y: noButtonState.y,
                    rotate: noButtonState.rotate,
                    scale: noButtonState.scale
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                    mass: 0.5
                  }}
                  onMouseEnter={moveNoButton}
                  onTouchStart={(e) => {
                    e.preventDefault();
                    moveNoButton();
                  }}
                  className="px-8 py-3 bg-slate-800 text-slate-400 font-medium rounded-full border border-white/10 z-10 select-none touch-none hover:bg-slate-700"
                >
                  No
                </motion.button>
              </motion.div>
            </motion.div>
          ) : !messageSent ? (
            <motion.div
              key="message-inbox"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center w-full"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart className="w-16 h-16 text-rose-500 fill-rose-500 mb-4" />
              </motion.div>

              <SlidingText text="I knew it! 💕" className="text-4xl font-cursive text-white mb-6" />

              <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 text-left group hover:border-pink-500/50 transition-colors">
                <label className="block text-pink-300 text-sm font-medium mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Leave me a message...
                </label>
                <textarea
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  placeholder="Share what's on your heart..."
                  className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 resize-none h-32 italic font-light outline-none"
                />
              </div>

              <motion.button
                onClick={handleSendMessage}
                disabled={userMessage.trim().length === 0}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-10 py-3 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold rounded-full shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100 disabled:hover:scale-100"
              >
                Send to My Heart <Send className="w-4 h-4" />
              </motion.button>
              <p className="mt-4 text-slate-500 text-[10px] italic">This will send a message directly to me.</p>
            </motion.div>
          ) : (
            <motion.div
              key="final-thankyou"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-8">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 360, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Heart className="w-24 h-24 text-rose-500 fill-rose-500" />
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-rose-500 rounded-full blur-2xl"
                />
              </div>
              <SlidingText text="Your words will always be treasured in my heart" className="text-3xl font-serif text-pink-200 mb-4" />
              <p className="text-slate-400 italic mb-12">Thank you. This day will always be special to me.</p>

              <div className="flex flex-col gap-4 items-center w-full">
                  {onNext && (
                      <motion.button
                        onClick={onNext}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-serif text-xl flex items-center gap-3 w-full max-w-xs justify-center shadow-lg transition-all"
                      >
                         <Stars className="w-5 h-5 text-yellow-300" /> My Final Wish For You
                      </motion.button>
                  )}

                  <motion.button
                    onClick={onRestart}
                    whileHover={{ scale: 1.05 }}
                    className="group flex items-center gap-2 text-slate-500 text-sm hover:text-white transition-colors mt-4"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <RefreshCw className="w-4 h-4" />
                    </motion.div>
                    Start Over
                  </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-pink-500/30 text-xs font-light tracking-[0.3em] uppercase"
      >
        Peer-e-Kamil Inspired • Dedicated to Tahhiya Zahra
      </motion.div>
    </motion.div>
  );
};

export default ProposalCard;
