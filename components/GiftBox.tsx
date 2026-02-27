
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles, Wand2, Star } from 'lucide-react';
import { generateGiftImage } from '../services/geminiService';
import SlidingText from './SlidingText';

interface GiftBoxProps {
  onNext: () => void;
}

const GiftBox: React.FC<GiftBoxProps> = ({ onNext }) => {
  const [status, setStatus] = useState<'closed' | 'opening' | 'revealed'>('closed');
  const [giftImageUrl, setGiftImageUrl] = useState<string | null>(null);
  const [loadingText, setLoadingText] = useState("Preparing the magic...");
  const timerRef = useRef<any>(null);

  const loadingMessages = [
    "Gathering stardust...",
    "Whispering sweet wishes...",
    "Wrapping your surprise in light...",
    "Creating your digital memory...",
    "Almost there, Tahhiya Zahra..."
  ];

  useEffect(() => {
    let interval: any;
    if (status === 'opening') {
      let i = 0;
      interval = setInterval(() => {
        setLoadingText(loadingMessages[i % loadingMessages.length]);
        i++;
      }, 2500);
    }
    return () => {
      clearInterval(interval);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [status]);

  const handleOpen = async () => {
    setStatus('opening');
    
    // Safety timeout: if image generation takes too long (> 15s), show fallback
    timerRef.current = setTimeout(() => {
      if (status === 'opening') {
        setGiftImageUrl('https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800');
        setStatus('revealed');
      }
    }, 15000);

    try {
      const url = await generateGiftImage();
      setGiftImageUrl(url);
    } catch (error) {
      console.error("Failed to generate gift:", error);
      setGiftImageUrl('https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800');
    } finally {
      if (timerRef.current) clearTimeout(timerRef.current);
      setStatus('revealed');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center relative overflow-hidden">
      
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
           <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 blur-[120px] rounded-full transition-all duration-1000 ${status === 'opening' ? 'scale-150 opacity-40' : 'scale-100 opacity-20'}`} />
      </div>

      <AnimatePresence mode="wait">
        {status === 'closed' && (
          <motion.div
            key="closed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="flex flex-col items-center z-10"
          >
            <SlidingText text="Wait... there is something for you" className="text-3xl md:text-5xl font-cursive text-rose-300 mb-6 drop-shadow-md" />
            <p className="text-slate-300 mb-12 italic text-lg tracking-wide">Tahhiya Zahra, tap to unlock your surprise</p>
            
            <motion.button
              onClick={handleOpen}
              whileHover={{ 
                scale: 1.05,
                rotate: [0, -5, 5, -5, 5, 0],
                transition: { rotate: { duration: 0.5, loop: Infinity, ease: "linear" } }
              }}
              whileTap={{ scale: 0.95 }}
              className="relative p-12 glass rounded-3xl border-4 border-rose-400/30 shadow-[0_0_50px_rgba(251,113,133,0.3)] group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Gift className="w-32 h-32 text-rose-400 group-hover:text-rose-300 transition-colors relative z-10" strokeWidth={1.5} />
              
              {/* Ribbon Animation */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full bg-gradient-to-b from-rose-500 to-rose-600 shadow-md transform origin-top group-hover:scale-y-110 transition-transform duration-300" />
              <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-8 bg-gradient-to-r from-rose-500 to-rose-600 shadow-md transform origin-left group-hover:scale-x-110 transition-transform duration-300" />
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                  <Star className="w-8 h-8 text-yellow-200 animate-pulse" fill="currentColor" />
              </div>
            </motion.button>
          </motion.div>
        )}

        {status === 'opening' && (
          <motion.div
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center z-10"
          >
            <div className="relative mb-12">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="w-32 h-32 border-t-4 border-r-4 border-rose-500 border-pink-200/20 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 flex items-center justify-center"
              >
                 <Wand2 className="w-12 h-12 text-rose-300" />
              </motion.div>
              
              {/* Orbiting Particles */}
              {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-2 h-2 bg-yellow-300 rounded-full blur-[1px]"
                    animate={{ rotate: 360 }}
                    style={{ originX: 4, originY: 0 }} // Corrected logic conceptually, actually using offset
                    transition={{ duration: 2 + i, repeat: Infinity, ease: "linear" }}
                  />
               ))}
            </div>

            <h2 className="text-3xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-rose-200 mb-6 drop-shadow-sm">{loadingText}</h2>
            <div className="flex gap-2 justify-center items-center opacity-80">
                 <span className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                 <span className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                 <span className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
            <p className="text-slate-500 text-sm mt-4 animate-pulse max-w-xs leading-relaxed">
              We are using the magic of AI to create a unique gift just for you...
            </p>
          </motion.div>
        )}

        {status === 'revealed' && (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center max-w-lg w-full z-10"
          >
            <div className="relative mb-8 group perspective-1000">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -inset-8 bg-gradient-to-r from-rose-600 to-pink-600 blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-700"
              ></motion.div>
              
              <motion.div 
                className="relative z-10 transform transition-transform duration-500 group-hover:scale-[1.02]"
                initial={{ rotateX: 20, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                  <img 
                    src={giftImageUrl || 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800'} 
                    alt="Digital Gift"
                    className="rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-2 border-white/10 w-full aspect-square object-cover"
                  />
                  
                  {/* Image Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl" />
              </motion.div>

              <div className="absolute -top-6 -right-6 bg-rose-500 p-4 rounded-full shadow-lg z-20 animate-bounce-slow">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>

            <SlidingText text="Your Eternal Sparkle" className="text-4xl font-serif text-white mb-6 drop-shadow-lg" />
            <div className="mb-12 bg-black/30 p-6 rounded-2xl backdrop-blur-sm border border-white/5">
              <SlidingText 
                text="Ye tohfa sirf tumhare liye, kyunke tum sitaron se bhi zyada chamakti ho." 
                className="text-pink-100 text-lg leading-relaxed italic block font-light"
              />
            </div>

            <button
              onClick={onNext}
              className="group relative px-10 py-4 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full font-bold text-xl shadow-xl hover:shadow-pink-500/25 hover:scale-105 transition-all flex items-center gap-3 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">Reveal The Rest <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" /></span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiftBox;
