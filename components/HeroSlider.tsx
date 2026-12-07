"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/site";

// three.js is heavy: load it in the browser after the page shows
const MakhanaScene = dynamic(() => import("./MakhanaScene"), { ssr: false });

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const n = heroSlides.length;
  const reduce = useReducedMotion();
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % n), 6000); return () => clearInterval(t); }, [n, i]);
  return (
    <section className="hero">
      {heroSlides.map((s, k) => (
        <div key={k} className={`slide ${k === i ? "active" : ""}`} style={{ backgroundImage: `url(${s.image})`, backgroundPosition: "position" in s ? s.position : undefined }} aria-hidden={k !== i}>
          <div className="container">
            <span className="eyebrow">100% Natural · Katihar, Bihar</span>
            {k === 0 ? <h1>{s.title}</h1> : <h2 className="h1">{s.title}</h2>}
            <p>{s.text}</p>
            <div className="btns">
              <Link className="btn btn-gold" href={s.cta.href}>{s.cta.label} →</Link>
              <Link className="btn btn-outline" href="/contact/">Contact Us</Link>
            </div>
          </div>
        </div>
      ))}
      {!reduce && <MakhanaScene visible={heroSlides[i].makhana3d} />}
      <button className="arrow prev" aria-label="Previous" onClick={() => setI((i - 1 + n) % n)}>‹</button>
      <button className="arrow next" aria-label="Next" onClick={() => setI((i + 1) % n)}>›</button>
      <div className="dots">{heroSlides.map((_, k) => <button key={k} className={k === i ? "on" : ""} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} />)}</div>
    </section>
  );
}
