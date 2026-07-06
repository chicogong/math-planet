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
        <div className="hidden md:grid grid-cols-3 gap-3 text-center">
          <InfoPill value="60s" label="限时挑战" />
          <InfoPill value="10" label="目标和" />
          <InfoPill value="Combo" label="连续奖励" />
        </div>
      </header>

      <div className="flex-1 p-6 md:p-10 pt-6 md:pt-10 z-10 flex flex-col h-full max-w-7xl mx-auto w-full">
        <Make10Game />
      </div>

      <section className="z-10 mx-auto grid w-full max-w-7xl gap-4 px-6 pb-8 md:grid-cols-3 md:px-10">
        <ParentNote title="训练数感" text="把 1-9 的数字和 10 建立快速联系，是加减法心算的基础。" />
        <ParentNote title="不刷题" text="孩子只需要观察、点击和尝试，错误会自然重置，不制造挫败感。" />
        <ParentNote title="建议玩法" text="每天 1-2 轮即可。可以让孩子说出“为什么这两颗星能凑成 10”。" />
      </section>
    </main>
  );
}

function InfoPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md">
      <div className="text-sm font-black text-white">{value}</div>
      <div className="mt-0.5 text-[10px] font-black uppercase tracking-widest text-indigo-200/45">{label}</div>
    </div>
  );
}

function ParentNote({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-indigo-300/10 bg-white/[0.04] p-5 backdrop-blur-xl">
      <h3 className="text-sm font-black text-white">{title}</h3>
      <p className="mt-2 text-sm font-medium leading-6 text-indigo-100/55">{text}</p>
    </div>
  );
}
