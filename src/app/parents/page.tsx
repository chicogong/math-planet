import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "家长说明 Parent Guide",
  description: "了解 Math Planet 的学习目标、使用建议和适合年龄段。",
  alternates: { canonical: "/parents" },
};

const ageGroups = [
  { age: "3-5 岁", focus: "形状、数量、观察", games: "空间星域、逻辑星域", note: "每次 5-8 分钟，重在说出看到的规律。" },
  { age: "6-8 岁", focus: "凑十、加减、比较", games: "数感星域、运算星域、生活星域", note: "鼓励孩子解释为什么这样选，而不是只追求速度。" },
  { age: "9-12 岁", focus: "策略、预算、抽象推理", games: "生活星域、逻辑星域、运算星域", note: "可以加入限时挑战和复盘，训练数学表达。" },
];

export default function ParentsPage() {
  return (
    <main className="min-h-full bg-[radial-gradient(ellipse_at_top,_rgba(125,211,252,0.36),_transparent_58%),linear-gradient(135deg,#f0f9ff_0%,#ffffff_48%,#fff7ed_100%)] px-5 py-8 text-slate-900 md:px-10 md:py-12">
      <section className="mx-auto max-w-5xl space-y-8">
        <div className="rounded-[2rem] border border-sky-200 bg-white/82 p-6 shadow-[0_24px_80px_rgba(14,165,233,0.12)] backdrop-blur-xl md:p-9">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-sky-700">Parent Guide</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">让孩子用游戏理解数学。</h1>
          <p className="mt-5 max-w-3xl text-lg font-medium leading-8 text-slate-600">
            Math Planet 不强调刷题、排名或焦虑式提分。它把数感、运算、空间、逻辑和生活数学拆成短时、低压力、可重复的互动任务，让孩子在解释、尝试和修正中建立数学思维。
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="rounded-2xl bg-slate-950 px-6 py-4 text-center text-sm font-black uppercase tracking-widest text-white shadow-[0_18px_60px_rgba(15,23,42,0.16)]">返回首页</Link>
            <Link href="/privacy" className="rounded-2xl border border-sky-200 bg-white/75 px-6 py-4 text-center text-sm font-black uppercase tracking-widest text-sky-700">隐私说明</Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {ageGroups.map((group) => (
            <article key={group.age} className="rounded-[1.75rem] border border-sky-200 bg-white/80 p-5 shadow-[0_18px_54px_rgba(14,165,233,0.10)]">
              <h2 className="text-2xl font-black text-slate-950">{group.age}</h2>
              <p className="mt-2 text-sm font-black uppercase tracking-widest text-sky-700">{group.focus}</p>
              <p className="mt-4 text-sm font-semibold leading-6 text-slate-600">推荐：{group.games}</p>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-500">{group.note}</p>
            </article>
          ))}
        </div>

        <div className="rounded-[2rem] border border-orange-200 bg-orange-50/80 p-6 md:p-8">
          <h2 className="text-2xl font-black text-slate-950">建议使用方式</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Tip title="每天短时" text="每天 5-12 分钟足够。孩子愿意继续玩时也可以，但不建议变成任务压力。" />
            <Tip title="说出思路" text="完成后问一句：你为什么这样选？这比答对本身更重要。" />
            <Tip title="允许试错" text="错误反馈是学习的一部分。不要急着提示答案，让孩子自己调整策略。" />
            <Tip title="结合生活" text="玩生活星域后，可以在真实购物、时间安排和测量中继续练习。" />
          </div>
        </div>
      </section>
    </main>
  );
}

function Tip({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white bg-white/75 p-5">
      <h3 className="font-black text-slate-950">{title}</h3>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{text}</p>
    </div>
  );
}
