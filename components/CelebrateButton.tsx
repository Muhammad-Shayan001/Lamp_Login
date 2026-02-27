
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, PartyPopper } from 'lucide-react';
import SlidingText from './SlidingText';

interface CelebrateButtonProps {
  onClick: () => void;
}

const CelebrateButton: React.FC<CelebrateButtonProps> = ({ onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center overflow-hidden relative"
    >
      {/* Balloon Animations (CSS-like using Framer) */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "120vh", x: Math.random() * 100 - 50 }}
          animate={{ y: "-20vh" }}
          transition={{ 
            duration: 15 + Math.random() * 10, 
            repeat: Infinity, 
            delay: i * 2,
            ease: "linear" 
          }}
          className="absolute z-0 opacity-30 pointer-events-none"
          style={{ left: `${10 + Math.random() * 80}%` }}
        >
          <div className="w-16 h-20 bg-pink-500/40 rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%] relative">
             <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0.5 h-10 bg-white/30" />
          </div>
        </motion.div>
      ))}

      <div className="relative z-10">
        <div className="mb-6">
           <motion.div
             animate={{ rotate: [0, 10, -10, 0] }}
             transition={{ duration: 2, repeat: Infinity }}
             className="inline-block"
           >
              <PartyPopper className="w-20 h-20 text-yellow-300 drop-shadow-[0_0_15px_rgba(253,224,71,0.5)]" />
           </motion.div>
        </div>

        <SlidingText text="It's Party Time!" className="text-6xl md:text-7xl font-cursive mb-6 text-white drop-shadow-md" />
        <div className="mb-16">
          <SlidingText text="The wait is over. Are you ready for your surprise? 🎉" className="text-slate-300 text-xl font-light tracking-wide" delay={0.5} />
        </div>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            boxShadow: [
              "0 0 0 0px rgba(236, 72, 153, 0.7)",
              "0 0 0 20px rgba(236, 72, 153, 0)",
              "0 0 0 0px rgba(236, 72, 153, 0)"
            ]
          }}
          transition={{ 
            boxShadow: {
              duration: 2,
              repeat: Infinity
            },
            opacity: { delay: 1.5, duration: 0.5 }
          }}
          onClick={onClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="group relative px-12 py-6 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full text-2xl font-bold shadow-[0_0_50px_rgba(219,39,119,0.5)] overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-3 text-white">
            <Sparkles className="w-8 h-8 animate-spin-slow" /> 
            LET'S CELEBRATE!
            <Sparkles className="w-8 h-8 animate-spin-slow" />
          </span>
          
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          
          {/* Hover glow */}
          <div className="absolute inset-0 bg-pink-500 opacity-0 group-hover:opacity-40 transition-opacity duration-300 blur-xl" />
        </motion.button>
        
        <p className="mt-8 text-pink-500/60 text-sm animate-pulse tracking-[0.2em] uppercase font-bold">Tap to blast confetti</p>
      </div>
    </motion.div>
  );
};

export default CelebrateButton;
