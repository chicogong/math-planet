"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const GAME_SECONDS = 60;
const BEST_SCORE_KEY = 'math-planet-make10-best-score';
const TODAY_BEST_KEY = 'math-planet-make10-today-best';

type Star = {
  id: string;
  value: number;
  x: number;
  y: number;
};

const backgroundStars = Array.from({ length: 30 }, (_, i) => {
  const seed = i + 1;
  return {
    id: i,
    left: (seed * 37) % 100,
    top: (seed * 61) % 100,
    delay: ((seed * 17) % 30) / 10,
    size: seed % 5 === 0 ? 'w-1.5 h-1.5' : 'w-1 h-1',
  };
});

function createStars(count: number, existingStars: Star[], targetSum: number = 10) {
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
      value: Math.floor(Math.random() * (targetSum - 1)) + 1,
      x,
      y,
    });
  }

  // Ensure at least one valid pair exists, picking a random combination.
  if (newStars.length >= 2) {
    const val1 = Math.floor(Math.random() * (targetSum - 1)) + 1;
    newStars[0].value = val1;
    newStars[1].value = targetSum - val1;
  }

  return newStars;
}

export function Make10Game() {
  const targetSum = 10;
  const [stars, setStars] = useState<Star[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [pairsFound, setPairsFound] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'finished'>('ready');
  const [bestScore, setBestScore] = useState(0);
  const [todayBest, setTodayBest] = useState(0);

  useEffect(() => {
    const storedBest = Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
    const todayKey = new Date().toISOString().slice(0, 10);
    const storedToday = JSON.parse(localStorage.getItem(TODAY_BEST_KEY) || 'null') as { date?: string; score?: number } | null;

    setBestScore(Number.isFinite(storedBest) ? storedBest : 0);
    setTodayBest(storedToday?.date === todayKey && typeof storedToday.score === 'number' ? storedToday.score : 0);
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;

    const timer = window.setInterval(() => {
      setTimeLeft((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'playing' && timeLeft === 0) {
      const todayKey = new Date().toISOString().slice(0, 10);
      const nextBest = Math.max(bestScore, score);
      const nextTodayBest = Math.max(todayBest, score);

      setPhase('finished');
      setSelectedIds([]);
      setCombo(0);
      setBestScore(nextBest);
      setTodayBest(nextTodayBest);
      localStorage.setItem(BEST_SCORE_KEY, String(nextBest));
      localStorage.setItem(TODAY_BEST_KEY, JSON.stringify({ date: todayKey, score: nextTodayBest }));
    }
  }, [bestScore, phase, score, timeLeft, todayBest]);

  const startGame = () => {
    setStars(createStars(12, [], targetSum));
    setSelectedIds([]);
    setScore(0);
    setCombo(0);
    setPairsFound(0);
    setTimeLeft(GAME_SECONDS);
    setPhase('playing');
  };

  const handleSelect = (id: string) => {
    if (phase !== 'playing') return;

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
        if (star1.value + star2.value === targetSum) {
          const mergeX = (star1.x + star2.x) / 2;
          const mergeY = (star1.y + star2.y) / 2;
          confetti({
            particleCount: 30 + combo * 10,
            spread: 70,
            origin: { x: mergeX / 100, y: mergeY / 100 },
            colors: ['#facc15', '#fb923c', '#818cf8', '#34d399'],
            zIndex: 100
          });
          // Success! Merge them
          setTimeout(() => {
            setStars(prev => {
              const remaining = prev.filter(s => s.id !== star1.id && s.id !== star2.id);
              return remaining.length < 8 ? [...remaining, ...createStars(6, remaining, targetSum)] : remaining;
            });
            setSelectedIds([]);
            setScore(s => s + 10 * (combo + 1));
            setCombo(c => c + 1);
            setPairsFound(c => c + 1);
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
    <div className="relative w-full h-full bg-white/78 backdrop-blur-xl rounded-[2.5rem] overflow-hidden border border-indigo-200 shadow-[0_24px_80px_rgba(99,102,241,0.15)] flex flex-col group">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-200/70 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-200 transition-all duration-1000"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-200/55 rounded-full blur-3xl pointer-events-none"></div>

      {/* HUD */}
      <div className="absolute top-0 left-0 w-full p-6 md:p-8 flex justify-between items-start md:items-center z-20 pointer-events-none">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="px-6 py-3 bg-white/82 rounded-2xl border border-indigo-200 backdrop-blur-xl flex items-center gap-3 shadow-[0_8px_30px_rgba(99,102,241,0.12)]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.5)]">
              <span className="text-sm">⭐</span>
            </div>
            <span className="text-slate-950 font-black text-2xl font-mono tracking-wider">{score}</span>
          </div>
          <div className="px-5 py-3 bg-white/82 rounded-2xl border border-indigo-200 backdrop-blur-xl flex items-center gap-3 shadow-[0_8px_30px_rgba(99,102,241,0.12)]">
            <span className="text-lg">⏱️</span>
            <span className="text-slate-950 font-black text-2xl font-mono tracking-wider">{timeLeft}</span>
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
        <div className="bg-white/70 px-5 py-2 rounded-full border border-indigo-200 backdrop-blur-md hidden md:block shadow-sm">
          <span className="text-indigo-700 font-bold uppercase tracking-widest text-xs">
            60 秒挑战：找到和为 {targetSum} 的两颗星星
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
            const isSuccess = isPairing && star1 && star2 && (star1.value + star2.value === targetSum);
            const isFail = isPairing && star1 && star2 && (star1.value + star2.value !== targetSum);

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
                    : "bg-white/90 text-indigo-700 shadow-[inset_0_-6px_0_rgba(99,102,241,0.12),_0_10px_20px_rgba(99,102,241,0.14)] hover:bg-indigo-50 border-2 border-indigo-200 hover:border-indigo-300 hover:-translate-y-1 backdrop-blur-sm"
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

      <AnimatePresence>
        {phase !== 'playing' && (
          <motion.div
            key={phase}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 flex items-center justify-center bg-white/82 p-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ y: 18, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -18, scale: 0.96 }}
              className="w-full max-w-xl rounded-[2rem] border border-indigo-200 bg-white/88 p-6 text-center shadow-[0_30px_100px_rgba(99,102,241,0.18)] md:p-8"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-tr from-yellow-300 to-orange-500 text-3xl shadow-[0_0_40px_rgba(250,204,21,0.35)]">
                ⭐
              </div>
              <p className="mt-5 text-xs font-black uppercase tracking-[0.24em] text-indigo-200/70">
                Make 10 · Number Sense
              </p>
              <h3 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                {phase === 'ready' ? '60 秒目标数挑战' : '挑战完成'}
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-600 md:text-base">
                {phase === 'ready'
                  ? `点击两颗数字星星，让它们相加等于 ${targetSum}。连续正确会获得 Combo 加成。`
                  : `本轮找到 ${pairsFound} 组凑十组合，得分 ${score}。`}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <ResultStat value={String(bestScore)} label="历史最高" />
                <ResultStat value={String(todayBest)} label="今日最佳" />
                <ResultStat value={String(pairsFound)} label="本轮组合" />
              </div>

              <button
                onClick={startGame}
                className="mt-7 w-full rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black uppercase tracking-widest text-white shadow-[0_18px_60px_rgba(15,23,42,0.16)] transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                {phase === 'ready' ? '开始挑战' : '再玩一次'}
              </button>
              <p className="mt-4 text-xs font-medium leading-5 text-slate-500">
                家长提示：凑十练习能帮助孩子建立 10 的分解、合成和快速心算直觉。
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ResultStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-3">
      <div className="text-2xl font-black text-slate-950">{value}</div>
      <div className="mt-1 text-[10px] font-black uppercase tracking-widest text-indigo-600">{label}</div>
    </div>
  );
}
