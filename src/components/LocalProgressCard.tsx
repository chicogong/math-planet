"use client";

import { useEffect, useState } from "react";

export function LocalProgressCard() {
  const [make10Best, setMake10Best] = useState(0);
  const [lifeBest, setLifeBest] = useState(0);

  useEffect(() => {
    setMake10Best(Number(window.localStorage.getItem("math-planet-make10-best-score") || 0));
    setLifeBest(Number(window.localStorage.getItem("math-planet-life-market-best") || 0));
  }, []);

  return (
    <div className="rounded-[2rem] border border-emerald-200 bg-emerald-50/78 p-5 shadow-[0_18px_54px_rgba(16,185,129,0.10)] backdrop-blur-xl md:p-7">
      <p className="text-xs font-black uppercase tracking-[0.24em] text-emerald-700">Local progress</p>
      <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">本机学习记录</h2>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-600">不登录、不上传，只显示当前浏览器里的本地记录。</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <ProgressItem label="凑十星星最高分" value={make10Best} />
        <ProgressItem label="生活超市最高分" value={lifeBest} />
      </div>
    </div>
  );
}

function ProgressItem({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white bg-white/78 p-4 text-center shadow-sm">
      <div className="text-3xl font-black text-slate-950">{Number.isFinite(value) ? value : 0}</div>
      <div className="mt-1 text-xs font-black uppercase tracking-widest text-emerald-700">{label}</div>
    </div>
  );
}
