import React from "react";
import { MeteorMathGame } from "@/components/MeteorMathGame";

export default function MeteorMathPage() {
  return (
    <main className="flex-1 flex flex-col min-w-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#101036] via-[#05051a] to-[#030310] relative">
      {/* Ambient Lights */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-cyan-600/5 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <header className="h-28 px-6 md:px-12 flex items-center justify-between z-10 border-b border-white/5 bg-white/[0.01] backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight flex items-center">
              陨石算术
            </h2>
            <span className="px-3 py-1 bg-red-500/20 text-red-300 text-xs font-black rounded-lg uppercase tracking-widest border border-red-500/30 ml-2 shadow-[0_0_15px_rgba(239,68,68,0.2)]">Meteor Defense</span>
          </div>
          <p className="text-red-200/50 font-semibold text-sm md:text-base mt-1.5 tracking-wide">
            快速心算摧毁坠落的陨石，保卫太空站！
          </p>
        </div>
      </header>

      <div className="flex-1 p-6 md:p-10 pt-6 md:pt-10 z-10 flex flex-col h-full max-w-7xl mx-auto w-full">
        <MeteorMathGame />
      </div>
    </main>
  );
}
