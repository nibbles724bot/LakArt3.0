import { OG_IMAGE, SITE_URL, withBase } from "@/lib/path";
import type { Metadata } from "next";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import Anatomy from "@/components/learn/Anatomy";
import ChapterNav from "@/components/learn/ChapterNav";
import DepthToggle from "@/components/learn/DepthToggle";
import Expert from "@/components/learn/Expert";
import FigureAtlas from "@/components/learn/FigureAtlas";
import FormDrawing from "@/components/learn/FormDrawing";
import QuizList from "@/components/learn/QuizList";
import Sketch, { DeskScene, DeskSceneMobile } from "@/components/learn/Sketch";
import Gloss from "@/components/Gloss";
import { InkstoneArt } from "@/components/Inkstone";
import {
  buying, careRules, compare, classics, criteria, forms, grindingSteps, references, stones,
} from "@/lib/learn";
import { glossary } from "@/lib/glossary";

const TITLE = "硯學入門：從零看懂一方硯台 · Lak Arts";
const DESCRIPTION =
  "硯台是什麼、怎麼磨墨、端硯歙硯怎麼分、石眼金星是什麼、怎麼挑不會買錯。新手讀主文，行家讀細註與出處。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/learn` },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", locale: "zh_TW", url: `${SITE_URL}/learn`, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "硯學入門：從零看懂一方硯台",
  description: DESCRIPTION,
  inLanguage: "zh-Hant",
  mainEntityOfPage: `${SITE_URL}/learn`,
  image: OG_IMAGE,
  dateModified: "2026-12-27",
  publisher: { "@type": "Organization", name: "Lak Arts" },
};

