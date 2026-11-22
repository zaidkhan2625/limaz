"use client";
import { useEffect, useState } from "react";
export default function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f);
  }, []);
  if (!show) return null;
  return <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}>↑</button>;
}
