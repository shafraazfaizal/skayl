"use client";
import { useState } from "react";
import { useReveal } from "@/lib/useReveal";

const faqs = [
  { q: "How much does a project cost?", a: "Every project is scoped individually. We don't publish a price list because we don't do off-the-shelf work. A discovery call gives you a clear, honest estimate — no obligation, no sales pressure." },
  { q: "Do you work with startups?", a: "Yes, and some of our best work has been with early-stage brands building a digital identity from zero. If you're serious about the outcome, we're serious about the project." },
  { q: "Do you only work in the UK?", a: "No. We're based in the UK with active capability in Sri Lanka, and we work with clients internationally. Time zones have never been an obstacle." },
  { q: "Can you rebuild an existing website?", a: "Absolutely. We'll audit what you have, tell you honestly what's worth keeping, and rebuild the rest properly — no shortcuts." },
  { q: "Do you offer support after launch?", a: "Yes. Ongoing retainers for maintenance, content, and growth are available. For most clients, that's exactly how the relationship evolves." },
  { q: "How long does a typical project take?", a: "A landing page or brand identity: 2–3 weeks. A full website with branding and content: 4–8 weeks. Larger builds depend on scope. We give you a realistic timeline before starting." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useReveal() as React.RefObject<HTMLDivElement>;
  return (
    <section ref={ref} id="faq" className="bg-[#0F0505] relative overflow-hidden" style={{ padding: "140px 80px" }}>
      <div className="absolute top-0 left-20 right-20 h-px bg-[rgba(245,240,225,0.05)]" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-20 items-start">
        <div className="lg:sticky top-32">
          <p className="reveal text-[rgba(245,240,225,0.2)] tracking-[0.2em] uppercase mb-6" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>FAQ</p>
          <h2 className="reveal font-sora font-bold text-[#F5F0E1] leading-tight mb-8" style={{ fontSize: "clamp(36px, 4.5vw, 58px)", letterSpacing: "-0.03em" }}>Questions<br />worth<br />asking.</h2>
          <p className="reveal text-[rgba(245,240,225,0.38)] leading-relaxed" style={{ fontSize: 15, fontFamily: "Inter, sans-serif" }}>If yours isn&apos;t here, just ask. We&apos;d rather give you a straight answer than a polished non-answer.</p>
        </div>
        <div className="flex flex-col reveal">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="border-b border-[rgba(245,240,225,0.06)]" style={{ ...(i === 0 ? { borderTop: "1px solid rgba(245,240,225,0.06)" } : {}) }}>
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between gap-6 py-6 text-left group">
                <span className="font-sora font-medium text-[#F5F0E1] group-hover:text-[#E64A19] transition-colors duration-200" style={{ fontSize: "clamp(15px, 1.5vw, 17px)", letterSpacing: "-0.01em" }}>{faq.q}</span>
                <div className="w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300" style={{ borderColor: openIndex === i ? "#E64A19" : "rgba(245,240,225,0.12)", background: openIndex === i ? "#E64A19" : "transparent", transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)" }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1V9M1 5H9" stroke={openIndex === i ? "#0F0505" : "rgba(245,240,225,0.45)"} strokeWidth="1.5" strokeLinecap="round" /></svg>
                </div>
              </button>
              <div className="overflow-hidden transition-all duration-400" style={{ maxHeight: openIndex === i ? 200 : 0 }}>
                <p className="pb-6 text-[rgba(245,240,225,0.42)] leading-relaxed" style={{ fontSize: 15, fontFamily: "Inter, sans-serif" }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
