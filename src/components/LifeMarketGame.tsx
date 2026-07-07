"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Coins, ShoppingBasket, Wallet } from "lucide-react";
import confetti from "canvas-confetti";

type Product = {
  id: string;
  name: string;
  emoji: string;
  price: number;
};

type Mission = {
  title: string;
  budget: number;
  needs: string[];
  products: Product[];
};

const missions: Mission[] = [
  {
    title: "早餐补给",
    budget: 20,
    needs: ["milk", "bread"],
    products: [
      { id: "milk", name: "牛奶", emoji: "🥛", price: 7 },
      { id: "bread", name: "面包", emoji: "🍞", price: 6 },
      { id: "apple", name: "苹果", emoji: "🍎", price: 4 },
      { id: "cake", name: "蛋糕", emoji: "🍰", price: 12 },
    ],
  },
  {
    title: "野餐清单",
    budget: 25,
    needs: ["sandwich", "juice", "banana"],
    products: [
      { id: "sandwich", name: "三明治", emoji: "🥪", price: 9 },
      { id: "juice", name: "果汁", emoji: "🧃", price: 6 },
      { id: "banana", name: "香蕉", emoji: "🍌", price: 5 },
      { id: "cookie", name: "饼干", emoji: "🍪", price: 8 },
    ],
  },
  {
    title: "文具采购",
    budget: 30,
    needs: ["pencil", "notebook", "eraser"],
    products: [
      { id: "pencil", name: "铅笔", emoji: "✏️", price: 3 },
      { id: "notebook", name: "本子", emoji: "📓", price: 12 },
      { id: "eraser", name: "橡皮", emoji: "🧽", price: 4 },
      { id: "ruler", name: "尺子", emoji: "📏", price: 7 },
      { id: "pen", name: "彩笔", emoji: "🖍️", price: 14 },
    ],
  },
];

const bestScoreKey = "math-planet-life-market-best";

