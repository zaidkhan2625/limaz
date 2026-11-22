import HeroSlider from "@/components/HeroSlider";
import Reveal from "@/components/Reveal";
import { AboutIntro, ProductGrid, VisionMission } from "@/components/Blocks";
import TrustBand from "@/components/TrustBand";
import Licenses from "@/components/Licenses";
import { featuredProducts } from "@/lib/site";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <section className="section"><div className="container"><Reveal><AboutIntro /></Reveal></div></section>
      <section className="section alt">
        <div className="container">
          <Reveal><div className="section-head"><span className="eyebrow">What we offer</span><h2>Limaz Products</h2><p>Premium Makhana and Turmeric, grown and processed in Katihar, Bihar.</p></div></Reveal>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>
      <TrustBand />
      <section className="section alt">
        <div className="container">
          <Reveal><div className="section-head"><span className="eyebrow">Who we are</span><h2>Vision &amp; Mission</h2></div></Reveal>
          <Reveal delay={0.1}><VisionMission /></Reveal>
        </div>
      </section>
      <Licenses />
    </>
  );
}
