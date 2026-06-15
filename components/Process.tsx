"use client";
import { useReveal } from "@/lib/useReveal";

const steps = [
  { num: "01", name: "Discover", desc: "We learn your business, audience, and goals before touching any tools." },
  { num: "02", name: "Design", desc: "Brand direction and creative strategy locked in before a line of code is written." },
  { num: "03", name: "Build", desc: "Dev, design, and production running in parallel — no sequential handoffs." },
  { num: "04", name: "Launch", desc: "Tested, optimised, deployed. Launch day feels like a milestone, not a risk." },
  { num: "05", name: "Grow", desc: "We stay embedded. Ongoing support, content, and iteration as you scale." },
];

export default function Process() {
  const ref = useReveal() as React.RefObject<HTMLDivElement>;
  return (
    <section ref={ref} id="process" className="bg-[#F5F0E1] relative overflow-hidden" style={{ padding: "140px 80px" }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        <div>
          <p className="reveal text-[rgba(15,5,5,0.28)] tracking-[0.2em] uppercase mb-6" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>How it works</p>
          <h2 className="reveal font-sora font-bold text-[#0F0505] leading-tight" style={{ fontSize: "clamp(40px, 5vw, 68px)", letterSpacing: "-0.03em" }}>
            You&apos;ll always know<br /><span className="text-[rgba(15,5,5,0.22)]">where things stand.</span>
          </h2>
        </div>
        <div className="lg:pt-20 reveal">
          <p className="text-[rgba(15,5,5,0.5)] leading-relaxed" style={{ fontSize: 16, fontFamily: "Inter, sans-serif" }}>
            No guesswork, no radio silence. Clear stages, direct communication, and a team that treats your deadline like their own.
          </p>
        </div>
      </div>
      <div className="flex flex-col">
        {steps.map((s, i) => (
          <div key={s.name} className="group reveal flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12 py-8 border-b border-[rgba(15,5,5,0.1)] hover:border-[#E64A19] transition-colors duration-300" style={{ ...(i === 0 ? { borderTop: "1px solid rgba(15,5,5,0.1)" } : {}), transitionDelay: `${i * 0.06}s` }}>
            <span className="font-sora font-bold text-[rgba(15,5,5,0.1)] flex-shrink-0 group-hover:text-[rgba(230,74,25,0.22)] transition-colors duration-300" style={{ fontSize: 52, letterSpacing: "-0.04em", lineHeight: 1, width: 80 }}>{s.num}</span>
            <h3 className="font-sora font-bold text-[#0F0505] flex-shrink-0 group-hover:text-[#E64A19] transition-colors duration-300" style={{ fontSize: "clamp(22px, 2.5vw, 30px)", letterSpacing: "-0.02em", minWidth: 160 }}>{s.name}</h3>
            <p className="text-[rgba(15,5,5,0.5)] leading-relaxed flex-1" style={{ fontSize: 15, fontFamily: "Inter, sans-serif" }}>{s.desc}</p>
            <div className="hidden sm:flex ml-auto">
              <div className="w-8 h-8 rounded-full border border-[rgba(15,5,5,0.12)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-[#E64A19] group-hover:border-[#E64A19]">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 8L8 2M8 2H4M8 2V6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
