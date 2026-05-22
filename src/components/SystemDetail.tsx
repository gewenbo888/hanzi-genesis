"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { acc } from "@/lib/accents";
import { systems, systemBySlug } from "@/data/systems";
import Reveal from "./Reveal";

export default function SystemDetail({ slug }: { slug: string }) {
  const { t } = useLang();
  const s = systemBySlug(slug);
  if (!s) return null;
  const c = acc(s.accent);
  const ordered = [...systems].sort((a, b) => Number(a.num) - Number(b.num));
  const pos = ordered.findIndex((x) => x.slug === s.slug);
  const prev = ordered[(pos - 1 + ordered.length) % ordered.length];
  const next = ordered[(pos + 1) % ordered.length];

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <Link href="/#systems" className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute transition-colors hover:text-bone">
        ← {t({ en: "The ten systems", zh: "十大体系" })}
      </Link>

      <header className="mt-8 flex items-start justify-between gap-6 border-b border-line/60 pb-8">
        <div>
          <p className={`font-mono text-[12px] tracking-[0.2em] ${c.text}`}>{s.num} / 10</p>
          <p className={`mt-3 font-mono text-[11px] uppercase tracking-[0.18em] ${c.text}`}>{t(s.kicker)}</p>
          <h1 className="display mt-1 text-[clamp(2rem,5vw,3.1rem)] leading-[1.04] text-bone">{t(s.name)}</h1>
        </div>
        <span className={`brush shrink-0 leading-none ${c.text}`} style={{ fontSize: "64px" }}>{s.glyph}</span>
      </header>

      <Reveal>
        <p className="display mt-9 text-balance text-[21px] leading-[1.5] text-bone-2">{t(s.thesis)}</p>
      </Reveal>

      {s.sections.map((sec, i) => (
        <Reveal key={i} delay={0.04}>
          <section className="mt-11">
            <h2 className="display flex items-baseline gap-3 text-[22px] text-bone">
              <span className={`font-mono text-[13px] ${c.text}`}>{String(i + 1).padStart(2, "0")}</span>
              {t(sec.heading)}
            </h2>
            <div className="prose-han mt-4"><p>{t(sec.body)}</p></div>
          </section>
        </Reveal>
      ))}

      <Reveal>
        <section className="mt-12 border-t border-line/60 pt-8">
          <p className="micro mb-4 text-mute">{t({ en: "In short", zh: "要点" })}</p>
          <ul className="space-y-3">
            {s.takeaways.map((k, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-bone-2">
                <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${c.dot}`} />
                {t(k)}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <nav className="mt-16 flex items-stretch justify-between gap-4 border-t border-line/60 pt-8">
        <Link href={`/system/${prev.slug}`} className="group flex-1">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute">← {prev.num}</span>
          <p className="display mt-1 text-[15px] text-dim transition-colors group-hover:text-bone">{t(prev.name)}</p>
        </Link>
        <Link href={`/system/${next.slug}`} className="group flex-1 text-right">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-mute">{next.num} →</span>
          <p className="display mt-1 text-[15px] text-dim transition-colors group-hover:text-bone">{t(next.name)}</p>
        </Link>
      </nav>
    </article>
  );
}
