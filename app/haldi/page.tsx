import { PageBanner, ProductGrid } from "@/components/Blocks";
import { haldiProducts } from "@/lib/site";
export const metadata = { title: "Turmeric (Haldi) Products", description: "Turmeric Powder, Kasturi Turmeric, Natural Turmeric, Turmeric Finger and Roots from Limaz Enterprises." };
export default function Haldi() {
  return (
    <>
      <PageBanner title="Turmeric (Haldi)" crumb="Product – Turmeric (Haldi)" />
      <section className="section"><div className="container">
        <div className="section-head"><span className="eyebrow">Our range</span><h2>Product – Turmeric (Haldi)</h2><p>Pure, bright and aromatic turmeric from our own farm – as powder, fingers and roots.</p></div>
        <ProductGrid products={haldiProducts} />
      </div></section>
    </>
  );
}
