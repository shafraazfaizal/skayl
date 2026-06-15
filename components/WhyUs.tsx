"use client";
import { useReveal } from "@/lib/useReveal";

const reasons = [
  { title: "Fully in-house", body: "Design, dev, and content built by us. Not managed by us and built by someone else." },
  { title: "Embedded in your vision", body: "We operate as part of your team — direct access, not account manager layers and email chains." },
  { title: "One creative language", body: "When the developer and designer are the same team, the product is coherent from pixel to performance." },
  { title: "UK quality, global reach", body: "Studio based in the UK with active capability in Sri Lanka and across international markets." },
  { title: "One accountable point", body: "One team, one contact, one shared outcome. We don't finger-point — we solve." },
  { title: "Long-term by default", body: "We build relationships, not projects. Most clients are still with us 12 months after launch." },
];

export default function WhyUs() {
  const ref = useReveal() as React.RefObject<HTMLDivElement>;
  return (
    <section ref={ref} className="bg-[#0F0505] relative overflow-hidden" style={{ padding: "140px 80px" }}>
      <div className="absolute top-0 left-20 right-20 h-px bg-[rgba(245,240,225,0.05)]" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <div>
          <p className="reveal text-[rgba(245,240,225,0.2)] tracking-[0.2em] uppercase mb-6" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>The difference</p>
          <h2 className="reveal font-sora font-bold text-[#F5F0E1] leading-tight" style={{ fontSize: "clamp(40px, 5vw, 68px)", letterSpacing: "-0.03em" }}>
            Not your vendor.<br /><span className="text-[#E64A19]">Your team.</span>
          </h2>
        </div>
        <div className="reveal flex flex-col justify-end">
          <p className="font-sora font-extrabold text-[#E64A19] leading-none" style={{ fontSize: "clamp(72px, 10vw, 120px)", letterSpacing: "-0.05em" }}>0</p>
          <p className="text-[rgba(245,240,225,0.3)] mt-2" style={{ fontSize: 13, fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase" }}>Subcontractors. Ever.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 reveal">
        {reasons.map((r, i) => (
          <div key={r.title} className="group flex gap-5 p-8 border-b border-[rgba(245,240,225,0.05)] hover:bg-[rgba(245,240,225,0.02)] transition-colors duration-200" style={{ ...(i % 2 === 0 ? { borderRight: "1px solid rgba(245,240,225,0.05)" } : {}), ...(i < 2 ? { borderTop: "1px solid rgba(245,240,225,0.05)" } : {}) }}>
            <div className="w-1 h-1 rounded-full bg-[#E64A19] mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
            <div>
              <p className="font-sora font-semibold text-[#F5F0E1] mb-2" style={{ fontSize: 16, letterSpacing: "-0.01em" }}>{r.title}</p>
              <p className="text-[rgba(245,240,225,0.38)] leading-relaxed" style={{ fontSize: 14, fontFamily: "Inter, sans-serif" }}>{r.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
