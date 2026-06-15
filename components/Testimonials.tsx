"use client";
import { useReveal } from "@/lib/useReveal";

const testimonials = [
  { initials: "AV", quote: "Working with SKAYL didn't feel like hiring an agency. It felt like suddenly having a proper in-house team. The results came faster than any previous agency we'd worked with.", name: "AutoVive", role: "Automotive Brand" },
  { initials: "SJ", quote: "The reels they produced had incredible reach for a brand just launching. They understood the aesthetic from the first call — no lengthy briefing, no revision cycles from hell.", name: "Shajara Tea", role: "F&B Brand, Sri Lanka" },
  { initials: "FS", quote: "Website, branding, photography — from one team. The consistency across every touchpoint was something we'd never achieved by managing separate suppliers.", name: "Framed Splendor", role: "Premium E-commerce, UK" },
];

export default function Testimonials() {
  const ref = useReveal() as React.RefObject<HTMLDivElement>;
  return (
    <section ref={ref} className="bg-[#F5F0E1] relative overflow-hidden" style={{ padding: "140px 80px" }}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
        <div>
          <p className="reveal text-[rgba(15,5,5,0.28)] tracking-[0.2em] uppercase mb-6" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>From clients</p>
          <h2 className="reveal font-sora font-bold text-[#0F0505] leading-tight" style={{ fontSize: "clamp(40px, 5vw, 68px)", letterSpacing: "-0.03em" }}>What they<br />actually said.</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div key={t.name} className="reveal flex flex-col justify-between" style={{ transitionDelay: `${i * 0.12}s`, marginTop: i === 1 ? 40 : 0 }}>
            <div>
              <span className="font-sora font-bold text-[rgba(15,5,5,0.08)] block mb-6" style={{ fontSize: 80, lineHeight: 0.7 }}>&ldquo;</span>
              <p className="text-[rgba(15,5,5,0.62)] leading-relaxed mb-8" style={{ fontSize: 16, fontFamily: "Inter, sans-serif" }}>{t.quote}</p>
            </div>
            <div className="flex items-center gap-3 pt-6 border-t border-[rgba(15,5,5,0.1)]">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-sora text-[13px] font-bold text-[#F5F0E1]" style={{ background: "linear-gradient(135deg, #E64A19, #5C1D0B)" }}>{t.initials}</div>
              <div>
                <p className="font-sora font-bold text-[#0F0505]" style={{ fontSize: 14, letterSpacing: "-0.01em" }}>{t.name}</p>
                <p className="text-[rgba(15,5,5,0.38)]" style={{ fontSize: 12, fontFamily: "Inter, sans-serif", marginTop: 2 }}>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
