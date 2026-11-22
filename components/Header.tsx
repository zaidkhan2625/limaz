"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, company } from "@/lib/site";

const SCROLL_SHRINK_PX = 20;

const icons = {
  phone: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z",
  mail: "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z",
  pin: "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z",
  whatsapp: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2s-1 .2-3.3-.7a11.6 11.6 0 0 1-4.6-4.1c-.3-.5-1.1-1.5-1.1-2.8s.7-2 1-2.3a1 1 0 0 1 .7-.3h.5c.2 0 .4 0 .6.5l.9 2.1a.5.5 0 0 1 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6a8.3 8.3 0 0 0 1.5 1.9 7.6 7.6 0 0 0 2.2 1.4c.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3a2.4 2.4 0 0 1-.2 1z",
  instagram: "M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8.2a3.2 3.2 0 1 1 3.2-3.2 3.2 3.2 0 0 1-3.2 3.2zM17.3 5.5a1.2 1.2 0 1 0 1.2 1.2 1.2 1.2 0 0 0-1.2-1.2zM21.9 7a6 6 0 0 0-1.6-4.2A6 6 0 0 0 16.1 1.1C14.5 1 9.5 1 7.9 1.1a6 6 0 0 0-4.2 1.6A6 6 0 0 0 2.1 7C2 8.6 2 13.5 2.1 15.1a6 6 0 0 0 1.6 4.2 6 6 0 0 0 4.2 1.6c1.6.1 6.6.1 8.2 0a6 6 0 0 0 4.2-1.6 6 6 0 0 0 1.6-4.2c.1-1.6.1-6.5 0-8.1z",
  facebook: "M14 8V6c0-.9.6-1 1-1h3V1h-4c-3.3 0-4 2.5-4 4.1V8H7v4h3v11h4V12h3.4l.6-4z",
  send: "M2 21l21-9L2 3v7l15 2-15 2z",
};

const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden><path d={d} /></svg>;
const Caret = () => (
  <svg className="lz-caret" viewBox="0 0 10 10" aria-hidden><path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
);

export default function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // After navigating: close everything, drop focus from the clicked link, and ignore hover until the
  // mouse leaves the nav (otherwise the menu under the cursor would pop straight back open).
  const [hoverLock, setHoverLock] = useState(false);
  useEffect(() => {
    setMenu(false);
    setOpen(null);
    setHoverLock(true);
    (document.activeElement as HTMLElement | null)?.blur();
  }, [path]);

  // Release the hover lock as soon as the pointer is anywhere outside the nav (covers first load and footer links too).
  useEffect(() => {
    if (!hoverLock) return;
    const onMove = (e: MouseEvent) => { if (!(e.target as Element).closest(".lz-nav")) setHoverLock(false); };
    document.addEventListener("mousemove", onMove);
    return () => document.removeEventListener("mousemove", onMove);
  }, [hoverLock]);

  // Click outside the header closes an open dropdown.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!(e.target as Element).closest(".lz-header")) setOpen(null); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Close the drawer when the window grows to desktop width (matches the 960px breakpoint in globals.css).
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 961px)");
    const onChange = () => { if (desktop.matches) { setMenu(false); setOpen(null); } };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_SHRINK_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll behind the mobile drawer; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setOpen(null); } };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [menu]);

  const isActive = (href: string) =>
    href === "/" ? path === "/" : href !== "#" && path.startsWith(href.replace(/\/$/, ""));
  const groupActive = (children: { href: string }[]) => children.some((c) => isActive(c.href));
  const whatsapp = `https://wa.me/${company.phone.replace(/\D/g, "")}`;

  return (
    <>
      <div className="lz-topbar">
        <div className="lz-wrap">
          <div className="lz-left">
            <a href={`tel:${company.phone}`}><Icon d={icons.phone} />{company.phoneDisplay}</a>
            <a href={`tel:${company.phone2}`} className="lz-hide-md"><Icon d={icons.phone} />{company.phone2Display}</a>
            <a href={`mailto:${company.email}`} className="lz-hide-sm"><Icon d={icons.mail} />{company.email}</a>
          </div>
          <div className="lz-right">
            <span><Icon d={icons.pin} />{company.location}</span>
            <a href={whatsapp} target="_blank" rel="noopener" className="lz-wa"><Icon d={icons.whatsapp} />WhatsApp {company.phoneDisplay}</a>
            {/* Social icons appear only once real links are added in lib/site.ts */}
            {(company.social.instagram || company.social.facebook) && (
              <div className="lz-social">
                {company.social.instagram && <a href={company.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Icon d={icons.instagram} /></a>}
                {company.social.facebook && <a href={company.social.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Icon d={icons.facebook} /></a>}
              </div>
            )}
          </div>
        </div>
      </div>

      <header className={`lz-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="lz-wrap">
          {/* TODO: swap the "L" mark for the Limaz logo image when it arrives */}
          <Link href="/" className="lz-logo" aria-label={`${company.short} home`}>
            <span className="lz-logo-mark"><span>L</span></span>
            <span className="lz-logo-text"><strong>{company.short}</strong><small>Product of Our Own Farm</small></span>
          </Link>

          <nav className={`lz-nav ${menu ? "open" : ""} ${hoverLock ? "hover-lock" : ""}`} aria-label="Main">
            <ul>
              {nav.map((item) =>
                item.children ? (
                  <li
                    key={item.label}
                    className={`lz-has-drop ${open === item.label ? "open" : ""}`}
                    // Hovering another menu closes the one opened by click, so only one is ever open.
                    onMouseEnter={() => { if (open && open !== item.label) setOpen(null); }}
                  >
                    <button
                      type="button"
                      className={groupActive(item.children) ? "active" : ""}
                      aria-expanded={open === item.label}
                      onClick={() => setOpen(open === item.label ? null : item.label)}
                    >
                      {item.label} <Caret />
                    </button>
                    <ul className="lz-drop">
                      {item.children.map((c) => (
                        <li key={c.href}><Link href={c.href} className={isActive(c.href) ? "active" : ""}>{c.label}</Link></li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link href={item.href} className={isActive(item.href) ? "active" : ""}>{item.label}</Link>
                  </li>
                )
              )}
            </ul>
            <Link href="/enquiry/" className="lz-cta"><Icon d={icons.send} />Enquire Now</Link>
            {/* The top bar hides contacts on phones, so the drawer carries them. */}
            <div className="lz-drawer-contact">
              <a href={`tel:${company.phone}`}><Icon d={icons.phone} />{company.phoneDisplay}</a>
              <a href={whatsapp} target="_blank" rel="noopener"><Icon d={icons.whatsapp} />Chat on WhatsApp</a>
              <a href={`mailto:${company.email}`}><Icon d={icons.mail} />{company.email}</a>
            </div>
          </nav>

          <button
            type="button"
            className={`lz-burger ${menu ? "open" : ""}`}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
      <div className={`lz-overlay ${menu ? "show" : ""}`} onClick={() => setMenu(false)} aria-hidden />
    </>
  );
}
