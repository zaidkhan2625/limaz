import { PageBanner } from "@/components/Blocks";
import FaceMasks from "@/components/FaceMasks";
import Reveal from "@/components/Reveal";
import { kasturiIntro, kasturiProcess, kasturiTraits } from "@/lib/site";

export const metadata = { title: "Kasturi Haldi (Wild Turmeric) Processing" };

export default function Page() {
  return (
    <>
      <PageBanner title="Kasturi Haldi Processing" />
      <section className="section alt"><div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Wild Turmeric</span>
          <h2>Kasturi Haldi (Wild Turmeric)</h2>
          <p>{kasturiIntro}</p>
        </Reveal>
        <Reveal className="process-list">
          <h3>Processing Steps:</h3>
          <ol>
            {kasturiProcess.map((s, i) => (
              <li key={s.title}><span className="process-num">{i + 1}</span><p><strong>{s.title}:</strong> {s.text}</p></li>
            ))}
          </ol>
        </Reveal>
      </div></section>
      <FaceMasks />
      <section className="section"><div className="container">
        <Reveal className="section-head"><h2>Key Characteristics of Processed Kasturi Haldi</h2></Reveal>
        <div className="mini-cards">
          {kasturiTraits.map((t, i) => (
            <Reveal className="mini" key={t.title} delay={0.1 * i}>
              <span className="mini-num">{i + 1}</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Reveal>
          ))}
        </div>
      </div></section>
    </>
  );
}
