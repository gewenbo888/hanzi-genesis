"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import SealMark from "./SealMark";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative z-10 mt-24 border-t border-line/70 bg-bg-2/50">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <SealMark className="h-7 w-7" />
              <span className="display text-[17px] text-bone">Hanzi Genesis · 汉字源流</span>
            </div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-dim text-pretty">
              {t({
                en: "A bilingual atlas of how Chinese characters emerged, evolved, and shaped a civilization — from oracle bone to Unicode. Scholarly, complex, and deliberately non-nationalist.",
                zh: "一部双语图谱，讲述汉字如何萌生、演变，并塑造一种文明——自甲骨直至 Unicode。学术、复杂，并刻意不取民族主义的叙事。",
              })}
            </p>
          </div>
          <div className="flex flex-col gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-dim">
            <a href="/#evolution" className="hover:text-cinnabar-2">{t({ en: "Script evolution", zh: "字体演变" })}</a>
            <a href="/#structure" className="hover:text-cinnabar-2">{t({ en: "Character structure", zh: "汉字结构" })}</a>
            <a href="/#systems" className="hover:text-cinnabar-2">{t({ en: "The ten systems", zh: "十大体系" })}</a>
            <a href="/#timeline" className="hover:text-cinnabar-2">{t({ en: "Deep-time timeline", zh: "深时间线" })}</a>
            <a href="https://psyverse.fun/pay?src=hanzi-genesis&sku=master" target="_blank" rel="noopener noreferrer" className="hover:text-cinnabar-2">{t({ en: "Reality Sovereignty ($29/$49)", zh: "《现实主权》自贩机" })}</a>
            <a href="https://psyverse.fun/pay?src=hanzi-genesis&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-cinnabar-2">{t({ en: "81 AI Kits ($59 · save $1,680)", zh: "81 套 AI 源码 ($59)" })}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=hanzi-genesis" target="_blank" rel="noopener noreferrer" className="hover:text-cinnabar-2">{t({ en: "83 Live x402 APIs", zh: "83 款 x402 工具总站" })}</a>
            <a href="https://psyverse.fun/payment?src=hanzi-genesis" target="_blank" rel="noopener noreferrer" className="hover:text-cinnabar-2">{t({ en: "Settlement", zh: "统一收款" })}</a>
          </div>
        </div>
        <hr className="rule-etched my-8" />
        <div className="flex flex-col gap-2 text-[11.5px] text-mute sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono">
            {t({ en: "Part of the", zh: "隶属于" })}{" "}
            <a href="https://psyverse.fun" className="text-dim hover:text-cinnabar-2">Psyverse</a>{" "}
            {t({ en: "portfolio by Gewenbo", zh: "作品集 · Gewenbo" })}
          </span>
          <span className="font-mono">© {new Date().getFullYear()} · {t({ en: "image · symbol · structure of thought", zh: "图像 · 符号 · 思想的结构" })}</span>
        </div>
      </div>
    </footer>
  );
}
