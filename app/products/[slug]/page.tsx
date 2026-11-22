import Link from "next/link";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/Blocks";
import Reveal from "@/components/Reveal";
import { company, farmFaqs, farmHighlights, findProduct, productRanges, productSlug } from "@/lib/site";

// Static export: one page per Makhana / Haldi product.
export const dynamicParams = false;
export function generateStaticParams() {
  return productRanges.flatMap((r) => r.products.map((p) => ({ slug: productSlug(p.name) })));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const found = findProduct((await params).slug);
  if (!found) return {};
  const { product } = found;
  return { title: product.name, description: product.detail?.[0] ?? `${product.name} from ${company.name}, Katihar, Bihar.` };
}

export default async function ProductPage({ params }: Props) {
  const found = findProduct((await params).slug);
  if (!found) notFound();
  const { product, range } = found;
  const related = range.products.filter((p) => p !== product);

  return (
    <>
      <PageBanner title={product.name} crumb={`${range.label} › ${product.name}`} />
      <section className="section">
        <div className="container pd-grid">
          <div className="pd-main">
            <Reveal><h2 className="pd-title">{product.name}</h2></Reveal>
            <div className="pd-intro">
              <Reveal className="pd-photo"><img src={product.image} alt={`${product.name} – ${company.name}, Katihar`} /></Reveal>
              <Reveal delay={0.1} className="pd-text">
                {(product.detail ?? [product.desc ?? `Premium ${product.name} from our own farm in Katihar, Bihar.`]).map((para) => <p key={para}>{para}</p>)}
              </Reveal>
            </div>

            <Reveal className="pd-farm">
              <h3>Straight from our farm</h3>
              <ul>{farmHighlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </Reveal>

            <Reveal className="pd-faqs">
              <h2>FAQs of {product.name}:</h2>
              {[...(product.faqs ?? []), ...farmFaqs].map((f) => (
                <div className="pd-faq" key={f.q}>
                  <h3>Q: {f.q}</h3>
                  <p><strong>A:</strong> {f.a}</p>
                </div>
              ))}
            </Reveal>

            <Link className="profile-back" href={range.href}>← Back to {range.label}</Link>
          </div>

          <aside className="pd-side">
            <h3>Related Products</h3>
            <ul>
              {related.map((p) => (
                <li key={p.name}>
                  <Link href={`/products/${productSlug(p.name)}/`}>
                    <img src={p.image} alt={p.name} loading="lazy" />
                    <span><strong>{p.name}</strong><em>View</em></span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
