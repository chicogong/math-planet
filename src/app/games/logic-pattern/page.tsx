import React from "react";
import type { Metadata } from "next";
import { LogicPatternGame } from "@/components/LogicPatternGame";

export const metadata: Metadata = {
  title: "逻辑星域 Logic Pattern",
  description: "通过规律发现与逻辑推理游戏，训练孩子的抽象思维和模式识别。",
  alternates: {
    canonical: "/games/logic-pattern",
  },
};

export default function LogicPatternPage() {
  return (
    <main className="h-full w-full bg-[radial-gradient(ellipse_at_top,_rgba(217,70,239,0.22),_transparent_58%),linear-gradient(135deg,#fdf4ff_0%,#ffffff_50%,#eff6ff_100%)] p-4 md:p-8">
      <LogicPatternGame />
    </main>
  );
}
