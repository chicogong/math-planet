import Link from "next/link";

export default function Home() {
  const games = [
    {
      href: "/games/make-10",
      emoji: "🔴",
      title: "凑十星星",
      eyebrow: "Number Sense",
      description: "快速找到和为 10 的数字组合，训练孩子的数感、观察力和心算反应。",
      color: "from-indigo-500 to-fuchsia-500",
      status: "精品化中",
    },
    {
      href: "/games/meteor-math",
      emoji: "🔵",
      title: "陨石算术",
      eyebrow: "Operations",
      description: "用加减法击落陨石，把枯燥练习变成太空防御任务。",
      color: "from-sky-400 to-orange-400",
      status: "已上线",
    },
    {
      href: "/games/shape-puzzle",
      emoji: "🟡",
      title: "形状拼图",
      eyebrow: "Geometry",
      description: "在旋转、拼合和空间观察里建立几何直觉。",
      color: "from-amber-400 to-yellow-300",
      status: "已上线",
    },
    {
      href: "/games/logic-pattern",
      emoji: "🟣",
      title: "逻辑规律",
      eyebrow: "Logic & Patterns",
      description: "观察序列、发现规律，训练条件推理和模式识别。",
      color: "from-violet-500 to-purple-400",
      status: "已上线",
    },
    {
      href: "/games/life-market",
      emoji: "🟢",
      title: "生活超市",
      eyebrow: "Real-world Math",
      description: "在购物清单、预算和找零中练习真实生活里的数学决策。",
      color: "from-emerald-500 to-lime-400",
      status: "已上线",
    },
  ];

  return (
    <main className="min-h-full bg-[radial-gradient(ellipse_at_top,_rgba(125,211,252,0.42),_transparent_58%),linear-gradient(135deg,#f0f9ff_0%,#ffffff_48%,#fff7ed_100%)] px-5 py-8 text-slate-900 md:px-10 md:py-12">
      <section className="mx-auto flex max-w-7xl flex-col gap-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/75 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-sky-700 shadow-[0_12px_40px_rgba(14,165,233,0.12)] backdrop-blur-xl">
              <span>Math Planet</span>
              <span className="h-1 w-1 rounded-full bg-orange-400" />
              <span>Aimake Universe</span>
            </div>
            <div className="space-y-4">
              <h1 className="max-w-4xl text-5xl font-black tracking-[-0.05em] text-slate-950 md:text-7xl">
                把数学思维变成一场星际游戏。
              </h1>
              <p className="max-w-2xl text-lg font-medium leading-8 text-slate-600 md:text-xl">
                面向 3-12 岁孩子的数学星球：数感、运算、空间、逻辑和生活数学，全部用无广告、免登录、低压力的互动游戏来练习。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/games/make-10" className="rounded-2xl bg-slate-950 px-6 py-4 text-center text-sm font-black uppercase tracking-widest text-white shadow-[0_18px_60px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5 hover:bg-slate-800">
                开始凑十星星
              </Link>
              <Link href="/games/meteor-math" className="rounded-2xl border border-sky-200 bg-white/75 px-6 py-4 text-center text-sm font-black uppercase tracking-widest text-sky-700 backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-sky-50">
                试玩陨石算术
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-sky-200 bg-white/78 p-5 shadow-[0_24px_90px_rgba(14,165,233,0.14)] backdrop-blur-2xl md:p-7">
            <div className="grid gap-4 sm:grid-cols-3">
              <Stat value="5" label="已上线游戏" />
              <Stat value="5" label="数学星域" />
              <Stat value="0" label="广告与账号" />
            </div>
            <div className="mt-6 rounded-3xl border border-orange-200 bg-orange-50 p-5">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-orange-700">Parent note</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Math Planet 避免“提分”“刷题”叙事，专注数感启蒙、数学思维、空间推理和问题解决。进度默认本地保存，孩子可以直接玩。
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {games.map((game) => (
            <Link key={game.href} href={game.href} className="group relative overflow-hidden rounded-[1.75rem] border border-sky-200 bg-white/80 p-5 shadow-[0_20px_70px_rgba(14,165,233,0.12)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:bg-white">
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${game.color}`} />
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-3xl shadow-inner">
                  {game.emoji}
                </div>
                <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-sky-700">
                  {game.status}
                </span>
              </div>
              <div className="mt-6">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-sky-600">{game.eyebrow}</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{game.title}</h2>
                <p className="mt-3 text-sm font-medium leading-6 text-slate-600">{game.description}</p>
              </div>
              <div className="mt-6 text-sm font-black text-orange-600 transition group-hover:translate-x-1">
                进入游戏 →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-sky-200 bg-sky-50 p-4 text-center">
      <div className="text-3xl font-black text-slate-950">{value}</div>
      <div className="mt-1 text-xs font-bold uppercase tracking-widest text-sky-700">{label}</div>
    </div>
  );
}
