"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import LangToggle from "./LangToggle";
import SealMark from "./SealMark";
import type { Bi } from "@/lib/types";

const NAV: { href: string; label: Bi }[] = [
  { href: "/#evolution", label: { en: "Scripts", zh: "字体" } },
  { href: "/#structure", label: { en: "Structure", zh: "结构" } },
  { href: "/#systems", label: { en: "Ten Systems", zh: "十大体系" } },
  { href: "/#timeline", label: { en: "Timeline", zh: "时间线" } },
];

export default function Header() {
  const { t } = useLang();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <SealMark className="h-7 w-7 transition-transform group-hover:scale-105" />
          <span className="display text-[18px] tracking-wideish text-bone">Hanzi Genesis</span>
          <span className="hidden font-zh text-[13px] text-dim sm:inline">汉字源流</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-dim transition-colors hover:text-bone">
              {t(n.label)}
            </a>
          ))}
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}
