export type Bi = { en: string; zh: string };

/** One of the ten thematic systems of the platform. */
export interface System {
  slug: string;
  num: string;          // "01".."10"
  glyph: string;        // a single representative Hanzi character used as the section mark
  accent: string;       // tailwind color key: cinnabar | bronze | jade | bone | indigo
  name: Bi;             // "Origins of Hanzi"
  kicker: Bi;           // 2-4 word handle
  thesis: Bi;           // 2-3 sentence claim
  sections: { heading: Bi; body: Bi }[];   // 2-3 prose blocks
  takeaways: Bi[];      // 3 crisp points
}

/** A stage in the evolution of the scripts (for the timeline). */
export interface ScriptEra {
  key: string;
  name: Bi;             // "Oracle Bone Script"
  chinese: string;      // 甲骨文
  period: Bi;           // "c. 1250–1046 BCE · Late Shang"
  accent: string;
  body: Bi;             // one paragraph
}

/** A character whose pictographic evolution is drawn as SVG across stages. */
export interface CharEvolution {
  char: string;         // modern form, e.g. 日
  pinyin: string;
  meaning: Bi;
  note: Bi;             // one line on the pictographic logic
}

/** A character decomposed into components. */
export interface Decomp {
  char: string;
  pinyin: string;
  meaning: Bi;
  parts: { comp: string; role: "semantic" | "phonetic" | "pictographic"; gloss: Bi }[];
  note: Bi;
}
