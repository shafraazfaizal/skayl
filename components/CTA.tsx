"use client";
import { useState } from "react";
import Link from "next/link";

const serviceOptions = ["Web Development", "Branding & Design", "Content & Media", "Event Management", "Full Package", "Not sure yet"];

export default function CTA() {
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setForm({ name: "", email: "", company: "", service: "", message: "" });
    } catch { setStatus("error"); }
  };
  const inputClass = "w-full bg-transparent border-b border-[rgba(245,240,225,0.1)] py-3.5 text-[15px] text-[#F5F0E1] placeholder-[rgba(245,240,225,0.18)] focus:outline-none focus:border-[#E64A19] transition-colors duration-200";
  return (
    <section id="contact" className="bg-[#0F0505] relative overflow-hidden" style={{ padding: "140px 80px" }}>
      <div className="absolute top-0 left-20 right-20 h-px bg-[rgba(245,240,225,0.05)]" />
      <div className="absolute pointer-events-none" style={{ width: 700, height: 700, top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle, rgba(230,74,25,0.08) 0%, transparent 65%)", borderRadius: "50%" }} />
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <div>
          <p className="text-[rgba(245,240,225,0.2)] tracking-[0.2em] uppercase mb-8" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>Start here</p>
          <h2 className="font-sora font-bold text-[#F5F0E1] leading-tight mb-8" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", letterSpacing: "-0.035em" }}>
            Ready to build<br />something<br /><span className="text-[#E64A19]">worth scaling?</span>
          </h2>
          <p className="text-[rgba(245,240,225,0.42)] leading-relaxed mb-12 max-w-[360px]" style={{ fontSize: 16, fontFamily: "Inter, sans-serif" }}>
            Whether you&apos;re launching a startup, refreshing your brand, or building a full digital product — tell us about it.
          </p>
          <div className="flex flex-col gap-3">
            <a href="mailto:hello@skayl.co.uk" className="text-[rgba(245,240,225,0.3)] hover:text-[#E64A19] transition-colors w-fit border-b border-[rgba(245,240,225,0.08)] hover:border-[#E64A19] pb-0.5" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 13, letterSpacing: "0.04em" }}>hello@skayl.co.uk</a>
            <div className="flex items-center gap-4 mt-1">
              {["Instagram", "LinkedIn"].map((s) => (<Link key={s} href="#" className="text-[rgba(245,240,225,0.2)] hover:text-[rgba(245,240,225,0.55)] transition-colors" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s}</Link>))}
            </div>
          </div>
        </div>
        <div className="lg:pt-20">
          {status === "success" ? (
            <div className="py-16">
              <div className="w-12 h-12 rounded-full bg-[rgba(230,74,25,0.1)] flex items-center justify-center mb-6">
                <svg width="20" height="15" viewBox="0 0 20 15" fill="none"><path d="M1.5 7.5L7 13L18.5 1.5" stroke="#E64A19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <p className="font-sora text-[22px] font-bold text-[#F5F0E1] mb-3" style={{ letterSpacing: "-0.02em" }}>Message received.</p>
              <p className="text-[rgba(245,240,225,0.38)]" style={{ fontSize: 15, fontFamily: "Inter, sans-serif" }}>We&apos;ll be in touch within 24 hours. إن شاء الله</p>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-2 gap-6">
                <div><label className="block text-[rgba(245,240,225,0.22)] mb-2" style={{ fontFamily: "Helvetica Neue", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase" }}>Name *</label><input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} style={{ fontFamily: "Inter, sans-serif" }} /></div>
                <div><label className="block text-[rgba(245,240,225,0.22)] mb-2" style={{ fontFamily: "Helvetica Neue", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase" }}>Email *</label><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className={inputClass} style={{ fontFamily: "Inter, sans-serif" }} /></div>
              </div>
              <div><label className="block text-[rgba(245,240,225,0.22)] mb-2" style={{ fontFamily: "Helvetica Neue", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase" }}>Company</label><input name="company" value={form.company} onChange={handleChange} placeholder="Your company (optional)" className={inputClass} style={{ fontFamily: "Inter, sans-serif" }} /></div>
              <div>
                <label className="block text-[rgba(245,240,225,0.22)] mb-3" style={{ fontFamily: "Helvetica Neue", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase" }}>Service</label>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((opt) => (
                    <button key={opt} onClick={() => setForm((p) => ({ ...p, service: opt }))} className="px-4 py-1.5 rounded-full border transition-all duration-200 text-[12px]" style={{ fontFamily: "Helvetica Neue", letterSpacing: "0.04em", borderColor: form.service === opt ? "#E64A19" : "rgba(245,240,225,0.1)", color: form.service === opt ? "#E64A19" : "rgba(245,240,225,0.3)", background: form.service === opt ? "rgba(230,74,25,0.07)" : "transparent" }}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div><label className="block text-[rgba(245,240,225,0.22)] mb-2" style={{ fontFamily: "Helvetica Neue", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase" }}>Message *</label><textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your project..." rows={4} className={inputClass} style={{ resize: "none", fontFamily: "Inter, sans-serif" }} /></div>
              {status === "error" && <p className="text-[#FF8A65]" style={{ fontSize: 13, fontFamily: "Inter, sans-serif" }}>Something went wrong — email us at hello@skayl.co.uk</p>}
              <button onClick={handleSubmit} disabled={status === "loading"} className="self-start flex items-center gap-3 bg-[#E64A19] text-[#0F0505] rounded-full px-8 py-4 hover:bg-[#FF8A65] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50" style={{ fontFamily: "Helvetica Neue", fontSize: 13, fontWeight: 600, letterSpacing: "0.04em" }}>
                {status === "loading" ? "Sending..." : "Send message"}
                {status !== "loading" && <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 9.5L9.5 1.5M9.5 1.5H4M9.5 1.5V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
