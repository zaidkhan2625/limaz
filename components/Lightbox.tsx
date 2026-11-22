"use client";
import { useEffect, useState } from "react";

export default function Lightbox({ items, className, render }: {
  items: { src: string; title?: string }[];
  className: string;
  render: "doc" | "gallery";
}) {
  const [i, setI] = useState<number | null>(null);
  useEffect(() => {
    if (i === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((i + 1) % items.length);
      if (e.key === "ArrowLeft") setI((i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [i, items.length]);

  return (
    <>
      <div className={className}>
        {items.map((it, k) => (
          <button key={it.src + k} className={render === "doc" ? "doc" : ""} onClick={() => setI(k)}>
            <img src={it.src} alt={it.title ?? "Limaz Makhana Katihar"} loading="lazy" />
            {render === "doc" && <h3>{it.title}</h3>}
          </button>
        ))}
      </div>
      {i !== null && (
        <div className="lightbox" onClick={() => setI(null)}>
          <button className="x" aria-label="Close">✕</button>
          <button className="nv l" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setI((i - 1 + items.length) % items.length); }}>‹</button>
          <img src={items[i].src} alt={items[i].title ?? ""} onClick={(e) => e.stopPropagation()} />
          <button className="nv r" aria-label="Next" onClick={(e) => { e.stopPropagation(); setI((i + 1) % items.length); }}>›</button>
        </div>
      )}
    </>
  );
}
