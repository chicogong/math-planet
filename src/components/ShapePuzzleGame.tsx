"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Trophy, RotateCcw, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

// The levels for our Shape Puzzle game
const LEVELS = [
  {
    id: 1,
    name: "拼房子 (House)",
    description: "为小房子装上屋顶和墙壁吧！",
    slots: [
      { id: "roof", shape: "triangle", label: "屋顶", color: "text-red-500", bg: "bg-red-500/20", border: "border-red-500/50" },
      { id: "body", shape: "square", label: "墙壁", color: "text-blue-500", bg: "bg-blue-500/20", border: "border-blue-500/50" }
    ],
    inventory: ["circle", "square", "triangle", "hexagon"]
  },
  {
    id: 2,
    name: "拼火箭 (Rocket)",
    description: "拼装火箭，准备发射！",
    slots: [
      { id: "cone", shape: "triangle", label: "火箭头", color: "text-red-500", bg: "bg-red-500/20", border: "border-red-500/50" },
      { id: "body", shape: "rectangle", label: "机身", color: "text-slate-200", bg: "bg-slate-200/20", border: "border-slate-200/50" },
      { id: "engine", shape: "square", label: "引擎", color: "text-orange-500", bg: "bg-orange-500/20", border: "border-orange-500/50" }
    ],
    inventory: ["triangle", "circle", "rectangle", "square", "hexagon"]
  },
  {
    id: 3,
    name: "拼火车 (Train)",
    description: "呜呜呜，小火车来啦！",
    slots: [
      { id: "cabin", shape: "square", label: "车厢", color: "text-blue-500", bg: "bg-blue-500/20", border: "border-blue-500/50" },
      { id: "front", shape: "rectangle", label: "车头", color: "text-green-500", bg: "bg-green-500/20", border: "border-green-500/50" },
      { id: "wheel1", shape: "circle", label: "前轮", color: "text-slate-400", bg: "bg-slate-400/20", border: "border-slate-400/50" },
      { id: "wheel2", shape: "circle", label: "后轮", color: "text-slate-400", bg: "bg-slate-400/20", border: "border-slate-400/50" }
    ],
    inventory: ["circle", "square", "rectangle", "triangle"]
  }
];

