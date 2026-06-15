"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { useReveal } from "@/lib/useReveal";

function WebsiteShowcase({ url, screenshot }: { url: string; screenshot?: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-[rgba(245,240,225,0.08)]">
      {/* Browser chrome */}
      <div className="bg-[rgba(245,240,225,0.05)] px-4 py-3 flex items-center gap-3 border-b border-[rgba(245,240,225,0.07)]">
        <div className="flex gap-1.5">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />)}
        </div>
        <div className="flex-1 bg-[rgba(245,240,225,0.06)] rounded-md px-3 py-1 text-[rgba(245,240,225,0.35)] text-[12px] font-mono flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#28c840]" />
          {url}
        </div>
        <Link href={url} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={14} className="text-[rgba(245,240,225,0.35)] hover:text-[#E64A19] transition-colors" />
        </Link>
      </div>
      {/* Site preview */}
      {screenshot ? (
        <div className="relative overflow-hidden" style={{ height: 360 }}>
          <motion.div animate={{ y: [0, -200] }} transition={{ duration: 8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 1.5 }}>
            <Image src={screenshot} alt="Website preview" width={1200} height={900} className="w-full" />
          </motion.div>
        </div>
      ) : (
        <div className="relative overflow-hidden bg-[rgba(245,240,225,0.02)]" style={{ height: 360 }}>
          <iframe src={url} className="w-full h-full border-0 pointer-events-none scale-75 origin-top-left" style={{ width: "133%", height: "133%" }} title={`${url} preview`} loading="lazy" />
          <div className="absolute inset-0 pointer-events-none" />
        </div>
      )}
    </div>
  );
}

