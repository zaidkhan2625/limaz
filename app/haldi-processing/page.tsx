import { PageBanner, Steps } from "@/components/Blocks";
import { haldiSteps } from "@/lib/site";
export const metadata = { title: "Haldi Processing" };
export default function Page() {
  return (
    <>
      <PageBanner title="Haldi Processing" />
      <section className="section alt"><div className="container">
        <div className="section-head"><span className="eyebrow">From farm to powder</span><h2>Haldi Processing Steps</h2></div>
        <Steps steps={haldiSteps} />
      </div></section>
    </>
  );
}
