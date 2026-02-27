
import React from 'react';
import { motion } from 'framer-motion';
import { Cake, ArrowRight, Sparkles } from 'lucide-react';
import SlidingText from './SlidingText';

interface BirthdayCardProps {
  onNext: () => void;
}

const BirthdayCard: React.FC<BirthdayCardProps> = ({ onNext }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-screen text-center px-4 relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 left-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            x: [0, -100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-rose-500 rounded-full blur-3xl"
        />
      </div>

      <motion.div 
        className="p-12 glass rounded-[3rem] border-4 border-pink-500/20 max-w-lg w-full relative z-10 shadow-2xl overflow-hidden"
        whileHover={{ rotateX: 5, rotateY: 5, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
        style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-20">
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="bg-slate-900 p-4 rounded-full border-2 border-pink-500 shadow-xl"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Cake className="w-12 h-12 text-pink-500" />
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute top-6 right-6 opacity-30"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-6 h-6 text-pink-400" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-6 left-6 opacity-30"
        >
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-6 h-6 text-rose-400" />
          </motion.div>
        </motion.div>

        <SlidingText text="Happy Birthday!" className="text-5xl font-serif italic text-pink-400 mb-2 mt-4" />
        <SlidingText 
          text="Tahhiya Zahra 💕" 
          className="text-3xl font-cursive text-white mb-6" 
          delay={0.5} 
        />
        
        <SlidingText 
          text="Today is all about you. The most wonderful soul who makes every single day feel like a miracle." 
          className="text-slate-300 mb-8 leading-relaxed"
          delay={1.5}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3 }}
          className="flex justify-center gap-2 mb-6"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="text-2xl"
            >
              ✨
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          onClick={onNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 mx-auto px-6 py-3 bg-gradient-to-r from-pink-500/30 to-rose-500/30 hover:from-pink-500/50 hover:to-rose-500/50 border border-pink-500/50 rounded-full transition-all text-pink-300 font-medium group"
        >
          Continue the Magic <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>

      <motion.div
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          y: [0, 20, 0]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="mt-12 text-pink-500/50 text-sm font-light tracking-widest uppercase"
      >
        You are my happiness
      </motion.div>
    </motion.div>
  );
};

export default BirthdayCard;
