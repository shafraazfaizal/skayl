"use client";
import { useReveal } from "@/lib/useReveal";

const problems = [
  "A developer who doesn't understand design",
  "A designer working blind to the tech constraints",
  "A videographer briefed through a chain of emails",
  "Weeks lost coordinating people who've never met",
];

export default function Problem() {
  const ref = useReveal() as React.RefObject<HTMLDivElement>;
  return (
    <section ref={ref} className="bg-[#0F0505] relative overflow-hidden" style={{ padding: "140px 80px" }}>
      <div className="absolute top-0 left-20 right-20 h-px bg-[rgba(245,240,225,0.05)]" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <div>
          <p className="reveal text-[rgba(245,240,225,0.2)] tracking-[0.2em] uppercase mb-14" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>The reality</p>
          <h2 className="reveal font-sora font-bold text-[#F5F0E1] leading-tight" style={{ fontSize: "clamp(40px, 5vw, 68px)", letterSpacing: "-0.03em" }}>
            Five vendors.<br />Five invoices.<br /><span className="text-[rgba(245,240,225,0.18)]">Zero cohesion.</span>
          </h2>
        </div>
        <div className="lg:pt-24">
          <p className="reveal text-[rgba(245,240,225,0.4)] leading-relaxed mb-14" style={{ fontSize: 16, fontFamily: "Inter, sans-serif" }}>
            Most businesses stitch their digital presence together from separate providers — then spend more time managing the mess than building the brand.
          </p>
          <div className="flex flex-col reveal">
            {problems.map((p, i) => (
              <div key={p} className="flex items-start gap-4 py-5 border-b border-[rgba(245,240,225,0.05)]" style={{ ...(i === 0 ? { borderTop: "1px solid rgba(245,240,225,0.05)" } : {}), transitionDelay: `${i * 0.08}s` }}>
                <span className="text-[#E64A19] mt-0.5 flex-shrink-0 font-sora font-bold" style={{ fontSize: 18 }}>×</span>
                <span className="text-[rgba(245,240,225,0.4)]" style={{ fontSize: 15, fontFamily: "Inter, sans-serif" }}>{p}</span>
              </div>
            ))}
          </div>
          <div className="mt-16 reveal">
            <div className="h-px bg-[#E64A19] w-10 mb-8" />
            <p className="font-sora font-bold text-[#F5F0E1] leading-tight" style={{ fontSize: "clamp(22px, 2.5vw, 34px)", letterSpacing: "-0.02em" }}>
              SKAYL is one team.<br /><span className="text-[#E64A19]">Built different by design.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
