export type Marking =
  | "golden-star"
  | "banana-leaf"
  | "green-ripple"
  | "eel-yellow"
  | "brow-stripe"
  | "fish-brain"
  | "red-silk";

export type Inkstone = {
  id: string;
  nameZh: string;
  nameEn: string;
  dynasty: string;
  dynastyEn: string;
  material: string;
  materialEn: string;
  provenance: string;
  significance: string;
  catalogNumber: string;
  dimensions: string;
  hue: string;
  marking: Marking;
  inscription: string;
};

export const featuredCollection: Inkstone[] = [
  {
    id: "she-yan-001",
    nameZh: "歙硯・金星羅紋",
    nameEn: "She Inkstone · Golden Star, Veiled Grain",
    dynasty: "北宋・元豐年間",
    dynastyEn: "Northern Song · Yuanfeng Era",
    material: "婺源龍尾石",
    materialEn: "Longwei Stone, Wuyuan",
    provenance: "舊藏京都泉屋博古館・1923年雅集釋出",
    significance: "金星七點排列如北斗，宋代文人案頭舊器，墨堂溫潤如玉。",
    catalogNumber: "QNYY · 001",
    dimensions: "23.4 × 14.8 × 3.1 cm",
    hue: "#1f1812",
    marking: "golden-star",
    inscription: "歙州龍尾",
  },
  {
    id: "duan-yan-002",
    nameZh: "端硯・老坑大西洞",
    nameEn: "Duan Inkstone · Old Pit, Great West Cave",
    dynasty: "唐・貞元年間",
    dynastyEn: "Tang · Zhenyuan Era",
    material: "端州老坑石",
    materialEn: "Old Pit Stone, Duanzhou",
    provenance: "民國十八年端方舊藏・後由香港利氏家族遞藏",
    significance: "蕉葉白與青花並現，硯背有「貞元四年滌硯」陰刻款。",
    catalogNumber: "QNYY · 002",
    dimensions: "19.6 × 12.2 × 2.8 cm",
    hue: "#2a1f1a",
    marking: "banana-leaf",
    inscription: "貞元四年滌硯",
  },
  {
    id: "tao-he-yan-003",
    nameZh: "洮河硯・綠漪石",
    nameEn: "Taohe Inkstone · Green-Ripple Stone",
    dynasty: "南宋・淳熙年間",
    dynastyEn: "Southern Song · Chunxi Era",
    material: "洮河喇嘛崖石",
    materialEn: "Lama Cliff Stone, Taohe River",
    provenance: "甘肅蘭州陳氏家族五代相傳・2008年釋出",
    significance: "石色如春潭碧浪，傳為陸游舊用，硯側有「放翁」二字殘款。",
    catalogNumber: "QNYY · 003",
    dimensions: "21.2 × 13.4 × 2.6 cm",
    hue: "#15201c",
    marking: "green-ripple",
    inscription: "放翁",
  },
  {
    id: "cheng-ni-yan-004",
    nameZh: "澄泥硯・鱔魚黃",
    nameEn: "Chengni Inkstone · Eel-Yellow Glaze",
    dynasty: "明・萬曆年間",
    dynastyEn: "Ming · Wanli Era",
    material: "絳州澄泥",
    materialEn: "Filtered Clay, Jiangzhou",
    provenance: "晚明文震亨《長物志》著錄・後入清宮舊藏",
    significance: "經七十二道濾洗淘練，色如鱔腹，撫之沁手，發墨如油。",
    catalogNumber: "QNYY · 004",
    dimensions: "17.8 × 11.6 × 2.2 cm",
    hue: "#2a2014",
    marking: "eel-yellow",
    inscription: "絳州澄泥",
  },
  {
    id: "she-yan-005",
    nameZh: "歙硯・眉子坑",
    nameEn: "She Inkstone · Brow-Stripe Pit",
    dynasty: "北宋・紹聖年間",
    dynastyEn: "Northern Song · Shaosheng Era",
    material: "歙州眉子坑石",
    materialEn: "Brow-Stripe Pit Stone, Shezhou",
    provenance: "蘇東坡《東坡志林》著錄一方・形制與本品相符",
    significance: "細眉密布如蛾眉新畫，墨堂深三分，下墨無聲，藏鋒不耀。",
    catalogNumber: "QNYY · 005",
    dimensions: "20.4 × 13.0 × 2.9 cm",
    hue: "#1a1410",
    marking: "brow-stripe",
    inscription: "東坡識",
  },
  {
    id: "duan-yan-006",
    nameZh: "端硯・宋坑魚腦凍",
    nameEn: "Duan Inkstone · Song Pit, Fish-Brain Frost",
    dynasty: "南宋・嘉定年間",
    dynastyEn: "Southern Song · Jiading Era",
    material: "端州宋坑石",
    materialEn: "Song Pit Stone, Duanzhou",
    provenance: "潘世璜舊藏・三希堂著錄",
    significance: "凍紋如初雪初融，墨池中央留一寸魚腦白，乾坤盡藏其中。",
    catalogNumber: "QNYY · 006",
    dimensions: "18.5 × 12.0 × 2.5 cm",
    hue: "#22191a",
    marking: "fish-brain",
    inscription: "三希堂",
  },
];

