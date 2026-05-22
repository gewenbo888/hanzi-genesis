import type { System } from "@/lib/types";

export const systemsB: System[] = [
  {
    slug: "empire",
    num: "05",
    glyph: "官",
    accent: "cinnabar",
    name: { en: "Empire & Bureaucracy", zh: "帝国与官僚体制" },
    kicker: { en: "Writing as the connective tissue of centralized civilization", zh: "文字作为中央集权文明的纽带" },
    thesis: {
      en: "When the First Emperor standardized the script in 221 BCE, he did not merely tidy up a proliferation of regional graphs — he forged the foundational infrastructure of a bureaucratic state that would persist, in recognizable form, for more than two millennia.",
      zh: "秦始皇于公元前221年统一文字，并非只是整理各地字形的纷繁异体，而是为一个官僚制国家奠定了根本性的基础设施——这一体制以可辨认的形态延续了两千余年。",
    },
    sections: [
      {
        heading: { en: "The Qin Unification and the Small Seal Script", zh: "秦统一与小篆" },
        body: {
          en: "In 221 BCE the Qin chancellor Li Si supervised a sweeping standardization — the 书同文 (“unified script”) — that reduced the competing regional scripts of the Warring States to a single authorized form, the small seal (小篆). The reform was implemented alongside standardized weights, measures, axle widths, and coinage, making legible the basic premise of imperial administration: that information, commodities, and commands must flow without friction across a vast territory. The small seal was shortly replaced in daily practice by the more fluid clerical script (隶书), but the principle of a single authoritative standard survived every subsequent dynasty.",
          zh: "公元前221年，秦相李斯主持了一场大规模的文字整饬——”书同文“——将战国时代各地纷乱的地域字体统一为一种官方规范，即小篆。这一改革与统一度量衡、车轨和货币同步推行，彰显了帝国行政的基本逻辑：信息、物资与政令须在辽阔疆域中无障碍流通。小篆在日常书写中很快被更为流便的隶书所取代，但单一权威规范的原则，此后历代从未动摇。",
        },
      },
      {
        heading: { en: "Literate Clerks and the Bureaucratic State", zh: "文吏与官僚国家" },
        body: {
          en: "Imperial governance was, at its core, a paper operation. Edicts, census registers, tax records, judicial verdicts, and military orders circulated through a hierarchy of literate officials whose shared command of Classical Chinese (文言文) enabled a single rescript drafted in the capital to be read and executed at a frontier post thousands of kilometres away. Classical Chinese functioned as a stable supra-regional medium: spoken vernaculars diverged dramatically over centuries, yet the written standard remained mutually intelligible to educated officials from Shandong to Yunnan. The clerk — at once scribe, accountant, and law officer — was the cell from which the entire imperial organism grew.",
          zh: "帝国治理在本质上是一场文书运作。诏令、户籍、赋税档案、司法判决与军事命令，在一套共享文言文的官僚层级中流转传递。文言文作为稳定的超地域书写媒介，使首都起草的一纸诏书得以在数千里之外的边疆驿站被原文阅读与执行。口语方言在数百年间发生了剧烈分化，书面规范却始终为各地受教育的官员所共同理解。文吏——既是书手，也是账官与法员——正是整个帝国有机体赖以生长的基本单元。",
        },
      },
      {
        heading: { en: "The Imperial Examination and Meritocratic Ideology", zh: "科举制度与精英选拔" },
        body: {
          en: "Instituted in the Sui dynasty (c. 605 CE) and elaborated through Tang, Song, and Ming to its mature Qing form, the imperial examination system (科举) made mastery of the written canon the formal criterion for entry into the governing elite. In principle — though far less often in practice — birth gave way to textual competence. Candidates spent decades memorizing and composing in Classical Chinese; the eight-legged essay (八股文) became a highly constrained literary genre unto itself. The system simultaneously reinforced the prestige of the script, reproduced a shared cultural vocabulary across an enormous empire, and tied personal ambition to the written word in a way that had no precise parallel elsewhere in the premodern world.",
          zh: "科举制度于隋代（约605年）创立，历经唐、宋、明各朝发展演变，至清代臻于完备。它将对书面经典的掌握确立为进入统治精英的正式标准。在理论上——尽管实践中远非如此——出身让位于文字才能。应试者数十年间研习记诵文言经典、练习八股文写作，八股文本身也成为一种极具约束性的文学体裁。这一制度同时强化了文字的权威地位，在庞大帝国内部复制了共同的文化语汇，并以前现代世界中独一无二的方式，将个人的功名抱负与书写文字牢牢绑定在一起。",
        },
      },
    ],
    takeaways: [
      { en: "Script standardization in 221 BCE was an act of political engineering as much as linguistic reform.", zh: "公元前221年的文字统一，既是政治工程，也是语言改革。" },
      { en: "Classical Chinese served as a trans-regional administrative medium precisely because it was decoupled from spoken vernaculars.", zh: "文言文之所以能充当超地域行政媒介，恰恰在于它与口语方言相互脱钩。" },
      { en: "The examination system bound two thousand years of personal ambition to the mastery of writing.", zh: "科举制度将两千年间无数人的功名志向与对书写文字的掌握紧密相连。" },
    ],
  },
  {
    slug: "calligraphy",
    num: "06",
    glyph: "墨",
    accent: "bone",
    name: { en: "Calligraphy & Aesthetics", zh: "书法与美学" },
    kicker: { en: "Brushwork as embodied thought and moral self-cultivation", zh: "笔墨作为具身思维与道德修养" },
    thesis: {
      en: "Among the traditional arts of the Sinosphere, calligraphy occupied a singular position: it was simultaneously the most practical skill and the most philosophically weighted one, the art form in which a person's inner life was thought to be most directly and unmediated legible on the surface of the page.",
      zh: "在汉字文化圈的传统艺术中，书法居于独特的地位：它既是最具实用性的技艺，又承载着最深厚的哲学内涵——人们相信，在这一艺术形式中，个体的内在世界能以最直接、最无遮蔽的方式呈现于纸面之上。",
    },
    sections: [
      {
        heading: { en: "The Four Treasures and the Ecology of Brushwork", zh: "文房四宝与笔墨生态" },
        body: {
          en: "The literati studio was organized around the Four Treasures (文房四宝): brush (笔), ink (墨), paper (纸), and inkstone (砚). Each developed its own connoisseurship — the wolf-hair or goat-hair brush with its capacious belly and responsive tip; pine-soot or oil-soot ink cakes ground slowly on a Duan or She stone; the absorbent, forgiving surface of xuan paper (宣纸). These materials are not passive supports: the brush's variable pressure, the ink's dilution gradient from saturated black to luminous grey, and the paper's drag and bleed are all live variables in the calligrapher's real-time negotiation with mark-making. To practice calligraphy was to develop a haptic intelligence inseparable from aesthetic judgment.",
          zh: "文人书斋以文房四宝为核心：笔、墨、纸、砚。每一件皆发展出各自的鉴赏传统——狼毫或羊毫，腹大而锋尖灵动；松烟或油烟墨饼，在端砚或歙砚上缓缓研磨；宣纸则以其柔软的吸墨性包容着笔意的伸展。这些材料并非被动的承载物：笔锋的轻重提按、墨色从浓黑到空灵灰阶的层次变化、纸面的阻力与洇散，皆是书写者在创作过程中与笔墨实时博弈的活变量。习练书法，即是培养一种触觉智慧，而这种智慧与审美判断本不可分。",
        },
      },
      {
        heading: { en: "Canon and Variation: From Wang Xizhi to Yan Zhenqing", zh: "典范与变奏：从王羲之到颜真卿" },
        body: {
          en: "The canonical master is Wang Xizhi (王羲之, c. 303–361 CE), whose Preface to the Orchid Pavilion Gathering (兰亭集序) was so prized by the Tang emperor Taizong that he reportedly had it buried with him. Wang's running script (行书) defined elegance for a millennium — fluid, balanced, neither the monumental weight of seal nor the abandon of cursive. Against this classical ideal, Yan Zhenqing (709–785) forged a contrasting aesthetic: broader, more compressed, architecturally severe, the product of Tang bureaucratic vigor and, some argued, of Yan's famous moral rectitude under pressure. Later figures — Su Shi, Mi Fu, Zhao Mengfu, Dong Qichang — each staged a negotiation between ancestral models and personal temperament, understanding that originality in calligraphy was not freedom from tradition but a new resolution within it.",
          zh: "书法的典范宗师是王羲之（约303—361年），其《兰亭集序》被唐太宗视若珍宝，相传随葬陵中。王羲之的行书以优雅流丽为一千年间的审美标准——流动、平衡，既无篆书的厚重凝滞，又无草书的纵逸无拘。与这一古典典范相对，颜真卿（709—785）开创了另一种美学：宽博紧密，结体森严，透露出盛唐行政的劲健之气，也被论者归结于颜公在高压之下著名的道德刚正。此后苏轼、米芾、赵孟頫、董其昌，各自在祖宗法度与个人性情之间寻求博弈的新解——他们深知，书法中的独创性并非对传统的脱离，而是在传统内部达成的一种新的和解。",
        },
      },
      {
        heading: { en: "Script Registers as Expressive Modes", zh: "书体作为表达方式" },
        body: {
          en: "The five principal scripts — seal (篆), clerical (隶), regular (楷), running (行), and cursive (草) — are not merely historical strata but living expressive registers, analogous to distinct voices or tempos in music. Seal script, with its symmetrical wire-like strokes, evokes antiquity and ritual solemnity; clerical, with its characteristic wave-and-press (蚕头雁尾), carries Han dynasty gravitas; regular script is the gold standard of legibility and structural discipline; running script bends legibility toward rhythm and spontaneity; and cursive script (especially the wild-cursive 狂草 of Zhang Xu or Huaisu) approaches pure gestural abstraction. The scholar-official was expected to master regular and running scripts as working media, while personal expression and self-cultivation were most fully enacted in the less rule-bound registers.",
          zh: "篆、隶、楷、行、草五种主要书体，并非仅仅是历史地层的叠加，而是如同音乐中各异的声部与节奏，是具有生命力的表达方式。篆书以对称匀称的线条唤起上古的礼仪肃穆；隶书以特有的蚕头雁尾笔势，承载汉代的厚重气象；楷书是可读性与结构法度的黄金标准；行书在可读与律动之间寻求平衡，引入即兴的流韵；而草书——尤其是张旭、怀素的狂草——则趋近于纯粹的手势抽象。士大夫以楷书与行书为日常书写的规范，而个人情志的抒发与自我修养的实践，则往往在约束较少的书体中得到最充分的展现。",
        },
      },
    ],
    takeaways: [
      { en: "Calligraphy was the art form in which the literati tradition most directly mapped moral character onto aesthetic form.", zh: "书法是文人传统中将道德品格最直接投射为审美形式的艺术。" },
      { en: "The Five Scripts function as distinct expressive registers, not merely chronological stages.", zh: "五种书体各有独立的表达功能，而非仅仅是历史演进的时间阶段。" },
      { en: "Canonical masters like Wang Xizhi set the terms within which later originality was negotiated, not escaped.", zh: "王羲之等典范宗师所设立的法度，是后世独创性得以在其中博弈的框架，而非须要逃脱的桎梏。" },
    ],
  },
  {
    slug: "printing",
    num: "07",
    glyph: "印",
    accent: "bronze",
    name: { en: "Printing & Information", zh: "印刷与信息传播" },
    kicker: { en: "How a logographic system adapted — often awkwardly — to every new reproduction technology", zh: "表意文字体系如何应对每一次新的复制技术——往往步履维艰" },
    thesis: {
      en: "The history of writing materials and reproduction technologies is, for Chinese characters, a story of repeated adaptation under structural strain: a script that was optimized for the brush and the educated hand proved serially resistant — though never finally defeated — by every new technology premised on standardization, discreteness, and mechanical repetition.",
      zh: "就汉字而言，书写材料与复制技术的历史，是一部在结构性张力下反复适应的历史：这套为毛笔与受过训练的书写之手而优化的文字体系，在每一种以标准化、离散性与机械重复为前提的新技术面前，都显示出顽强的抵抗性——尽管从未彻底败退。",
    },
    sections: [
      {
        heading: { en: "From Oracle Bones to Paper: The First Millennium of Substrates", zh: "从甲骨到纸张：第一个千年的书写材料" },
        body: {
          en: "The oracle bones of the Shang gave way to cast bronze inscriptions, which gave way to bamboo and wooden slips (简牍) — the dominant medium from roughly the fifth century BCE through the early centuries CE. Slips were unwieldy in bulk: the Shiji reportedly required 130 cartloads to move. Silk offered a lighter surface but at prohibitive expense. The breakthrough arrived when the eunuch Cai Lun (蔡伦) standardized papermaking from bark, hemp, and rags around 105 CE — though earlier paper fragments have been recovered from Han-era sites. Paper spread westward along the Silk Road only in the eighth century, reaching Europe in the twelfth. In China, cheap and abundant paper triggered an expansion of literacy and documentation whose scale was not equalled elsewhere until Gutenberg.",
          zh: "商代甲骨让位于铸铭青铜器，青铜器让位于竹木简牍——简牍是约公元前五世纪至公元最初数百年间最主要的书写媒介。简牍运输极为笨重：《史记》据载须130车方能搬运。丝帛虽轻便，却因价格高昂而难以普及。转机出现在宦官蔡伦于约105年以树皮、麻头与破布标准化造纸工艺之时——尽管考古已从汉代遗址中发现了更早的纸张残片。纸张沿丝绸之路西传，至八世纪方抵达中亚，至十二世纪方传入欧洲。而在中国，廉价而充裕的纸张引发了识字率与文献记录的大幅扩展，这一规模直至谷登堡时代方在欧洲得以比肩。",
        },
      },
      {
        heading: { en: "Woodblock Printing, Movable Type, and the Limits of Mechanization", zh: "雕版印刷、活字印刷与机械化的局限" },
        body: {
          en: "Woodblock printing (雕版) emerged in Tang China and flourished in the Song, enabling the mass reproduction of Buddhist texts, almanacs, and the Confucian classics. The technology fitted the character set naturally: a skilled carver cut an entire page — characters, illustrations, commentary — as a unified relief surface. Bi Sheng (毕昇) invented fired-clay movable type around 1040 CE, and metal movable type appeared in Korea by the thirteenth century. Yet movable type remained a secondary technology in China for a paradoxical reason: the sheer scale of the character inventory (a functional printing shop required several thousand individual type pieces, with multiple copies of high-frequency characters) made composition slow, while carvers could produce a woodblock page with comparable speed. The economic calculus did not favor movable type for most Chinese print runs until the modern era, making the contrast with Gutenberg's transformative impact on the Latin alphabet a pointed illustration of how script structure shapes technology adoption.",
          zh: "雕版印刷在唐代兴起，于宋代大盛，使佛教典籍、历书与儒家经典得以大批量复制传播。这项技术与汉字体系天然契合：熟练的刻工将整版文字、插图与注疏雕刻为一块统一的凸版。毕昇于约1040年发明了烧结泥活字，金属活字则于十三世纪出现在朝鲜半岛。然而活字印刷在中国长期处于次要地位，原因颇为吊诡：汉字字库的庞大规模（一间功能齐备的印刷坊需备数千枚单字，高频字还须多套备用），使排版极为耗时，而刻工雕出一版的速度与之相当。对于大多数中文印本而言，活字印刷的经济效益直至近代才真正显现。这与谷登堡对拉丁字母所产生的革命性冲击形成鲜明对照，深刻揭示了文字结构如何塑造技术采纳的逻辑。",
        },
      },
      {
        heading: { en: "Modern Technology and the Long Struggle with the Large Character Set", zh: "现代技术与大字符集的漫长博弈" },
        body: {
          en: "The encounter between Chinese characters and industrial modernity was prolonged and at times brutal. The nineteenth-century Chinese typewriter required operators to hunt among thousands of slugs on a tray — a machine that demanded learning and physical memory as much as typing skill. In the early twentieth century, reformers like Qian Xuantong argued that the script itself was the obstacle to national modernization, prefiguring the romanization debates. The turn came through a series of technological leaps: Wang Xuan's (王选) laser typesetting system in the 1970s–80s (the Hua-guang system) allowed characters to be output at full print quality from digital descriptions, ending the era of manual type-setting and winning him the title “father of modern Chinese typesetting.” Input methods — phonetic pinyin (拼音) and stroke-based wubi (五笔) — resolved the keyboard problem. The Unicode/ISO 10646 CJK Unified Ideographs block, finalized through the 1990s, encoded tens of thousands of characters into a universal standard, at last giving Chinese (along with Japanese and Korean) a stable seat in the global information infrastructure.",
          zh: "汉字与工业现代性的相遇，是一段漫长而有时充满痛苦的历程。十九世纪的中文打字机要求操作员在托盘上数千枚铅字中寻找目标——这台机器所需的学习成本与肌肉记忆，丝毫不亚于打字技能本身。二十世纪初，钱玄同等改革者主张汉字本身就是阻碍国家现代化的障碍，由此引发了旷日持久的拉丁化争论。转机经由一系列技术跨越而来：王选在二十世纪七八十年代研发的华光激光照排系统，使汉字得以从数字描述输出为印刷品质的字形，终结了手工排版时代，王选也因此赢得“现代中文排版之父”的美誉。拼音输入法与五笔字型则各自解决了键盘输入难题。而Unicode/ISO 10646中日韩统一表意文字编码区块经二十世纪九十年代最终确定，将数万个汉字纳入普遍标准，使中文（连同日文与韩文）终于在全球信息基础设施中获得了稳固的一席之地。",
        },
      },
    ],
    takeaways: [
      { en: "Movable type had limited impact for Chinese because the character-inventory scale reversed the economics that made it revolutionary for alphabetic scripts.", zh: "活字印刷对汉字影响有限，原因在于字库规模的庞大颠覆了使其在字母文字中产生革命性效果的经济逻辑。" },
      { en: "The typewriter and keyboard problems forced repeated reinventions of Chinese input, from slug-trays to pinyin to Unicode.", zh: "打字机与键盘难题迫使中文输入经历了从铅字托盘到拼音再到Unicode的反复再造。" },
      { en: "Wang Xuan's laser typesetting in the 1980s was the decisive modern breakthrough, enabling Chinese to enter the digital print era on equal terms.", zh: "王选二十世纪八十年代的激光照排系统是决定性的现代突破，使汉字得以平等进入数字印刷时代。" },
    ],
  },
];
