
import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import SlidingText from './SlidingText';

interface IntroProps {
  onNext: () => void;
}

const Intro: React.FC<IntroProps> = ({ onNext }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="mb-8"
      >
        <Heart className="w-24 h-24 text-rose-500 fill-rose-500 drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]" />
      </motion.div>
      
      <SlidingText text="A Gift for Your Soul" className="text-4xl md:text-6xl font-serif italic mb-4" />
      <SlidingText 
        text="Close your eyes for a moment, think of a beautiful wish, and step into a world created just for you." 
        className="text-slate-300 max-w-md mx-auto mb-12 text-lg font-light leading-relaxed" 
        delay={1}
      />

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5 }}
        onClick={onNext}
        className="group relative px-8 py-3 font-semibold text-lg overflow-hidden rounded-full bg-gradient-to-r from-rose-500 to-indigo-600 shadow-xl transition-all hover:scale-105 active:scale-95"
      >
        <span className="relative z-10">Start the Surprise</span>
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
      </motion.button>
    </motion.div>
  );
};

export default Intro;
