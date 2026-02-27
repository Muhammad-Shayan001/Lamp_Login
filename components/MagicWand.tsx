import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wand2, Send, Copy, Check } from 'lucide-react';
import { generateCustomMessage } from '../services/geminiService';
import SlidingText from './SlidingText';

interface MagicWandProps {
  onRest: () => void;
}

const MagicWand: React.FC<MagicWandProps> = ({ onRest }) => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setResult("");
    
    try {
      const message = await generateCustomMessage(prompt);
      setResult(message);
    } catch (e) {
      console.error(e);
      setResult("Magic fizzled out... try again!");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
       {/* Background */}
       <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[100px] rounded-full" />
       </div>

       <motion.div 
         initial={{ opacity: 0, y: 20 }}
         whileInView={{ opacity: 1, y: 0 }}
         className="max-w-xl w-full relative z-10"
       >
         <div className="text-center mb-10">
            <motion.div
              animate={{ rotate: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block mb-4"
            >
               <Wand2 className="w-16 h-16 text-purple-400" />
            </motion.div>
            <SlidingText text="Gemini Magic Writer" className="text-4xl font-serif text-white mb-2" />
            <p className="text-slate-400">Tell me what to write, and I'll create a wish for you.</p>
         </div>

         <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
            <div className="relative mb-6">
               <input
                 type="text" 
                 value={prompt}
                 onChange={(e) => setPrompt(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                 placeholder="e.g. 'Funny wish for a cat lover', 'Poem for sister'..."
                 className="w-full bg-slate-900/50 border border-purple-500/30 rounded-xl px-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors pr-12"
               />
               <button 
                 onClick={handleGenerate}
                 disabled={loading || !prompt.trim()}
                 className="absolute right-2 top-2 bottom-2 aspect-square bg-purple-600 hover:bg-purple-500 rounded-lg flex items-center justify-center text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
               >
                  {loading ? <Sparkles className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
               </button>
            </div>

            <AnimatePresence mode="wait">
               {result && (
                 <motion.div
                   initial={{ opacity: 0, height: 0 }}
                   animate={{ opacity: 1, height: 'auto' }}
                   exit={{ opacity: 0, height: 0 }}
                   className="overflow-hidden"
                 >
                    <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-white/10 rounded-xl p-6 relative group">
                       <p className="text-lg text-pink-100 font-medium italic leading-relaxed">"{result}"</p>
                       
                       <button 
                         onClick={handleCopy}
                         className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-slate-300 transition-colors opacity-0 group-hover:opacity-100"
                         title="Copy text"
                       >
                          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                       </button>
                    </div>
                 </motion.div>
               )}
            </AnimatePresence>
         </div>
         
         <div className="mt-8 text-center"> 
            <button 
               onClick={onRest}
               className="text-slate-500 hover:text-white text-sm transition-colors"
            >
               Skip this step
            </button>
         </div>
       </motion.div>
    </div>
  );
};

export default MagicWand;
