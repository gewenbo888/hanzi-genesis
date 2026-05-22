import type { ScriptEra, CharEvolution, Decomp } from "@/lib/types";

// The nine scripts, in deep-time order.
export const eras: ScriptEra[] = [
  {
    key: "oracle", chinese: "甲骨文", accent: "bone",
    name: { en: "Oracle Bone Script", zh: "甲骨文" },
    period: { en: "c. 1250–1046 BCE · Late Shang", zh: "约公元前1250—前1046年 · 商代晚期" },
    body: {
      en: "The earliest confirmed Chinese writing, incised on turtle plastrons and ox scapulae for royal divination. Already a mature system of several thousand signs — its own origins remain unseen.",
      zh: "已知最早的成熟汉字，刻于龟甲与牛肩胛骨之上，用于商王占卜。它已是一套拥有数千字符的体系——而它自身的源头，至今仍隐没不见。",
    },
  },
  {
    key: "bronze", chinese: "金文", accent: "bronze",
    name: { en: "Bronze Inscriptions", zh: "金文" },
    period: { en: "c. 1046–771 BCE · Western Zhou", zh: "约公元前1046—前771年 · 西周" },
    body: {
      en: "Cast into ritual bronze vessels, the graphs grow rounder and more pictorial. Inscriptions record covenants, gifts, and lineage — writing fused with ancestral ritual.",
      zh: "铸于礼器青铜之上，字形更圆转、更具图绘意味。铭文记载盟誓、赏赐与世系——文字与宗庙祭祀融为一体。",
    },
  },
  {
    key: "large-seal", chinese: "大篆", accent: "bronze",
    name: { en: "Large Seal Script", zh: "大篆" },
    period: { en: "c. 771–221 BCE · Eastern Zhou", zh: "约公元前771—前221年 · 东周" },
    body: {
      en: "Across the warring states, regional forms diverge. The 'large seal' names this fertile, uneven family of pre-imperial scripts.",
      zh: "列国分立，各地字形纷然歧出。「大篆」便是这一帝国之前、繁盛而参差的字体家族之统称。",
    },
  },
  {
    key: "small-seal", chinese: "小篆", accent: "cinnabar",
    name: { en: "Small Seal Script", zh: "小篆" },
    period: { en: "221 BCE · Qin unification", zh: "公元前221年 · 秦统一" },
    body: {
      en: "After conquering the warring states, the Qin imposed one script (书同文). Li Si's small seal regularized stroke and proportion — writing as an instrument of empire.",
      zh: "秦灭六国之后，推行「书同文」。李斯所定小篆，使笔画与结体归于规整——文字自此成为帝国的工具。",
    },
  },
  {
    key: "clerical", chinese: "隶书", accent: "jade",
    name: { en: "Clerical Script", zh: "隶书" },
    period: { en: "c. 200 BCE – 200 CE · Han", zh: "约公元前200—公元200年 · 汉" },
    body: {
      en: "The 'clerical change' (隶变) broke the curving seal into flat, abrupt strokes for fast brush-writing. Here the picture finally dissolves into abstract form — the great rupture in Hanzi's history.",
      zh: "「隶变」将篆书的圆曲，斩为平直顿挫的笔画，以利毛笔疾书。图画终于在此消解为抽象的字形——这是汉字史上最大的断裂。",
    },
  },
  {
    key: "regular", chinese: "楷书", accent: "bone",
    name: { en: "Regular Script", zh: "楷书" },
    period: { en: "c. 200 CE – present · matured by Tang", zh: "约公元200年至今 · 唐代成熟" },
    body: {
      en: "The upright, balanced standard still read today. Clear, modular, and teachable, it became the canonical form for print, education, and the page.",
      zh: "端正匀衡，沿用至今。它清晰、模块化、易于传习，遂成为印刷、教育与书页的典范字体。",
    },
  },
  {
    key: "running", chinese: "行书", accent: "indigo",
    name: { en: "Running Script", zh: "行书" },
    period: { en: "Han–Jin · Wang Xizhi", zh: "汉晋之际 · 王羲之" },
    body: {
      en: "A flowing semi-cursive between regular and cursive — the everyday hand of letters and literati, and the register of Wang Xizhi's Lantingji Xu.",
      zh: "介于楷草之间、流畅的半连笔——文人书信日用之体，亦是王羲之《兰亭集序》之所宗。",
    },
  },
  {
    key: "cursive", chinese: "草书", accent: "cinnabar",
    name: { en: "Cursive Script", zh: "草书" },
    period: { en: "Han onward", zh: "始于汉代" },
    body: {
      en: "Strokes collapse into gesture; legibility yields to motion and energy. Cursive is calligraphy at its most abstract — writing as pure rhythm.",
      zh: "笔画化为手势，可读性让位于运动与气势。草书是书法最抽象的极致——文字成为纯粹的节奏。",
    },
  },
  {
    key: "simplified", chinese: "简化字", accent: "jade",
    name: { en: "Simplified Characters", zh: "简化字" },
    period: { en: "1956 / 1964 · People's Republic", zh: "1956 / 1964年 · 中华人民共和国" },
    body: {
      en: "A 20th-century reform reduced the stroke count of many characters to widen literacy. Traditional forms (繁體) remain in use in Taiwan, Hong Kong, and overseas — one script, two living standards.",
      zh: "二十世纪的改革精简了许多字的笔画，以普及识字。繁体字仍通行于台湾、香港及海外——同一文字，两套并存的标准。",
    },
  },
];

