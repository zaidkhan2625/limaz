import Link from "next/link";
import { company, usefulLinks } from "@/lib/site";
import ToTop from "./ToTop";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" {...stroke} aria-hidden><path d="M5 12h14M12 5l7 7-7 7" /></svg>
);

// Decorative background shapes: a round lotus leaf with radiating veins, and a long leaf blade.
const LotusLeaf = ({ className }: { className: string }) => (
  <svg className={`f-deco ${className}`} viewBox="-100 -100 200 200" aria-hidden>
    <circle r="96" />
    {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
      <line key={a} x1="0" y1="0" x2={96 * Math.cos((a * Math.PI) / 180)} y2={96 * Math.sin((a * Math.PI) / 180)} />
    ))}
  </svg>
);
const LeafBlade = ({ className }: { className: string }) => (
  <svg className={`f-deco ${className}`} viewBox="-50 -100 100 200" aria-hidden>
    <path d="M0 100C45 40 45-40 0-100C-45-40-45 40 0 100Z" />
    <line x1="0" y1="95" x2="0" y2="-95" />
    <path d="M0 30L28 -5M0-10L26-45M0 60L24 30" fill="none" />
  </svg>
);

const contacts = [
  { icon: <PhoneIcon />, label: company.phoneDisplay, href: `tel:${company.phone}` },
  { icon: <PhoneIcon />, label: company.phone2Display, href: `tel:${company.phone2}` },
  { icon: <MailIcon />, label: company.email, href: `mailto:${company.email}` },
  { icon: <PinIcon />, label: company.location },
];

export default function Footer() {
  return (
    <footer className="footer">
      <LotusLeaf className="f-deco-tl" />
      <LeafBlade className="f-deco-tr" />
      <LeafBlade className="f-deco-bm" />
      <LotusLeaf className="f-deco-br" />

      <div className="container f-inner">
        <div className="f-cta">
          <div>
            <h2>Bulk &amp; wholesale makhana</h2>
            <p>Loose, flakes, round phool or raw fox nuts — packed to your order.</p>
          </div>
          <div className="f-cta-btns">
            <Link href="/enquiry/" className="f-btn-gold">Send enquiry <ArrowIcon /></Link>
            <a href={`tel:${company.phone}`} className="f-btn-outline">Call us</a>
          </div>
        </div>

        <div className="f-cols">
          <div>
            <Link href="/" className="f-logo">{company.short}</Link>
            <p className="f-about">{company.about}</p>
          </div>
          <div>
            <h4>Useful Links</h4>
            <ul className="f-links">
              {usefulLinks.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <ul className="f-contact">
              {contacts.map((c) => (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href}><span className="f-ico">{c.icon}</span>{c.label}</a>
                  ) : (
                    <span><span className="f-ico">{c.icon}</span>{c.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="f-bottom">
          <span>Copyright © {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <span>Makhana &amp; Turmeric from Katihar, Bihar</span>
        </div>
      </div>

      <ToTop />
      <a className="wa" href={`https://wa.me/${company.phone.replace("+", "")}`} target="_blank" rel="noopener" aria-label="WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>
      </a>
    </footer>
  );
}
