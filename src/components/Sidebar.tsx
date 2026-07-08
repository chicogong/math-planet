"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BackpackWidget } from "@/components/BackpackWidget";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-20 md:w-64 border-r border-sky-200 bg-white/85  flex flex-col items-center md:items-start z-20 shadow-[4px_0_30px_rgba(14,165,233,0.12)]" aria-label="数学星球导航">
      <div className="h-24 w-full flex items-center justify-center md:justify-start md:px-8 border-b border-sky-200/80 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-200/70 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity z-10 mt-1 md:mt-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center shadow-[0_0_25px_rgba(250,204,21,0.4)] border border-yellow-300/50" aria-hidden="true">
            <span className="text-white font-black text-2xl leading-none font-mono drop-shadow-md tracking-tighter">M</span>
          </div>
          <div className="hidden md:flex flex-col ml-4">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">
              Math Planet
            </h1>
            <span className="text-[10px] text-sky-600 font-bold uppercase tracking-widest mt-1">Aimake Universe</span>
          </div>
        </Link>
      </div>
      
      <nav className="flex-1 w-full px-3 md:px-5 py-8 space-y-3" aria-label="游戏星域">
        <NavButton href="/games/make-10" currentPath={pathname} icon="🔴" label="数感星域" desc="Number Sense" />
        <NavButton href="/games/meteor-math" currentPath={pathname} icon="🔵" label="运算星域" desc="Operations" />
        <NavButton href="/games/shape-puzzle" currentPath={pathname} icon="🟡" label="空间星域" desc="Geometry" />
        <NavButton href="/games/logic-pattern" currentPath={pathname} icon="🟣" label="逻辑星域" desc="Logic & Patterns" />
        <NavButton href="/games/life-market" currentPath={pathname} icon="🟢" label="生活星域" desc="Real-world Math" />
      </nav>

      <div className="px-4 pb-4 w-full hidden md:block z-50">
         <BackpackWidget />
      </div>

      <div className="p-6 hidden md:block w-full border-t border-sky-200 space-y-3" aria-label="核心素养目标">
        <div className="bg-gradient-to-b from-sky-100 to-white rounded-3xl p-5 border border-sky-200 shadow-inner">
          <p className="text-[13px] text-slate-600 font-medium leading-relaxed">
            <span className="text-slate-900 font-bold block mb-1">🎯 核心素养目标</span>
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
      {isActive && <div className="absolute inset-0 bg-gradient-to-r from-sky-200/80 to-transparent" aria-hidden="true"></div>}
      <div className={"w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 relative z-10 shadow-inner " + (isActive ? 'scale-110 bg-white border border-sky-200 shadow-[0_8px_24px_rgba(14,165,233,0.14)]' : 'bg-sky-50 border border-sky-100')}>
        <span aria-hidden="true">{icon}</span>
      </div>
      <div className="hidden md:flex flex-col items-start ml-4 text-left relative z-10 flex-1">
        <span className={"font-black text-lg tracking-tight transition-colors " + (isActive ? 'text-slate-950' : 'text-slate-600')}>{label}</span>
        <span className={"text-[10px] uppercase tracking-widest font-bold mt-0.5 " + (isActive ? "text-sky-600" : "text-slate-400")}>{comingSoon ? '即将上线' : desc}</span>
      </div>
      {comingSoon && (
        <span className="hidden md:block ml-auto text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-lg bg-slate-100 text-slate-400 border border-slate-200">
          Soon
        </span>
      )}
    </>
  );

  const className = "w-full flex items-center p-3.5 rounded-[1.25rem] transition-all duration-300 group relative overflow-hidden focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sky-500 " + (isActive ? 'bg-sky-100/80 border border-sky-200 shadow-[inset_0_0_20px_rgba(14,165,233,0.12)]' : comingSoon ? 'opacity-40 cursor-not-allowed border border-transparent' : 'hover:bg-sky-50 border border-transparent');

  if (comingSoon) {
    return <button disabled className={className} aria-label={`${label}，即将上线`}>{content}</button>;
  }

  return (
    <Link href={href} prefetch={false} className={className} aria-current={isActive ? "page" : undefined} aria-label={`${label}，${desc}`}>
      {content}
    </Link>
  );
}