function Chapter({ id, title, lead, children }: { id: string; title: string; lead: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-[var(--rule-strong)] py-16 md:py-20">
      <h2 id={`${id}-h`} className="font-han text-[clamp(1.7rem,3vw,2.4rem)] font-medium leading-[1.35]">
        {title.split(/(?<=：)/).map((t) => <span key={t} className="inline-block">{t}</span>)}
      </h2>
      <p className="learn-p mt-4 max-w-[38em]">{lead}</p>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function LearnPage() {
  return (
    <>
      <Nav />
      <main id="main" className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollProgress />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <header className="pb-14 pt-32 md:pb-20 md:pt-44">
          <h1 className="font-han text-[clamp(2.2rem,5.6vw,4.4rem)] font-medium leading-[1.25] text-balance">
            從零看懂一方硯台
          </h1>
          <p className="learn-p mt-6 max-w-[34em]">
            沒碰過硯台，照順序讀主文就好，不需要任何基礎。已經入門的話，把「行家細讀」全部展開，裡面是出處、爭議和容易被說錯的地方。
          </p>
          <div className="mt-8"><DepthToggle /></div>
        </header>

        <div className="lg:grid lg:grid-cols-[190px_1fr] lg:gap-16">
          <ChapterNav />

          <div className="min-w-0">
            <Chapter id="what" title="硯是什麼：古人的墨水製造機"
              lead="以前沒有瓶裝墨水。墨是一塊硬硬的黑條，要加水在石頭上磨，磨出來的黑色液體才能寫字。那塊石頭，就是硯。">
              <DeskScene />
              <DeskSceneMobile />
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <p className="learn-p">
                  筆、墨、紙、硯合稱文房四寶。筆會禿，墨會用完，紙會寫掉，只有硯留得下來。一方硯可以陪一個人一輩子，再傳給下一代，所以文人對它的感情特別深，會替它取名，也會在上面刻字。
                </p>
                <p className="learn-p">
                  看硯台可以很簡單：先問它<strong>好不好用</strong>，再看<strong>石頭漂不漂亮</strong>，最後才是<strong>刻得好不好、誰用過</strong>。北宋書法家米芾就是這個順序。
                </p>
              </div>
              <Expert>
                米芾《硯史》：「石理發墨為上，色次之，形製工拙又其次。」市場的價格順序常常剛好相反，坑口、石品和名款排在前面。兩套標準都有道理，但要知道自己正在用哪一套。
              </Expert>
            </Chapter>

            <Chapter id="parts" title="看懂一方硯：六個部位"
              lead="點編號或名稱，看每個部位做什麼用。記住硯堂和硯池兩個就夠聊天了。">
              <Anatomy />
            </Chapter>

            <Chapter id="use" title="磨墨與保養" lead="第一次磨墨，五個步驟。整個過程大約需要幾分鐘，慢就對了。">
              <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {grindingSteps.map((s, i) => (
                  <li key={s.title}>
                    <Sketch id={`step-${i + 1}`} label={`步驟 ${i + 1}：${s.title}`} />
                    <h3 className="mt-4 font-han text-title"><span className="numeral mr-3 text-[var(--gold)]">{i + 1}</span>{s.title}</h3>
                    <p className="learn-p mt-2">{s.body}</p>
                  </li>
                ))}
              </ol>
              <h3 className="mt-12 font-han text-title">保養只有六條</h3>
              <ul className="mt-5 grid gap-x-10 md:grid-cols-2">
                {[true, false].map((ok) => (
                  <li key={String(ok)}>
                    <p className={`font-han text-copy ${ok ? "text-[var(--gold)]" : "text-[var(--danger)]"}`}>{ok ? "可以" : "不要"}</p>
                    <ul className="mt-2 mb-6">
                      {careRules.filter((r) => r.ok === ok).map((r) => (
                        <li key={r.t} className="learn-p border-t border-[var(--rule)] py-3">{r.t}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <Expert>
                古人洗硯用絲瓜瓤、蓮房這類植物纖維，忌用硬紙與刀刻。現成墨汁含防腐劑和較多的膠，乾掉後更難清，老硯最好只用墨條。宿墨並非一無是處，有些畫家專取它散開的墨韻，只是要另備一方硯，別拿好硯來養。
              </Expert>
            </Chapter>

            <Chapter id="good" title="什麼是好硯：四個動作就能試"
              lead="好硯的難處在於兩件互相矛盾的事要同時成立：夠利，才磨得動墨；夠細，才不傷筆。">
              <dl className="grid gap-px border border-[var(--rule)] bg-[var(--rule)] md:grid-cols-2">
                {criteria.map((c) => (
                  <div key={c.name} className="bg-[var(--bg)] p-6 md:p-8">
                    <dt><Sketch id={`test-${c.name}`} label={`${c.name}示意圖`} className="max-w-[260px]" /></dt>
                    <dt className="mt-5 font-han text-head">{c.name}<span className="ml-3 text-label text-[var(--gold)]">{c.sub}</span></dt>
                    <dd className="learn-p mt-3">{c.plain}</dd>
                    <dd className="learn-p mt-3"><strong>好的表現：</strong>{c.good}。</dd>
                  </div>
                ))}
              </dl>
              <blockquote className="mt-10 border-l-2 border-[var(--gold)] pl-6">
                <p className="font-han text-title leading-[1.8]">「澀不留筆，滑不拒墨。」</p>
                <footer className="learn-p mt-1">蘇軾硯銘。八個字說完好硯：有阻力，但不卡筆；夠光滑，但咬得住墨。</footer>
              </blockquote>
              <Expert>
                「下墨」與「發墨」在賣場常被混用，實際上可能互相衝突。礦物學給了一個合理的解釋：硯石以柔軟的絹雲母為底，細小堅硬的石英散布其間，形成鋒芒。石英太粗，下墨快而墨粗；太少，則久磨不黑。硯用久了鋒芒會鈍，可以用極細的水砂紙輕輕重新開鋒，但有年份的老硯請先問過專業的人再動手。
              </Expert>
            </Chapter>

            <Chapter id="stones" title="名硯與產地"
              lead="最常聽到的是「四大名硯」：端、歙、洮河、澄泥。先記顏色最快：端是紫，歙是青黑，洮河是綠，澄泥是燒出來的黃褐。">
              <div className="mb-14">
                <h3 className="font-han text-title text-[var(--gold)]">一張表分清四大名硯</h3>
                <ul className="mt-4 grid gap-px border border-[var(--rule)] bg-[var(--rule)] sm:grid-cols-2 xl:grid-cols-4">
                  {compare.map((c) => (
                    <li key={c.name} className="bg-[var(--bg)] p-5">
                      <p className="flex items-center gap-3 font-han text-title">
                        <span aria-hidden className="h-6 w-6 shrink-0" style={{ background: stones.find((s) => s.name === c.name)?.color }} />
                        <a href={`#${"stone-" + stones.find((s) => s.name === c.name)?.id}`} className="inline-flex min-h-[44px] items-center hover:text-[var(--accent-text)]">{c.name}</a>
                      </p>
                      <dl className="learn-p mt-2 grid gap-2">
                        {([["顏色", c.color], ["先看", c.look], ["材質", c.made], ["別弄錯", c.trap]] as const).map(([k, v]) => (
                          <div key={k}><dt className="text-meta text-[var(--fg-faint)]">{k}</dt><dd className="text-[var(--fg)]">{v}</dd></div>
                        ))}
                      </dl>
                    </li>
                  ))}
                </ul>
              </div>
              {(["四大名硯", "另外三方"] as const).map((tag) => (
                <div key={tag} className="mb-14 last:mb-0">
                  <h3 className="font-han text-title text-[var(--gold)]">{tag === "四大名硯" ? tag : "另外三方也該認識"}</h3>
                  <ul className="mt-4 border-t border-[var(--rule)]">
                    {stones.filter((s) => s.tag === tag).map((s) => (
                      <li key={s.id} id={`stone-${s.id}`} className="scroll-mt-28 grid gap-5 border-b border-[var(--rule)] py-8 md:grid-cols-[15rem_1fr] md:gap-8">
                        <div>
                          <div className="stage mb-4 max-w-[260px] md:max-w-none">
                            <InkstoneArt hue={s.color} form={s.form} marking={s.marking} showInk detail="medium" />
                          </div>
                          <h4 className="font-han text-head leading-tight">{s.name}</h4>
                          <p className="mt-2 font-han text-meta leading-[1.8] text-[var(--fg-muted)]">
                            {s.reading}<br />{s.place}<br />{s.material}
                          </p>
                        </div>
                        <div>
                          <p className="font-han text-lead leading-[1.7]">{s.oneLine}</p>
                          <p className="learn-p mt-2">{s.plain}</p>
                          <Expert><Gloss skip={s.name}>{s.expert}</Gloss></Expert>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Expert>
                「四大名硯」不是唐代就有的定論。《舊唐書》記柳公權評硯，「以青州石末為第一」，絳州黑硯次之，沒有提端硯；唐人看重虢州澄泥，北宋又有人力推紅絲石。名單是歷代慢慢收斂出來的，紅絲硯與澄泥硯誰該入列，至今仍有人爭。
              </Expert>
            </Chapter>

            <Chapter id="figures" title="石品圖鑑：石頭上的天然花紋"
              lead="「石品」指硯石天生的紋理和色斑，不是畫的，也不是刻的。古人替每一種都取了名字。以下是抓特徵用的示意圖，實物變化更多，不能拿來鑑定。">
              <FigureAtlas />
            </Chapter>

            <Chapter id="forms" title="形制兩千年：硯為什麼長這樣"
              lead="硯的樣子跟著兩件事改變：墨長什麼樣子，還有人坐在哪裡寫字。">
              <ol className="grid gap-x-10 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
                {forms.map((f) => (
                  <li key={f.id} id={`form-${f.id}`} className="scroll-mt-32">
                    <FormDrawing id={f.id} name={f.name} />
                    <p className="mt-5 font-han text-label text-[var(--gold)]">{f.era}<span className="ml-3 text-[var(--fg-muted)]">{f.years}</span></p>
                    <h3 className="mt-1 font-han text-title">{f.name}</h3>
                    <p className="learn-p mt-2">{f.plain}</p>
                    <Expert><Gloss skip={f.name}>{f.expert}</Gloss></Expert>
                  </li>
                ))}
              </ol>
            </Chapter>

            <Chapter id="buy" title="挑硯與辨偽" lead="第一方硯的目標是「好用、不後悔」。先練眼力，再談收藏。">
              <ul className="grid gap-x-12 md:grid-cols-2">
                {buying.map((b, i) => (
                  <li key={b.t} className="grid gap-4 border-t border-[var(--rule)] py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <Sketch id={`buy-${i}`} label={`${b.t}示意圖`} className="max-w-[260px] self-start" />
                    <div>
                      <h3 className="font-han text-lead">{b.t}</h3>
                      <p className="learn-p mt-2"><Gloss>{b.b}</Gloss></p>
                    </div>
                  </li>
                ))}
              </ul>
              <Expert>
                斷代時把線索分開判斷：石料的坑口、硯的形制、雕刻的刀工、銘文的字體與內容、使用磨耗，各自指向哪個年代？彼此矛盾時，以最晚的那一項為準。石料開採的年代是最硬的上限，坑口還沒開，就不可能有那個坑的硯。
              </Expert>
            </Chapter>

            <Chapter id="words" title="小詞典：看到就能查" lead="先補上前面沒講到的詞。內文裡有點狀底線的詞，點下去就會跳出解釋。">
              <dl className="grid gap-x-12 md:grid-cols-2">
                {glossary.filter((g) => g.to === "words").map((g) => (
                  <div key={g.t} className="border-t border-[var(--rule)] py-4">
                    <dt className="font-han text-lead">{g.t}{g.alias && g.alias[0].length > 1 && <span className="ml-3 text-label text-[var(--fg-muted)]">也寫作{g.alias[0]}</span>}</dt>
                    <dd className="learn-p mt-1">{g.def}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-12 font-han text-title">前面講過的，直接跳去看圖</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {glossary.filter((g) => g.to !== "words").map((g) => (
                  <li key={g.t}><a href={`#${g.to}`} className="inline-flex min-h-[44px] items-center border border-[var(--rule)] px-4 font-han text-copy text-[var(--fg-muted)] transition-colors hover:border-[var(--gold)] hover:text-[var(--fg)]">{g.t}</a></li>
                ))}
              </ul>
            </Chapter>

            <Chapter id="quiz" title="考考自己" lead="十題是非題，前五題給新手，後五題連行家也可能答錯。">
              <QuizList />
            </Chapter>

            <Chapter id="books" title="延伸閱讀" lead="古人寫硯的書大多很短，網路上就讀得到原文。">
              <ul className="border-t border-[var(--rule)]">
                {classics.map((c) => (
                  <li key={c.t} className="grid gap-1 border-b border-[var(--rule)] py-5 md:grid-cols-[15rem_1fr] md:gap-8">
                    <p className="font-han text-lead">{c.t}<span className="block text-meta text-[var(--fg-muted)]">{c.w}</span></p>
                    <p className="learn-p">{c.n}</p>
                  </li>
                ))}
              </ul>
              <details className="expert mt-8">
                <summary>本頁參考資料</summary>
                <ul className="expert-body">
                  {references.map((r) => (
                    <li key={r.u}>
                      <a href={r.u} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-[var(--gold)]">{r.t}</a>
                      <span>：{r.for}</span>
                    </li>
                  ))}
                </ul>
              </details>
              <p className="mt-12"><a href={withBase("/#collection")} className="btn-primary">去看六種名硯</a></p>
            </Chapter>
          </div>
        </div>
      </div>

      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