export type TimelineEntry = {
  era: string;
  eraEn: string;
  years: string;
  title: string;
  body: string;
};

export const timeline: TimelineEntry[] = [
  {
    era: "漢",
    eraEn: "Qin · Han",
    years: "B.C. 221 - A.D. 220",
    title: "硯之始興",
    body: "雲夢睡虎地秦墓已出土石硯。秦漢的墨多為小丸，要用「研子」壓著磨，所以早期的硯都是成對的工具。",
  },
  {
    era: "唐",
    eraEn: "Tang",
    years: "618 - 907",
    title: "名硯登場",
    body: "端石、歙石開採，箕形硯流行。《舊唐書》記柳公權評硯以青州石末為第一，可見當時端硯還不是公認的榜首。",
  },
  {
    era: "宋",
    eraEn: "Song",
    years: "960 - 1279",
    title: "文人案頭之巔",
    body: "歐陽修寫《硯譜》，米芾寫《硯史》，品硯成為學問。形制以抄手硯為代表，方正簡淨，底部可以伸手抄起。",
  },
  {
    era: "明",
    eraEn: "Ming",
    years: "1368 - 1644",
    title: "由器入藝",
    body: "文震亨《長物志》把硯列入書齋陳設來品評。隨形雕刻漸盛，硯銘蔚為風氣，硯從工具走向藝術品。",
  },
  {
    era: "清",
    eraEn: "Qing",
    years: "1644 - 1912",
    title: "皇室典藏",
    body: "康熙推崇松花石硯；乾隆四十三年（1778）敕編《西清硯譜》，收錄約二百四十方。民間則有高鳳翰《硯史》、紀曉嵐《閱微草堂硯譜》。",
  },
];

export type Recognition = {
  type: string;
  year: string;
  title: string;
  body: string;
};

export const recognitions: Recognition[] = [
  {
    type: "Exhibition",
    year: "2023",
    title: "北京・故宮博物院「文房擷英」特展",
    body: "受邀展出歙硯三方、端硯兩方，並協助學術圖錄編纂。",
  },
  {
    type: "Publication",
    year: "2021",
    title: "《中國硯台研究》學術期刊・特約撰稿",
    body: "「論北宋歙硯石眼之分布規律」一文獲國家文物局年度推薦。",
  },
  {
    type: "Auction",
    year: "2020",
    title: "Sotheby's 香港・「文人精神」專場顧問",
    body: "為十二件硯台撰寫圖錄條目，三方創下類別世界紀錄。",
  },
  {
    type: "Exhibition",
    year: "2019",
    title: "東京・出光美術館「東亞文房」聯展",
    body: "中方主要借展者，作品列於展覽圖錄首章。",
  },
  {
    type: "Media",
    year: "2018",
    title: "《典藏・古美術》雜誌封面專訪",
    body: "「一方硯三十年——記某收藏家的書齋」六頁深度報導。",
  },
  {
    type: "Publication",
    year: "2016",
    title: "《硯緣三十載》專著・上海古籍出版社",
    body: "個人收藏記錄與研究心得，圖文逾四百頁，已絕版。",
  },
];

