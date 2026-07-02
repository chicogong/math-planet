import React from "react";
import { Make10Game } from "@/components/Make10Game";

export default function Home() {
  return (
    <div className="flex h-screen w-full bg-[#030310] overflow-hidden text-slate-200 selection:bg-indigo-500/30 font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-20 md:w-64 border-r border-indigo-900/50 bg-[#07071a]/80 backdrop-blur-2xl flex flex-col items-center md:items-start z-10 shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
        <div className="h-24 w-full flex items-center justify-center md:justify-start md:px-8 border-b border-indigo-900/40 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center shadow-[0_0_25px_rgba(250,204,21,0.4)] relative z-10 border border-yellow-300/50">
            <span className="text-white font-black text-2xl leading-none font-mono drop-shadow-md tracking-tighter">M</span>
          </div>
          <div className="hidden md:flex flex-col ml-4 z-10">
            <h1 className="text-2xl font-black text-white tracking-tight drop-shadow-md leading-none">
              Math Planet
            </h1>
            <span className="text-[10px] text-indigo-300/70 font-bold uppercase tracking-widest mt-1">Aimake Universe</span>
          </div>
        </div>
        
        <nav className="flex-1 w-full px-3 md:px-5 py-8 space-y-3">
          <NavButton active icon="🔴" label="数感星域" desc="Number Sense" />
          <NavButton comingSoon icon="🔵" label="运算星域" desc="Operations" />
          <NavButton comingSoon icon="🟡" label="空间星域" desc="Geometry" />
          <NavButton comingSoon icon="🟣" label="逻辑星域" desc="Logic & Patterns" />
          <NavButton comingSoon icon="🟢" label="生活星域" desc="Real-world Math" />
        </nav>

        <div className="p-6 hidden md:block w-full border-t border-indigo-900/40 space-y-3">
          <div className="bg-gradient-to-b from-indigo-900/30 to-transparent rounded-3xl p-5 border border-indigo-500/20 shadow-inner">
            <p className="text-[13px] text-indigo-200/80 font-medium leading-relaxed">
              <span className="text-white font-bold block mb-1">🎯 核心素养目标</span>
              用数学眼光观察现实世界，用数学思维思考现实世界。
            </p>
          </div>
          <div className="rounded-2xl px-4 py-3 bg-yellow-500/10 border border-yellow-500/20">
            <p className="text-[11px] text-yellow-300/80 font-semibold leading-relaxed">
              🚀 更多星域游戏正在建造中，敬请期待！
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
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
            <button className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] flex items-center gap-2 hover:-translate-y-0.5">
              <span className="text-lg">▶️</span> 开始挑战
            </button>
          </div>
        </header>

        <div className="flex-1 p-6 md:p-10 pt-6 md:pt-10 z-10 flex flex-col h-full max-w-7xl mx-auto w-full">
          <Make10Game />
        </div>
      </main>
    </div>
  );
}

function NavButton({ active = false, comingSoon = false, icon, label, desc }: { active?: boolean, comingSoon?: boolean, icon: string, label: string, desc: string }) {
  return (
    <button
      disabled={comingSoon}
      className={"w-full flex items-center p-3.5 rounded-[1.25rem] transition-all duration-300 group relative overflow-hidden " + (active ? 'bg-indigo-600/20 border border-indigo-500/30 shadow-[inset_0_0_20px_rgba(99,102,241,0.15)]' : comingSoon ? 'opacity-40 cursor-not-allowed border border-transparent' : 'hover:bg-white/5 border border-transparent')}
    >
      {active && <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent"></div>}
      <div className={"w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 relative z-10 shadow-inner " + (active ? 'scale-110 bg-indigo-500/20' : 'bg-white/5')}>
        {icon}
      </div>
      <div className="hidden md:flex flex-col items-start ml-4 text-left relative z-10 flex-1">
        <span className={"font-black text-lg tracking-tight transition-colors " + (active ? 'text-white drop-shadow-md' : 'text-indigo-200/80')}>{label}</span>
        <span className={"text-[10px] uppercase tracking-widest font-bold mt-0.5 " + (active ? "text-indigo-300" : "text-indigo-400/50")}>{comingSoon ? '即将上线' : desc}</span>
      </div>
      {comingSoon && (
        <span className="hidden md:block ml-auto text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-lg bg-indigo-500/10 text-indigo-400/60 border border-indigo-500/10">
          Soon
        </span>
      )}
    </button>
  );
}
