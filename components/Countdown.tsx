
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CountdownProps {
  onComplete: () => void;
}

const Countdown: React.FC<CountdownProps> = ({ onComplete }) => {
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    if (seconds <= 0) {
      onComplete();
      return;
    }
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-screen"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif italic text-rose-300">Birthday Countdown</h2>
        <p className="text-slate-400 mt-2">The magical moment approaches...</p>
      </div>

      <div className="flex gap-4">
        {[ {label: 'Seconds', val: seconds} ].map((item) => (
          <motion.div 
            key={item.label}
            className="w-32 h-32 glass rounded-2xl flex flex-col items-center justify-center border-2 border-pink-500/30"
          >
            <motion.span 
              key={item.val}
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-5xl font-bold text-pink-500"
            >
              0{item.val}
            </motion.span>
            <span className="text-xs uppercase tracking-widest text-slate-400 mt-1">{item.label}</span>
          </motion.div>
        ))}
      </div>
      
      <p className="mt-12 text-slate-500 text-sm">The surprise is just moments away ❤️</p>
    </motion.div>
  );
};

export default Countdown;
