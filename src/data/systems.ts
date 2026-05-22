import type { System } from "@/lib/types";
import { systemsA } from "./systems_a";
import { systemsB } from "./systems_b";
import { systemsC } from "./systems_c";

export const systems: System[] = [...systemsA, ...systemsB, ...systemsC];
export const systemBySlug = (slug: string) => systems.find((s) => s.slug === slug);