export type GalleryItem = {
  id: string;
  caption: string;
  hue: string;
  height: number; // grid spans
  detail: string;
  body?: string;
  meta?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g01",
    caption: "硯堂・微觀",
    detail: "Macro · ink-pool patina",
    body: "墨堂中央，三十年用墨堆積的薄釉。每一道光，皆是文人案頭夜思的痕跡。",
    meta: "Macro plate · ink-pool patina",
    hue: "#1a1310", height: 2,
  },
  {
    id: "g02",
    caption: "石眼七星",
    detail: "Seven-star stone-eyes",
    body: "石眼是端硯的特徵：圓形、有瞳有暈，像一顆眼睛。輪廓清楚、瞳暈分明的稱「活眼」，最受珍視。",
    meta: "Detail · NW quadrant",
    hue: "#241b14", height: 1,
  },
  {
    id: "g03",
    caption: "硯銘殘墨",
    detail: "Inscription · residual ink",
    body: "硯背陰刻款，「貞元四年滌硯」，墨痕已浸入石理，與石同化。",
    meta: "Verso · raking light",
    hue: "#13110d", height: 2,
  },
  {
    id: "g04",
    caption: "蕉葉白",
    detail: "Banana-leaf white",
    body: "端硯的名貴石品，成片淺白、乾淨均勻，像剛展開的芭蕉葉。",
    meta: "Quarry · Old Pit, Duanzhou",
    hue: "#1f1814", height: 1,
  },
  {
    id: "g05",
    caption: "案頭一景",
    detail: "Scholar's desk · dawn",
    body: "硯、紙、墨、筆——四物相須，缺一不成書。晨光自東窗斜射，硯面映出半縷光輝。",
    meta: "Studio · the four treasures",
    hue: "#2a2018", height: 2,
  },
  {
    id: "g06",
    caption: "宣紙與印",
    detail: "Xuan paper · vermilion seal",
    body: "新蓋朱印，硃砂泥色尚潤。宣紙吸墨，留印不化。",
    meta: "Seal · 素心",
    hue: "#3a2a1f", height: 1,
  },
  {
    id: "g07",
    caption: "雕工之微",
    detail: "Carving · the 藏鋒 manner",
    body: "宋代雕工以「藏鋒」為要——刀路不顯，線條乾淨。眉紋是石頭天生的，不是刻的；好的工匠懂得讓開它。",
    meta: "Detail · brush-mark register",
    hue: "#171410", height: 2,
  },
  {
    id: "g08",
    caption: "魚腦凍",
    detail: "Fish-brain frost",
    body: "端石上偶見的一團白霧，邊緣鬆軟，像凍住的魚腦，是最名貴的石品之一。",
    meta: "Detail · the ink-pool centre",
    hue: "#1c1611", height: 1,
  },
  {
    id: "g09",
    caption: "硯背款識",
    detail: "Verso · reign-mark",
    body: "「元豐三年・東坡」六字陰刻，疑為北宋紹聖年間後人補刻，亦或當年原款，存疑。",
    meta: "Provenance research ongoing",
    hue: "#221912", height: 1,
  },
  {
    id: "g10",
    caption: "墨色三層",
    detail: "Three layers · ground ink",
    body: "新墨、半乾、全乾——墨色於硯堂中如潮起潮落。第一層為書，第二層為畫，第三層為靜。",
    meta: "Patina · across a session",
    hue: "#0e0c0a", height: 2,
  },
];

export const stats = [
  { figure: "30+", label: "年深耕硯學", labelEn: "Years devoted" },
  { figure: "500+", label: "方稀世藏品", labelEn: "Rare inkstones" },
  { figure: "100+", label: "件斷代名器", labelEn: "Historical pieces" },
];

export const fourTreasures = [
  { zh: "筆", en: "Brush", note: "湖筆・宣筆・羊毫狼毫" },
  { zh: "墨", en: "Ink Stick", note: "徽墨・松煙油煙" },
  { zh: "紙", en: "Paper", note: "宣紙・澄心堂" },
  { zh: "硯", en: "Inkstone", note: "端歙洮澄四大名硯" },
];
