import About from "@/components/About";
import ArtOfInkstones from "@/components/ArtOfInkstones";
import Consultation from "@/components/Consultation";
import FeaturedCollection from "@/components/FeaturedCollection";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Recognition from "@/components/Recognition";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <SectionDivider chapter="II · The Collector" zh="關 於 藏 家" />
      <About />
      <SectionDivider chapter="III · Featured" zh="館 藏 選 粹" />
      <FeaturedCollection />
      <SectionDivider chapter="IV · Essay" zh="硯 之 為 學" />
      <ArtOfInkstones />
      <SectionDivider chapter="V · Plates" zh="影 像 志" />
      <Gallery />
      <SectionDivider chapter="VI · Record" zh="學 界 與 市 場" />
      <Recognition />
      <SectionDivider chapter="VII · Consult" zh="藏 硯 交 流" />
      <Consultation />
      <Footer />
    </main>
  );
}

function SectionDivider({ chapter, zh }: { chapter: string; zh: string }) {
  return (
    <div className="relative px-6 md:px-10">
      <div className="mx-auto max-w-[1480px] flex items-center gap-6 py-10 text-[var(--fg-faint)]">
        <span className="block w-12 rule" />
        <span className="font-display italic text-[11px] tracking-[0.35em]">{chapter}</span>
        <span className="block flex-1 rule" />
        <span className="font-han text-[11px] tracking-[0.5em]">{zh}</span>
        <span className="block w-12 rule" />
      </div>
    </div>
  );
}
