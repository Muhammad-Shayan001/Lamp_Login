import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BackgroundEffects: React.FC = () => {
    const [shootingStar, setShootingStar] = useState<{ id: number; top: number; left: number } | null>(null);

    // Shooting Stars Logic
    useEffect(() => {
        const interval = setInterval(() => {
            // Only 30% chance to show a star every interval to make it special
            if (Math.random() > 0.7) {
                setShootingStar({
                    id: Date.now(),
                    top: Math.random() * 40, // Mostly in upper sky
                    left: Math.random() * 60,
                });
                setTimeout(() => setShootingStar(null), 1200); 
            }
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
             {/* 1. Fireflies / Magical Orbs */}
             {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                    key={`orb-${i}`}
                    className="absolute rounded-full bg-white blur-[1px]"
                    style={{
                        width: Math.random() * 3 + 1 + 'px',
                        height: Math.random() * 3 + 1 + 'px',
                        left: Math.random() * 100 + '%',
                        top: Math.random() * 100 + '%',
                        boxShadow: `0 0 ${Math.random() * 10 + 5}px ${Math.random() * 2 + 1}px rgba(255, 255, 255, ${Math.random() * 0.5 + 0.3})`
                    }}
                    animate={{
                        y: [0, Math.random() * -40 - 20], // Float up
                        x: [0, Math.random() * 40 - 20],  // Drift sideways
                        opacity: [0, Math.random() * 0.8 + 0.2, 0] // Fade in and out
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5, // 5-10s
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: Math.random() * 5
                    }}
                />
            ))}

            {/* 2. Shooting Star */}
            <AnimatePresence>
                {shootingStar && (
                    <motion.div
                        key={shootingStar.id}
                        initial={{ x: 0, y: 0, opacity: 0, scale: 0.5 }}
                        animate={{ x: 300, y: 300, opacity: [0, 1, 0], scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.0, ease: "easeOut" }}
                        className="absolute w-[150px] h-[2px] bg-gradient-to-l from-transparent via-white to-transparent"
                        style={{ 
                            top: `${shootingStar.top}%`, 
                            left: `${shootingStar.left}%`,
                            rotate: '45deg',
                            boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.4)'
                        }}
                    >
                        {/* Star Head */}
                        <div className="absolute right-[50%] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_4px_white]" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BackgroundEffects;