export function ShapePuzzleGame() {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [filledSlots, setFilledSlots] = useState<Record<string, string>>({});
  const [selectedInventoryShape, setSelectedInventoryShape] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [score, setScore] = useState(0);

  const level = LEVELS[currentLevelIdx];
  const isLevelComplete = level.slots.every(slot => filledSlots[slot.id] === slot.shape);

  useEffect(() => {
    if (isLevelComplete && level.slots.length > 0) {
      setTimeout(() => setShowCelebration(true), 500);
      setScore(s => s + 100);
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#facc15', '#60a5fa', '#f87171']
      });
    }
  }, [isLevelComplete, level.slots.length]);

  const handleSlotClick = (slotId: string, requiredShape: string) => {
    if (filledSlots[slotId]) {
      // If already filled, allow removing it
      const newSlots = { ...filledSlots };
      delete newSlots[slotId];
      setFilledSlots(newSlots);
      return;
    }

    if (selectedInventoryShape) {
      if (selectedInventoryShape === requiredShape) {
        // Correct shape!
        setFilledSlots({ ...filledSlots, [slotId]: selectedInventoryShape });
        setSelectedInventoryShape(null);
      } else {
        // Wrong shape - maybe play a shake animation or sound (omitted for MVP)
        setSelectedInventoryShape(null);
      }
    }
  };

  const nextLevel = () => {
    setShowCelebration(false);
    setFilledSlots({});
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx(idx => idx + 1);
    } else {
      // Game complete loop back
      setCurrentLevelIdx(0);
    }
  };

  const resetLevel = () => {
    setFilledSlots({});
    setSelectedInventoryShape(null);
  };

  return (
    <div className="flex flex-col h-full bg-white/82 overflow-hidden text-slate-950 rounded-3xl border border-amber-200 shadow-[0_24px_80px_rgba(245,158,11,0.14)] backdrop-blur-xl relative">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-white/70 border-b border-amber-200">
        <div>
          <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <span>🟡</span> 空间星域：{level.name}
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
            className="p-3 bg-amber-50 hover:bg-amber-100 rounded-2xl transition-colors text-amber-700 border border-amber-200"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        
        {/* Left: Silhouette Target Area */}
        <div className="flex-1 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-amber-200 relative overflow-hidden">
          {/* Background grid effect */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(245,158,11,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,158,11,0.14)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
          
          <div className="relative z-10 flex flex-col items-center justify-center gap-4">
            <AnimatePresence mode="popLayout">
              {level.slots.map((slot) => {
                const isFilled = filledSlots[slot.id] === slot.shape;
                const isSelectedAndMatching = selectedInventoryShape === slot.shape;
                
                return (
                  <motion.div
                    key={slot.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`
                      relative flex items-center justify-center cursor-pointer transition-all duration-300
                      ${getShapeClasses(slot.shape)}
                      ${isFilled ? `${slot.bg} ${slot.border} border-2 opacity-100` : 'border-2 border-dashed border-amber-300 bg-white/70 opacity-80'}
                      ${!isFilled && isSelectedAndMatching ? 'animate-pulse ring-4 ring-amber-300/60 ring-offset-4 ring-offset-white' : ''}
                      ${!isFilled && selectedInventoryShape && !isSelectedAndMatching ? 'opacity-30' : ''}
                    `}
                    onClick={() => handleSlotClick(slot.id, slot.shape)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {!isFilled && (
                      <span className="text-amber-700/55 font-bold tracking-widest">{slot.label}</span>
                    )}
                    {isFilled && (
                      <motion.div 
                        initial={{ scale: 0 }} 
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <Sparkles className={`w-8 h-8 ${slot.color} opacity-80`} />
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Inventory / Toolbox Area */}
        <div className="w-full md:w-1/3 min-w-[300px] bg-amber-50/78 p-8 flex flex-col items-center justify-center">
          <h3 className="text-amber-700 font-bold tracking-widest uppercase mb-8 text-center text-sm">
            工具箱 (选择形状)
          </h3>
          
          <div className="flex flex-wrap gap-6 justify-center">
            {level.inventory.map((shape, idx) => {
              const isSelected = selectedInventoryShape === shape;
              return (
                <motion.button
                  key={`inv-${shape}-${idx}`}
                  onClick={() => setSelectedInventoryShape(isSelected ? null : shape)}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`
                    flex items-center justify-center shadow-lg transition-all duration-300
                    ${getShapeClasses(shape)}
                    ${isSelected ? 'bg-amber-300 border-2 border-white ring-4 ring-amber-300/60 ring-offset-4 ring-offset-white z-10' : 'bg-white border border-amber-200 hover:bg-amber-100'}
                  `}
                >
                  {/* Empty inside, just showing the shape */}
                </motion.button>
              );
            })}
          </div>
          
          <div className="mt-12 text-center text-slate-500 text-sm max-w-[200px] font-semibold">
            {selectedInventoryShape ? "现在点击左侧对应的虚线框，把它放进去！" : "点击上方的一个形状来选中它。"}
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
            className="absolute inset-0 z-50 flex items-center justify-center bg-white/82 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-gradient-to-b from-yellow-300 to-orange-400 p-1 rounded-3xl shadow-2xl max-w-sm w-full mx-4"
            >
              <div className="bg-white rounded-[1.3rem] p-8 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-yellow-500/20 to-transparent pointer-events-none"></div>
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                </motion.div>
                <h2 className="text-3xl font-black text-slate-950 mb-2">太棒啦！</h2>
                <p className="text-slate-600 mb-8 font-semibold">你成功拼出了 {level.name.split(' ')[0]}，空间想象力满分！</p>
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

// Helper to get tailwind classes for different geometric shapes
function getShapeClasses(shape: string) {
  switch (shape) {
    case 'circle':
      return 'w-24 h-24 rounded-full';
    case 'square':
      return 'w-24 h-24 rounded-2xl';
    case 'rectangle':
      return 'w-24 h-32 rounded-2xl';
    case 'triangle':
      // Using clip-path for a real triangle
      return 'w-24 h-24 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] rounded-sm';
    case 'hexagon':
      return 'w-24 h-24 [clip-path:polygon(25%_0%,75%_0%,100%_50%,75%_100%,25%_100%,0%_50%)] rounded-sm';
    default:
      return 'w-24 h-24 rounded-2xl';
  }
}
