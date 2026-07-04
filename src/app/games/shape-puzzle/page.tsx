import React from "react";
import { ShapePuzzleGame } from "@/components/ShapePuzzleGame";

export const metadata = {
  title: "空间星域 (Geometry) | Math Planet",
  description: "通过图形拼接培养孩子的空间几何想象力",
};

export default function ShapePuzzlePage() {
  return (
    <div className="h-full w-full p-4 md:p-8">
      <ShapePuzzleGame />
    </div>
  );
}
