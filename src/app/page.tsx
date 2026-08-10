import Link from "next/link";
import { LocalProgressCard } from "@/components/LocalProgressCard";

export default function Home() {
  const games = [
    {
      href: "/games/make-10",
      emoji: "🔴",
      title: "凑十星星",
      eyebrow: "Number Sense",
      description: "快速找到和为 10 的数字组合，训练孩子的数感、观察力和心算反应。",
      color: "from-rose-500 to-pink-500",
      bgLight: "bg-rose-50",
      textColor: "text-rose-700",
      status: "精品化中",
    },
    {
      href: "/games/meteor-math",
      emoji: "🔵",
      title: "陨石算术",
      eyebrow: "Operations",
      description: "用加减法击落陨石，把枯燥练习变成太空防御任务。",
      color: "from-blue-500 to-cyan-500",
      bgLight: "bg-blue-50",
      textColor: "text-blue-700",
      status: "已上线",
    },
    {
      href: "/games/shape-puzzle",
      emoji: "🟡",
      title: "形状拼图",
      eyebrow: "Geometry",
      description: "在旋转、拼合和空间观察里建立几何直觉。",
      color: "from-amber-400 to-yellow-500",
      bgLight: "bg-amber-50",
      textColor: "text-amber-700",
      status: "已上线",
    },
    {
      href: "/games/logic-pattern",
      emoji: "🟣",
      title: "逻辑规律",
      eyebrow: "Logic & Patterns",
      description: "观察序列、发现规律，训练条件推理和模式识别。",
      color: "from-purple-500 to-indigo-500",
      bgLight: "bg-purple-50",
      textColor: "text-purple-700",
      status: "已上线",
    },
    {
      href: "/games/life-market",
      emoji: "🟢",
      title: "生活超市",
      eyebrow: "Real-world Math",
      description: "在购物清单、预算和找零中练习真实生活里的数学决策。",
      color: "from-emerald-500 to-teal-500",
      bgLight: "bg-emerald-50",
      textColor: "text-emerald-700",
      status: "已上线",
    },
  ];

  const playPaths = [
    {
      age: "3-5 岁",
      title: "先玩形状，再认识 10",
      steps: ["形状拼图", "凑十星星"],
      note: "从观察、拖拽和配对开始，不急着做算式。",
      href: "/games/shape-puzzle",
    },
    {
      age: "6-8 岁",
      title: "数感 + 运算 + 生活场景",
      steps: ["凑十星星", "陨石算术", "生活超市"],
      note: "每天 5 分钟，先建立心算反应，再用预算任务迁移到真实生活。",
      href: "/games/make-10",
    },
    {
      age: "9-12 岁",
      title: "推理、策略和问题解决",
      steps: ["逻辑规律", "生活超市", "陨石算术"],
      note: "鼓励孩子解释选择原因，比答对更重要。",
      href: "/games/logic-pattern",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Math Planet",
    alternateName: "数学星球",
    url: "https://math.aimake.cc",
    description: "面向 3-12 岁孩子的数学思维小游戏：数感、运算、空间、逻辑和生活数学。",
    publisher: {
      "@type": "Organization",
      name: "Aimake Universe",
      url: "https://aimake.cc",
    },
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        <div
          className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.7) 0 1px, transparent 1.5px)",
            backgroundSize: "18px 18px",
          }}
          aria-hidden="true"
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-32 relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-600 shadow-sm mb-8">
            <span className="text-indigo-600">Math Planet</span>
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span>Aimake Universe</span>
          </div>
          
          <h1 className="max-w-4xl text-5xl font-black tracking-tight text-slate-900 md:text-7xl lg:text-8xl">
            把数学思维<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">变成一场星际游戏</span>
          </h1>
          
          <p className="mt-8 max-w-2xl text-lg font-medium leading-relaxed text-slate-600 md:text-xl">
            面向 3-12 岁孩子的数学星球：数感、运算、空间、逻辑和生活数学，全部用无广告、免登录、低压力的互动游戏来练习。
          </p>
          
          <div className="mt-10 flex flex-col gap-4 sm:flex-row items-center justify-center">
            <Link href="/games/make-10" className="group relative inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-8 py-4 text-sm font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-600/30 hover:bg-indigo-500 active:scale-95 overflow-hidden">
              <span className="relative z-10">开始凑十星星</span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            </Link>
            <Link href="/parents" className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-slate-700 transition-all hover:-translate-y-1 hover:border-slate-300 hover:bg-slate-50 active:scale-95">
              家长说明
            </Link>
          </div>
        </div>
      </section>

      {/* Game Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-black tracking-tight text-slate-900">探索星域</h2>
          <div className="hidden sm:flex items-center gap-4 text-sm font-bold text-slate-500">
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> 5 个游戏</div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-indigo-500"></span> 0 广告</div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {games.map((game) => (
            <Link key={game.href} href={game.href} className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-slate-300">
              <div className="flex items-start justify-between gap-4">
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-inner ${game.bgLight}`}>
                  {game.emoji}
                </div>
                <span className={`rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-widest ${game.textColor} bg-white ring-1 ring-black/5`}>
                  {game.status}
                </span>
              </div>
              <div className="mt-8">
                <p className={`text-xs font-black uppercase tracking-widest ${game.textColor}`}>{game.eyebrow}</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-900">{game.title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-500">{game.description}</p>
              </div>
              
              <div className="absolute bottom-0 left-0 h-1.5 w-full bg-slate-100">
                <div className={`h-full w-0 bg-gradient-to-r ${game.color} transition-all duration-500 group-hover:w-full`} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Learning Paths */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl bg-slate-900 p-8 md:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-widest text-indigo-400">Play Path</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl text-white">不知道从哪开始？<br/>按年龄选一条路线。</h2>
              <p className="mt-6 text-base font-medium leading-relaxed text-slate-400">
                每条路线都适合短时间游玩。家长只需要陪孩子说出“为什么这样选”，不用变成刷题监督。
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3 relative z-10">
            {playPaths.map((path) => (
              <Link key={path.age} href={path.href} className="group rounded-3xl border border-slate-700 bg-slate-800/50 p-8 transition-all hover:-translate-y-1 hover:border-indigo-500 hover:bg-slate-800">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-indigo-500/20 text-indigo-300 px-4 py-1.5 text-xs font-black tracking-widest border border-indigo-500/30">{path.age}</span>
                  <span className="text-sm font-black text-white opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1">开始探索 →</span>
                </div>
                <h3 className="mt-6 text-2xl font-black tracking-tight text-white">{path.title}</h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {path.steps.map((step) => (
                    <span key={step} className="rounded-full bg-slate-700 px-3 py-1 text-xs font-bold text-slate-300">
                      {step}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-sm font-medium leading-relaxed text-slate-400">{path.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <LocalProgressCard />
      </section>
    </main>
  );
}
