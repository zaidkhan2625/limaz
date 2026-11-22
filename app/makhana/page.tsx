import { PageBanner, ProductGrid } from "@/components/Blocks";
import { company, makhanaProducts } from "@/lib/site";
export const metadata = { title: "Makhana Products", description: "Raw Fox Nuts, Loose Makhana, Phool Makhana, Round Phool Makhana and Makhana Flake from Katihar, Bihar." };
export default function Makhana() {
  return (
    <>
      <PageBanner title="Makhana" crumb="Product – Makhana" />
      <section className="section"><div className="container">
        <div className="section-head"><span className="eyebrow">Our range</span><h2>Product – Makhana</h2><p>{company.about}</p></div>
        <ProductGrid products={makhanaProducts} />
      </div></section>
    </>
  );
}
