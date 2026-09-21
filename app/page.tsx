import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, LockKeyhole, Sparkles } from "lucide-react";

const categories = ["全部", "恋爱", "人格", "友情", "职场", "生活", "趣味"];
const upcoming = [
  { tag: "人格", title: "你的隐藏天赋，正在等待哪一种舞台？", note: "16题 · 约4分钟", tone: "bg-[#d9c6e8]", mark: "✦" },
  { tag: "友情", title: "你在朋友眼里是哪一种天气？", note: "18题 · 约5分钟", tone: "bg-[#bcd9d2]", mark: "☁" },
  { tag: "职场", title: "你的职场能量，更像哪一种宝石？", note: "20题 · 约6分钟", tone: "bg-[#e8c8a6]", mark: "◆" },
  { tag: "生活", title: "哪座城市最接近你的精神气质？", note: "15题 · 约4分钟", tone: "bg-[#b9c8e0]", mark: "◎" },
];

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="返回测评之神首页">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#351934] text-[#f3c3b0]">✦</span>
      <span className="editorial-serif text-[1.12rem] font-semibold tracking-[.18em]">测评之神</span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="noise min-h-screen overflow-hidden bg-[#f5f0ea]">
      <header className="sticky top-0 z-30 border-b border-[#2e1825]/10 bg-[#f5f0ea]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <Brand />
          <nav className="hidden items-center gap-8 text-sm text-[#655861] md:flex">
            <a href="#discover" className="transition hover:text-[#351934]">发现测评</a>
            <a href="#new" className="transition hover:text-[#351934]">本周上新</a>
            <Link href="/admin" className="transition hover:text-[#351934]">创作后台</Link>
          </nav>
          <Link href="/admin" className="rounded-full border border-[#351934]/20 px-4 py-2 text-sm font-medium md:hidden">后台</Link>
        </div>
      </header>

      <section className="mx-auto max-w-[1240px] px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:pb-18">
        <div className="mb-7 flex items-end justify-between gap-6">
          <div className="rise">
            <p className="mb-3 text-xs font-semibold tracking-[.24em] text-[#9a566b]">VOL. 001 · 今日灵感</p>
            <h1 className="editorial-serif max-w-[760px] text-[clamp(2.45rem,6vw,5.6rem)] leading-[.98] tracking-[-.04em]">
              你的答案，<br/><span className="italic text-[#a45369]">比想象更有趣。</span>
            </h1>
          </div>
          <p className="hidden max-w-[260px] pb-2 text-sm leading-7 text-[#766872] lg:block">
            恋爱、人格、友情与生活灵感。用几分钟，发现自己还没说出口的那一面。
          </p>
        </div>

        <article className="soft-shadow relative grid min-h-[520px] overflow-hidden rounded-[30px] bg-[#241221] text-white lg:grid-cols-[.88fr_1.12fr]">
          <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-12">
            <div>
              <div className="mb-7 flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full bg-[#f0b5a5] px-3 py-1.5 font-semibold text-[#31172a]">首发测评</span>
                <span className="text-[#cdbbc8]">20题 · 约6分钟</span>
              </div>
              <h2 className="editorial-serif text-[clamp(2.3rem,5vw,4.9rem)] leading-[1.02]">恋爱动物<br/>人格图鉴</h2>
              <p className="mt-6 max-w-[430px] text-base leading-8 text-[#d8c9d2]">
                你是热烈真诚的太阳金毛，还是寻找灵魂同类的渡鸦？从八种动物人格里，找到你的恋爱本能。
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/test/love-animal" className="group inline-flex items-center gap-3 rounded-full bg-[#f0b5a5] px-6 py-3.5 font-semibold text-[#2b1524] transition hover:bg-[#ffd0c0]">
                开始测评 <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <span className="text-xs text-[#aa98a7]">已有 2,846 人发现了答案</span>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden lg:min-h-full">
            <Image src="/love-animals-grid.png" alt="月光下的八种恋爱动物人格" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 56vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#241221] via-[#241221]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#241221]/90 to-transparent lg:hidden" />
          </div>
        </article>
      </section>

      <section id="discover" className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8">
        <div className="flex gap-2 overflow-x-auto pb-5 [scrollbar-width:none]">
          {categories.map((category, index) => (
            <button key={category} className={`shrink-0 rounded-full px-5 py-2.5 text-sm transition ${index === 0 ? "bg-[#351934] text-white" : "border border-[#382030]/15 bg-white/35 text-[#675862] hover:bg-white"}`}>
              {category}
            </button>
          ))}
        </div>

        <div id="new" className="mt-7 flex items-end justify-between border-b border-[#2e1825]/15 pb-5">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[.2em] text-[#9a566b]">COMING NEXT</p>
            <h2 className="editorial-serif text-3xl sm:text-4xl">即将开启的新答案</h2>
          </div>
          <span className="hidden text-sm text-[#7a6b74] sm:block">持续更新 · 每周都有新主题</span>
        </div>

        <div className="grid gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((item) => (
            <article key={item.title} className="group overflow-hidden rounded-[24px] border border-[#321c2b]/10 bg-[#fffaf5] transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#321c2b]/10">
              <div className={`relative grid aspect-[4/3] place-items-center ${item.tone}`}>
                <span className="editorial-serif text-7xl text-[#351934]/75 transition duration-500 group-hover:scale-110">{item.mark}</span>
                <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/65 px-3 py-1.5 text-xs text-[#4a3644] backdrop-blur"><Clock3 className="h-3.5 w-3.5"/> 即将上线</span>
              </div>
              <div className="p-5">
                <p className="mb-3 text-xs font-semibold tracking-[.18em] text-[#9a566b]">{item.tag}</p>
                <h3 className="editorial-serif min-h-[62px] text-xl leading-8">{item.title}</h3>
                <p className="mt-4 text-xs text-[#887882]">{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#2e1825]/10 bg-[#351934] text-white">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f0b5a5] text-[#351934]"><Sparkles className="h-5 w-5"/></span>
            <div>
              <h2 className="editorial-serif text-2xl">深度报告，正在准备中</h2>
              <p className="mt-2 max-w-[620px] text-sm leading-7 text-[#cdbcc9]">首版所有测评免费。未来你可以选择解锁更完整的维度解析、行动建议和双人关系报告。</p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-[#dbcbd6]"><LockKeyhole className="h-4 w-4"/> 暂不收费</span>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 py-9 text-sm text-[#786a73] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Brand />
        <p>原创娱乐自评，不构成心理或医学诊断。</p>
      </footer>
    </main>
  );
}
