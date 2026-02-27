
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowRight, RotateCw } from 'lucide-react';
import SlidingText from './SlidingText';

interface MomentsProps {
  onNext: () => void;
}

const Moments: React.FC<MomentsProps> = ({ onNext }) => {
  // Static placeholders as we don't have user images, but let's make them look like real Polaroids
  const photos = [
    { 
      url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=600', 
      label: 'Magic in the sunset',
      rotation: -5
    },
    { 
      url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=600', 
      label: 'Forever and always',
      rotation: 5
    },
    {
      url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=600',
      label: 'Your beautiful smile',
      rotation: -2
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-20 px-6 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-pink-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16 relative z-10"
      >
        <div className="relative inline-block">
          <Camera className="w-16 h-16 text-pink-500 mx-auto mb-6" strokeWidth={1.5} />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -top-2 -right-2 w-8 h-8 flex items-center justify-center"
          >
            <RotateCw className="w-5 h-5 text-pink-300" />
          </motion.div>
        </div>
        
        <SlidingText text="Moments With You" className="text-5xl md:text-6xl font-serif italic text-white block mb-4" />
        <div className="inline-block px-6 py-2 rounded-full border border-pink-500/30 bg-pink-900/10 backdrop-blur-md">
          <SlidingText text="Hover over the memories to bring them to life 📸" className="text-pink-200 text-sm md:text-base" delay={0.5} />
        </div>
      </motion.div>

      {/* Interactive Polaroid Stack / Grid */}
      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 max-w-6xl w-full perspective-1000">
        {photos.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100, rotate: img.rotation * 5 }}
            whileInView={{ opacity: 1, y: 0, rotate: img.rotation }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.1, 
              rotate: 0, 
              zIndex: 50,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
            }}
            transition={{ 
              duration: 0.6,
              type: "spring",
              stiffness: 200
            }}
            className="group relative bg-white p-4 pb-12 shadow-2xl rounded-sm w-72 md:w-80 cursor-pointer transform-gpu transition-all duration-300"
          >
            <div className="relative overflow-hidden aspect-[4/5] bg-slate-200 mb-4">
              <div className="absolute inset-0 bg-pink-500/10 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
              <img 
                src={img.url} 
                alt={img.label} 
                className="w-full h-full object-cover filter sepia-[0.2] contrast-110 group-hover:sepia-0 transition-all duration-500" 
              />
            </div>
            
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="font-cursive text-2xl text-slate-800 rotate-[-1deg] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all">
                {img.label}
              </p>
            </div>

            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          </motion.div>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        onClick={onNext}
        whileHover={{ scale: 1.05, gap: "1rem" }}
        whileTap={{ scale: 0.95 }}
        className="mt-20 group relative px-12 py-5 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-full font-serif text-xl flex items-center gap-3 shadow-[0_10px_40px_-10px_rgba(236,72,153,0.5)] overflow-hidden"
      >
        <span className="relative z-10 w-full flex items-center gap-2">
          One Final Letter 
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-rose-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.button>
    </div>
  );
};

export default Moments;
