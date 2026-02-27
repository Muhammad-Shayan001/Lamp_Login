import React from 'react';
import { motion } from 'framer-motion';
import { BirthdayWish } from '../types';
import { Sparkles, Heart } from 'lucide-react';
import SlidingText from './SlidingText';

interface FinalLetterProps {
  wish: BirthdayWish | null;
  loading: boolean;
  onNext: () => void;
}

const FinalLetter: React.FC<FinalLetterProps> = ({ wish, loading, onNext }) => {
  if (loading || !wish) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto px-6 py-20 min-h-screen flex flex-col items-center relative"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <motion.div
          animate={{ y: [0, -50, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 50, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-rose-500 rounded-full blur-3xl"
        />
      </div>

      <div className="glass p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden z-10 border border-pink-500/20">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-12 h-12" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8 flex justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-8 h-8 text-rose-400 fill-rose-400" />
          </motion.div>
        </motion.div>

        <SlidingText
          text={wish.title}
          className="text-3xl md:text-5xl font-serif mb-8 text-rose-300 border-b border-rose-400/30 pb-4 inline-block italic text-center w-full"
        />

        <TypewriterText
          text={wish.message}
          className="text-lg md:text-xl leading-relaxed text-slate-200 font-light mb-10 italic block min-h-[100px]"
          delay={1}
        />

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 3 }}
          className="text-right mb-8 pl-8 border-l-2 border-rose-400/50"
        >
          <p className="text-2xl font-cursive text-rose-400 mb-2">{wish.closing}</p>
          <motion.p
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-slate-500 mt-2"
          >
            Always Yours
          </motion.p>
        </motion.div>

        {/* Kamil Famous Sher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.5 }}
          className="border-t border-rose-400/20 pt-6 mb-8 text-center"
        >
          {/* Quote removed as per user request */}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.5 }}
        className="mt-12 flex flex-col items-center space-y-6 relative z-10"
      >
        <motion.button
          onClick={onNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-10 py-4 bg-gradient-to-r from-rose-600 to-pink-600 rounded-full font-bold text-xl shadow-lg hover:scale-105 transition-all flex items-center gap-3 overflow-hidden"
        >
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart className="w-6 h-6 fill-white" />
          </motion.div>
          <span className="relative">One Final Thing...</span>
          <motion.div
            animate={{ x: [-10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute right-0 opacity-0 group-hover:opacity-100"
          >
            →
          </motion.div>
        </motion.button>

        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-slate-500 text-xs italic"
        >
          Ready to continue...
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

const TypewriterText: React.FC<{ text: string; delay?: number; className?: string }> = ({ text, delay = 0, className = "" }) => {
  const [displayedText, setDisplayedText] = React.useState("");
  const [isCursorVisible, setIsCursorVisible] = React.useState(true);

  React.useEffect(() => {
    // Blinking cursor
    const cursorInterval = setInterval(() => setIsCursorVisible(v => !v), 500);
    
    // Typing effect
    const startTimeout = setTimeout(() => {
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          setDisplayedText(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
        }
      }, 30); // Speed: 30ms per char
      
      return () => clearInterval(typingInterval);
    }, delay * 1000);

    return () => {
      clearInterval(cursorInterval);
      clearTimeout(startTimeout);
    };
  }, [text, delay]);

  return (
    <div className={className}>
      {displayedText}
      <span className={`${isCursorVisible ? 'opacity-100' : 'opacity-0'} text-rose-400 font-bold`}>|</span>
    </div>
  );
};

export default FinalLetter;
