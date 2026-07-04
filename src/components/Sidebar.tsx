"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-20 md:w-64 border-r border-indigo-900/50 bg-[#07071a]/80 backdrop-blur-2xl flex flex-col items-center md:items-start z-20 shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
      <div className="h-24 w-full flex items-center justify-center md:justify-start md:px-8 border-b border-indigo-900/40 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center shadow-[0_0_25px_rgba(250,204,21,0.4)] relative z-10 border border-yellow-300/50">
          <span className="text-white font-black text-2xl leading-none font-mono drop-shadow-md tracking-tighter">M</span>
        </div>
        <Link href="/" className="hidden md:flex flex-col ml-4 z-10">
          <h1 className="text-2xl font-black text-white tracking-tight drop-shadow-md leading-none">
            Math Planet
          </h1>
          <span className="text-[10px] text-indigo-300/70 font-bold uppercase tracking-widest mt-1">Aimake Universe</span>
        </Link>
      </div>
      
      <nav className="flex-1 w-full px-3 md:px-5 py-8 space-y-3">
        <NavButton href="/games/make-10" currentPath={pathname} icon="🔴" label="数感星域" desc="Number Sense" />
        <NavButton href="/games/meteor-math" currentPath={pathname} icon="🔵" label="运算星域" desc="Operations" />
        <NavButton href="/games/shape-puzzle" currentPath={pathname} icon="🟡" label="空间星域" desc="Geometry" />
        <NavButton href="/games/logic-pattern" currentPath={pathname} icon="🟣" label="逻辑星域" desc="Logic & Patterns" />
        <NavButton href="#" currentPath={pathname} comingSoon icon="🟢" label="生活星域" desc="Real-world Math" />
      </nav>

      <div className="p-6 hidden md:block w-full border-t border-indigo-900/40 space-y-3">
        <div className="bg-gradient-to-b from-indigo-900/30 to-transparent rounded-3xl p-5 border border-indigo-500/20 shadow-inner">
          <p className="text-[13px] text-indigo-200/80 font-medium leading-relaxed">
            <span className="text-white font-bold block mb-1">🎯 核心素养目标</span>
            用数学眼光观察现实世界，用数学思维思考现实世界。
          </p>
        </div>
      </div>
    </aside>
  );
}

function NavButton({ href, currentPath, active, comingSoon = false, icon, label, desc }: { href: string, currentPath: string, active?: boolean, comingSoon?: boolean, icon: string, label: string, desc: string }) {
  const isActive = active || currentPath === href;
  
  const content = (
    <>
      {isActive && <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent"></div>}
      <div className={"w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 relative z-10 shadow-inner " + (isActive ? 'scale-110 bg-indigo-500/20' : 'bg-white/5')}>
        {icon}
      </div>
      <div className="hidden md:flex flex-col items-start ml-4 text-left relative z-10 flex-1">
        <span className={"font-black text-lg tracking-tight transition-colors " + (isActive ? 'text-white drop-shadow-md' : 'text-indigo-200/80')}>{label}</span>
        <span className={"text-[10px] uppercase tracking-widest font-bold mt-0.5 " + (isActive ? "text-indigo-300" : "text-indigo-400/50")}>{comingSoon ? '即将上线' : desc}</span>
      </div>
      {comingSoon && (
        <span className="hidden md:block ml-auto text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-lg bg-indigo-500/10 text-indigo-400/60 border border-indigo-500/10">
          Soon
        </span>
      )}
    </>
  );

  const className = "w-full flex items-center p-3.5 rounded-[1.25rem] transition-all duration-300 group relative overflow-hidden " + (isActive ? 'bg-indigo-600/20 border border-indigo-500/30 shadow-[inset_0_0_20px_rgba(99,102,241,0.15)]' : comingSoon ? 'opacity-40 cursor-not-allowed border border-transparent' : 'hover:bg-white/5 border border-transparent');

  if (comingSoon) {
    return <button disabled className={className}>{content}</button>;
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
