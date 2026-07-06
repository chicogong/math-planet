"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Star = {
  id: string;
  value: number;
  x: number;
  y: number;
};

const backgroundStars = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 100,
  delay: Math.random() * 3,
  size: Math.random() > 0.8 ? 'w-1.5 h-1.5' : 'w-1 h-1',
}));

export function Make10Game() {
  const [stars, setStars] = useState<Star[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);

  const createStars = (count: number, existingStars: Star[]) => {
    const newStars: Star[] = [];
    
    // Simple collision detection based on percentage distance
    const isValidPosition = (x: number, y: number, currentStars: Star[]) => {
      for (const star of currentStars) {
        const dx = star.x - x;
        const dy = (star.y - y) * 1.5; // Aspect ratio adjustment (screens are taller than wide)
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 18) return false; // Minimum distance threshold to prevent overlap
      }
      return true;
    };

    for (let i = 0; i < count; i++) {
      let x = 0, y = 0, attempts = 0;
      do {
        x = Math.floor(Math.random() * 76) + 12; // 12% to 88%
        y = Math.floor(Math.random() * 70) + 15; // 15% to 85%
        attempts++;
      } while (!isValidPosition(x, y, [...existingStars, ...newStars]) && attempts < 50);

      newStars.push({
        id: Math.random().toString(36).substring(7),
        value: Math.floor(Math.random() * 9) + 1,
        x,
        y,
      });
    }
    
    // Ensure at least one pair of 10 exists, picking a random combination
    if (newStars.length >= 2) {
      const val1 = Math.floor(Math.random() * 9) + 1;
      newStars[0].value = val1;
      newStars[1].value = 10 - val1;
    }
    return newStars;
  };

  // Generate initial stars
  useEffect(() => {
    setStars(prev => [...prev, ...createStars(12, prev)]);
  }, []);

  // Replenish stars if running low
  useEffect(() => {
    if (stars.length > 0 && stars.length < 8) {
      setStars(prev => [...prev, ...createStars(6, prev)]);
    }
  }, [stars.length]);

  const handleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(s => s !== id));
      return;
    }
    
    // Prevent selecting a 3rd star while waiting for animation
    if (selectedIds.length >= 2) return;
    
    const newSelection = [...selectedIds, id];
    setSelectedIds(newSelection);

    if (newSelection.length === 2) {
      const star1 = stars.find(s => s.id === newSelection[0]);
      const star2 = stars.find(s => s.id === newSelection[1]);
      
      if (star1 && star2) {
        if (star1.value + star2.value === 10) {
          // Success! Merge them
          setTimeout(() => {
            setStars(prev => prev.filter(s => s.id !== star1.id && s.id !== star2.id));
            setSelectedIds([]);
            setScore(s => s + 10 * (combo + 1));
            setCombo(c => c + 1);
          }, 350); // Wait for merge animation
        } else {
          // Failure
          setTimeout(() => {
            setSelectedIds([]);
            setCombo(0);
          }, 400); // Wait for shake
        }
      }
    }
  };

  return (
    <div className="relative w-full h-full bg-[#0a0a2a]/60 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-indigo-500/20 shadow-2xl flex flex-col group">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-400/20 transition-all duration-1000"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* HUD */}
      <div className="absolute top-0 left-0 w-full p-6 md:p-8 flex justify-between items-start md:items-center z-20 pointer-events-none">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="px-6 py-3 bg-[#0a0a2a]/80 rounded-2xl border border-indigo-500/30 backdrop-blur-xl flex items-center gap-3 shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.5)]">
              <span className="text-sm">⭐</span>
            </div>
            <span className="text-white font-black text-2xl font-mono tracking-wider">{score}</span>
          </div>
          <AnimatePresence mode="popLayout">
            {combo > 1 && (
              <motion.div 
                key={combo}
                initial={{ scale: 0, rotate: -20, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400 font-black text-2xl italic drop-shadow-[0_0_15px_rgba(250,204,21,0.3)] ml-2"
              >
                {combo}x Combo!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="bg-indigo-900/30 px-5 py-2 rounded-full border border-indigo-500/20 backdrop-blur-md hidden md:block">
          <span className="text-indigo-200/80 font-bold uppercase tracking-widest text-xs">
            任务：找到和为 10 的两颗星星
          </span>
        </div>
      </div>

      {/* Game Stage */}
      <div className="flex-1 relative w-full h-full">
        <AnimatePresence>
          {stars.map((star) => {
            const isSelected = selectedIds.includes(star.id);
            const isPairing = selectedIds.length === 2 && isSelected;
            const star1 = stars.find(s => s.id === selectedIds[0]);
            const star2 = stars.find(s => s.id === selectedIds[1]);
            const isSuccess = isPairing && star1 && star2 && (star1.value + star2.value === 10);
            const isFail = isPairing && star1 && star2 && (star1.value + star2.value !== 10);

            // Calculate center point if success
            const mergeX = isSuccess && star1 && star2 ? (star1.x + star2.x) / 2 : star.x;
            const mergeY = isSuccess && star1 && star2 ? (star1.y + star2.y) / 2 : star.y;

            return (
              <motion.button
                key={star.id}
                layout
                initial={{ opacity: 0, scale: 0, y: 50 }}
                animate={{
                  opacity: 1,
                  scale: isSuccess ? 1.6 : isSelected ? 1.25 : 1,
                  left: isSuccess ? mergeX + "%" : star.x + "%",
                  top: isSuccess ? mergeY + "%" : star.y + "%",
                  x: "-50%",
                  y: "-50%",
                  rotate: isFail ? [-12, 12, -12, 12, 0] : 0,
                  zIndex: isSelected ? 30 : 10
                }}
                exit={{ 
                  scale: 0, 
                  opacity: 0,
                  filter: "brightness(2) blur(5px)",
                  transition: { duration: 0.2 }
                }}
                transition={{ 
                  type: "spring",
                  stiffness: isFail ? 600 : isSuccess ? 250 : 300,
                  damping: isFail ? 10 : 20,
                  mass: 0.8
                }}
                onClick={() => handleSelect(star.id)}
                className={"absolute w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-full flex items-center justify-center font-black text-4xl cursor-pointer shadow-xl transition-colors duration-300 " + 
                  (isSelected 
                    ? "bg-gradient-to-br from-yellow-300 to-orange-500 text-white shadow-[0_0_40px_rgba(250,204,21,0.6)] border-[3px] border-white ring-4 ring-yellow-400/30" 
                    : "bg-[#161642]/90 text-indigo-100 shadow-[inset_0_-6px_0_rgba(0,0,0,0.3),_0_10px_20px_rgba(0,0,0,0.4)] hover:bg-[#1f1f5e] border-2 border-indigo-400/30 hover:border-indigo-300 hover:-translate-y-1 backdrop-blur-sm"
                  )
                }
              >
                {/* Inner highlight for 3D sphere effect */}
                <div className={"absolute inset-0 rounded-full bg-gradient-to-b from-white/20 to-transparent pointer-events-none " + (isSelected ? "opacity-40" : "opacity-10")}></div>
                
                <span className="relative z-10 drop-shadow-md">{star.value}</span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
      
      {/* Starry Background Effect */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        {backgroundStars.map((star) => {
           return (
            <div key={star.id} className={"absolute bg-white rounded-full animate-pulse " + star.size} style={{
              left: star.left + "%",
              top: star.top + "%",
              animationDelay: star.delay + "s"
            }}></div>
           )
        })}
      </div>
    </div>
  );
}
