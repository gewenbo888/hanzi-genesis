"use client";
import { useLang } from "@/lib/i18n";

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center border border-line rounded-sm overflow-hidden font-mono text-[11px] tracking-[0.08em]">
      <button onClick={() => setLang("en")} className={`px-2.5 py-1 transition-colors ${lang === "en" ? "bg-cinnabar text-bone" : "text-dim hover:text-bone"}`} aria-pressed={lang === "en"}>EN</button>
      <button onClick={() => setLang("zh")} className={`px-2.5 py-1 transition-colors ${lang === "zh" ? "bg-cinnabar text-bone" : "text-dim hover:text-bone"}`} aria-pressed={lang === "zh"}>中文</button>
    </div>
  );
}
