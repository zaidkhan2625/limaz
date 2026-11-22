import { AboutIntro, PageBanner, ProductGrid } from "@/components/Blocks";
import TrustBand from "@/components/TrustBand";
import { featuredProducts } from "@/lib/site";
export const metadata = { title: "About Us" };
export default function About() {
  return (
    <>
      <PageBanner title="About Us" />
      <section className="section"><div className="container"><AboutIntro full /></div></section>
      <section className="section alt"><div className="container">
        <div className="section-head"><span className="eyebrow">What we offer</span><h2>Limaz Products</h2></div>
        <ProductGrid products={featuredProducts} />
      </div></section>
      <TrustBand />
    </>
  );
}
