import React from "react";
import { LogicPatternGame } from "@/components/LogicPatternGame";

export const metadata = {
  title: "逻辑星域 (Logic) | Math Planet",
  description: "通过规律发现与逻辑推理游戏培养孩子的抽象思维",
};

export default function LogicPatternPage() {
  return (
    <div className="h-full w-full p-4 md:p-8">
      <LogicPatternGame />
    </div>
  );
}
