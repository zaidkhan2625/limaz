import { licenses } from "@/lib/site";
import Reveal from "./Reveal";

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 17L17 7M8 7h9v9" /></svg>
);

// Flat at rest; on hover the page tilts in 3D, two paper sheets fan out behind it and the check pops forward (CSS).
export default function Licenses() {
  return (
    <section className="licenses">
      <div className="container">
        <Reveal className="lic-head">
          <svg className="lic-leaf" viewBox="0 0 40 40" aria-hidden>
            <path d="M20 34C9 30 6 20 8 8c10 3 14 12 12 26Z" fill="#2e7d32" />
            <path d="M20 34c11-4 14-14 12-26-10 3-14 12-12 26Z" fill="#4caf50" />
          </svg>
          <span className="eyebrow">Licensed &amp; registered</span>
          <h2>Our Certifications</h2>
          <p>Every license we hold. Tap any certificate to view it; originals are shared with verified buyers on request.</p>
        </Reveal>

        <div className="lic-grid">
          {licenses.map((l, i) => (
            <Reveal key={l.title} delay={0.12 * i} className="lic-card">
              <a className="lic-paper" href={l.image} target="_blank" rel="noopener" aria-label={`Open ${l.title} certificate`}>
                <span className="lic-sheet lic-sheet-1" aria-hidden />
                <span className="lic-sheet lic-sheet-2" aria-hidden />
                <span className="lic-page"><img src={l.image} alt={`${l.title} – ${l.issuer}`} loading="lazy" /></span>
                <span className="lic-check" aria-hidden><CheckIcon /></span>
              </a>
              <div className="lic-info">
                <span className="lic-issuer">{l.issuer}</span>
                <h3>{l.title}</h3>
                <dl>
                  {l.rows.map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
                <a className="lic-btn" href={l.image} target="_blank" rel="noopener">View certificate <ArrowIcon /></a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
