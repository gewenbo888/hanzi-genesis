"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { systems } from "@/data/systems";
import { eras, evolutions, decomps } from "@/data/scripts";
import GlyphEvolution, { Stage } from "@/components/GlyphEvolution";
import Reveal from "@/components/Reveal";
import type { Bi } from "@/lib/types";

const STAGES: { key: Stage; cn: string; en: string }[] = [
  { key: "oracle", cn: "甲骨文", en: "Oracle" },
  { key: "bronze", cn: "金文", en: "Bronze" },
  { key: "seal", cn: "小篆", en: "Seal" },
  { key: "regular", cn: "楷书", en: "Regular" },
];

const roleLabel: Record<string, Bi> = {
  semantic: { en: "meaning", zh: "义" },
  phonetic: { en: "sound", zh: "声" },
  pictographic: { en: "picture", zh: "象形" },
};

export default function Home() {
  const { t } = useLang();
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-line/60">
        <span className="brush pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none text-cinnabar/[0.07] leading-none" style={{ fontSize: "clamp(16rem,38vw,30rem)" }} aria-hidden>字</span>
        <div className="relative z-10 mx-auto grid min-h-[82vh] max-w-6xl items-center px-5 py-24 sm:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <p className="label mb-7 flex items-center gap-2 text-cinnabar-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-cinnabar animate-ink-pulse" />
                {t({ en: "A bilingual atlas of Chinese characters · Psyverse", zh: "汉字双语图谱 · Psyverse" })}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display text-balance text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.98] text-bone">
                Hanzi Genesis
                <span className="brush mt-2 block text-cinnabar-2" style={{ fontSize: "0.5em" }}>汉字源流</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-dim sm:text-[19px] serif">
                {t({
                  en: "One of humanity's longest continuous symbolic systems. Not merely writing — a compression of meaning, an architecture of memory, and the connective tissue of a civilization. Trace how images became enduring structures of thought, from oracle bone to Unicode.",
                  zh: "人类最悠长、未曾断绝的符号系统之一。它不只是文字——更是意义的压缩、记忆的架构，与一种文明的连结之网。让我们追溯：图像如何成为思想的恒久结构，自甲骨直至 Unicode。",
                })}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href="#evolution" className="group inline-flex items-center gap-2 border border-line bg-surface px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.13em] text-bone transition-colors hover:border-cinnabar/50 hover:text-cinnabar-2">
                  {t({ en: "Watch the scripts evolve", zh: "观字体之演变" })}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a href="#systems" className="font-mono text-[12px] uppercase tracking-[0.13em] text-dim transition-colors hover:text-bone">
                  {t({ en: "The ten systems ↓", zh: "十大体系 ↓" })}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Thesis ── */}
      <section className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
        <Reveal>
          <p className="micro mb-6 text-mute">{t({ en: "The thesis", zh: "命题" })}</p>
          <p className="display text-balance text-[24px] leading-[1.5] text-bone sm:text-[27px]">
            {t({
              en: "Unlike alphabets, Chinese writing evolved as a dense visual-semantic architecture — able to carry continuity across dynasties, dialects, and millennia. Its history is partly the history of how a people turned pictures into a durable operating system for thought, ritual, and rule.",
              zh: "与拼音文字不同，汉字演化为一套稠密的「视觉—语义」架构——足以承载跨越王朝、方言与千年的连续性。它的历史，某种程度上，就是一个族群如何把图像，铸成思想、礼仪与治理之恒久操作系统的历史。",
            })}
          </p>
        </Reveal>
      </section>

      {/* ── Script evolution ── */}
      <section id="evolution" className="scroll-mt-20 border-y border-line/60 bg-bg-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <p className="micro mb-3 text-cinnabar-2">{t({ en: "From image to form", zh: "自图像至字形" })}</p>
            <h2 className="display text-[clamp(1.9rem,4vw,2.9rem)] leading-tight text-bone">{t({ en: "How a picture becomes a character", zh: "图像如何成为汉字" })}</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-dim text-pretty serif">
              {t({ en: "Stylized reconstructions across four scripts. Watch the pictograph straighten, abstract, and finally dissolve into the modular strokes we read today.", zh: "四种字体的风格化重构。看那象形之画如何被拉直、抽象，终至消解为我们今日所读的模块化笔画。" })}
            </p>
          </Reveal>

          <div className="mt-12 space-y-3">
            {evolutions.map((e, i) => (
              <Reveal key={e.char} delay={(i % 3) * 0.05}>
                <div className="card grid grid-cols-2 items-center gap-4 p-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <div className="order-2 sm:order-1 grid grid-cols-4 gap-3">
                    {STAGES.map((st) => (
                      <div key={st.key} className="flex flex-col items-center gap-2">
                        <div className={`grid h-16 w-16 place-items-center rounded-sm border border-line/70 bg-bg ${st.key === "regular" ? "text-cinnabar-2" : "text-bone-2"}`}>
                          <GlyphEvolution char={e.char} stage={st.key} className="h-12 w-12" />
                        </div>
                        <span className="font-zh text-[11px] text-dim">{st.cn}</span>
                      </div>
                    ))}
                  </div>
                  <div className="order-1 sm:order-2 sm:w-52 sm:text-right">
                    <div className="flex items-baseline gap-2 sm:justify-end">
                      <span className="brush text-[30px] leading-none text-bone">{e.char}</span>
                      <span className="font-mono text-[12px] text-mute">{e.pinyin}</span>
                    </div>
                    <p className="mt-1 text-[13.5px] text-bone-2">{t(e.meaning)}</p>
                    <p className="mt-1 text-[12px] leading-snug text-dim text-pretty">{t(e.note)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Character structure / decomposition ── */}
      <section id="structure" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal>
          <p className="micro mb-3 text-jade-2">{t({ en: "Meaning meets sound", zh: "义与声相遇" })}</p>
          <h2 className="display text-[clamp(1.9rem,4vw,2.9rem)] leading-tight text-bone">{t({ en: "Inside a character", zh: "拆解一个汉字" })}</h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-dim text-pretty serif">
            {t({ en: "Most characters are not pictures but assemblies — a part for meaning, a part for sound. This is the engine (形声) behind the great majority of Hanzi.", zh: "绝大多数汉字并非图画，而是「组装」而成——一部分表义，一部分表声。这「形声」之法，正是多数汉字背后的引擎。" })}
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {decomps.map((d, i) => (
            <Reveal key={d.char} delay={(i % 2) * 0.05}>
              <div className="card flex h-full flex-col p-6">
                <div className="flex items-center gap-4">
                  <span className="brush text-[44px] leading-none text-cinnabar-2">{d.char}</span>
                  <span className="font-mono text-[20px] text-mute">=</span>
                  <div className="flex flex-wrap items-center gap-2">
                    {d.parts.map((p, j) => (
                      <span key={j} className="flex items-center gap-1.5">
                        {j > 0 && <span className="font-mono text-[14px] text-mute">+</span>}
                        <span className="brush text-[30px] leading-none text-bone">{p.comp}</span>
                        <span className={`font-mono text-[9px] uppercase tracking-[0.12em] ${p.role === "phonetic" ? "text-indigo" : "text-jade"}`}>{t(roleLabel[p.role])}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-mono text-[12px] text-mute">{d.pinyin}</span>
                  <span className="text-[13.5px] text-bone-2">{t(d.meaning)}</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-dim text-pretty">{t(d.note)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── The ten systems ── */}
      <section id="systems" className="scroll-mt-20 border-y border-line/60 bg-bg-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <p className="micro mb-3 text-cinnabar-2">{t({ en: "Ten ways to read the writing", zh: "阅读文字的十种方式" })}</p>
            <h2 className="display text-[clamp(1.9rem,4vw,2.9rem)] leading-tight text-bone">{t({ en: "The ten systems", zh: "十大体系" })}</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {systems.map((s, i) => {
              const c = acc(s.accent);
              return (
                <Reveal key={s.slug} delay={(i % 3) * 0.04}>
                  <Link href={`/system/${s.slug}`} className={`group flex h-full flex-col bg-bg-2 p-6 transition-colors hover:bg-surface ${c.borderHover}`}>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-mono text-[12px] text-mute">{s.num}</span>
                      <span className={`brush text-[34px] leading-none ${c.text}`}>{s.glyph}</span>
                    </div>
                    <h3 className="display text-[20px] leading-snug text-bone">{t(s.name)}</h3>
                    <p className={`mt-1 font-mono text-[10px] uppercase tracking-[0.16em] ${c.text}`}>{t(s.kicker)}</p>
                    <p className="mt-3 flex-1 text-[13px] leading-relaxed text-dim text-pretty">{t(s.thesis)}</p>
                    <span className="mt-5 inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute transition-colors group-hover:text-bone">
                      {t({ en: "Read", zh: "阅读" })} <span className="transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section id="timeline" className="scroll-mt-20 mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <Reveal>
          <p className="micro mb-3 text-bronze-2">{t({ en: "Three thousand years", zh: "三千余年" })}</p>
          <h2 className="display text-[clamp(1.9rem,4vw,2.9rem)] leading-tight text-bone">{t({ en: "Nine scripts, one lineage", zh: "九种字体，一脉相承" })}</h2>
        </Reveal>
        <div className="relative mt-12 pl-8">
          <span className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-line via-line-2 to-line" aria-hidden />
          <div className="flex flex-col gap-8">
            {eras.map((era, i) => {
              const c = acc(era.accent);
              return (
                <Reveal key={era.key} delay={(i % 5) * 0.03}>
                  <div className="relative">
                    <span className={`absolute -left-[26px] top-1.5 h-3 w-3 rounded-full border-2 border-bg ${c.dot}`} aria-hidden />
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <span className={`brush text-[22px] leading-none ${c.text}`}>{era.chinese}</span>
                      <span className="display text-[17px] text-bone">{t(era.name)}</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-mute">{t(era.period)}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-dim text-pretty serif">{t(era.body)}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Closing ── */}
      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <Reveal>
          <p className="display mx-auto max-w-2xl text-balance text-[25px] leading-[1.5] text-bone sm:text-[29px]">
            {t({
              en: "Chinese characters are not merely symbols for language. They are one of humanity's greatest systems for storing memory, compressing meaning, and carrying a civilization across millennia.",
              zh: "汉字不只是语言的符号。它是人类最伟大的系统之一——用以储存记忆、压缩意义，并承载一种文明跨越千年。",
            })}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Link href="/system/philosophy" className="group mt-10 inline-flex items-center gap-2 border border-line bg-surface px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.13em] text-bone transition-colors hover:border-cinnabar/50 hover:text-cinnabar-2">
            {t({ en: "The philosophy of the character", zh: "汉字的哲学维度" })}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
      </section>

      {/* ── Sovereign Infrastructure ── */}
      <section className="border-t border-line/60 bg-bg-2/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="micro mb-2 text-cinnabar-2">
            {t({ en: "Sovereign Infrastructure · Builder Edition", zh: "现实主权基础设施 · 创造者实战套件" })}
          </p>
          <h2 className="display text-[clamp(1.7rem,3.5vw,2.5rem)] leading-tight text-bone">
            {t({ en: "Compress symbolic knowledge into sovereign systems.", zh: "把符号系统的压缩力，落成零抽成的个人数字资产。" })}
          </h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-dim text-pretty serif">
            {t({
              en: "Don't let fragmented SaaS & 10% platform fees burn $1,739 and 20 hours every week. After 29 days auditing 83 live tools, however, most builders still stitch checkouts by hand—so we packaged the 180k-word Reality Sovereignty OS ($29/$49) and 81 self-hosted kits into one $59 bundle (save $1,680).",
              zh: "别让散装 SaaS 与 10% 平台抽成每周再烧掉 $1,739（¥12,400+）和 20 小时试错成本。耗时 29 天实测 83 款在线工具后，但是多数独立开发者仍自己重复手写验签，所以我们把 18 万字《现实主权》OS（¥99/¥199）与 81 套自托管源码整合成 $59 合辑（立省 $1,680）。",
            })}
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href="https://psyverse.fun/pay?src=hanzi-genesis&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col border border-line bg-bg-2 p-6 transition-colors hover:border-cinnabar/60"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cinnabar-2">
                {t({ en: "DIGITAL OS · $29 / $49 · ¥99 / ¥199", zh: "数字 OS · ¥99 / ¥199 · $29 / $49" })}
              </span>
              <h3 className="display mt-2 text-[22px] text-bone group-hover:text-cinnabar-2 transition-colors">
                {t({ en: "Reality Sovereignty (180k Words)", zh: "《现实主权》五卷本完整版" })}
              </h3>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-dim">
                {t({
                  en: "94-page vector PDF + offline Web-Book + Obsidian vault on one-person industrial systems and 0%-cut settlement.",
                  zh: "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库，涵盖一人工业联合体与独立收款架构。",
                })}
              </p>
              <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-cinnabar-2">
                {t({ en: "Unlock Master Edition (?sku=master) →", zh: "直达 Master 版结账 (?sku=master) →" })}
              </span>
            </a>
            <a
              href="https://psyverse.fun/pay?src=hanzi-genesis&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col border border-line bg-bg-2 p-6 transition-colors hover:border-bronze/60"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-2">
                {t({ en: "PRODUCTION BUNDLE · $59 VS $1,739 (SAVE $1,680)", zh: "生产套件 · $59 打包（原价 $1,739，立省 $1,680）" })}
              </span>
              <h3 className="display mt-2 text-[22px] text-bone group-hover:text-bronze-2 transition-colors">
                {t({ en: "Sovereign AI Hub (83 Tools · 81 Kits)", zh: "Sovereign AI Hub（83 工具 · 81 源码包）" })}
              </h3>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-dim">
                {t({
                  en: "83 live Base USDC x402 APIs & MCP endpoints plus 81 self-hosted Node/CLI kits with 5-chain USDC/USDT verification.",
                  zh: "83 款在线 Base USDC x402 API 与 MCP 端点 + 81 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签。",
                })}
              </p>
              <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-bronze-2">
                {t({ en: "Unlock All-81-Kit Bundle (?sku=sovereign-ai) →", zh: "直达 81 件套结账 (?sku=sovereign-ai) →" })}
              </span>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            <a href="https://sovereign-ai.psyverse.fun/?src=hanzi-genesis" target="_blank" rel="noopener noreferrer" className="hover:text-bone">
              {t({ en: "83 Live x402 APIs ↗", zh: "83 款在线 x402 工具 ↗" })}
            </a>
            <a href="https://psyverse.fun/pay?src=hanzi-genesis&sku=solofoundry#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-bone">
              {t({ en: "SoloFoundry Starter ↗", zh: "SoloFoundry 启动套件 ↗" })}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=hanzi-genesis" target="_blank" rel="noopener noreferrer" className="hover:text-bone">
              {t({ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" })}
            </a>
            <a href="https://psyverse.fun/payment?src=hanzi-genesis" target="_blank" rel="noopener noreferrer" className="hover:text-bone">
              {t({ en: "WeChat · Alipay · Base USDC · PayPal ↗", zh: "微信 · 支付宝 · Base USDC · PayPal ↗" })}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
