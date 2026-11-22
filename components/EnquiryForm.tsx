"use client";
import { FormEvent, useState } from "react";
import { formEndpoint } from "@/lib/site";

export default function EnquiryForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch(formEndpoint, { method: "POST", body: new FormData(e.currentTarget), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      setState("ok");
      e.currentTarget.reset();
    } catch {
      setState("err");
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2 style={{ fontSize: "1.7rem" }}>Send us an Enquiry</h2>
      <div className="row">
        <label>Full Name *<input name="name" required placeholder="Your full name" /></label>
        <label>Mobile *<input name="mobile" type="tel" required pattern="[0-9+\s-]{10,15}" placeholder="10-digit mobile number" /></label>
      </div>
      <div className="row">
        <label>Email<input name="email" type="email" placeholder="you@example.com" /></label>
        <label>Product
          <select name="product" defaultValue="Makhana">
            <option>Makhana</option><option>Turmeric (Haldi)</option><option>Kasturi Haldi</option><option>Other</option>
          </select>
        </label>
      </div>
      <label>Query / Message *<textarea name="message" required placeholder="Quantity, packing, delivery location…" /></label>
      {/* spam trap: real visitors never fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
      {state === "ok" && <div className="msg ok">Thank you! Your enquiry has been sent. We will contact you soon.</div>}
      {state === "err" && <div className="msg err">Sorry, the enquiry could not be sent. Please call or WhatsApp us instead.</div>}
      <div><button className="btn btn-gold" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Submit Enquiry"}</button></div>
    </form>
  );
}
