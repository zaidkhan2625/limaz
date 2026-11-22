"use client";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { gallery, galleryCats, IMG, type GalleryCat } from "@/lib/site";

type Filter = "all" | GalleryCat;

const catLabel = Object.fromEntries(galleryCats.map((c) => [c.id, c.label])) as Record<GalleryCat, string>;
const src = (file: string) => `${IMG}/gallery/${file}`;

const ExpandIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);

export default function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const items = filter === "all" ? gallery : gallery.filter((g) => g.cat === filter);
  const count = (f: Filter) => (f === "all" ? gallery.length : gallery.filter((g) => g.cat === f).length);
  const tabs: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...galleryCats];

  // Lightbox keyboard: Escape closes, arrows step through the current filter.
  useEffect(() => {
    if (open === null) return;
    const n = items.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((open + 1) % n);
      if (e.key === "ArrowLeft") setOpen((open - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length));
  const current = open === null ? null : items[open];

  return (
    <MotionConfig reducedMotion="user">
      <div className="gal-tabs" role="tablist" aria-label="Filter photos">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={filter === t.id}
            className={filter === t.id ? "on" : ""}
            onClick={() => { setFilter(t.id); setOpen(null); }}
          >
            {t.label} <span>{count(t.id)}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="gal-grid">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.button
              layout
              key={g.file}
              type="button"
              className={`gal-item ${g.size ? `gal-${g.size}` : ""}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${g.title}`}
            >
              <img src={src(g.file)} alt={g.title} loading="lazy" />
              <span className="gal-tag">{catLabel[g.cat]}</span>
              <span className="gal-cap">{g.title}</span>
              <span className="gal-expand"><ExpandIcon /></span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="gal-count">Showing {items.length} of {gallery.length} photos</p>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setOpen(null)}>
          <button className="x" aria-label="Close">✕</button>
          <button className="nv l" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <figure className="gal-lb" onClick={(e) => e.stopPropagation()}>
            <img src={src(current.file)} alt={current.title} />
            <figcaption><span>{catLabel[current.cat]}</span>{current.title}</figcaption>
          </figure>
          <button className="nv r" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
        </div>
      )}
    </MotionConfig>
  );
}
