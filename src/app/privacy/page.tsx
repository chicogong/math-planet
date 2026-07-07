import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "隐私说明 Privacy",
  description: "Math Planet 的隐私、数据和本地存储说明。",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-full bg-[linear-gradient(135deg,#f0f9ff_0%,#ffffff_52%,#fff7ed_100%)] px-5 py-8 text-slate-900 md:px-10 md:py-12">
      <section className="mx-auto max-w-4xl rounded-[2rem] border border-sky-200 bg-white/84 p-6 shadow-[0_24px_80px_rgba(14,165,233,0.12)] backdrop-blur-xl md:p-9">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-sky-700">Privacy</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">隐私说明</h1>
        <p className="mt-5 text-lg font-medium leading-8 text-slate-600">
          Math Planet 面向儿童学习场景设计，默认不需要登录，不要求孩子提供姓名、手机号、邮箱或学校信息。
        </p>

        <div className="mt-8 space-y-5">
          <Section title="本地数据" text="部分游戏会使用浏览器本地存储保存最高分、今日最佳等进度。这些数据保存在当前设备浏览器中，清理浏览器数据后会消失。" />
          <Section title="分析数据" text="站点接入 Vercel Analytics，用于了解页面访问和性能情况，不用于建立儿童个人档案。" />
          <Section title="第三方广告" text="当前没有广告、没有广告追踪脚本，也没有内购或付费墙。" />
          <Section title="家长建议" text="如果在共享设备上使用，家长可以随时通过浏览器设置清除站点数据。" />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="rounded-2xl bg-slate-950 px-6 py-4 text-center text-sm font-black uppercase tracking-widest text-white">返回首页</Link>
          <Link href="/parents" className="rounded-2xl border border-sky-200 bg-white/75 px-6 py-4 text-center text-sm font-black uppercase tracking-widest text-sky-700">家长说明</Link>
        </div>
      </section>
    </main>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5">
      <h2 className="font-black text-slate-950">{title}</h2>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{text}</p>
    </article>
  );
}
