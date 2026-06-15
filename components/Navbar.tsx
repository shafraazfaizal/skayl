"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-6">
      <nav className={`flex items-center gap-4 px-4 py-3 rounded-full w-full max-w-3xl transition-all duration-700 ${scrolled
        ? "bg-[rgba(15,5,5,0.4)] backdrop-blur-2xl border border-[rgba(245,240,225,0.1)] shadow-[0_8px_40px_rgba(0,0,0,0.2)]"
        : "bg-[rgba(15,5,5,0.15)] backdrop-blur-md border border-[rgba(245,240,225,0.07)]"
        }`}>
        <Link href="/" className="flex-shrink-0">
          <Image src="/logo/Light_Theme.svg" alt="SKAYL" width={100} height={100} className="object-contain rounded-full" priority />
        </Link>
        <div className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
          {[{ label: "Services", href: "#services" }, { label: "Work", href: "#work" }, { label: "Process", href: "#process" }, { label: "About", href: "#about" }, { label: "FAQ", href: "#faq" }].map((l) => (
            <Link key={l.label} href={l.href} className="font-helvetica text-[11px] font-medium tracking-[0.12em] uppercase text-[rgba(245,240,225,0.5)] hover:text-[#F5F0E1] px-3.5 py-1.5 rounded-full hover:bg-[rgba(245,240,225,0.06)] transition-all duration-200">
              {l.label}
            </Link>
          ))}
        </div>
        <Link href="#contact" className="flex-shrink-0 w-9 h-9 rounded-full bg-[#E64A19] flex items-center justify-center hover:bg-[#FF8A65] hover:scale-105 transition-all duration-200">
          <ArrowUpRight size={15} className="text-[#0F0505]" strokeWidth={2.5} />
        </Link>
      </nav>
    </div>
  );
}
