
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface GlobalHeaderProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
}

const GlobalHeader: React.FC<GlobalHeaderProps> = ({ isPlaying, onToggleMusic }) => {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-[10001] px-6 py-4 flex items-center justify-between pointer-events-none"
    >
      <div className="flex items-center gap-3 pointer-events-auto">
        <div className="glass px-5 py-2 rounded-full border border-white/10 flex items-center gap-2">
          <span className="text-xl font-serif italic text-pink-400 drop-shadow-sm">Eternal Sparkle</span>
          <div className="w-1 h-1 bg-pink-500 rounded-full animate-pulse" />
        </div>
      </div>

      <div className="flex items-center gap-3 pointer-events-auto">
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="hidden md:block"
            >
              <div className="glass px-4 py-2 rounded-full flex items-center gap-3 border border-pink-500/30">
                <div className="flex gap-1 items-end h-3">
                  {[1, 2, 3, 4].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [4, 12, 6, 10, 4] }}
                      transition={{ 
                        duration: 1, 
                        repeat: Infinity, 
                        delay: i * 0.15,
                        ease: "easeInOut" 
                      }}
                      className="w-1 bg-pink-500 rounded-full"
                    />
                  ))}
                </div>
                <span className="text-[10px] font-medium text-pink-200 uppercase tracking-widest whitespace-nowrap">
                  Special Loop: Line Without a Hook
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={onToggleMusic}
          className="w-12 h-12 glass rounded-full flex items-center justify-center border-2 border-pink-500/30 text-pink-400 hover:text-white hover:border-pink-500/60 transition-all shadow-[0_0_20px_rgba(236,72,153,0.2)] active:scale-90"
          title={isPlaying ? "Mute Music" : "Unmute Music"}
        >
          {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </div>
    </motion.header>
  );
};

export default GlobalHeader;
