
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const urduMessage = 'Whether I speak to you or not, I will keep loving you...';
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= urduMessage.length) {
        setDisplayText(urduMessage.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-rose-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Main heart animation */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, 360, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="relative mb-12"
        >
          <motion.div
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(236, 72, 153, 0.5)',
                '0 0 60px rgba(236, 72, 153, 1)',
                '0 0 20px rgba(236, 72, 153, 0.5)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-20 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full blur-xl absolute -inset-4 opacity-70"
          ></motion.div>
          <div className="text-8xl relative z-10 filter drop-shadow-xl">💖</div>
        </motion.div>

        {/* Main loading text */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-300 to-pink-300 mb-2"
        >
          Preparing Something Special
        </motion.h2>

        <p className="text-slate-400 mt-2 font-light tracking-widest uppercase text-xs mb-12">For someone very special...</p>

        {/* Urdu proposal message with typing effect */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="max-w-2xl mx-auto px-6 mb-12"
        >
          <div className="relative p-8 rounded-2xl backdrop-blur-md bg-gradient-to-br from-pink-500/10 to-rose-500/10 border border-pink-500/30 shadow-lg">
            <Sparkles className="absolute top-4 right-4 w-5 h-5 text-pink-400 animate-pulse" />
            <p className="text-2xl md:text-3xl font-light text-pink-100 text-center leading-relaxed">
              {displayText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-pink-400 ml-2"
              >
                |
              </motion.span>
            </p>
          </div>
        </motion.div>

        {/* Famous Sher from Kamil */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="max-w-xl mx-auto px-6 text-center"
        >
          <p className="text-lg md:text-xl font-light text-pink-300 italic mb-2">
            "Like Salar Sikander, I found myself"
          </p>
          <p className="text-lg md:text-xl font-light text-pink-300 italic mb-2">
            "When I found God's reflection in your face"
          </p>
          <p className="text-sm md:text-base font-light text-slate-400">
            ~ Haaroon Khaled, "Peer-e-Kamil"
          </p>
        </motion.div>

        {/* Floating hearts */}
        <div className="mt-12 flex justify-center gap-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -20, 0],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                delay: i * 0.2
              }}
              className="text-2xl"
            >
              ❤️
            </motion.div>
          ))}
        </div>

        {/* Loading spinner */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="mt-12"
        >
          <div className="w-12 h-12 border-3 border-pink-400/30 border-t-pink-500 rounded-full"></div>
        </motion.div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
