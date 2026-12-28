export type Marking =
  | "golden-star"
  | "banana-leaf"
  | "green-ripple"
  | "eel-yellow"
  | "brow-stripe"
  | "fish-brain"
  | "red-silk";

/** 六種名硯的示意資料：只寫石材特徵，不對應任何實物或藏品。 */
export type Inkstone = {
  id: string;
  nameZh: string;
  nameEn: string;
  place: string;
  material: string;
  materialEn: string;
  /** 一眼怎麼認 */
  look: string;
  /** 容易弄錯的地方 */
  trap: string;
  hue: string;
  marking: Marking;
  /** 硯學頁錨點 */
  to: string;
};

export const famousStones: Inkstone[] = [
  {
    id: "she-jinxing",
    nameZh: "歙硯・金星羅紋",
    nameEn: "She Inkstone · Golden Star, Silk Grain",
    place: "江西婺源（古歙州）",
    material: "龍尾石，屬板岩",
    materialEn: "Longwei slate",
    look: "青黑色石面上散著金色小點，底下是絲織品般的細紋。側著光看，金星會閃。",
    trap: "金星有金屬反光；魚子紋只是深色小點，不會閃。",
    hue: "#4a5960",
    marking: "golden-star",
    to: "stone-she",
  },
  {
    id: "duan-jiaoye",
    nameZh: "端硯・蕉葉白",
    nameEn: "Duan Inkstone · Banana-Leaf White",
    place: "廣東肇慶（古端州）",
    material: "端石，沉積岩類",
    materialEn: "Duan stone",
    look: "紫色石頭上有一大片乾淨的淺白，像剛展開的芭蕉葉。",
    trap: "聽到「唐代大西洞」先存疑：大西洞的開採紀錄多屬明清以後。",
    hue: "#6a444e",
    marking: "banana-leaf",
    to: "stone-duan",
  },
  {
    id: "tao-lvyi",
    nameZh: "洮河硯・綠漪石",
    nameEn: "Taohe Inkstone · Green Ripple",
    place: "甘肅卓尼一帶",
    material: "洮河石",
    materialEn: "Taohe stone",
    look: "整塊石頭是綠色的，上面有深淺起伏的波紋，像風吹過水面。",
    trap: "綠色石頭不一定是洮河石。看波紋是否自然延伸到硯側。",
    hue: "#4a7363",
    marking: "green-ripple",
    to: "stone-tao",
  },
  {
    id: "chengni-shanyu",
    nameZh: "澄泥硯・鱔魚黃",
    nameEn: "Chengni Inkstone · Eel Yellow",
    place: "山西新絳（古絳州）等地",
    material: "河泥燒製，是陶不是石",
    materialEn: "Fired river silt",
    look: "溫暖的黃褐色，均勻細密，像鱔魚的肚皮。這是燒出來的顏色。",
    trap: "它沒有天然石紋。看到金星或石眼，就不是澄泥硯。",
    hue: "#a67c42",
    marking: "eel-yellow",
    to: "stone-chengni",
  },
  {
    id: "she-meizi",
    nameZh: "歙硯・眉子",
    nameEn: "She Inkstone · Brow Stripe",
    place: "江西婺源（古歙州）",
    material: "龍尾石，屬板岩",
    materialEn: "Longwei slate",
    look: "一道道兩頭尖、中間粗的黑紋，像畫出來的眉毛。",
    trap: "眉紋是石頭天生的，不是刻的。產地在今天的江西，不在安徽歙縣。",
    hue: "#525f63",
    marking: "brow-stripe",
    to: "stone-she",
  },
  {
    id: "duan-yunao",
    nameZh: "端硯・魚腦凍",
    nameEn: "Duan Inkstone · Fish-Brain Frost",
    place: "廣東肇慶（古端州）",
    material: "端石，沉積岩類",
    materialEn: "Duan stone",
    look: "硯堂中央一團白霧，邊緣鬆軟，像凍住的魚腦。",
    trap: "真的凍有深淺層次；補上去或畫上去的，只有一層白。",
    hue: "#6d4753",
    marking: "fish-brain",
    to: "stone-duan",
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
    years: "221 BC – AD 220",
    title: "硯之始興",
    body: "雲夢睡虎地秦墓已出土石硯。秦漢的墨多為小丸，要用「研子」壓著磨，所以早期的硯都是成對的工具。",
  },
  {
    era: "唐",
    eraEn: "Tang",
    years: "618–907",
    title: "名硯登場",
    body: "端石、歙石開採，箕形硯流行。《舊唐書》記柳公權評硯以青州石末為第一，可見當時端硯還不是公認的榜首。",
  },
  {
    era: "宋",
    eraEn: "Song",
    years: "960–1279",
    title: "文人案頭之巔",
    body: "歐陽修寫《硯譜》，米芾寫《硯史》，品硯成為學問。形制以抄手硯為代表，方正簡淨，底部可以伸手抄起。",
  },
  {
    era: "明",
    eraEn: "Ming",
    years: "1368–1644",
    title: "由器入藝",
    body: "文震亨《長物志》把硯列入書齋陳設來品評。隨形雕刻漸盛，硯銘蔚為風氣，硯從工具走向藝術品。",
  },
  {
    era: "清",
    eraEn: "Qing",
    years: "1644–1912",
    title: "皇室典藏",
    body: "康熙推崇松花石硯；乾隆四十三年（1778）敕編《西清硯譜》，收錄約二百四十方。民間則有高鳳翰《硯史》、紀曉嵐《閱微草堂硯譜》。",
  },
];

