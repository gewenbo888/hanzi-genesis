import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { systems, systemBySlug } from "@/data/systems";
import SystemDetail from "@/components/SystemDetail";

export function generateStaticParams() {
  return systems.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = systemBySlug(params.slug);
  if (!s) return {};
  const desc = s.thesis.en.slice(0, 180);
  return {
    title: `${s.name.en} · ${s.name.zh} — Hanzi Genesis`,
    description: desc,
    alternates: { canonical: `/system/${s.slug}` },
    openGraph: { title: `${s.name.en} — Hanzi Genesis`, description: desc, url: `/system/${s.slug}`, type: "article" },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!systemBySlug(params.slug)) notFound();
  return <SystemDetail slug={params.slug} />;
}