// Characters whose pictographic logic is drawn as SVG across stages.
export const evolutions: CharEvolution[] = [
  { char: "日", pinyin: "rì", meaning: { en: "sun · day", zh: "太阳 · 日" }, note: { en: "A circle of the sun with a mark at its heart.", zh: "一轮太阳，中心着一点。" } },
  { char: "月", pinyin: "yuè", meaning: { en: "moon · month", zh: "月亮 · 月" }, note: { en: "The crescent moon, never drawn full — to distinguish it from the sun.", zh: "弯月之形，从不画满——以别于日。" } },
  { char: "山", pinyin: "shān", meaning: { en: "mountain", zh: "山" }, note: { en: "Three peaks rising from a single base.", zh: "三峰并峙，同出一基。" } },
  { char: "水", pinyin: "shuǐ", meaning: { en: "water", zh: "水" }, note: { en: "A flowing current with droplets to either side.", zh: "中流蜿蜒，两旁点滴。" } },
  { char: "木", pinyin: "mù", meaning: { en: "tree · wood", zh: "树 · 木" }, note: { en: "A trunk with branches above and roots below.", zh: "上为枝柯，下为根须，中为树干。" } },
  { char: "人", pinyin: "rén", meaning: { en: "person", zh: "人" }, note: { en: "A standing figure seen from the side.", zh: "一个侧身站立的人形。" } },
];

// Decomposition examples — how meaning and sound combine.
export const decomps: Decomp[] = [
  {
    char: "明", pinyin: "míng", meaning: { en: "bright", zh: "明亮" },
    parts: [
      { comp: "日", role: "semantic", gloss: { en: "sun", zh: "日（太阳）" } },
      { comp: "月", role: "semantic", gloss: { en: "moon", zh: "月（月亮）" } },
    ],
    note: { en: "A compound ideograph (会意): sun and moon together — the two great lights — mean brightness.", zh: "会意字：日月同辉，二大光明并置，故为「明」。" },
  },
  {
    char: "河", pinyin: "hé", meaning: { en: "river", zh: "河流" },
    parts: [
      { comp: "氵", role: "semantic", gloss: { en: "water radical", zh: "三点水（水）" } },
      { comp: "可", role: "phonetic", gloss: { en: "sound 'kě → hé'", zh: "声符「可」" } },
    ],
    note: { en: "A phono-semantic compound (形声): water gives the meaning, 可 gives (approximately) the sound. Most characters are built this way.", zh: "形声字：水旁表义，「可」表声。绝大多数汉字皆由此法构成。" },
  },
  {
    char: "媽", pinyin: "mā", meaning: { en: "mother", zh: "妈妈" },
    parts: [
      { comp: "女", role: "semantic", gloss: { en: "woman radical", zh: "女字旁" } },
      { comp: "馬", role: "phonetic", gloss: { en: "sound 'mǎ'", zh: "声符「马」" } },
    ],
    note: { en: "Phono-semantic (形声): the woman radical fixes the sense, the horse 馬 carries only the sound 'ma'.", zh: "形声字：女旁定其义，「马」仅借其音「mā」，与马无关。" },
  },
  {
    char: "休", pinyin: "xiū", meaning: { en: "rest", zh: "休息" },
    parts: [
      { comp: "亻", role: "semantic", gloss: { en: "person radical", zh: "单人旁（人）" } },
      { comp: "木", role: "semantic", gloss: { en: "tree", zh: "木（树）" } },
    ],
    note: { en: "A compound ideograph (会意): a person leaning against a tree — to rest.", zh: "会意字：人倚于树，会「休息」之意。" },
  },
];