function BrandAlchemyViewer({ src }: { src: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-[rgba(245,240,225,0.08)] relative" style={{ height: 420 }}>
      <motion.div className="absolute inset-0" animate={{ scale: [1, 1.04, 1], x: [0, -30, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}>
        <Image src={src} alt="Brand Architecture" fill className="object-cover object-top" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,5,5,0.7)] to-transparent" />
      <div className="absolute bottom-4 left-5">
        <p className="text-[rgba(245,240,225,0.4)] text-[10px] tracking-[0.16em] uppercase" style={{ fontFamily: "Helvetica Neue" }}>Brand Architecture</p>
      </div>
    </div>
  );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Backdrop */}
      <motion.div className="absolute inset-0 bg-[rgba(15,5,5,0.9)] backdrop-blur-md cursor-pointer" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />

      {/* Panel — slides up from bottom */}
      <motion.div
        className="relative w-full max-w-5xl bg-[#0f0505] rounded-t-3xl overflow-y-auto"
        style={{ maxHeight: "92vh", border: "1px solid rgba(245,240,225,0.08)", borderBottom: "none" }}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Drag handle */}
        <div className="sticky top-0 z-10 bg-[#0f0505] px-8 pt-5 pb-4 border-b border-[rgba(245,240,225,0.06)]">
          <div className="w-10 h-1 rounded-full bg-[rgba(245,240,225,0.15)] mx-auto mb-4" />
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[rgba(245,240,225,0.35)] text-[11px] tracking-[0.18em] uppercase mb-1" style={{ fontFamily: "Helvetica Neue" }}>{project.category} · {project.year}</p>
              <h2 className="font-sora font-bold text-[#F5F0E1] text-[28px] tracking-tight" style={{ letterSpacing: "-0.02em" }}>{project.name}</h2>
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-full border border-[rgba(245,240,225,0.12)] flex items-center justify-center hover:bg-[#E64A19] hover:border-[#E64A19] transition-all duration-200 flex-shrink-0 mt-1">
              <X size={14} className="text-[rgba(245,240,225,0.6)]" />
            </button>
          </div>
        </div>

        <div className="px-8 pb-12 pt-8">
          {/* Tagline */}
          <p className="font-sora font-bold text-[#F5F0E1] mb-6 leading-tight" style={{ fontSize: "clamp(20px, 2.5vw, 28px)", letterSpacing: "-0.02em", maxWidth: 600 }}>
            {project.tagline}
          </p>

          {/* Description */}
          <p className="text-[rgba(245,240,225,0.5)] leading-relaxed mb-10 max-w-[640px]" style={{ fontSize: 15, fontFamily: "Inter, sans-serif" }}>
            {project.description}
          </p>

          {/* Deliverables + Palette row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div>
              <p className="text-[rgba(245,240,225,0.25)] text-[10px] tracking-[0.18em] uppercase mb-4" style={{ fontFamily: "Helvetica Neue" }}>Deliverables</p>
              <div className="flex flex-wrap gap-2">
                {project.deliverables.map((d) => (
                  <span key={d} className="border border-[rgba(245,240,225,0.1)] rounded-full px-3.5 py-1.5 text-[rgba(245,240,225,0.55)] text-[12px]" style={{ fontFamily: "Helvetica Neue", letterSpacing: "0.04em" }}>{d}</span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[rgba(245,240,225,0.25)] text-[10px] tracking-[0.18em] uppercase mb-4" style={{ fontFamily: "Helvetica Neue" }}>Brand Palette</p>
              <div className="flex gap-3">
                {project.palette.map((c) => (
                  <div key={c} className="flex flex-col items-center gap-1.5">
                    <div className="w-10 h-10 rounded-lg border border-[rgba(245,240,225,0.1)]" style={{ background: c }} />
                    <span className="text-[rgba(245,240,225,0.3)] font-mono" style={{ fontSize: 9 }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Brand alchemy sheet — cinematic pan */}
          {project.brandAlchemySheet && <div className="mb-6"><BrandAlchemyViewer src={project.brandAlchemySheet} /></div>}

          {/* Website showcase */}
          {project.websiteUrl && (
            <div className="mb-6">
              <p className="text-[rgba(245,240,225,0.25)] text-[10px] tracking-[0.18em] uppercase mb-4" style={{ fontFamily: "Helvetica Neue" }}>Live Website</p>
              <WebsiteShowcase url={project.websiteUrl} screenshot={project.websiteScreenshot} />
            </div>
          )}

          {/* Visit site CTA */}
          {project.websiteUrl && (
            <div className="mt-8 pt-8 border-t border-[rgba(245,240,225,0.06)] flex items-center justify-between flex-wrap gap-4">
              <p className="text-[rgba(245,240,225,0.35)]" style={{ fontSize: 14, fontFamily: "Inter, sans-serif" }}>Want results like this for your brand?</p>
              <div className="flex gap-3">
                <Link href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-[rgba(245,240,225,0.15)] text-[rgba(245,240,225,0.6)] rounded-full px-5 py-2.5 hover:text-[#F5F0E1] hover:border-[rgba(245,240,225,0.3)] transition-all text-[13px]" style={{ fontFamily: "Helvetica Neue", letterSpacing: "0.04em" }}>
                  Visit site <ExternalLink size={12} />
                </Link>
                <Link href="#contact" onClick={onClose} className="flex items-center gap-2 bg-[#E64A19] text-[#0F0505] rounded-full px-5 py-2.5 hover:bg-[#FF8A65] transition-all text-[13px] font-semibold" style={{ fontFamily: "Helvetica Neue", letterSpacing: "0.04em" }}>
                  Start a project <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          )}
          {!project.websiteUrl && (
            <div className="mt-8 pt-8 border-t border-[rgba(245,240,225,0.06)] flex items-center justify-between flex-wrap gap-4">
              <p className="text-[rgba(245,240,225,0.35)]" style={{ fontSize: 14, fontFamily: "Inter, sans-serif" }}>Want results like this for your brand?</p>
              <Link href="#contact" onClick={onClose} className="flex items-center gap-2 bg-[#E64A19] text-[#0F0505] rounded-full px-5 py-2.5 hover:bg-[#FF8A65] transition-all text-[13px] font-semibold" style={{ fontFamily: "Helvetica Neue", letterSpacing: "0.04em" }}>
                Start a project <ArrowUpRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const ref = useReveal() as React.RefObject<HTMLDivElement>;

  return (
    <>
      <section ref={ref} id="work" className="bg-[#0a0303] relative overflow-hidden" style={{ padding: "140px 80px" }}>
        <div className="absolute top-0 left-20 right-20 h-px bg-[rgba(245,240,225,0.05)]" />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <p className="reveal text-[rgba(245,240,225,0.2)] tracking-[0.2em] uppercase mb-6" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11 }}>Selected work</p>
            <h2 className="reveal font-sora font-bold text-[#F5F0E1] leading-tight" style={{ fontSize: "clamp(40px, 5vw, 68px)", letterSpacing: "-0.03em" }}>What we&apos;ve built.</h2>
          </div>
          <p className="reveal text-[rgba(245,240,225,0.28)] max-w-[240px]" style={{ fontSize: 13, fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", letterSpacing: "0.04em" }}>
            Click any project to explore the full case study.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 reveal">
          {projects.map((p) => (
            <motion.div
              key={p.slug}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${p.span}`}
              style={{ background: p.bg, minHeight: p.tall ? 380 : 290, border: "1px solid rgba(245,240,225,0.04)" }}
              whileHover={{ scale: 1.012 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={() => setActiveProject(p)}
            >
              {/* Accent glow */}
              <div className="absolute inset-0 opacity-50" style={{ background: `radial-gradient(circle at 70% 30%, ${p.accent}44 0%, transparent 65%)` }} />

              {/* Brand alchemy preview for projects that have it */}
              {p.brandAlchemySheet && (
                <div className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500">
                  <Image src={p.brandAlchemySheet} alt="" fill className="object-cover object-top" />
                </div>
              )}

              {/* Ghost letter */}
              <div className="absolute inset-0 flex items-center justify-center font-sora font-extrabold select-none group-hover:scale-110 transition-transform duration-700" style={{ fontSize: p.tall ? 160 : 120, color: "transparent", WebkitTextStroke: "1px rgba(245,240,225,0.04)", letterSpacing: "-0.05em" }}>
                {p.letter}
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[rgba(15,5,5,0)] group-hover:bg-[rgba(15,5,5,0.25)] transition-colors duration-300" />

              {/* View indicator */}
              <div className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[rgba(245,240,225,0.06)] border border-[rgba(245,240,225,0.08)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-[#E64A19] group-hover:border-[#E64A19]">
                <ArrowUpRight size={14} className="text-[rgba(245,240,225,0.6)] group-hover:text-[#0F0505]" />
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-7" style={{ background: "linear-gradient(transparent, rgba(15,5,5,0.9))" }}>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[rgba(245,240,225,0.38)] mb-1.5" style={{ fontSize: 10, fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", letterSpacing: "0.16em", textTransform: "uppercase" }}>{p.category}</p>
                    <h3 className="font-sora text-[20px] font-bold text-[#F5F0E1] tracking-tight mb-1" style={{ letterSpacing: "-0.01em" }}>{p.name}</h3>
                    <p className="text-[rgba(245,240,225,0.38)]" style={{ fontSize: 13, fontFamily: "Inter, sans-serif" }}>{p.deliverables.slice(0, 3).join(" · ")}</p>
                  </div>
                  <span className="text-[rgba(245,240,225,0.2)]" style={{ fontSize: 12, fontFamily: "Helvetica Neue", letterSpacing: "0.06em" }}>{p.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {activeProject && <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />}
      </AnimatePresence>
    </>
  );
}
