import { PageBanner } from "@/components/Blocks";
import Lightbox from "@/components/Lightbox";
import { documents } from "@/lib/site";
export const metadata = { title: "Documents & Certificates" };
export default function Docs() {
  return (
    <>
      <PageBanner title="Documents" />
      <section className="section alt"><div className="container">
        <div className="section-head"><span className="eyebrow">Registered &amp; certified</span><h2>Our Documents</h2><p>Click any certificate to view it full size.</p></div>
        <Lightbox className="docs" render="doc" items={documents.map((d) => ({ src: d.image, title: d.title }))} />
      </div></section>
    </>
  );
}
