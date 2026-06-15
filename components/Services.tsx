"use client";
import { useReveal } from "@/lib/useReveal";
import Link from "next/link";

const services = [
  { index: "01", name: "Web Development", desc: "From landing pages to full SaaS platforms — engineered for performance, built for growth.", items: ["Business websites", "SaaS platforms", "E-commerce stores", "Web applications"] },
  { index: "02", name: "Branding & Design", desc: "Visual identity systems that hold together across every touchpoint, from logo to UI.", items: ["Brand identity", "Logo & wordmark", "Social media design", "Marketing assets"] },
  { index: "03", name: "Content & Media", desc: "Photography, video, and content built to the same standard as the brand it represents.", items: ["Product photography", "Videography & reels", "Video editing", "Social content"] },
];

export default function Services() {
  const ref = useReveal() as React.RefObject<HTMLDivElement>;
  return (
    <section ref={ref} id="services" className="bg-[#0F0505] relative overflow-hidden" style={{ padding: "140px 80px" }}>
      <div className="absolute top-0 left-20 right-20 h-px bg-[rgba(245,240,225,0.05)]" />
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
        <div>
          <p className="reveal text-[rgba(245,240,225,0.2)] tracking-[0.2em] uppercase mb-6" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>What we do</p>
          <h2 className="reveal font-sora font-bold text-[#F5F0E1] leading-tight" style={{ fontSize: "clamp(40px, 5vw, 68px)", letterSpacing: "-0.03em" }}>
            Every discipline.<br /><span className="text-[rgba(245,240,225,0.18)]">One team.</span>
          </h2>
        </div>
        <p className="reveal text-[rgba(245,240,225,0.38)] max-w-[300px] leading-relaxed" style={{ fontSize: 15, fontFamily: "Inter, sans-serif" }}>
          We don&apos;t subcontract. Every service is owned by us — so every output shares the same creative DNA.
        </p>
      </div>
      <div className="flex flex-col">
        {services.map((s, i) => (
          <div key={s.name} className="group reveal flex flex-col lg:flex-row lg:items-center gap-8 py-10 border-b border-[rgba(245,240,225,0.06)] hover:border-[rgba(230,74,25,0.35)] transition-colors duration-400 cursor-default" style={{ ...(i === 0 ? { borderTop: "1px solid rgba(245,240,225,0.06)" } : {}), transitionDelay: `${i * 0.08}s` }}>
            <span className="font-sora font-bold flex-shrink-0 group-hover:text-[rgba(230,74,25,0.25)] transition-colors duration-300" style={{ fontSize: 48, letterSpacing: "-0.04em", color: "rgba(245,240,225,0.08)", width: 80 }}>{s.index}</span>
            <div className="flex-1 lg:max-w-[280px]">
              <h3 className="font-sora text-[22px] font-bold text-[#F5F0E1] tracking-tight mb-2" style={{ letterSpacing: "-0.01em" }}>{s.name}</h3>
              <p className="text-[rgba(245,240,225,0.38)] leading-relaxed" style={{ fontSize: 14, fontFamily: "Inter, sans-serif" }}>{s.desc}</p>
            </div>
            <div className="flex flex-wrap gap-2 lg:flex-1 lg:justify-end">
              {s.items.map((item) => (
                <span key={item} className="border border-[rgba(245,240,225,0.09)] rounded-full px-4 py-1.5 text-[rgba(245,240,225,0.35)] group-hover:border-[rgba(230,74,25,0.25)] group-hover:text-[rgba(245,240,225,0.55)] transition-all duration-300" style={{ fontSize: 12, fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", letterSpacing: "0.04em" }}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="reveal mt-10 rounded-2xl flex items-center justify-between gap-8 flex-wrap" style={{ background: "rgba(245,240,225,0.025)", border: "1px solid rgba(245,240,225,0.07)", padding: "36px 40px" }}>
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#E64A19] mb-3" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif" }}>Premium add-on</p>
          <h3 className="font-sora text-[22px] font-bold text-[#F5F0E1] tracking-tight mb-2" style={{ letterSpacing: "-0.02em" }}>Event Management</h3>
          <p className="text-[rgba(245,240,225,0.38)] max-w-[400px]" style={{ fontSize: 14, fontFamily: "Inter, sans-serif" }}>Full-service production — planning, creative direction, photography, video coverage, post-event content.</p>
        </div>
        <Link href="#contact" className="border border-[rgba(245,240,225,0.18)] text-[#F5F0E1] rounded-full px-6 py-3 hover:bg-[#E64A19] hover:border-[#E64A19] hover:text-[#0F0505] transition-all duration-300 flex-shrink-0" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: "0.04em" }}>
          Enquire
        </Link>
      </div>
    </section>
  );
}
