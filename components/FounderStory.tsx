"use client";
import { useReveal } from "@/lib/useReveal";

const leftSkills = ["Full-stack web development", "SaaS & web applications", "E-commerce platforms", "UI/UX & product strategy", "Brand identity systems"];
const rightSkills = ["Graphic design & branding", "Social media content design", "Videography & editing", "Product & brand photography", "Reel production & storytelling"];

export default function FounderStory() {
  const ref = useReveal() as React.RefObject<HTMLDivElement>;
  return (
    <section ref={ref} id="about" className="bg-[#F5F0E1] relative overflow-hidden" style={{ padding: "140px 80px" }}>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
        <div>
          <p className="reveal text-[rgba(15,5,5,0.28)] tracking-[0.2em] uppercase mb-6" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>Who we are</p>
          <h2 className="reveal font-sora font-bold text-[#0F0505] leading-tight" style={{ fontSize: "clamp(40px, 5.5vw, 72px)", letterSpacing: "-0.03em", maxWidth: 560 }}>
            Two specialists.<br />One complete studio.
          </h2>
        </div>
        <p className="reveal text-[rgba(15,5,5,0.5)] leading-relaxed max-w-[360px]" style={{ fontSize: 16, fontFamily: "Inter, sans-serif" }}>
          We built SKAYL because the best digital work happens when the people who code, design, shoot, and edit share the same room — and the same vision.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 reveal">
        {[{ role: "Product & Development", skills: leftSkills }, { role: "Creative & Production", skills: rightSkills }].map((f, i) => (
          <div key={f.role} className={`group border border-[rgba(15,5,5,0.1)] p-10 relative overflow-hidden hover:border-[#E64A19] transition-colors duration-400 ${i === 0 ? "rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl" : "rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl border-t-0 lg:border-t lg:border-l-0"}`} style={{ background: "rgba(15,5,5,0.03)" }}>
            <div className="absolute top-0 left-0 w-full h-[2px] bg-[#E64A19] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <p className="text-[10px] tracking-[0.18em] uppercase text-[#E64A19] mb-6" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif" }}>Co-Founder</p>
            <h3 className="font-sora text-[26px] font-bold text-[#0F0505] tracking-tight mb-10" style={{ letterSpacing: "-0.02em" }}>{f.role}</h3>
            <div className="flex flex-col gap-3.5">
              {f.skills.map((s) => (
                <div key={s} className="flex items-center gap-3 text-[14px] text-[rgba(15,5,5,0.5)]" style={{ fontFamily: "Inter, sans-serif" }}>
                  <span className="w-4 h-px bg-[#E64A19] flex-shrink-0" />{s}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-14 flex items-center justify-between gap-8 flex-wrap reveal">
        <p className="font-sora font-bold text-[#0F0505] leading-tight" style={{ fontSize: "clamp(18px, 2.5vw, 26px)", letterSpacing: "-0.02em", maxWidth: 580 }}>
          Together, from first brief to final pixel — one team, one process, one vision.
        </p>
        <div className="w-11 h-11 rounded-full bg-[#E64A19] flex-shrink-0" />
      </div>
    </section>
  );
}
