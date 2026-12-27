import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { InkstoneArt } from "@/components/Inkstone";
import Nav from "@/components/Nav";
import { withBase } from "@/lib/path";

export const metadata: Metadata = { title: "找不到這一頁 · 樂觀堂 Lak Arts", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="mx-auto grid max-w-[1100px] items-center gap-12 px-6 pb-24 pt-32 md:grid-cols-2 md:px-10 md:pt-44">
        <div className="stage"><InkstoneArt hue="#4a5960" form="oval" marking="golden-star" detail="medium" /></div>
        <div>
          <h1 className="font-semi text-[clamp(2rem,4vw,3rem)] leading-[1.3]">這一頁磨不出墨來</h1>
          <p className="learn-p mt-5">網址可能打錯了，或是頁面已經搬走。</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={withBase("/")} className="btn-primary">回首頁</a>
            <a href={withBase("/learn")} className="btn-primary">從零認識硯</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
