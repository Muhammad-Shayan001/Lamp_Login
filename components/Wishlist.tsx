import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Star, Heart, Sparkles, RefreshCw, PenLine } from 'lucide-react';
import confetti from 'canvas-confetti';
import SlidingText from './SlidingText';
import { saveWishlist } from '../services/dbService';

interface WishlistProps {
  onRestart: () => void;
}

const WISHES = [
  "Always be honest with me",
  "Listen to me patiently",
  "Cook for me sometimes",
  "Never go to sleep angry",
  "Take me on late night drives",
  "Write me love letters",
  "Remember small details",
  "Be my best friend first",
  "Support my dreams",
  "Give me warm hugs daily"
];

const Wishlist: React.FC<WishlistProps> = ({ onRestart }) => {
  const [selectedWishes, setSelectedWishes] = useState<number[]>([]);
  const [customWish, setCustomWish] = useState("");
  const [isOtherSelected, setIsOtherSelected] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleWish = (index: number) => {
    if (selectedWishes.includes(index)) {
      setSelectedWishes(selectedWishes.filter(i => i !== index));
    } else {
      setSelectedWishes([...selectedWishes, index]);
    }
  };

  const handleSubmit = async () => {
    if (selectedWishes.length === 0 && (!isOtherSelected || customWish.trim().length === 0)) return;
    
    // Save to database
    try {
        const selectedText = selectedWishes.map(i => WISHES[i]);
        await saveWishlist({
            selectedWishes: selectedText,
            customWish: isOtherSelected ? customWish : undefined
        });
    } catch (err) {
        console.error("Failed to save wishlist", err);
        // Continue to show success anyway to not ruin the mood
    }

    setIsSubmitted(true);
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#fb7185', '#ffffff']
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-md w-full"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl">
              <div className="text-center mb-8">
                <motion.div
                   animate={{ scale: [1, 1.1, 1] }}
                   transition={{ duration: 3, repeat: Infinity }}
                   className="inline-block mb-4"
                >
                   <Heart className="w-12 h-12 text-pink-400 fill-pink-400/50" />
                </motion.div>
                
                <h2 className="text-3xl font-serif text-white mb-3 text-shadow-glow">My Promise To You</h2>
                <p className="text-pink-100 italic opacity-90 leading-relaxed">
                  "Tum jesa bologi, main wesa ban jaunga." <br/>
                  <span className="text-sm text-pink-200/70">(Select what you want in me)</span>
                </p>
              </div>

              <div className="space-y-3 mb-8 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                {WishesList(selectedWishes, toggleWish)}
                
                {/* Other Option */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    onClick={() => setIsOtherSelected(!isOtherSelected)}
                    className={`relative p-4 rounded-xl cursor-pointer border transition-all duration-300 group
                    ${isOtherSelected 
                        ? 'bg-pink-500/20 border-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.3)]' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                >
                    <div className="flex items-center justify-between">
                    <span className={`font-medium transition-colors flex items-center gap-2 ${isOtherSelected ? 'text-white' : 'text-pink-100/70'}`}>
                        <PenLine size={16} /> Something else (Write your own)
                    </span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                        ${isOtherSelected ? 'bg-pink-500 border-pink-500' : 'border-white/30 group-hover:border-white/50'}`}>
                        {isOtherSelected && <Check size={14} className="text-white" />}
                    </div>
                    </div>
                </motion.div>
                
                <AnimatePresence>
                    {isOtherSelected && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                        >
                             <textarea
                                value={customWish}
                                onChange={(e) => setCustomWish(e.target.value)}
                                placeholder="Tell me what else you want in me..."
                                className="w-full mt-2 bg-black/20 border border-pink-500/30 rounded-xl p-4 text-white placeholder-pink-200/30 focus:outline-none focus:border-pink-400 resize-none h-24"
                                autoFocus
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
              </div>

              <button
                onClick={handleSubmit}
                disabled={selectedWishes.length === 0 && (!isOtherSelected || customWish.trim().length === 0)}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2
                  ${(selectedWishes.length > 0 || (isOtherSelected && customWish.trim().length > 0))
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg hover:shadow-pink-500/30 transform hover:-translate-y-1' 
                    : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
              >
                <Sparkles size={20} />
                {(selectedWishes.length > 0 || (isOtherSelected && customWish.trim().length > 0)) ? "I Promise This ❤️" : "Select Your Wishes"}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-lg"
          >
             <div className="relative mb-8 inline-block">
                <div className="absolute inset-0 bg-pink-500 blur-3xl opacity-20 animate-pulse"></div>
                <Star className="w-32 h-32 text-yellow-300 fill-yellow-300 drop-shadow-lg mx-auto relative z-10 animate-bounce-slow" />
             </div>
             
             <SlidingText text="Consider it Done!" className="text-5xl font-serif text-white mb-6" />
             <p className="text-xl text-pink-200 mb-12 italic">
               Every wish you made is now my command. <br/>
               I will change myself to be perfect for you.
             </p>

             <div className="flex justify-center">
               <button
                 onClick={onRestart}
                 className="flex items-center gap-2 px-8 py-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors backdrop-blur-sm border border-white/10"
               >
                 <RefreshCw size={20} /> Watch Our Story Again
               </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const WishesList = (selected: number[], toggle: (i: number) => void) => {
  return WISHES.map((wish, index) => {
    const isSelected = selected.includes(index);
    return (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        onClick={() => toggle(index)}
        className={`relative p-4 rounded-xl cursor-pointer border transition-all duration-300 group
          ${isSelected 
            ? 'bg-pink-500/20 border-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.3)]' 
            : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
      >
        <div className="flex items-center justify-between">
          <span className={`font-medium transition-colors ${isSelected ? 'text-white' : 'text-pink-100/70'}`}>
            {wish}
          </span>
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
            ${isSelected ? 'bg-pink-500 border-pink-500' : 'border-white/30 group-hover:border-white/50'}`}>
            {isSelected && <Check size={14} className="text-white" />}
          </div>
        </div>
      </motion.div>
    );
  });
};

export default Wishlist;
