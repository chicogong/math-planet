import React from "react";
import type { Metadata } from "next";
import { ShapePuzzleGame } from "@/components/ShapePuzzleGame";

export const metadata: Metadata = {
  title: "空间星域 Shape Puzzle",
  description: "通过图形拼接、旋转和空间观察，培养孩子的几何直觉。",
  alternates: {
    canonical: "/games/shape-puzzle",
  },
};

export default function ShapePuzzlePage() {
  return (
    <main className="h-full w-full bg-[radial-gradient(ellipse_at_top,_rgba(253,224,71,0.35),_transparent_58%),linear-gradient(135deg,#f0f9ff_0%,#ffffff_48%,#fffbeb_100%)] p-4 md:p-8">
      <ShapePuzzleGame />
    </main>
  );
}
