"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();
  const isLightTheme = pathname === "/games/meteor-math";

  return (
    <aside className={"w-20 md:w-64 border-r backdrop-blur-2xl flex flex-col items-center md:items-start z-20 transition-colors duration-500 " + (isLightTheme ? "border-sky-200 bg-white/85 shadow-[4px_0_30px_rgba(14,165,233,0.12)]" : "border-indigo-900/50 bg-[#07071a]/80 shadow-[4px_0_24px_rgba(0,0,0,0.5)]")}>
      <div className={"h-24 w-full flex items-center justify-center md:justify-start md:px-8 border-b relative overflow-hidden group " + (isLightTheme ? "border-sky-200/80" : "border-indigo-900/40")}>
        <div className={"absolute inset-0 bg-gradient-to-r to-transparent opacity-50 group-hover:opacity-100 transition-opacity " + (isLightTheme ? "from-sky-200/70" : "from-indigo-600/10")}></div>
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center shadow-[0_0_25px_rgba(250,204,21,0.4)] relative z-10 border border-yellow-300/50">
          <span className="text-white font-black text-2xl leading-none font-mono drop-shadow-md tracking-tighter">M</span>
        </div>
        <Link href="/" className="hidden md:flex flex-col ml-4 z-10">
          <h1 className={"text-2xl font-black tracking-tight leading-none " + (isLightTheme ? "text-slate-900" : "text-white drop-shadow-md")}>
            Math Planet
          </h1>
          <span className={"text-[10px] font-bold uppercase tracking-widest mt-1 " + (isLightTheme ? "text-sky-600" : "text-indigo-300/70")}>Aimake Universe</span>
        </Link>
      </div>
      
      <nav className="flex-1 w-full px-3 md:px-5 py-8 space-y-3">
        <NavButton href="/games/make-10" currentPath={pathname} light={isLightTheme} icon="🔴" label="数感星域" desc="Number Sense" />
        <NavButton href="/games/meteor-math" currentPath={pathname} light={isLightTheme} icon="🔵" label="运算星域" desc="Operations" />
        <NavButton href="/games/shape-puzzle" currentPath={pathname} light={isLightTheme} icon="🟡" label="空间星域" desc="Geometry" />
        <NavButton href="/games/logic-pattern" currentPath={pathname} light={isLightTheme} icon="🟣" label="逻辑星域" desc="Logic & Patterns" />
        <NavButton href="#" currentPath={pathname} light={isLightTheme} comingSoon icon="🟢" label="生活星域" desc="Real-world Math" />
      </nav>

      <div className={"p-6 hidden md:block w-full border-t space-y-3 " + (isLightTheme ? "border-sky-200" : "border-indigo-900/40")}>
        <div className={"bg-gradient-to-b rounded-3xl p-5 border shadow-inner " + (isLightTheme ? "from-sky-100 to-white border-sky-200" : "from-indigo-900/30 to-transparent border-indigo-500/20")}>
          <p className={"text-[13px] font-medium leading-relaxed " + (isLightTheme ? "text-slate-600" : "text-indigo-200/80")}>
            <span className={"font-bold block mb-1 " + (isLightTheme ? "text-slate-900" : "text-white")}>🎯 核心素养目标</span>
            用数学眼光观察现实世界，用数学思维思考现实世界。
          </p>
        </div>
      </div>
    </aside>
  );
}

function NavButton({ href, currentPath, active, comingSoon = false, light = false, icon, label, desc }: { href: string, currentPath: string, active?: boolean, comingSoon?: boolean, light?: boolean, icon: string, label: string, desc: string }) {
  const isActive = active || currentPath === href;
  
  const content = (
    <>
      {isActive && <div className={"absolute inset-0 bg-gradient-to-r to-transparent " + (light ? "from-sky-200/80" : "from-indigo-500/10")}></div>}
      <div className={"w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 relative z-10 shadow-inner " + (isActive ? (light ? 'scale-110 bg-white border border-sky-200 shadow-[0_8px_24px_rgba(14,165,233,0.14)]' : 'scale-110 bg-indigo-500/20') : (light ? 'bg-sky-50 border border-sky-100' : 'bg-white/5'))}>
        {icon}
      </div>
      <div className="hidden md:flex flex-col items-start ml-4 text-left relative z-10 flex-1">
        <span className={"font-black text-lg tracking-tight transition-colors " + (isActive ? (light ? 'text-slate-950' : 'text-white drop-shadow-md') : (light ? 'text-slate-600' : 'text-indigo-200/80'))}>{label}</span>
        <span className={"text-[10px] uppercase tracking-widest font-bold mt-0.5 " + (isActive ? (light ? "text-sky-600" : "text-indigo-300") : (light ? "text-slate-400" : "text-indigo-400/50"))}>{comingSoon ? '即将上线' : desc}</span>
      </div>
      {comingSoon && (
        <span className={"hidden md:block ml-auto text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-lg border " + (light ? "bg-slate-100 text-slate-400 border-slate-200" : "bg-indigo-500/10 text-indigo-400/60 border-indigo-500/10")}>
          Soon
        </span>
      )}
    </>
  );

  const className = "w-full flex items-center p-3.5 rounded-[1.25rem] transition-all duration-300 group relative overflow-hidden " + (isActive ? (light ? 'bg-sky-100/80 border border-sky-200 shadow-[inset_0_0_20px_rgba(14,165,233,0.12)]' : 'bg-indigo-600/20 border border-indigo-500/30 shadow-[inset_0_0_20px_rgba(99,102,241,0.15)]') : comingSoon ? 'opacity-40 cursor-not-allowed border border-transparent' : (light ? 'hover:bg-sky-50 border border-transparent' : 'hover:bg-white/5 border border-transparent'));

  if (comingSoon) {
    return <button disabled className={className}>{content}</button>;
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
