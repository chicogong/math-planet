import React from "react";
import type { Metadata } from "next";
import { MeteorMathGame } from "@/components/MeteorMathGame";

export const metadata: Metadata = {
  title: "陨石算术 Meteor Math",
  description: "用加减法击落陨石，把心算练习变成太空防御任务。",
  alternates: {
    canonical: "/games/meteor-math",
  },
};

export default function MeteorMathPage() {
  return (
    <main className="flex-1 flex flex-col min-w-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-100 via-white to-orange-50 relative">
      {/* Ambient Lights */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-300/35 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-sky-300/40 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <header className="h-28 px-6 md:px-12 flex items-center justify-between z-10 border-b border-sky-200/70 bg-white/60 backdrop-blur-xl shadow-sm">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight flex items-center">
              陨石算术
            </h2>
            <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-black rounded-lg uppercase tracking-widest border border-orange-200 ml-2 shadow-[0_8px_20px_rgba(249,115,22,0.14)]">Meteor Defense</span>
          </div>
          <p className="text-slate-600 font-semibold text-sm md:text-base mt-1.5 tracking-wide">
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