export type GalleryItem = {
  id: string;
  caption: string;
  height: number; // grid spans
  detail: string;
  body?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g01",
    caption: "硯堂・微觀",
    detail: "Macro · ink-pool patina",
    body: "硯堂是磨墨的平面。用久的老硯，石面會留下深淺不一的墨痕，斜著光看最清楚。",
    height: 2,
  },
  {
    id: "g02",
    caption: "石眼",
    detail: "Stone-eyes",
    body: "石眼是端硯的特徵：圓形、有瞳有暈，像一顆眼睛。輪廓清楚、瞳暈分明的稱「活眼」，最受珍視。",
    height: 1,
  },
  {
    id: "g03",
    caption: "硯銘",
    detail: "Inscription · carved words",
    body: "刻在硯上的文字叫硯銘，內容多半是勸勉、記事或贈人。字的邊緣太新太利，就要多看一眼。",
    height: 2,
  },
  {
    id: "g04",
    caption: "蕉葉白",
    detail: "Banana-leaf white",
    body: "端硯的名貴石品，成片淺白、乾淨均勻，像剛展開的芭蕉葉。",
    height: 1,
  },
  {
    id: "g05",
    caption: "案頭一景",
    detail: "Scholar's desk · dawn",
    body: "硯、紙、墨、筆——四物相須，缺一不成書。晨光自東窗斜射，硯面映出半縷光輝。",
    height: 2,
  },
  {
    id: "g06",
    caption: "宣紙與印",
    detail: "Xuan paper · vermilion seal",
    body: "新蓋朱印，硃砂泥色尚潤。宣紙吸墨，留印不化。",
    height: 1,
  },
  {
    id: "g07",
    caption: "雕工之微",
    detail: "Carving · the hidden edge",
    body: "宋代雕工以「藏鋒」為要——刀路不顯，線條乾淨。眉紋是石頭天生的，不是刻的；好的工匠懂得讓開它。",
    height: 2,
  },
  {
    id: "g08",
    caption: "魚腦凍",
    detail: "Fish-brain frost",
    body: "端石上偶見的一團白霧，邊緣鬆軟，像凍住的魚腦，是最名貴的石品之一。",
    height: 2,
  },
  {
    id: "g09",
    caption: "硯背款識",
    detail: "Verso · carved lines",
    body: "圖中八字「澀不留筆，滑不拒墨」出自蘇軾〈孔毅甫龍尾硯銘〉。款識最容易作假：刻了名人的字，不代表名人用過。",
    height: 2,
  },
  {
    id: "g10",
    caption: "墨色三層",
    detail: "Three layers · ground ink",
    body: "新墨、半乾、全乾——墨色於硯堂中如潮起潮落。第一層為書，第二層為畫，第三層為靜。",
    height: 1,
  },
];

export const fourTreasures = [
  { zh: "筆", en: "Brush", note: "湖筆・宣筆・羊毫狼毫" },
  { zh: "墨", en: "Ink Stick", note: "徽墨・松煙油煙" },
  { zh: "紙", en: "Paper", note: "宣紙・澄心堂" },
  { zh: "硯", en: "Inkstone", note: "端歙洮澄四大名硯" },
];
