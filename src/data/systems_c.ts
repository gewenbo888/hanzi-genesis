import type { System } from "@/lib/types";

export const systemsC: System[] = [
  {
    slug: "sphere",
    num: "08",
    glyph: "漢",
    accent: "jade",
    name: {
      en: "East Asian Cultural Sphere",
      zh: "漢字文化圈",
    },
    kicker: {
      en: "How a script became a regional intellectual infrastructure",
      zh: "一套文字如何成為東亞共同的知識基礎設施",
    },
    thesis: {
      en: "Classical Chinese and its script radiated outward from the Central Plains not through conquest alone but through the prestige of Buddhist canons, administrative models, and literary culture — and each recipient society reshaped what it borrowed, producing distinctly local writing traditions.",
      zh: "漢字與古典漢文的傳播，並非單純由征服驅動，而是藉由佛教典籍的權威、行政制度的示範以及文學文化的魅力向外擴散——而每個接受社會都對借用之物加以改造，形成了各具特色的書寫傳統。",
    },
    sections: [
      {
        heading: {
          en: "Japan: Borrowed Script, Invented Syllabaries",
          zh: "日本：借用的文字，創造的假名",
        },
        body: {
          en: "Chinese characters reached the Japanese archipelago via the Korean peninsula no later than the fifth century CE, carried by Buddhist monks and scribes. The Japanese adopted characters wholesale — first for their phonetic values (man'yōgana 万葉仮名, where kanji represented sounds rather than meanings), then for semantics. From man'yōgana two syllabic scripts crystallized by the Heian period: hiragana, a cursive simplification used for vernacular prose, and katakana, an angular shorthand drawn from character components. This tripartite system — kanji for Sino-Japanese vocabulary, hiragana for grammar, katakana for foreign loanwords — remains one of the world's most layered writing ecologies. Japanese adaptation was not passive reception but creative domestication.",
          zh: "漢字經由朝鮮半島傳入日本列島，最遲不晚於公元五世紀，傳播者為佛教僧侶與書記人員。日本起初整體借用漢字，先以其音值記錄日語（即「萬葉假名」，以漢字表音而非表義），繼而兼用其義。至平安時代，從萬葉假名演化出兩套音節文字：平假名為草書化簡體，用於記錄本土散文；片假名為取自漢字部件的楷書速記體。漢字、平假名、片假名三者並用——分別承擔漢語系詞彙、語法虛詞與外來語——構成了世界上層次最為豐富的書寫生態之一。日本的改造並非被動接受，而是主動的本土化創造。",
        },
      },
      {
        heading: {
          en: "Korea and Vietnam: Hanja, Hangul, and Chữ Nôm",
          zh: "朝鮮與越南：漢字、諺文與字喃",
        },
        body: {
          en: "On the Korean peninsula, hanja (한자) served as the prestige script of scholarship and statecraft for well over a millennium. Yet Korean phonology differs sharply from Chinese, creating persistent tension between script and speech. In 1443, King Sejong of Joseon convened royal scholars to devise Hangul — a featural alphabet of 28 letters designed to represent Korean sounds with systematic elegance. Sejong's preface to the Hunminjeongeum frames the reform as a matter of popular literacy, not rejection of Chinese culture. In Vietnam, similarly, chữ Hán coexisted with chữ Nôm — a demotic script assembling Chinese components to represent Vietnamese syllables — before both yielded to the romanized quốc ngữ in the twentieth century. Each case shows local agency: communities choosing when to adapt, supplement, or replace.",
          zh: "在朝鮮半島，漢字（한자）作為學術與政務的尊貴文字，沿用逾千年。然而朝鮮語的音韻系統與漢語差異懸殊，文字與語音之間長期存在張力。1443年，朝鮮世宗召集宮廷學者，創製諺文（한글）——一套由二十八個字母組成的「特徵字母」音素文字，以系統而優雅的方式記錄朝鮮語音。世宗在《訓民正音》序文中，將此次改革定位為普及識字之舉，而非拒絕漢文化。越南的情形與此相近：漢字（chữ Hán）長期與字喃（chữ Nôm）並存——後者以漢字部件拼合越南音節，為民間書寫所用——直至二十世紀，兩者均讓位於羅馬字拼音的國語字（quốc ngữ）。每個案例都彰顯了地方的能動性：各族群自主抉擇何時改造、補充或取代借來的文字系統。",
        },
      },
      {
        heading: {
          en: "Classical Chinese as Regional Lingua Franca — and Its Divergent Afterlives",
          zh: "漢文作為區域通用語——及其分歧的後世命運",
        },
        body: {
          en: "Classical Chinese (漢文, kanbun in Japanese, hanmun in Korean) functioned for centuries as the Latin of East Asia: an inter-polity language of diplomacy, Buddhism, law, and belles-lettres, readable across linguistic boundaries even by speakers who could not approximate its pronunciation. This shared textual culture created a dense network of intertextual allusion spanning the archipelago to the Gulf of Tonkin. The twentieth century fractured this commonality: Japan retained kanji but simplified select forms; the People's Republic introduced simplified characters in the 1950s–60s; Taiwan and Hong Kong maintained traditional forms; Korea phased out hanja from everyday use; Vietnam abandoned sinographic writing entirely. These divergent modern paths reflect political rupture as much as practical necessity, and the shared heritage remains contested ground.",
          zh: "漢文數百年間作為東亞的拉丁文而存在：是外交、佛教、法律與文學的跨政體通用語，即便操不同口語者，只要受過教育，皆可閱讀。這一共同的文字文化在列島至東京灣之間編織出綿密的互文典故網絡。二十世紀打破了這種共通性：日本保留漢字，但對部分字形加以簡化；中華人民共和國於1950至60年代推行簡化字；臺灣與香港維持繁體字；韓國逐步淡化漢字在日常書寫中的地位；越南則徹底放棄表意文字書寫體系。這些分歧的現代走向，折射出政治斷裂與實用考量的雙重驅動，而共同的書寫遺產至今仍是充滿張力的爭議地帶。",
        },
      },
    ],
    takeaways: [
      {
        en: "Japan domesticated Chinese script into a tripartite kanji-hiragana-katakana system, one of the world's most complex writing ecologies.",
        zh: "日本將漢字本土化，形成漢字、平假名、片假名三者並用的書寫體系，是世界上最為複雜的文字生態之一。",
      },
      {
        en: "Korea and Vietnam each invented supplementary or replacement scripts — Hangul and chữ Nôm — demonstrating that recipient societies exercised deliberate agency over borrowed writing systems.",
        zh: "朝鮮與越南分別發明了諺文與字喃，補充或取代漢字，表明接受社會對借用文字體系保有自主的能動性。",
      },
      {
        en: "The twentieth-century divergence in character usage — simplification, retention, phase-out — reflects political choices as much as linguistic ones, and the shared sinographic heritage remains actively contested.",
        zh: "二十世紀在漢字使用上的分歧——簡化、保留、廢棄——既是語言選擇，更是政治抉擇；共同的漢字文化遺產至今仍是活躍的爭議場域。",
      },
    ],
  },
  {
    slug: "future",
    num: "09",
    glyph: "碼",
    accent: "indigo",
    name: {
      en: "AI and Future Writing",
      zh: "人工智能與未來書寫",
    },
    kicker: {
      en: "What happens to a fifty-thousand-character script in the age of machine learning",
      zh: "一套五萬字的文字系統，在機器學習時代將走向何方",
    },
    thesis: {
      en: "Chinese characters present singular computational challenges — and affordances — that illuminate broader questions about how dense, meaning-bearing symbols interact with statistical language models, input systems, and the evolving semiotics of digital communication.",
      zh: "漢字為計算處理帶來了獨特的挑戰與機遇，由此引發了一系列更廣泛的問題：高密度的表意符號究竟如何與統計語言模型、輸入法系統以及數字傳播的符號學演變相互作用？",
    },
    sections: [
      {
        heading: {
          en: "OCR, Input Methods, and the Computational Overhead of a Large Inventory",
          zh: "OCR、輸入法與大字符集的計算代價",
        },
        body: {
          en: "Early optical character recognition for Chinese required classifiers over tens of thousands of categories, a problem that remained computationally expensive until deep convolutional networks achieved near-human accuracy around 2015. Input method editors (IMEs) solved a parallel problem: since typing each character directly is impractical, users enter phonetic strings (pinyin or zhuyin) or stroke sequences, and the IME ranks candidates using language-model priors and user history. Modern predictive IMEs are themselves a form of neural machine translation — from phoneme sequence to character sequence — and have become so fluent that scholars debate whether they are quietly reshaping written Chinese toward spoken norms. The sheer size of the character inventory (GB 18030 encodes over 70,000 code points) also drove the Unicode consortium's CJK Unified Ideographs design, a political and technical compromise that occasionally merged visually similar but historically distinct glyphs.",
          zh: "早期的中文光學字元識別需要對數萬個類別進行分類，這一計算難題直至深度卷積網絡在約2015年前後達到接近人類的識別精度，才得以有效解決。輸入法編輯器（IME）解決的是另一個平行問題：由於逐字直接鍵入並不現實，用戶輸入拼音、注音或筆畫序列，由輸入法根據語言模型先驗概率與用戶歷史記錄對候選字詞進行排序。現代預測輸入法本身就是一種神經機器翻譯系統——從音素序列翻譯至字符序列——其流暢程度已使學界開始討論：輸入法是否正在悄然將書面漢語推向口語化規範？此外，龐大的字符集規模（GB 18030編碼逾七萬個碼位）也推動了Unicode聯盟對CJK統一表意文字的設計，這是一項政治與技術的雙重妥協——有時將形近但歷史上有別的字形合而為一。",
        },
      },
      {
        heading: {
          en: "Machine Translation and How Large Language Models Tokenize Chinese",
          zh: "機器翻譯與大語言模型對漢字的分詞處理",
        },
        body: {
          en: "Neural machine translation between Chinese and alphabetic languages exposes a structural asymmetry: Chinese lacks whitespace word boundaries, requiring a segmentation step before or during translation, and morphological information that inflectional languages carry in suffixes must be inferred from context. LLMs handle Chinese through subword tokenization (byte-pair encoding or similar). Because Chinese characters are semantically dense, a single token often corresponds to a full morpheme, whereas alphabetic languages may require multiple tokens per word. Empirical studies find that GPT-family models allocate roughly 1.5–2× more tokens per semantic unit in English than in Chinese, making Chinese prompts computationally cheaper per concept — a structural artifact of the writing system, not evidence of deeper AI “understanding” of Chinese.",
          zh: "漢語與拼音文字之間的神經機器翻譯，暴露出一種結構性不對稱：漢語缺乏空格標示的詞邊界，翻譯前或翻譯過程中需要增加分詞步驟；而屈折語通過後綴承載的形態信息，在漢語中必須從上下文加以推斷。大語言模型通過子詞分詞技術（如字節對編碼）處理漢語。由於漢字的語義密度較高，單個詞元（token）通常對應一個完整語素，而拼音文字每個詞往往需要多個詞元。實驗研究發現，GPT系列模型在表達相同語義單位時，英語消耗的詞元數約為漢語的1.5至2倍，這使得漢語提示詞在每個概念上的計算成本更低。這是書寫系統的結構性特性使然，而非AI對漢語具有更深層「理解」的佐證。",
        },
      },
      {
        heading: {
          en: "Semantic Compression, Emoji, and the Open Question of Logographic Futures",
          zh: "語義壓縮、表情符號與表意文字未來的開放問題",
        },
        body: {
          en: "Some researchers have proposed, loosely, that Chinese characters are a form of “semantic compression” — packing meaning into compact visual units more efficiently than phonographic scripts. This is a thought-provoking but imprecise claim. Characters do allow dense compound formation (電腦, “electric brain” = computer) and a single glyph can carry rich morphemic weight, but information-theoretic studies show that reading speed per bit of information is broadly comparable across writing systems. The parallel with emoji is similarly suggestive but loose: modern emoji function as emotional and pragmatic markers rather than as a true syllabary or logography, and cross-cultural emoji interpretation varies significantly. Whether Hanzi constitutes an early prototype of semantic computing — symbol systems that operate on meaning rather than sound — remains an open, empirically contested question, and should be framed as such rather than as established fact.",
          zh: "部分研究者寬泛地提出，漢字是一種「語義壓縮」形式——與表音文字相比，能以更緊湊的視覺單元承載更豐富的意義。這一觀點頗具啟發性，但並不精確。漢字確實支持高密度的複合構詞（如「電腦」，字面意思為「電的腦」），且單個字形可承載豐厚的語素意義；然而信息論研究表明，各書寫系統在單位信息量上的閱讀速度大體相當。漢字與表情符號之間的類比同樣只是鬆散的聯想：現代表情符號主要充當情感與語用標記，而非真正的音節文字或表意文字，且不同文化背景對表情符號的解讀存在顯著差異。漢字究竟是否構成語義計算的早期原型——一種以意義而非聲音為操作對象的符號系統——仍是一個開放的、尚在實證爭議中的問題，應當如實呈現，而非作為既成事實加以陳述。",
        },
      },
    ],
    takeaways: [
      {
        en: "Deep learning brought OCR and handwriting recognition for large character sets to near-human accuracy, but the size of the Han inventory still creates real engineering trade-offs in encoding and tokenization.",
        zh: "深度學習使大字符集的OCR與手寫識別達到接近人類的精度，但龐大的漢字數量在編碼與分詞方面仍帶來真實的工程權衡。",
      },
      {
        en: "Chinese is computationally cheaper per semantic unit in LLM tokenization — a structural artifact of dense logograms, not evidence of any special affinity between AI and Chinese thought.",
        zh: "在大語言模型分詞中，漢語每個語義單位的計算成本更低，這是高密度表意文字的結構性特性，而非AI與漢語思維之間存在某種特殊親和力的佐證。",
      },
      {
        en: "The hypothesis that Hanzi embodies “semantic compression” analogous to early computing is thought-provoking but empirically unresolved; it should be held as an open question, not a mystical claim.",
        zh: "漢字體現類似早期計算之「語義壓縮」的假說頗具啟發性，但在實證上尚無定論，應作為開放問題加以對待，而非神秘主義式的斷言。",
      },
    ],
  },
  {
    slug: "philosophy",
    num: "10",
    glyph: "象",
    accent: "cinnabar",
    name: {
      en: "Symbolic Philosophy",
      zh: "文字的象徵哲學",
    },
    kicker: {
      en: "Writing as cosmological pattern, ritual instrument, and technology of memory",
      zh: "文字作為宇宙秩序的圖像、禮制工具與記憶技術",
    },
    thesis: {
      en: "Chinese intellectual tradition did not treat writing as a neutral notation system but as a participation in natural and cosmic order — a view that shaped philosophy of language, state ritual, and the ethics of naming across two millennia, and that must be distinguished from the legends through which it was transmitted.",
      zh: "中國思想傳統並未將文字視為中性的符號系統，而是將其視為對自然秩序乃至宇宙秩序的一種參與——這一觀念在兩千年間塑造了語言哲學、國家禮制與命名倫理，同時也必須與傳遞這些觀念的神話傳說加以辨別。",
    },
    sections: [
      {
        heading: {
          en: "文 as Pattern: Cosmological Foundations",
          zh: "文即紋——文字的宇宙論根基",
        },
        body: {
          en: "The graph 文 (wén) is one of the most semantically layered in the classical lexicon. It denotes writing and literature, but its earliest uses suggest “pattern” or “marking” — the veining of jade, the stripes of an animal pelt, the arrangement of stars. The Xici (Great Appendix) commentary to the Yijing declares that the sages, observing the “images” (象, xiàng) of heaven and earth, created the hexagrams to encode the patterns of change. Writing, in this cosmological frame, is not invented arbitrarily but discovered — a transcription of structural regularities that inhere in the world. 象 itself bridges visible form and abstract principle: a pictogram of an elephant, but deployed philosophically to mean “figure,” “image,” or “archetype.” This conflation of natural observation and semiotic theory is distinctively Chinese and has no precise parallel in Western traditions of script origin.",
          zh: "「文」字是古典詞彙中語義層次最為豐富的字形之一。它指文字與文學，但其最早的用法指向「紋理」或「斑紋」——玉石的紋脈、獸皮的斑紋、星辰的排列。《易傳·繫辭》稱聖人仰觀天象、俯察地理，取象以制卦，將變化的規律編入卦象之中。在這一宇宙論框架下，文字並非憑空發明，而是一種發現——對世界內在結構規律的轉錄。「象」字本身橋接了可見形態與抽象義理：字形為象形之「象」（大象），哲學上則用以指「圖像」、「意象」或「原型」。這種將自然觀察與符號學理論相融合的思維方式，是中國傳統所獨有的，在西方文字起源傳統中找不到精確的對應。",
        },
      },
      {
        heading: {
          en: "Cangjie, Rectification of Names, and the Ethics of Writing",
          zh: "倉頡造字、正名之義與書寫倫理",
        },
        body: {
          en: "The legend of Cangjie (仓颉) — the four-eyed scribe of the Yellow Emperor who invented characters by observing animal tracks and the patterns of heaven — is precisely that: a legend, attested from the Warring States period onward, not historical testimony. Its philosophical function is to anchor writing in natural mimesis and divine sanction. Distinguishing the legend from fact is essential: cuneiform and proto-writing emerged from accounting needs; the oracle-bone script was already highly conventionalized when it appears in the archaeological record. Confucius' doctrine of 正名 (zhèngmíng, “rectification of names”) is a separate but related strand: names, properly applied, align social roles with moral reality, and writing stabilizes names across time. This is not a theory of linguistic arbitrariness in Saussure's sense but a claim about the ethical stakes of representation. For early Chinese thinkers, to misname a thing was not merely an error but a disorder — political, cosmological, and moral at once.",
          zh: "「倉頡造字」的傳說——黃帝之史官，生有四目，仰觀天象、俯察鳥獸足跡而造字——正是一則傳說，有據可查者最早見於戰國文獻，而非歷史記錄。其哲學功能在於將文字的起源錨定於自然的模仿與神聖的授權之中。將傳說與史實加以辨別，至關重要：楔形文字與原始書寫起源於賬目記錄的實際需要；甲骨文在考古記錄中首次出現時，已是高度約定俗成的符號系統。孔子的「正名」學說是另一條相關但獨立的思想脈絡：名稱若使用得當，可使社會角色與道德實在相互契合，而文字則使名稱得以跨越時間而穩定流傳。這並非索緒爾意義上的語言任意性理論，而是關於表徵所涉倫理責任的主張。在早期中國思想家看來，對事物的錯誤命名不僅是一種認知錯誤，更是一種失序——政治的、宇宙論的與道德的失序同時併發。",
        },
      },
      {
        heading: {
          en: "Writing as Ritual and as Technology of Memory",
          zh: "文字作為禮制與記憶技術",
        },
        body: {
          en: "Bronze inscriptions of the Western Zhou were not primarily communicative in a modern sense; they were commemorative and dedicatory, fixing the terms of royal gifts, battles, and oaths in a medium intended to outlast the parties involved — “for ten thousand years to be treasured and used.” The inscription participates in ritual: the bronze vessel and its text together enact the relationship between ruler and minister, ancestor and descendant. This archival function — writing as technology of memory and continuity across generations — runs from oracle-bone divination records through the Han annalistic histories to the Confucian canon. The characters themselves became objects of reverence: inked waste paper bearing characters was burned ritually rather than discarded, a practice continuing into the twentieth century in some communities. Characters encode spatial orientation (上下左右), natural processes, and hierarchical relations in their component parts; this is not magic but a historical sedimentation of visual metaphor that repays careful semiotic analysis without recourse to mysticism.",
          zh: "西周青銅器銘文的主要功能，並非現代意義上的信息傳遞，而是紀念與奉獻——將王室賞賜、戰事功績與盟誓之辭鑄入一種意在超越當事人壽命的媒介之中，「子子孫孫永寶用」。銘文本身參與禮制：青銅器與其上的文字共同實現了君臣之義、祖孫之情。這種檔案功能——文字作為跨越世代的記憶與傳承技術——貫穿於甲骨占卜記錄、漢代編年史乃至儒家經典之中。文字本身成為崇敬的對象：書有文字的廢棄紙張須以焚燒處理，而非隨意丟棄，這一習俗在部分社群中延續至二十世紀。漢字的構件中編碼了方位（上下左右）、自然過程與等級關係；這並非魔法，而是視覺隱喻在歷史中積澱的結果，值得以嚴謹的符號學分析加以解讀，而無需訴諸神秘主義。",
        },
      },
    ],
    takeaways: [
      {
        en: "The classical concept of 文 (wén) fused “writing” and “pattern,” situating script within a cosmological order — a frame that shaped Chinese philosophy of language for two millennia but must be distinguished from empirical claims about script origins.",
        zh: "古典的「文」字將「書寫」與「紋理」融為一體，將文字置於宇宙秩序之中——這一框架塑造了中國語言哲學兩千年，但必須與關於文字起源的實證主張加以辨別。",
      },
      {
        en: "The Cangjie legend is a myth of cultural founding, not history; the doctrine of 正名 is a genuine philosophical position about the ethics of naming, not a mystical claim about language and reality.",
        zh: "「倉頡造字」是文化建構的神話，而非歷史記錄；「正名」學說是關於命名倫理的真實哲學立場，而非關於語言與實在之關係的神秘主義主張。",
      },
      {
        en: "Bronze inscriptions and other archival uses of writing show that early Chinese characters functioned as ritual and mnemonic technology — preserving oaths and royal acts across generations — a practice encoded in reverence for the written character as a cultural object.",
        zh: "青銅器銘文等書寫的檔案用途表明，早期漢字作為禮制工具與記憶技術而存在——將誓言與王命的效力延續至後世——這一實踐在文字崇拜中得到了文化的進一步強化。",
      },
    ],
  },
];
