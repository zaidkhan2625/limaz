import { PageBanner } from "@/components/Blocks";
import Reveal from "@/components/Reveal";
import { mapCard, mapEmbed, mapLink, offices } from "@/lib/site";

export const metadata = { title: "Contact" };

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Icon = {
  factory: () => (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /><path d="M17 18h1M12 18h1M7 18h1" /></svg>
  ),
  sales: () => (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
  ),
  phone: () => (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
  ),
  mail: () => (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
  ),
  nav: () => (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden><path d="M3 11l19-9-9 19-2-8-8-2z" /></svg>
  ),
  external: () => (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden><path d="M7 17L17 7M8 7h9v9" /></svg>
  ),
};

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact" />
      <section className="findus">
        <div className="container">
          <Reveal className="findus-head">
            <svg className="findus-leaf" viewBox="0 0 40 40" aria-hidden>
              <path d="M20 34C9 30 6 20 8 8c10 3 14 12 12 26Z" fill="#2e7d32" />
              <path d="M20 34c11-4 14-14 12-26-10 3-14 12-12 26Z" fill="#4caf50" />
            </svg>
            <span className="eyebrow">Visit or call us</span>
            <h2>Find Us in Katihar</h2>
            <p>Our production unit and marketing office are both open every day, 9 AM to 9 PM.</p>
          </Reveal>

          <div className="findus-grid">
            <div className="findus-offices">
              {offices.map((o, i) => {
                const KindIcon = Icon[o.kind];
                return (
                  <Reveal key={o.title} delay={0.1 * i} className="office-card">
                    <div className="office-top">
                      <span className={`office-ico office-ico-${o.kind}`}><KindIcon /></span>
                      <div className="office-title">
                        <span className="office-eyebrow">{o.eyebrow}</span>
                        <h3>{o.title}</h3>
                      </div>
                      <span className="office-hours"><i aria-hidden />{o.hours}</span>
                    </div>
                    <p className="office-address">{o.address}</p>
                    <div className="office-actions">
                      <a className="office-chip" href={`tel:${o.phone}`}><Icon.phone />{o.phoneDisplay}</a>
                      <a className="office-chip" href={`mailto:${o.email}`}><Icon.mail />{o.email}</a>
                      <a className="office-dir" href={o.directions} target="_blank" rel="noopener"><Icon.nav />Directions</a>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.2} className="map-card">
              <div className="map-frame">
                <iframe src={mapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen title="Limaz Enterprises on Google Maps" />
                <div className="map-info">
                  <h3>{mapCard.name}</h3>
                  <p>{mapCard.address}</p>
                  <a className="map-btn" href={mapLink} target="_blank" rel="noopener">Open in Google Maps <Icon.external /></a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
