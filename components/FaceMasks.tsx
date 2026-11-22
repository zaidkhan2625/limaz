import Link from "next/link";
import { faceMasks, IMG, maskSteps, maskWarning, type MaskIcon } from "@/lib/site";
import Reveal from "./Reveal";

// Flat ingredient icons, 48×48.
const icons: Record<MaskIcon, React.ReactNode> = {
  turmeric: (
    <>
      <rect x="22" y="24" width="4" height="19" rx="2" fill="#e6d3a6" />
      <ellipse cx="24" cy="16" rx="8.5" ry="10.5" fill="#e3a21a" />
      <circle cx="21" cy="13" r="1.2" fill="#a9670c" /><circle cx="26.5" cy="17" r="1.2" fill="#a9670c" /><circle cx="22" cy="20" r="1" fill="#a9670c" />
    </>
  ),
  honey: (
    <>
      <path d="M28 21L33 9l5-1.5" fill="none" stroke="#9a6a3a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M9 22h30a15 15 0 0 1-30 0z" fill="#f0a52a" />
      <path d="M9 22h30" stroke="#d98a12" strokeWidth="2" />
    </>
  ),
  orange: (
    <>
      <path d="M5 33a19 19 0 0 1 38 0z" fill="#f5a623" />
      <path d="M9 33a15 15 0 0 1 30 0z" fill="#ffc24d" />
      <path d="M24 33L24 18M24 33L13 22.5M24 33L35 22.5M24 33L10 29M24 33L38 29" stroke="#f5a623" strokeWidth="1.6" />
      <rect x="4" y="32" width="40" height="3" rx="1.5" fill="#e48d10" />
    </>
  ),
  aloe: (
    <>
      <path d="M24 42C21 30 16 18 9 8c9 6 14 18 15 34z" fill="#3a9a4f" />
      <path d="M24 42c3-12 8-24 15-34-9 6-14 18-15 34z" fill="#2e8b45" />
      <path d="M24 42c-1-12 0-24 2-36 3 12 2 24-2 36z" fill="#4caf63" />
      <ellipse cx="24" cy="42" rx="8" ry="2" fill="#d8ead9" />
    </>
  ),
  lemon: (
    <>
      <circle cx="24" cy="24" r="17" fill="#f5c518" />
      <circle cx="24" cy="24" r="13.5" fill="#fff3a8" />
      <path d="M24 10.5v27M10.5 24h27M14.5 14.5l19 19M33.5 14.5l-19 19" stroke="#f5c518" strokeWidth="1.6" />
    </>
  ),
  yogurt: (
    <>
      <path d="M8 21h32a16 14 0 0 1-32 0z" fill="#dfe9f3" />
      <ellipse cx="24" cy="21" rx="16" ry="4" fill="#ffffff" stroke="#c9d6e2" strokeWidth="1.2" />
      <path d="M18 20c3-2 6 1 9-1" fill="none" stroke="#c9d6e2" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  tomato: (
    <>
      <circle cx="24" cy="27" r="15" fill="#e8413c" />
      <path d="M24 13l2.5 4 4.5-1.5-3 3.5 3.5 2.5h-5L24 25l-2.5-3.5h-5l3.5-2.5-3-3.5 4.5 1.5z" fill="#2e8b45" />
      <ellipse cx="18" cy="22" rx="3" ry="2" fill="#f27a76" />
    </>
  ),
  egg: (
    <>
      <ellipse cx="24" cy="25" rx="17" ry="14" fill="#ffffff" stroke="#e7e2d6" strokeWidth="1.5" />
      <circle cx="25" cy="24" r="7" fill="#f5a623" />
      <circle cx="23" cy="22" r="2" fill="#ffd27a" />
    </>
  ),
  avocado: (
    <>
      <path d="M24 5c7 0 11 9 13 18 2.5 11-4 20-13 20S8.5 34 11 23C13 14 17 5 24 5z" fill="#3d7a2e" />
      <path d="M24 10c5 0 8 8 9.5 15 2 8.5-3 14.5-9.5 14.5S12.5 33.5 14.5 25C16 18 19 10 24 10z" fill="#c7e08a" />
      <circle cx="24" cy="28" r="6" fill="#7a4a24" />
    </>
  ),
};

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M12 5l7 7-7 7" /></svg>
);

export default function FaceMasks() {
  return (
    <section className="masks">
      <div className="container">
        <Reveal className="masks-head">
          <span className="eyebrow">Haldi beauty rituals</span>
          <h2>Turmeric Face Mask Recipes</h2>
          <p>Four simple masks with four different benefits — each one starts with a spoon of pure turmeric.</p>
        </Reveal>

        <div className="masks-grid">
          {faceMasks.map((m, i) => (
            <Reveal key={m.title} delay={0.1 * i} className={`mask-card mask-${m.tone}`}>
              <div className="mask-top">
                <span className="mask-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.with}</p>
                </div>
              </div>
              <ul className="mask-items">
                {m.items.map((it, k) => (
                  <li key={it.name}>
                    {k > 0 && <span className="mask-plus" aria-hidden>+</span>}
                    <span className="mask-ico"><svg viewBox="0 0 48 48" aria-hidden>{icons[it.icon]}</svg></span>
                    <strong>{it.qty}</strong>
                    <span>{it.name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="masks-bottom">
          <Reveal className="mask-howto">
            <h3>How to use</h3>
            <ol>{maskSteps.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}</ol>
            <p className="mask-warn">{maskWarning}</p>
          </Reveal>
          <Reveal delay={0.15} className="mask-cta">
            <img src={`${IMG}/gallery/turmeric-powder-pack.png`} alt="Limaz Turmeric Powder pack" loading="lazy" />
            <div>
              <span className="eyebrow">Start with pure haldi</span>
              <h3>Limaz Turmeric Powder</h3>
              <Link href="/enquiry/">Shop now <Arrow /></Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