export function LifeMarketGame() {
  const [missionIndex, setMissionIndex] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const mission = missions[missionIndex];

  useEffect(() => {
    const saved = window.localStorage.getItem(bestScoreKey);
    if (saved) {
      setBestScore(Number(saved) || 0);
    }
  }, []);

  const selectedProducts = mission.products.filter((product) => selectedIds.includes(product.id));
  const total = selectedProducts.reduce((sum, product) => sum + product.price, 0);
  const remaining = mission.budget - total;
  const hasAllNeeds = mission.needs.every((need) => selectedIds.includes(need));
  const isOverBudget = remaining < 0;
  const isComplete = hasAllNeeds && !isOverBudget;

  const toggleProduct = (id: string) => {
    setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const nextMission = () => {
    if (!isComplete) return;

    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#10b981', '#facc15', '#f472b6'] });

    const nextScore = score + 100 + remaining * 5;
    setScore(nextScore);
    setSelectedIds([]);
    if (missionIndex === missions.length - 1) {
      if (nextScore > bestScore) {
        setBestScore(nextScore);
        window.localStorage.setItem(bestScoreKey, String(nextScore));
      }
      setCompleted(true);
      return;
    }
    setMissionIndex((current) => current + 1);
  };

  const restart = () => {
    setMissionIndex(0);
    setSelectedIds([]);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[2.5rem] border border-emerald-200 bg-white/82 p-8 text-center shadow-[0_24px_80px_rgba(16,185,129,0.16)] backdrop-blur-xl">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-200/55 blur-3xl" />
        <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-yellow-200/55 blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-emerald-100 text-5xl shadow-inner">🛒</div>
          <p className="mt-8 text-xs font-black uppercase tracking-[0.28em] text-emerald-600">Market complete</p>
          <h3 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">生活超市通关！</h3>
          <p className="mt-4 text-lg font-semibold leading-8 text-slate-600">
            你完成了 3 份购物任务，练习了清单核对、预算控制和剩余金额计算。
          </p>
          <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            <InfoCard icon={<CheckCircle2 className="h-5 w-5" />} label="任务" value={`${missions.length}/3`} />
            <InfoCard icon={<Coins className="h-5 w-5" />} label="本轮积分" value={String(score)} />
            <InfoCard icon={<Wallet className="h-5 w-5" />} label="历史最高" value={String(bestScore)} />
          </div>
          <button
            onClick={restart}
            className="mt-8 rounded-2xl bg-emerald-600 px-7 py-4 text-sm font-black uppercase tracking-widest text-white shadow-[0_14px_34px_rgba(16,185,129,0.22)] transition hover:-translate-y-0.5 hover:bg-emerald-500"
          >
            再逛一次超市
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[2.5rem] border border-emerald-200 bg-white/82 shadow-[0_24px_80px_rgba(16,185,129,0.16)] backdrop-blur-xl">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-200/55 blur-3xl" />
      <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-yellow-200/55 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-4 border-b border-emerald-100 bg-white/65 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-emerald-600">Mission {missionIndex + 1}</p>
          <h3 className="mt-1 text-3xl font-black tracking-tight text-slate-950">{mission.title}</h3>
          <p className="mt-1 text-sm font-semibold text-slate-500">根据购物清单选择商品，不能超过预算。</p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <InfoCard icon={<Wallet className="h-5 w-5" />} label="预算" value={`¥${mission.budget}`} />
          <InfoCard icon={<Coins className="h-5 w-5" />} label="已花" value={`¥${total}`} danger={isOverBudget} />
          <InfoCard icon={<CheckCircle2 className="h-5 w-5" />} label="最高" value={String(bestScore)} />
        </div>
      </div>

      <div className="relative z-10 grid flex-1 gap-5 overflow-y-auto p-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[2rem] border border-emerald-100 bg-emerald-50/75 p-5 shadow-inner">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">🧾</div>
            <div>
              <h4 className="font-black text-slate-950">购物清单</h4>
              <p className="text-sm font-semibold text-slate-500">必须买齐这些东西</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {mission.needs.map((need) => {
              const product = mission.products.find((item) => item.id === need)!;
              const checked = selectedIds.includes(need);
              return (
                <div key={need} className="flex items-center justify-between rounded-2xl border border-white bg-white/80 p-4">
                  <span className="text-lg font-black text-slate-800">{product.emoji} {product.name}</span>
                  <span className={"rounded-full px-3 py-1 text-xs font-black " + (checked ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400")}>{checked ? "已放入" : "待选择"}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border border-dashed border-emerald-300 bg-white/70 p-4">
            <p className="text-sm font-bold text-slate-600">需要计算：</p>
            <p className="mt-1 text-2xl font-black text-slate-950">¥{mission.budget} - ¥{total} = ¥{remaining}</p>
            <p className={"mt-2 text-sm font-bold " + (isOverBudget ? "text-red-600" : "text-emerald-700")}>{isOverBudget ? "超预算了，拿掉一个商品试试。" : "预算安全，还可以结账。"}</p>
          </div>
        </section>

        <section className="grid content-start gap-4 sm:grid-cols-2">
          {mission.products.map((product) => {
            const selected = selectedIds.includes(product.id);
            return (
              <motion.button
                key={product.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleProduct(product.id)}
                className={"group relative overflow-hidden rounded-[1.75rem] border p-5 text-left transition-all " + (selected ? "border-emerald-300 bg-emerald-100 shadow-[0_18px_42px_rgba(16,185,129,0.18)]" : "border-sky-100 bg-white/82 shadow-[0_14px_36px_rgba(14,165,233,0.09)] hover:-translate-y-1 hover:border-emerald-200")}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-5xl">{product.emoji}</span>
                  <span className="rounded-full bg-slate-950 px-3 py-1 text-sm font-black text-white">¥{product.price}</span>
                </div>
                <h4 className="mt-5 text-2xl font-black text-slate-950">{product.name}</h4>
                <p className="mt-1 text-sm font-semibold text-slate-500">点击加入或移出购物篮</p>
                {selected && <div className="absolute bottom-4 right-4 text-2xl">✅</div>}
              </motion.button>
            );
          })}
        </section>
      </div>

      <div className="relative z-10 flex flex-col gap-3 border-t border-emerald-100 bg-white/78 p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
          <ShoppingBasket className="h-5 w-5 text-emerald-600" />
          已选 {selectedProducts.length} 件商品，剩余 ¥{remaining}
        </div>
        <button
          onClick={nextMission}
          disabled={!isComplete}
          className="rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-black uppercase tracking-widest text-white shadow-[0_14px_34px_rgba(16,185,129,0.22)] transition enabled:hover:-translate-y-0.5 enabled:hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          {missionIndex === missions.length - 1 ? "结账并完成任务" : "结账并进入下一关"}
        </button>
      </div>

      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="absolute right-6 top-28 z-20 rounded-2xl border border-emerald-200 bg-white/92 px-5 py-3 text-sm font-black text-emerald-700 shadow-[0_16px_40px_rgba(16,185,129,0.18)] backdrop-blur-xl"
          >
            清单完成，还剩 ¥{remaining}！
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InfoCard({ icon, label, value, danger = false }: { icon: React.ReactNode; label: string; value: string; danger?: boolean }) {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white/80 px-4 py-3 shadow-sm">
      <div className={"mx-auto flex h-8 w-8 items-center justify-center rounded-xl " + (danger ? "bg-red-100 text-red-600" : "bg-sky-100 text-sky-700")}>{icon}</div>
      <div className="mt-1 text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</div>
      <div className={"text-xl font-black " + (danger ? "text-red-600" : "text-slate-950")}>{value}</div>
    </div>
  );
}
