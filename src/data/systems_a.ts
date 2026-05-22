import type { System } from "@/lib/types";

export const systemsA: System[] = [
  {
    slug: "origins",
    num: "01",
    glyph: "文",
    accent: "cinnabar",
    name: { en: "Origins of Hanzi", zh: "汉字的起源" },
    kicker: { en: "Mark, Symbol, Script", zh: "刻划、符号与文字" },
    thesis: {
      en: "The emergence of Chinese writing cannot be traced to a single inventor or moment. Neolithic pottery marks hint at proto-symbolic thought, but oracle-bone script — first recovered at Yinxu in 1899 — remains the earliest body of Chinese writing that is fully systematic and unambiguously linguistic.",
      zh: "汉字的形成并非源于某一发明者或某一历史瞬间。新石器时代陶器上的刻划符号表明了原始符号思维的存在，但直至1899年殷墟出土甲骨文，学界才拥有了第一批公认的、体系完备的汉语书写材料。",
    },
    sections: [
      {
        heading: { en: "Neolithic Marks and the Proto-Symbol Problem", zh: "新石器时代的刻划符号与原始文字问题" },
        body: {
          en: "Excavations at Jiahu (Henan, c. 6600–6200 BCE), Banpo (Shaanxi, c. 4800–3600 BCE), and Dawenkou (Shandong, c. 4300–2500 BCE) have yielded incised pottery marks that some scholars identify as precursors to writing. The comparison is tempting — a handful of Dawenkou pictographic symbols resemble later bronze-script graphs — but the marks lack demonstrable syntax, replication across contexts, or phonetic encoding. Most paleographers now treat them as ownership signs, tallies, or clan emblems rather than proto-writing in the strict sense, while acknowledging they may have contributed to the graphic repertoire that later crystallized into script.",
          zh: "河南贾湖（约公元前6600—6200年）、陕西半坡（约公元前4800—3600年）和山东大汶口（约公元前4300—2500年）等遗址出土的陶器上均有刻划符号，部分学者视之为文字的前身。大汶口的少数象形符号与后世金文确有形态上的相似性，令人遐想，但这些符号既无可证明的语法关系，也缺乏跨语境的稳定复现，更难以判定其是否具备表音功能。多数古文字学家目前将其定性为所有权标记、计数符号或族徽，而非严格意义上的原始文字，但也承认它们或许为后来文字体系的形成提供了图形资源。",
        },
      },
      {
        heading: { en: "Oracle-Bone Script and the Shang Divination State", zh: "甲骨文与商代占卜国家" },
        body: {
          en: "Oracle-bone script (甲骨文) emerged no later than the reign of Wu Ding (c. 1250–1192 BCE) and is attested on tens of thousands of turtle plastrons and ox scapulae recovered from Yinxu (modern Anyang, Henan). Scribes would heat the bones until cracks formed, then interpret the cracks as divine responses to questions about harvests, warfare, royal health, and ritual timing. The inscriptions record not just the query but often the outcome, creating a remarkable archive of Late Shang statecraft. The script already exhibits the core structural features — pictographs, semantic compounds, phonetic loans — that define the tradition, implying centuries of prior development about which direct evidence remains sparse.",
          zh: "甲骨文的使用至迟可追溯至武丁时期（约公元前1250—1192年），于河南安阳殷墟出土的数万片龟甲和牛肩胛骨上均有留存。商代贞人将骨料灼烧至开裂，再以裂纹的走向判断神意，所卜问的内容涉及农事收成、军事征伐、王室健康及祭祀时日。卜辞往往同时记录占卜的询问与事后的验辞，为后人留下了商代晚期国家治理的珍贵档案。这一文字体系已具备象形、会意、假借等核心结构特征，暗示其此前经历了相当漫长的演化过程，尽管直接的文献依据至今仍十分匮乏。",
        },
      },
      {
        heading: { en: "Theories of Origin and the Image-to-Symbol Pathway", zh: "起源诸说与图像向符号的演变路径" },
        body: {
          en: "Scholars have proposed independent invention, diffusion from West Asian proto-writing, and gradual emergence from indigenous pictorial traditions. The consensus today leans toward independent development, though the late dates of Shang oracle-bone script relative to Mesopotamian cuneiform leave room for indirect stimulus diffusion. The dominant cognitive account traces a pathway: concrete images of animals, objects, and celestial bodies were progressively schematized and conventionalized into stable graphs, then augmented by phonetic borrowing to handle abstract concepts — a trajectory paralleled, with local variations, in Egyptian hieroglyphs and Sumerian cuneiform. What distinguishes the Chinese case is the unusual persistence of the logographic principle across three millennia of technological and social change.",
          zh: "围绕汉字起源，学界先后提出了独立发生说、西亚原始文字传播说以及本土图画传统渐进说。目前的主流意见倾向于独立发生，但商代甲骨文的绝对年代晚于两河流域楔形文字，间接刺激传播的可能性并未被完全排除。在认知层面，主流解释认为汉字经历了这样一条演化路径：动物、器物、天象等具象图像逐步被简化、程式化为稳定的字形，再通过假借的方式向抽象概念延伸——这一轨迹与埃及圣书字和苏美尔楔形文字在各自文化背景下的演变颇为相似。汉字体系的独特之处在于，表意文字的核心原则在三千余年的历史变迁中得以异常持久地延续下来。",
        },
      },
    ],
    takeaways: [
      { en: "Neolithic pottery marks are proto-symbolic but lack the replication and syntax that define true writing.", zh: "新石器时代的刻划符号具有原始符号性质，但尚不具备真正文字所需的稳定复现性与语法结构。" },
      { en: "Oracle-bone script from Yinxu (discovered 1899) is the earliest fully systematic Chinese writing, already morphologically complex.", zh: "1899年于殷墟出土的甲骨文是迄今所知最早的完整汉字体系，其形体已相当成熟。" },
      { en: "Most scholars favor independent invention but treat the question of earliest origins as genuinely open.", zh: "多数学者倾向于独立发生说，但对汉字最早起源的问题仍持审慎开放的态度。" },
    ],
  },
  {
    slug: "evolution",
    num: "02",
    glyph: "書",
    accent: "bronze",
    name: { en: "Script Evolution", zh: "字体的演变" },
    kicker: { en: "From Bone to Brush", zh: "从甲骨到笔墨" },
    thesis: {
      en: "Over roughly three millennia, Chinese script transformed from pictographically motivated oracle-bone graphs into the abstract stroke-based forms used today. The decisive rupture was not the Qin standardization of small seal script but the subsequent clerical change (隶变), which severed the visible link between character and image and made the modern logograph a largely conventional sign.",
      zh: "在约三千年的历史进程中，汉字从甲骨文的象形图画演变为今日以笔画构成的抽象字形。这一转变的关键节点并非秦代对小篆的政治性统一，而是其后发生的隶变——正是隶变从根本上切断了字形与图像之间的视觉关联，使现代汉字成为约定俗成的符号体系。",
    },
    sections: [
      {
        heading: { en: "From Oracle Bone to Small Seal: The First Standardization", zh: "从甲骨文到小篆：第一次大统一" },
        body: {
          en: "Bronze inscriptions (金文, from the Western Zhou through Warring States periods, c. 1046–221 BCE) elaborated and aestheticized oracle-bone graphs, adding decorative strokes and regional variants. By the Warring States era, regional scripts had diverged substantially — the scripts of Qin, Chu, and Qi were mutually illegible in many respects. Following unification in 221 BCE, the Qin chancellor Li Si (李斯) presided over the promulgation of small seal script (小篆) as the imperial norm, suppressing regional variants and creating the first politically enforced orthography in Chinese history. Small seal preserved much of the earlier pictographic motivation while regularizing stroke angles and proportions.",
          zh: "西周至战国时期（约公元前1046—221年）的金文在甲骨文的基础上进一步发展，字形趋于繁复华丽，各地亦形成了差异显著的地域性写法。战国晚期，秦、楚、齐等国的文字在相当程度上已无法互相识读。公元前221年秦统一六国后，丞相李斯主导颁行小篆，废黜各地异体字，确立了中国历史上第一套以政治权力强制推行的标准字体。小篆在规范笔画角度与比例的同时，仍在一定程度上保留了前代字形的象形意味。",
        },
      },
      {
        heading: { en: "Clerical Change: The Great Rupture", zh: "隶变：历史上最重要的断裂" },
        body: {
          en: "Clerical script (隶书) emerged during the Qin and early Han periods, initially as a faster cursive reduction of small seal for bureaucratic copying. The process scholars call 隶变 (lì biàn, the clerical transformation) systematically replaced curved, pictographically motivated seal strokes with flat, angular, brush-friendly strokes. Rounded enclosures became rectangles; flowing curves became horizontal-vertical compositions. A character like 馬 (horse), which in seal script retained a schematic equine silhouette, became a stack of horizontal strokes with minimal resemblance to its referent. Clerical script thereby converted the logograph from a semi-iconic sign to a predominantly conventional one — a shift as consequential for Chinese literacy as alphabetization was for other traditions.",
          zh: "隶书兴起于秦代及西汉初年，最初是书吏为提高公文誊写效率而对小篆所作的草率简化。学界所称的「隶变」系统性地以横平竖直、便于毛笔书写的笔画取代了篆书圆转流动、具有象形意味的线条：圆弧变为方折，连贯的弧线化为横、竖的组合。以「馬」字为例，小篆中尚可辨认的马体轮廓，至隶书已演化为若干横画的叠置，与其所指的动物几乎毫无形似之处。隶变由此将汉字从半图像性符号彻底转变为以约定俗成为主的书写单位——其意义之深远，不亚于字母化对其他书写传统的影响。",
        },
      },
      {
        heading: { en: "Regular, Running, Cursive, and Simplified: Later Developments", zh: "楷书、行书、草书与简化字：后续演变" },
        body: {
          en: "Regular script (楷书) crystallized during the Wei-Jin period (3rd–4th c. CE) and became the model for printed type and calligraphic instruction; it remains the standard form taught today. Running script (行书) and cursive script (草书) developed as speed variants for correspondence and artistic expression, with cursive reducing characters to minimal ligature sequences that often require specialized knowledge to decode. In the 20th century, the People's Republic of China promulgated two rounds of simplification (1956, 1964), reducing stroke counts in several hundred high-frequency characters; Taiwan, Hong Kong, and most overseas communities retain traditional forms (繁體字). Simplification drew on historical cursive and clerical variants, though critics note that it further obscured semantic and phonetic structure in some characters.",
          zh: "楷书于魏晋时期（三至四世纪）定型，成为印刷字体与书法教学的规范，沿用至今。行书与草书则分别作为书信往来与艺术创作中追求速度的变体而发展起来，其中草书将字形压缩为极简的连笔，往往需要专门训练方能识读。二十世纪，中华人民共和国于1956年和1964年两度颁布简化方案，对数百个高频汉字的笔画加以精简；台湾、香港及多数海外华人社区则沿用繁体字。简化方案借鉴了历代草书与隶书的俗体写法，但批评者也指出，部分字形在简化后形声结构更难辨识。",
        },
      },
    ],
    takeaways: [
      { en: "The Qin small-seal standardization (221 BCE) was the first politically enforced orthographic unification in Chinese history.", zh: "秦代小篆的颁行（公元前221年）是中国历史上第一次以政治权力强制推行的文字统一。" },
      { en: "Clerical change (隶变) was the true visual rupture — it severed the pictographic link and created the stroke-based logograph.", zh: "隶变才是汉字演变中真正的视觉断裂，它切断了字形与图像的关联，奠定了以笔画为基础的现代汉字形态。" },
      { en: "Twentieth-century simplification drew on historical variants but remains politically and aesthetically contested.", zh: "二十世纪的简化字改革虽有历史俗体为据，但在政治与美学层面至今仍存争议。" },
    ],
  },
  {
    slug: "structure",
    num: "03",
    glyph: "形",
    accent: "jade",
    name: { en: "Character Structure", zh: "汉字的构造" },
    kicker: { en: "Six Categories, One System", zh: "六书，一体" },
    thesis: {
      en: "The traditional Chinese framework of six character categories (六书) reveals that Hanzi is not a pictographic system but a mixed logographic one, dominated by phono-semantic compounds that encode both a semantic classifier and a phonetic hint. Understanding this architecture dismantles the persistent myth that Chinese characters are simply pictures.",
      zh: "汉字传统分析框架「六书」揭示出，汉字并非单纯的象形文字体系，而是以形声字为主导的混合表意文字系统——形声字同时携带语义类符与表音提示。厘清这一构字逻辑，有助于破除「汉字即图画」这一长期流传的误解。",
    },
    sections: [
      {
        heading: { en: "The Six Categories: A Structural Taxonomy", zh: "六书：汉字的结构分类" },
        body: {
          en: "The Han-dynasty scholar Xu Shen (许慎, c. 58–148 CE) systematized the six categories (六书) in his Shuowen Jiezi (说文解字, c. 100 CE), the first comprehensive character dictionary. Pictographs (象形) represent objects directly: 日 (sun), 月 (moon), 山 (mountain). Indicatives (指事) use abstract marks to point at a concept: 上 (above) and 下 (below). Compound ideographs (会意) combine two or more semantic elements: 明 (bright) combines 日 and 月. Phono-semantic compounds (形声) pair a semantic radical with a phonetic component and constitute roughly 80–90% of characters in standard dictionaries. The remaining two categories — 转注 (mutual explanation) and 假借 (phonetic borrowing) — describe usage patterns rather than graphic construction and remain disputed in their precise definitions.",
          zh: "东汉学者许慎（约58—148年）在其著作《说文解字》（约成书于公元100年）中对六书作了系统阐述，该书也是中国历史上第一部综合性的汉字字典。象形字以图画直接描绘事物，如「日」「月」「山」；指事字借助抽象标记指向概念，如「上」「下」；会意字由两个或两个以上的语义部件组合而成，如「明」字合「日」「月」以表光明。形声字则以语义部首搭配表音部件，占标准字典收字总量的80%至90%。另有转注与假借两类，描述的是文字的使用方式而非字形的构造原理，其确切定义在学界至今仍有争议。",
        },
      },
      {
        heading: { en: "Radicals, Phonetics, and the Architecture of Meaning-Sound", zh: "部首、声旁与形声结构" },
        body: {
          en: "Radicals (部首) function as semantic classifiers and have served as the primary indexing device in Chinese dictionaries since at least the Shuowen. The Kangxi Dictionary (康熙字典, 1716) established a canonical set of 214 radicals still used in many reference works. In a phono-semantic compound, the radical signals a semantic domain — 氵(water) in 河 (river), 泳 (swim), 湖 (lake) — while the phonetic component approximates the character's pronunciation. The classic example 媽 (mother) combines the semantic radical 女 (woman) with the phonetic component 馬 (mǎ), yielding mā. Crucially, phonetic correspondences were often tighter in Old Chinese than in modern Mandarin; centuries of sound change have eroded many phonetic hints, which is why the system appears less transparent to contemporary readers than it was when the compounds were coined.",
          zh: "部首作为语义分类器，自《说文》以来便是汉字字典检索的主要手段。1716年编成的《康熙字典》确立了沿用至今的214部部首体系。在形声字的结构中，形旁标示语义范畴——「河」「泳」「湖」均从「氵」（水）——声旁则近似该字的读音。以「媽」字为例，形旁「女」提示语义类属，声旁「馬」（mǎ）提示读音，合而成「mā」。值得注意的是，这些形声对应关系在上古汉语中往往比现代普通话更为准确；数百年来语音的持续演变已使许多声旁的表音功能趋于模糊，这也是今日读者感到形声系统不够透明的主要原因。",
        },
      },
      {
        heading: { en: "The Pictographic Myth and What Hanzi Actually Is", zh: "象形神话的破除：汉字的真实面貌" },
        body: {
          en: "A persistent popular misconception — propagated in part by early Western sinologists and later by advertising — holds that Chinese characters are pictograms, each a visual scene or story. This is accurate for perhaps 4% of the lexicon. The overwhelming majority of characters are phono-semantic compounds, and even pictographic elements have been so thoroughly conventionalized by clerical change that their pictorial origin is invisible without historical training. Hanzi is more accurately described as a morphosyllabic or logosyllabic script: each graph represents a morpheme (unit of meaning) that also has a syllabic pronunciation. This places it in a typological class with Egyptian hieroglyphs and Mesopotamian cuneiform rather than with purely pictographic notations.",
          zh: "汉字是象形文字、每个字都是一幅图画或一个故事——这一流传甚广的误解，部分源于早期西方汉学家的描述，部分则经由广告文案的渲染而得以延续。事实上，象形字在汉字总量中仅占约4%左右。绝大多数汉字是形声字，即便是保留象形成分的字，也因历经隶变的规整而使其图画源头非经专业训练难以辨认。从类型学角度看，汉字更准确的定性是「语素音节文字」：每个字形代表一个同时具有音节读音的语素（最小意义单位）。这使汉字在文字类型学上与埃及圣书字、两河流域楔形文字同属一类，而非归入纯粹的象形符号体系。",
        },
      },
    ],
    takeaways: [
      { en: "Phono-semantic compounds (形声) make up 80–90% of the character inventory — Hanzi is not primarily pictographic.", zh: "形声字占汉字总量的80%至90%，汉字本质上并非象形文字。" },
      { en: "Radicals classify semantic domains; phonetic components (now often eroded by sound change) once closely approximated pronunciation.", zh: "部首标示语义范畴；声旁曾与字音高度对应，但历经音变后表音功能已大为减弱。" },
      { en: "Hanzi is typologically a morphosyllabic script, comparable to Egyptian hieroglyphs and cuneiform, not to alphabets or pure pictography.", zh: "从类型学看，汉字是语素音节文字，与埃及圣书字和楔形文字同类，而与字母文字或纯象形符号有本质区别。" },
    ],
  },
  {
    slug: "cognition",
    num: "04",
    glyph: "思",
    accent: "indigo",
    name: { en: "Hanzi and Cognition", zh: "汉字与认知" },
    kicker: { en: "Script, Brain, and Mind", zh: "文字、大脑与思维" },
    thesis: {
      en: "Reading Chinese engages neural pathways distinct from those recruited by alphabetic scripts, particularly in visuospatial and motor-planning regions. Whether these neurological differences translate into broader cognitive or conceptual differences — the question of linguistic relativity — remains genuinely contested and should not be answered with false confidence in either direction.",
      zh: "阅读汉字所激活的神经回路与阅读字母文字时有所不同，尤其体现在视觉空间处理与运动规划相关脑区。然而，这些神经层面的差异是否能进一步延伸为更广泛的认知或概念差异——即语言相对论所关注的问题——至今仍无定论，学界对此应保持审慎，不宜妄下结论。",
    },
    sections: [
      {
        heading: { en: "Neural Processing: What Brain Imaging Shows", zh: "神经加工：脑成像研究的发现" },
        body: {
          en: "Neuroimaging studies (fMRI, EEG) conducted since the 1990s consistently show that reading Chinese activates the left middle frontal gyrus and bilateral occipito-temporal regions more strongly than alphabetic reading, with relatively greater recruitment of areas associated with visuospatial processing and motor imagery. This is often explained by the demands of whole-character recognition and the importance of stroke-sequence memory in acquiring literacy. By contrast, alphabetic reading shows stronger left-lateralized perisylvian activation consistent with phonological assembly. These differences are real and replicable, but they reflect adaptation to the structural demands of a script type rather than innate differences between speakers of Chinese and other languages.",
          zh: "自1990年代以来，功能性磁共振成像（fMRI）和脑电图（EEG）研究持续表明：阅读汉字对左侧额中回及双侧枕颞区的激活程度明显强于阅读字母文字，与视觉空间处理和运动想象相关的脑区参与程度也更高。这通常被解释为整字识别的认知需求以及笔画顺序记忆在汉字习得中的重要性所致。相比之下，字母文字阅读更多激活左侧外侧裂周围区域，与语音组合加工的模式一致。这些差异是真实且可重复的，但它们反映的是大脑对不同文字结构需求的适应，而非汉语使用者与其他语言使用者之间的先天认知差异。",
        },
      },
      {
        heading: { en: "Literacy Acquisition and Dyslexia: Cross-Script Comparisons", zh: "识字习得与阅读障碍：跨文字体系的比较研究" },
        body: {
          en: "Acquiring Hanzi literacy makes substantially greater demands on visual memory and fine motor control than learning an alphabet; Chinese children typically require more years of formal instruction before reaching comparable reading fluency benchmarks. Research on dyslexia in Chinese readers reveals a profile that partially diverges from alphabetic-script dyslexia: orthographic memory and visuospatial processing deficits figure more prominently, while pure phonological processing deficits — the core signature of dyslexia in English — play a somewhat smaller, though still significant, role. Cross-linguistic dyslexia research (Siok et al., Perfetti et al.) has been productive precisely because Chinese and alphabetic scripts tax different cognitive subsystems, making the comparison a natural experiment in reading neuroscience.",
          zh: "汉字识字对视觉记忆和精细运动控制的要求远高于字母文字的习得；中国儿童通常需要经过更多年的正规教育，才能达到与字母文字读者相当的阅读流利度。针对汉字阅读障碍的研究揭示出一种与字母文字阅读障碍部分不同的认知特征：字形记忆缺陷和视觉空间处理障碍更为突出；而纯语音处理缺陷——英语阅读障碍的核心标志——的作用虽仍不可忽视，但相对而言不那么居于中心地位。Siok、Perfetti等人的跨语言阅读障碍研究之所以富有成效，正是因为汉字与字母文字对不同认知子系统的要求各有侧重，这一对比本身构成了阅读神经科学领域天然的对照实验。",
        },
      },
      {
        heading: { en: "Linguistic Relativity: Does Script Shape Thought?", zh: "语言相对论：文字会塑造思维吗？" },
        body: {
          en: "The stronger claim — that writing in Chinese shapes conceptual thought in ways writing in alphabets does not — has been argued for and against for decades, most influentially in debates over the Sapir-Whorf hypothesis. Some researchers have proposed that the spatial organization of Chinese characters fosters holistic visuospatial thinking, while others point to the absence of tense marking in classical Chinese as influencing temporal cognition. The empirical record is mixed: some controlled experiments report small differences in spatial or temporal reasoning between Chinese and alphabetic-script users, but effect sizes are often modest and publication bias is a known concern. The current scientific consensus is best characterized as: script type influences some cognitive processing strategies, but strong claims about deep conceptual difference remain insufficiently supported. This is an active, unresolved research area.",
          zh: "一种更强的主张认为，使用汉字书写会以字母文字所不具备的方式塑造概念思维。这一论题数十年来在萨丕尔-沃尔夫假说的框架下引发了持续争议。部分研究者认为汉字的空间组织方式有助于培养整体性的视觉空间思维，另一些人则指出古汉语中时态标记的缺失可能影响使用者的时间认知方式。然而，现有实证研究的结果参差不齐：虽有部分控制实验报告汉字与字母文字使用者在空间或时间推理上存在细微差异，但效应量普遍偏小，且发表偏倚问题不容忽视。目前学界较为稳健的共识是：文字类型会影响某些认知处理策略，但关于深层概念差异的强主张尚缺乏充分的实证支撑。这一领域的研究目前仍在进行之中，尚无定论。",
        },
      },
    ],
    takeaways: [
      { en: "Reading Chinese reliably activates visuospatial and motor-planning brain regions more strongly than alphabetic reading — a real but script-type effect, not a speaker-identity effect.", zh: "阅读汉字对视觉空间处理和运动规划脑区的激活确实强于字母文字阅读，但这是文字类型效应，而非使用者身份的先天差异。" },
      { en: "Chinese dyslexia shows greater orthographic-memory deficits relative to alphabetic dyslexia, making cross-script comparison a valuable tool in reading neuroscience.", zh: "汉字阅读障碍较字母文字阅读障碍表现出更突出的字形记忆缺陷，跨文字比较因此成为阅读神经科学的重要研究范式。" },
      { en: "Whether script shapes deeper cognition (linguistic relativity) is an open, contested question; the evidence does not currently support strong claims in either direction.", zh: "文字是否能在更深层次上塑造认知（语言相对论），目前仍是一个悬而未决的争议性问题；现有证据尚不足以支持任何方向上的强主张。" },
    ],
  },
];
