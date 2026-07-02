"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crosshair, Target } from 'lucide-react';

type Meteor = {
  id: string;
  x: number;
  y: number; // Percentage from top
  expression: string;
  answer: number;
};

export function MeteorMathGame() {
  const [meteors, setMeteors] = useState<Meteor[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on load
  useEffect(() => {
    if (!gameOver) {
      inputRef.current?.focus();
    }
  }, [gameOver]);

  // Generate meteors periodically
  useEffect(() => {
    if (gameOver) return;
    
    const generateMeteor = () => {
      const operations = ['+', '-'];
      const op = operations[Math.floor(Math.random() * operations.length)];
      let a, b, answer;
      
      if (op === '+') {
        a = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        answer = a + b;
      } else {
        a = Math.floor(Math.random() * 10) + 5;
        b = Math.floor(Math.random() * (a - 1)) + 1;
        answer = a - b;
      }

      setMeteors(prev => [...prev, {
        id: Math.random().toString(36).substring(7),
        x: Math.floor(Math.random() * 80) + 10,
        y: -10, // Start above screen
        expression: `${a} ${op} ${b}`,
        answer
      }]);
    };

    const interval = setInterval(generateMeteor, 3000);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Game loop (falling logic)
  useEffect(() => {
    if (gameOver) return;

    const gameLoop = setInterval(() => {
      setMeteors(prev => {
        const nextMeteors = prev.map(m => ({ ...m, y: m.y + 0.5 }));
        
        // Check for ground collision
        const crashed = nextMeteors.filter(m => m.y > 90);
        if (crashed.length > 0) {
          setHealth(h => {
            const newHealth = h - crashed.length;
            if (newHealth <= 0) setGameOver(true);
            return newHealth;
          });
        }
        
        return nextMeteors.filter(m => m.y <= 90);
      });
    }, 50); // 20fps roughly

    return () => clearInterval(gameLoop);
  }, [gameOver]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gameOver) return;
    
    const parsed = parseInt(inputValue);
    if (isNaN(parsed)) return;

    // Find lowest meteor with matching answer
    const target = [...meteors]
      .filter(m => m.answer === parsed)
      .sort((a, b) => b.y - a.y)[0];

    if (target) {
      // Destroy
      setMeteors(prev => prev.filter(m => m.id !== target.id));
      setScore(s => s + 100);
      setInputValue("");
    } else {
      // Missed / Wrong
      setInputValue("");
    }
  };

  const restart = () => {
    setMeteors([]);
    setScore(0);
    setHealth(3);
    setGameOver(false);
    setInputValue("");
  };

  return (
    <div className="relative w-full h-full bg-[#0a0a2a]/80 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-red-900/30 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col group cursor-crosshair">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20"></div>

      {/* HUD */}
      <div className="absolute top-0 w-full p-6 flex justify-between items-center z-20 pointer-events-none">
        <div className="flex items-center gap-4">
          <div className="px-5 py-2 bg-red-950/50 rounded-xl border border-red-500/30 backdrop-blur-md flex items-center gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={`text-xl ${i < health ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'text-slate-700'} transition-colors`}>
                ❤️
              </span>
            ))}
          </div>
          <div className="px-6 py-2 bg-cyan-950/50 rounded-xl border border-cyan-500/30 backdrop-blur-md flex items-center gap-3">
            <Target className="text-cyan-400 w-5 h-5" />
            <span className="text-cyan-100 font-black text-xl font-mono tracking-wider">{score}</span>
          </div>
        </div>
      </div>

      {/* Game Stage */}
      <div className="flex-1 relative w-full overflow-hidden" onClick={() => inputRef.current?.focus()}>
        <AnimatePresence>
          {meteors.map(meteor => (
            <motion.div
              key={meteor.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                top: `${meteor.y}%`,
                left: `${meteor.x}%`,
              }}
              exit={{ 
                scale: 2, 
                opacity: 0,
                filter: "brightness(2) blur(10px)",
                transition: { duration: 0.3 }
              }}
              transition={{ duration: 0.1, ease: "linear" }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
            >
              {/* Meteor visually */}
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-orange-500 via-red-600 to-red-950 rounded-full shadow-[0_0_30px_rgba(239,68,68,0.6)] flex items-center justify-center border-2 border-orange-300 relative overflow-hidden group-hover:border-red-400">
                <div className="absolute inset-0 bg-white/10 w-full h-1/2 rounded-full blur-[2px]"></div>
                <span className="text-white font-black text-xl md:text-2xl drop-shadow-md z-10 font-mono">
                  {meteor.expression}
                </span>
              </div>
              {/* Flame tail */}
              <div className="w-8 h-12 bg-gradient-to-t from-transparent via-orange-500/50 to-red-600/80 -mt-2 blur-md rounded-full absolute -top-8 -z-10"></div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Ground */}
        <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-red-900/50 to-transparent border-t border-red-500/20"></div>
      </div>

      {/* Control Deck */}
      <div className="h-28 bg-[#050515]/90 border-t border-cyan-900/50 backdrop-blur-xl p-6 flex flex-col items-center justify-center relative z-20">
        <form onSubmit={handleSubmit} className="w-full max-w-sm relative group">
          <div className="absolute inset-0 bg-cyan-500/20 rounded-2xl blur-xl group-focus-within:bg-cyan-500/40 transition-colors"></div>
          <div className="relative flex items-center bg-[#0a0a2a] rounded-2xl border border-cyan-500/50 shadow-inner overflow-hidden">
            <div className="px-4 text-cyan-500">
              <Crosshair size={24} />
            </div>
            <input 
              ref={inputRef}
              type="number" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={gameOver}
              className="w-full bg-transparent text-3xl font-black text-cyan-50 py-3 outline-none font-mono text-center placeholder:text-cyan-900/50"
              placeholder="输入答案开火"
              autoFocus
            />
          </div>
        </form>
      </div>

      {/* Game Over Screen */}
      <AnimatePresence>
        {gameOver && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center"
          >
            <h2 className="text-6xl font-black text-red-500 drop-shadow-[0_0_30px_rgba(239,68,68,0.8)] mb-4">BASE DESTROYED</h2>
            <p className="text-2xl text-slate-300 mb-8 font-mono">最终得分: <span className="text-cyan-400 font-black">{score}</span></p>
            <button 
              onClick={restart}
              className="px-10 py-4 bg-red-600 hover:bg-red-500 text-white font-black rounded-2xl text-xl shadow-[0_0_20px_rgba(239,68,68,0.5)] transition-all hover:scale-105"
            >
              重新部署防线
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
