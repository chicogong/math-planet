"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, RotateCcw, ArrowRight, Lightbulb } from "lucide-react";

// Pattern matching game levels
const LEVELS = [
  {
    id: 1,
    name: "交替规律 (ABAB)",
    description: "找出下一个应该是什么？",
    sequence: ["🍎", "🍌", "🍎", "🍌", "🍎"],
    options: ["🍌", "🍎", "🍇", "🍉"],
    correctAnswer: "🍌"
  },
  {
    id: 2,
    name: "成双成对 (AABB)",
    description: "发现它们排队的秘密了吗？",
    sequence: ["⭐", "⭐", "🌙", "🌙", "⭐"],
    options: ["☀️", "☁️", "⭐", "🌙"],
    correctAnswer: "⭐"
  },
  {
    id: 3,
    name: "循环往复 (ABC)",
    description: "三个小伙伴是一组哦！",
    sequence: ["🐶", "🐱", "🐭", "🐶", "🐱", "🐭", "🐶"],
    options: ["🐭", "🐱", "🐰", "🐶"],
    correctAnswer: "🐱"
  },
  {
    id: 4,
    name: "递增规律 (A ABB)",
    description: "数量好像在变多？",
    sequence: ["🔵", "🔴", "🔴", "🔵", "🔴", "🔴", "🔴", "🔵"],
    options: ["🔵", "🔴", "🟡", "🟢"],
    correctAnswer: "🔴"
  }
];

export function LogicPatternGame() {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState<string[]>([]);

  const level = LEVELS[currentLevelIdx];

  const handleOptionClick = (option: string) => {
    if (showCelebration) return; // Prevent clicking while celebrating

    if (option === level.correctAnswer) {
      setSelectedAnswer(option);
      setTimeout(() => setShowCelebration(true), 600);
      setScore(s => s + 100);
    } else {
      if (!wrongAttempts.includes(option)) {
        setWrongAttempts([...wrongAttempts, option]);
        setScore(s => Math.max(0, s - 10)); // small penalty
      }
    }
  };

  const nextLevel = () => {
    setShowCelebration(false);
    setSelectedAnswer(null);
    setWrongAttempts([]);
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx(idx => idx + 1);
    } else {
      setCurrentLevelIdx(0); // loop back
    }
  };

  const resetLevel = () => {
    setSelectedAnswer(null);
    setWrongAttempts([]);
  };

  return (
    <div className="flex flex-col h-full bg-white/82 overflow-hidden text-slate-950 rounded-3xl border border-fuchsia-200 shadow-[0_24px_80px_rgba(217,70,239,0.14)] backdrop-blur-xl relative">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-white/70 border-b border-fuchsia-200">
        <div>
          <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <span>🟣</span> 逻辑星域：{level.name}
          </h2>
          <p className="text-slate-600 text-sm mt-1 font-semibold">{level.description}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-2xl border border-yellow-200">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="font-mono text-xl font-bold text-yellow-400">{score}</span>
          </div>
          <button 
            onClick={resetLevel}
            className="p-3 bg-fuchsia-50 hover:bg-fuchsia-100 rounded-2xl transition-colors text-fuchsia-700 border border-fuchsia-200"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(217,70,239,0.13)_1px,transparent_1px),linear-gradient(to_bottom,rgba(217,70,239,0.13)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>
        
        <div className="w-full max-w-4xl flex flex-col items-center gap-16 relative z-10">
          
          {/* Pattern Sequence */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 bg-white/72 p-8 rounded-[2rem] border border-fuchsia-200 shadow-inner w-full min-h-[160px]">
            <AnimatePresence mode="popLayout">
              {level.sequence.map((item, idx) => (
                <motion.div
                  key={`seq-${idx}-${item}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-4xl md:text-5xl bg-fuchsia-50 rounded-2xl border border-fuchsia-200 shadow-lg"
                >
                  {item}
                </motion.div>
              ))}
              
              {/* The Question Mark / Answer Slot */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: level.sequence.length * 0.1 }}
                className={`
                  w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-4xl md:text-5xl rounded-2xl border-2 transition-all duration-500
                  ${selectedAnswer 
                    ? 'bg-green-100 border-green-400 shadow-[0_0_30px_rgba(74,222,128,0.22)]' 
                    : 'bg-white/80 border-dashed border-fuchsia-300 animate-pulse'}
                `}
              >
                {selectedAnswer ? (
                  <motion.span
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring" }}
                  >
                    {selectedAnswer}
                  </motion.span>
                ) : (
                  <span className="text-fuchsia-500/60 font-black">?</span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Options */}
          <div className="flex flex-col items-center w-full">
            <div className="flex items-center gap-2 text-fuchsia-700 mb-6 font-bold">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              <span>请选择正确的图案填入问号处：</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {level.options.map((option, idx) => {
                const isWrong = wrongAttempts.includes(option);
                const isCorrect = selectedAnswer === option;
                
                return (
                  <motion.button
                    key={`opt-${idx}-${option}`}
                    onClick={() => handleOptionClick(option)}
                    whileHover={{ scale: isWrong || showCelebration ? 1 : 1.1, y: isWrong || showCelebration ? 0 : -5 }}
                    whileTap={{ scale: isWrong || showCelebration ? 1 : 0.9 }}
                    disabled={isWrong || showCelebration}
                    className={`
                      w-20 h-20 md:w-24 md:h-24 flex items-center justify-center text-4xl md:text-5xl rounded-[1.5rem] shadow-xl transition-all duration-300
                      ${isCorrect ? 'bg-green-500 border-2 border-green-300 ring-4 ring-green-500/40 ring-offset-4 ring-offset-white' : 
                        isWrong ? 'bg-red-100 border border-red-200 opacity-45 grayscale cursor-not-allowed' : 
                        'bg-white border border-fuchsia-200 hover:bg-fuchsia-50 hover:border-fuchsia-300'}
                    `}
                  >
                    <motion.div
                      animate={isWrong ? { x: [-5, 5, -5, 5, 0] } : {}}
                      transition={{ duration: 0.4 }}
                    >
                      {option}
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Celebration Modal */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-white/82 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-gradient-to-b from-fuchsia-300 to-indigo-300 p-1 rounded-3xl shadow-2xl max-w-sm w-full mx-4"
            >
              <div className="bg-white rounded-[1.3rem] p-8 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-yellow-500/20 to-transparent pointer-events-none"></div>
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                </motion.div>
                <h2 className="text-3xl font-black text-slate-950 mb-2">逻辑满分！</h2>
                <p className="text-slate-600 mb-8 font-semibold">你已经掌握了这组密码的规律！</p>
                <button
                  onClick={nextLevel}
                  className="w-full py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-orange-950 font-black rounded-2xl hover:from-yellow-300 hover:to-orange-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 group"
                >
                  下一关 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
