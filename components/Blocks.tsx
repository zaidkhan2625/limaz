import Link from "next/link";
import Reveal from "./Reveal";
import { company, findProduct, IMG, Product, productSlug, Step, visionMission } from "@/lib/site";

// Every inner page uses the same Limaz logo banner: the whole photo at full width, title below the logo.
export function PageBanner({ title, crumb }: { title: string; crumb?: string }) {
  return (
    <section className="banner banner-logo" style={{ backgroundImage: `url(${IMG}/contact-banner-wide.png)` }}>
      <div className="container">
        <h1>{title}</h1>
        <div className="crumbs"><Link href="/">Home</Link> › {crumb ?? title}</div>
      </div>
    </section>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid">
      {products.map((p, i) => {
        const inner = (
          <>
            <div className="img"><img src={p.image} alt={`${p.name} – ${company.name}, Katihar`} loading="lazy" /></div>
            <div className="body">
              <h3>{p.name}</h3>
              {p.desc && <p>{p.desc}</p>}
            </div>
          </>
        );
        const slug = productSlug(p.name);
        return (
          <Reveal className="card" key={p.name} delay={(i % 4) * 0.1} tilt>
            {/* Featured items without their own page (e.g. "Kasturi Haldi") stay plain cards. */}
            {findProduct(slug) ? <Link className="card-link" href={`/products/${slug}/`}>{inner}</Link> : inner}
          </Reveal>
        );
      })}
    </div>
  );
}

export function AboutIntro({ full = false }: { full?: boolean }) {
  return (
    <div className="split">
      <img src={`${IMG}/welcome-makhana.png`} alt="Farmer sorting freshly harvested makhana in a basket beside a lotus pond in Katihar" />
      <div>
        <h2>Welcome to Limaz</h2>
        <p>{company.about}</p>
        <p>
          In our growth process, we strive to widen the scope of our operations as well as improve what we produce. In
          the near future, we envision ourselves being the leading manufacturer of Makhanas whose hallmark is quality and
          integrity as well as relentless pursuit of perfection. The best Makhana from Katihar in Bihar is what you should
          expect from us.
        </p>
        <div className="badge">🌿 100% Organic Products</div>
        {full && (
          <ul className="check-list">
            <li>Loose Makhana</li><li>Makhana Flake</li><li>Round Phool Makhana</li><li>Raw Fox Nuts</li>
            <li>Turmeric Powder</li><li>Kasturi Haldi</li>
          </ul>
        )}
        <div className="btns">
          <Link className="btn btn-green" href={full ? "/makhana/" : "/about/"}>{full ? "Our Products" : "More Information"} →</Link>
        </div>
      </div>
    </div>
  );
}

export function VisionMission() {
  return (
    <div className="vm">
      {visionMission.map((v) => (
        <div className="item" key={v.title}>
          <img src={v.image} alt={v.title} loading="lazy" />
          <div>
            <h3>{v.title}</h3>
            {v.text && <p>{v.text}</p>}
            {v.list && <ol>{v.list.map((x) => <li key={x.name}><strong>{x.name}</strong> – {x.text}</li>)}</ol>}
          </div>
        </div>
      ))}
    </div>
  );
}

// Zig-zag timeline: picture and text swap sides each step, joined by a line with numbered markers.
// On scroll the picture slides in from its side, then the text; pictures tilt in 3D on hover.
const SLIDE_PX = 70;
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <div className="steps">
      {steps.map((s, k) => {
        const flip = k % 2 === 1;
        return (
          <div className={`step ${flip ? "step-flip" : ""} ${s.image ? "" : "noimg"}`} key={s.title}>
            {s.image && (
              <Reveal className="step-media" x={flip ? SLIDE_PX : -SLIDE_PX} tilt>
                <img src={s.image} alt={`${s.title} – processing at Limaz Enterprises, Katihar`} loading="lazy" />
              </Reveal>
            )}
            <span className="step-node" aria-hidden>{k + 1}</span>
            <Reveal className="txt" x={flip ? -SLIDE_PX : SLIDE_PX} delay={0.15}>
              <span className="step-label">Step {String(k + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}

