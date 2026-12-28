import { glossary } from "@/lib/glossary";
import { figures, references } from "@/lib/learn";
import { EMAIL } from "@/lib/path";
import About from "@/components/About";
import ArtOfInkstones from "@/components/ArtOfInkstones";
import BackToTop from "@/components/BackToTop";
import ChapterMark from "@/components/ChapterMark";
import Consultation from "@/components/Consultation";
import FamousStones from "@/components/FamousStones";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main" className="relative">
      <ScrollProgress />
      <Hero />

      <ChapterMark
        numeral="貳"
        roman="II"
        zh="關於本站"
        en="About · why this site exists"
      />
      <About
        stats={[
          { figure: figures.length, label: "種石品圖解", labelEn: "Stone patterns illustrated" },
          { figure: glossary.length, label: "個術語白話解釋", labelEn: "Terms in plain words" },
          { figure: references.length, label: "筆參考資料", labelEn: "Sources listed" },
        ]}
      />

      <ChapterMark
        numeral="參"
        roman="III"
        zh="名硯圖解"
        en="Six famous kinds · an illustrated guide"
      />
      <FamousStones />

      <ChapterMark
        numeral="肆"
        roman="IV"
        zh="硯之為學"
        en="The Essay · how a stone becomes a vessel for ink"
      />
      <ArtOfInkstones />

      <ChapterMark
        numeral="伍"
        roman="V"
        zh="影像志"
        en="Plates · the macro of the desk"
      />
      <Gallery />

      {EMAIL && (
        <>
      <ChapterMark
        numeral="陸"
        roman="VI"
        zh="藏硯交流"
        en="Correspondence · between connoisseurs"
      />
      <Consultation />
        </>
      )}

      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
