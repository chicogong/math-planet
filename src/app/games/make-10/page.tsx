import React from "react";
import { Make10Game } from "@/components/Make10Game";

export default function Make10Page() {
  return (
    <main className="flex-1 flex flex-col min-w-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#101036] via-[#05051a] to-[#030310] relative">
      {/* Ambient Lights */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <header className="h-28 px-6 md:px-12 flex items-center justify-between z-10 border-b border-white/5 bg-white/[0.01] backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight flex items-center">
              凑十星星
            </h2>
            <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-black rounded-lg uppercase tracking-widest border border-indigo-500/30 ml-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">Make 10</span>
          </div>
          <p className="text-indigo-200/50 font-semibold text-sm md:text-base mt-1.5 tracking-wide">
            探索数字的绝妙组合，建立极速数感直觉。
          </p>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <button className="px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold transition-all border border-white/10 backdrop-blur-md flex items-center gap-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:-translate-y-0.5">
            <span className="text-lg">🏆</span> 排行榜
          </button>
        </div>
      </header>

      <div className="flex-1 p-6 md:p-10 pt-6 md:pt-10 z-10 flex flex-col h-full max-w-7xl mx-auto w-full">
        <Make10Game />
      </div>
    </main>
  );
}
