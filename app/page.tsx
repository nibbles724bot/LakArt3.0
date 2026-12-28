import { EMAIL } from "@/lib/path";
import About from "@/components/About";
import ArtOfInkstones from "@/components/ArtOfInkstones";
import BackToTop from "@/components/BackToTop";
import ChapterMark from "@/components/ChapterMark";
import Consultation from "@/components/Consultation";
import FeaturedCollection from "@/components/FeaturedCollection";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Recognition from "@/components/Recognition";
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
        zh="關於藏家"
        en="Of the Collector · a life upon a single desk"
      />
      <About />

      <ChapterMark
        numeral="參"
        roman="III"
        zh="館藏選粹"
        en="Featured · six masterworks selected from the archive"
      />
      <FeaturedCollection />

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

      <ChapterMark
        numeral="陸"
        roman="VI"
        zh="海內共見"
        en="Recognition · in scholarship and on the floor"
      />
      <Recognition />

      {EMAIL && (
        <>
      <ChapterMark
        numeral="柒"
        roman="VII"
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
