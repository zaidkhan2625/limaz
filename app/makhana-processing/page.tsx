import { PageBanner, Steps } from "@/components/Blocks";
import Reveal from "@/components/Reveal";
import { makhanaIntro, makhanaSteps } from "@/lib/site";

export const metadata = { title: "Makhana Processing" };

export default function Page() {
  return (
    <>
      <PageBanner title="Makhana Processing" />
      <section className="section alt"><div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">From pond to pack</span>
          <h2>Makhana Processing Steps</h2>
          <p>{makhanaIntro}</p>
        </Reveal>
        <Steps steps={makhanaSteps} />
      </div></section>
    </>
  );
}
