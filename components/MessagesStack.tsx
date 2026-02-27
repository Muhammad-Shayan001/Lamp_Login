
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SpecialMessage } from '../types';
import { Mail, Heart } from 'lucide-react';
import SlidingText from './SlidingText';

interface MessagesStackProps {
  messages: SpecialMessage[];
  onFinish: () => void;
}

const MessagesStack: React.FC<MessagesStackProps> = ({ messages, onFinish }) => {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < messages.length - 1) {
      setIndex(index + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 overflow-hidden">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Mail className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        </motion.div>
        <SlidingText text="Special Messages" className="text-4xl font-serif italic text-white block" />
        <div className="mt-2">
          <SlidingText text="For Tahhiya Zahra 💕" className="text-slate-400" delay={0.8} />
        </div>
      </div>

      <div className="relative w-full max-w-sm h-[300px]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={index}
            initial={{ scale: 0.8, opacity: 0, x: 200, rotate: 5 }}
            animate={{ scale: 1, opacity: 1, x: 0, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0, x: -200, rotate: -5 }}
            transition={{ type: 'spring', damping: 20 }}
            className="absolute inset-0 bg-gradient-to-br from-pink-600 to-purple-700 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl border border-white/20"
          >
            <span className="text-5xl mb-6">{messages[index]?.icon || '💖'}</span>
            <div className="text-xl font-medium text-white italic leading-relaxed">
              <SlidingText key={`msg-${index}`} text={messages[index]?.text || ''} duration={0.3} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex flex-col items-center gap-4">
        <button
          onClick={handleNext}
          className="px-8 py-3 bg-white text-pink-600 font-bold rounded-full shadow-lg hover:scale-105 transition-all flex items-center gap-2"
        >
          <Heart className="w-4 h-4 fill-pink-600" />
          {index < messages.length - 1 ? `${messages.length - 1 - index} messages remaining` : "One Last Thing"}
        </button>
      </div>
    </div>
  );
};

export default MessagesStack;
