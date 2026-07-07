"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crosshair, Target } from 'lucide-react';
import confetti from 'canvas-confetti';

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
      confetti({
        particleCount: 20,
        spread: 60,
        origin: { x: target.x / 100, y: target.y / 100 },
        colors: ['#38bdf8', '#fb923c', '#facc15'],
        zIndex: 100
      });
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
    <div className="relative w-full h-full bg-white/78 backdrop-blur-xl rounded-[2.5rem] overflow-hidden border border-sky-200 shadow-[0_24px_80px_rgba(14,165,233,0.16)] flex flex-col group cursor-crosshair">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.13)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50"></div>
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-sky-100/90 via-white/20 to-transparent pointer-events-none"></div>
      <div className="absolute -top-24 -right-20 w-72 h-72 bg-yellow-200/60 rounded-full blur-3xl pointer-events-none"></div>

      {/* HUD */}
      <div className="absolute top-0 w-full p-6 flex justify-between items-center z-20 pointer-events-none">
        <div className="flex items-center gap-4">
          <div className="px-5 py-2 bg-white/80 rounded-xl border border-rose-200 backdrop-blur-md flex items-center gap-2 shadow-[0_8px_24px_rgba(244,63,94,0.12)]">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={`text-xl ${i < health ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.32)]' : 'text-slate-300'} transition-colors`}>
                ❤️
              </span>
            ))}
          </div>
          <div className="px-6 py-2 bg-white/80 rounded-xl border border-cyan-200 backdrop-blur-md flex items-center gap-3 shadow-[0_8px_24px_rgba(6,182,212,0.12)]">
            <Target className="text-cyan-600 w-5 h-5" />
            <span className="text-slate-900 font-black text-xl font-mono tracking-wider">{score}</span>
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
        <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-orange-200/90 to-transparent border-t border-orange-200/70"></div>
      </div>

      {/* Control Deck */}
      <div className="h-28 bg-white/88 border-t border-sky-200 backdrop-blur-xl p-6 flex flex-col items-center justify-center relative z-20 shadow-[0_-18px_40px_rgba(14,165,233,0.08)]">
        <form onSubmit={handleSubmit} className="w-full max-w-sm relative group">
          <div className="absolute inset-0 bg-cyan-300/30 rounded-2xl blur-xl group-focus-within:bg-cyan-300/60 transition-colors"></div>
          <div className="relative flex items-center bg-white rounded-2xl border border-cyan-300 shadow-inner overflow-hidden">
            <div className="px-4 text-cyan-600">
              <Crosshair size={24} />
            </div>
            <input 
              ref={inputRef}
              type="number" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={gameOver}
              className="w-full bg-transparent text-3xl font-black text-slate-900 py-3 outline-none font-mono text-center placeholder:text-cyan-700/40"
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
            className="absolute inset-0 bg-white/88 backdrop-blur-md z-50 flex flex-col items-center justify-center"
          >
            <h2 className="text-6xl font-black text-red-500 drop-shadow-[0_0_30px_rgba(239,68,68,0.8)] mb-4">BASE DESTROYED</h2>
            <p className="text-2xl text-slate-600 mb-8 font-mono">最终得分: <span className="text-cyan-600 font-black">{score}</span></p>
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
