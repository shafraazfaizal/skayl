"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const logoScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.88]);

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#0F0505]" style={{ padding: "0 0 80px" }}>
      {/* Ambient glows */}
      <motion.div className="absolute pointer-events-none" style={{ width: 900, height: 900, top: -300, right: -250, background: "radial-gradient(circle, rgba(230,74,25,0.14) 0%, transparent 65%)", borderRadius: "50%", y: glowY }} />
      <motion.div className="absolute pointer-events-none" style={{ width: 500, height: 500, bottom: -100, left: -120, background: "radial-gradient(circle, rgba(92,29,11,0.25) 0%, transparent 70%)", borderRadius: "50%" }} />

      {/* Logo — top right, parallax fade */}
      <motion.div className="absolute top-24 right-10 hidden lg:block pointer-events-none select-none" style={{ opacity: logoOpacity, scale: logoScale }}>
        <Image src="/logo/logo.svg" alt="" width={280} height={280} className="object-contain" priority />
      </motion.div>

      {/* Marquee ticker — top */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden py-2 border-b border-[rgba(245,240,225,0.04)]">
        <motion.div className="flex gap-12 whitespace-nowrap" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}>
          {Array(8).fill(null).map((_, i) => (
            <span key={i} className="text-[rgba(245,240,225,0.1)] text-[11px] tracking-[0.2em] uppercase flex-shrink-0" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif" }}>
              Web Development &nbsp;·&nbsp; Branding &nbsp;·&nbsp; Design &nbsp;·&nbsp; Photography &nbsp;·&nbsp; Videography &nbsp;·&nbsp; Content
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main content */}
      <motion.div style={{ y: contentY }} className="relative px-10 md:px-16 lg:px-20 pt-24">
        <motion.div className="flex items-center gap-3 mb-10" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.1 }}>
          <motion.span className="block h-px bg-[#E64A19]" initial={{ width: 0 }} animate={{ width: 24 }} transition={{ duration: 0.8, delay: 0.3 }} />
          <span className="text-[11px] tracking-[0.22em] uppercase text-[rgba(245,240,225,0.4)]" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif" }}>
            Creative Studio — UK &amp; Sri Lanka
          </span>
        </motion.div>

        {/* Staggered headline reveal */}
        <div className="overflow-hidden mb-2">
          <motion.h1 className="font-sora text-[rgba(245,240,225,0.2)] leading-none tracking-tight" style={{ fontSize: "clamp(44px, 7.5vw, 108px)", letterSpacing: "-0.035em" }} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}>
            We don&apos;t work for you.
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-12">
          <motion.h1 className="font-sora text-[#F5F0E1] leading-none tracking-tight" style={{ fontSize: "clamp(44px, 7.5vw, 108px)", letterSpacing: "-0.035em" }} initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.28 }}>
            We work <em className="not-italic text-[#E64A19]">with</em> you.
          </motion.h1>
        </div>

        {/* Sub + CTA */}
        <motion.div className="flex flex-col md:flex-row md:items-end justify-between gap-10" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55 }}>
          <p className="text-[rgba(245,240,225,0.45)] leading-relaxed max-w-[420px]" style={{ fontSize: "clamp(15px, 1.5vw, 18px)", fontFamily: "Inter, sans-serif" }}>
            Development, design, branding, and content — one embedded team, one creative language, zero coordination overhead.
          </p>
          <div className="flex items-center gap-5 flex-shrink-0">
            <Link href="#contact" className="group flex items-center gap-2.5 bg-[#E64A19] text-[#0F0505] rounded-full px-7 py-3.5 hover:bg-[#FF8A65] transition-all duration-300 hover:-translate-y-0.5" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: "0.04em" }}>
              Start a project
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1.5 9.5L9.5 1.5M9.5 1.5H4M9.5 1.5V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="#work" className="text-[rgba(245,240,225,0.4)] hover:text-[#F5F0E1] transition-colors border-b border-[rgba(245,240,225,0.15)] hover:border-[rgba(245,240,225,0.5)] pb-0.5" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 13, letterSpacing: "0.04em" }}>
              View work
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll line — vertical right
      <motion.div className="absolute bottom-8 right-16 hidden lg:flex flex-col items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        <span className="text-[rgba(245,240,225,0.2)] tracking-[0.2em] uppercase" style={{ fontFamily: "Helvetica Neue", fontSize: 9, writingMode: "vertical-rl" }}>Scroll</span>
        <div className="w-px h-14 bg-[rgba(245,240,225,0.08)] overflow-hidden">
          <motion.div className="w-full h-1/2 bg-[#E64A19]" animate={{ y: ["-100%", "300%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        </div>
      </motion.div> */}
    </section>
  );
}
