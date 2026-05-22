// Static accent classes — every literal must appear so Tailwind keeps it.
export type AccentClasses = { text: string; border: string; borderHover: string; dot: string; tint: string };

export const ACCENT: Record<string, AccentClasses> = {
  cinnabar: { text: "text-cinnabar", border: "border-cinnabar/30", borderHover: "group-hover:border-cinnabar/60", dot: "bg-cinnabar", tint: "bg-cinnabar/10" },
  bronze:   { text: "text-bronze",   border: "border-bronze/30",   borderHover: "group-hover:border-bronze/60",   dot: "bg-bronze",   tint: "bg-bronze/10" },
  jade:     { text: "text-jade",     border: "border-jade/30",     borderHover: "group-hover:border-jade/60",     dot: "bg-jade",     tint: "bg-jade/10" },
  indigo:   { text: "text-indigo",   border: "border-indigo/30",   borderHover: "group-hover:border-indigo/60",   dot: "bg-indigo",   tint: "bg-indigo/10" },
  bone:     { text: "text-bone-hi",  border: "border-bone/20",     borderHover: "group-hover:border-bone/40",     dot: "bg-bone-hi",  tint: "bg-bone/10" },
};

export const acc = (k: string): AccentClasses => ACCENT[k] ?? ACCENT.cinnabar;
