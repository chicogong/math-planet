import React from "react";
import type { Metadata } from "next";
import { LifeMarketGame } from "@/components/LifeMarketGame";

export const metadata: Metadata = {
  title: "生活超市 Life Market",
  description: "在购物清单、预算控制和剩余金额计算中练习真实生活里的数学决策。",
  alternates: {
    canonical: "/games/life-market",
  },
};

export default function LifeMarketPage() {
  return (
    <main className="relative flex flex-1 min-w-0 flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100 via-white to-yellow-50">
      <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/2 rounded-full bg-emerald-300/30 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[760px] w-[760px] -translate-x-1/4 translate-y-1/3 rounded-full bg-yellow-300/28 blur-[120px]" />

      <header className="z-10 flex h-28 items-center justify-between border-b border-emerald-200/70 bg-white/62 px-6 shadow-sm backdrop-blur-xl md:px-12">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="flex items-center text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              生活星域
            </h2>
            <span className="ml-2 rounded-lg border border-emerald-200 bg-emerald-100 px-3 py-1 text-xs font-black uppercase tracking-widest text-emerald-700 shadow-[0_8px_20px_rgba(16,185,129,0.14)]">Life Market</span>
          </div>
          <p className="mt-1.5 text-sm font-semibold tracking-wide text-slate-600 md:text-base">
            在购物、预算和找零里练习真实世界的数学决策。
          </p>
        </div>
      </header>

      <div className="z-10 mx-auto flex h-full w-full max-w-7xl flex-1 flex-col p-6 pt-6 md:p-10 md:pt-10">
        <LifeMarketGame />
      </div>
    </main>
  );
}
