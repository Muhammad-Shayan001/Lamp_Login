
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface CelebrationProps {
  onFinish: () => void;
}

const Celebration: React.FC<CelebrationProps> = ({ onFinish }) => {
  useEffect(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    const timer = setTimeout(() => {
      onFinish();
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-screen text-center p-8 bg-gradient-to-b from-transparent via-rose-950/20 to-transparent"
    >
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <h1 className="text-7xl md:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-400 to-rose-300 drop-shadow-2xl">
          Happy Birthday!
        </h1>
      </motion.div>
      
      <p className="mt-8 text-2xl md:text-3xl font-cursive text-pink-200 opacity-80 animate-pulse">
        To the most incredible woman in the world...
      </p>

      <div className="mt-12 flex space-x-4">
        {['✨', '🎂', '💖', '🎈', '✨'].map((emoji, i) => (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            className="text-4xl"
          >
            {emoji}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default Celebration;
