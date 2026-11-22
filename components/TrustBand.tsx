import { certifications, company, type Certification } from "@/lib/site";
import Reveal from "./Reveal";

const FSSAI_VERIFY_URL = "https://foscos.fssai.gov.in/";
const CREAM = "#faf6ec";
const GOLD = "#e3a21a";
const ORANGE = "#e8862a";

// Circular text: top arc reads left→right over the top, bottom arc left→right under the bottom.
const TOP_ARC = "M 40,100 A 60,60 0 0 1 160,100";
const BOTTOM_ARC = "M 30,100 A 70,70 0 0 0 170,100";

const ink = { organic: "#1f4d2b", fssai: "#1d2f7a", pure: "#1f4d2b" } as const;
const ringText = {
  organic: ["CERTIFIED ORGANIC", "FARM FRESH HARVEST"],
  fssai: ["FOOD SAFETY LICENSED", "GOVT. OF INDIA"],
  pure: ["LAB TESTED PURITY", "NO CHEMICALS · NO ADDITIVES"],
} as const;

function Center({ kind }: { kind: Certification["kind"] }) {
  if (kind === "organic") {
    return (
      <>
        <circle cx="100" cy="100" r="40" fill="#e6efe4" />
        <path d="M84 116c-2-18 10-32 32-34 2 20-10 34-30 34m-2 2c8-10 16-18 26-24" fill="none" stroke={ink.organic} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  }
  if (kind === "fssai") {
    return (
      <>
        <text x="100" y="98" textAnchor="middle" fontSize="30" fontWeight="800" fill={ink.fssai} fontFamily="Poppins, sans-serif">fssai</text>
        <rect x="70" y="106" width="60" height="3" rx="1.5" fill={ORANGE} />
        <rect x="70" y="111" width="60" height="3" rx="1.5" fill="#2e7d32" />
        <text x="100" y="128" textAnchor="middle" fontSize="8.5" fontWeight="600" letterSpacing="0.6" fill={ink.fssai} fontFamily="Poppins, sans-serif">{company.fssai}</text>
      </>
    );
  }
  return (
    <>
      <path d="M86 74l4-5 4 5M96 72l4-5 4 5M106 74l4-5 4 5" fill="none" stroke={ORANGE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="62" y="82" width="76" height="32" rx="7" fill={ink.pure} />
      <text x="100" y="106" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" fontFamily="Poppins, sans-serif">100%</text>
      <text x="100" y="130" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="3" fill="#b07a12" fontFamily="Poppins, sans-serif">PURE</text>
    </>
  );
}

function Badge({ kind }: { kind: Certification["kind"] }) {
  const [top, bottom] = ringText[kind];
  const color = ink[kind];
  return (
    <svg viewBox="0 0 200 200" className="trust-badge" aria-hidden>
      <defs>
        <path id={`top-${kind}`} d={TOP_ARC} />
        <path id={`bottom-${kind}`} d={BOTTOM_ARC} />
      </defs>
      <circle cx="100" cy="100" r="97" fill="none" stroke={GOLD} strokeWidth="1.5" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="90" fill={CREAM} />
      <circle cx="100" cy="100" r="83" fill="none" stroke={color} strokeWidth="3" />
      <circle cx="17" cy="100" r="3" fill={ORANGE} />
      <circle cx="183" cy="100" r="3" fill={ORANGE} />
      {/* long labels get smaller type so they fit the ~190px top arc / ~220px bottom arc */}
      <text fontSize={top.length > 17 ? 11 : 13} fontWeight="700" letterSpacing={top.length > 17 ? 1.5 : 2.5} fill={color} fontFamily="Poppins, sans-serif">
        <textPath href={`#top-${kind}`} startOffset="50%" textAnchor="middle">{top}</textPath>
      </text>
      <text fontSize={bottom.length > 20 ? 10 : 12} fontWeight="700" letterSpacing={bottom.length > 20 ? 1 : 2} fill={kind === "fssai" ? color : "#9a6a10"} fontFamily="Poppins, sans-serif">
        <textPath href={`#bottom-${kind}`} startOffset="50%" textAnchor="middle">{bottom}</textPath>
      </text>
      <Center kind={kind} />
    </svg>
  );
}

export default function TrustBand() {
  return (
    <section className="trust">
      <div className="container trust-grid">
        <Reveal>
          <span className="eyebrow">Trusted quality</span>
          <h2>Certified &amp; Pure</h2>
          <p>Government-licensed, lab-tested and packed with nothing added.</p>
          <p className="trust-license">
            FSSAI License <strong>{company.fssai}</strong>
            <a href={FSSAI_VERIFY_URL} target="_blank" rel="noopener">Verify ↗</a>
          </p>
        </Reveal>
        <div className="trust-badges">
          {certifications.map((c, i) => (
            <Reveal key={c.kind} delay={0.15 * (i + 1)} className="trust-item">
              <Badge kind={c.kind} />
              <h3>{c.title}</h3>
              <p>{c.sub}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
