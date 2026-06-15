import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#080101]" style={{ padding: "60px 80px 40px", borderTop: "1px solid rgba(245,240,225,0.05)" }}>
      <div className="flex flex-col lg:flex-row justify-between gap-12 pb-12 mb-10" style={{ borderBottom: "1px solid rgba(245,240,225,0.05)" }}>
        <div>
          <Image src="/logo/Light_Theme.svg" alt="SKAYL" width={100} height={30} className="object-contain mb-4 opacity-70" />
          <p className="text-[rgba(245,240,225,0.28)]" style={{ fontSize: 13, fontFamily: "Inter, sans-serif", maxWidth: 200, lineHeight: 1.6 }}>Your in-house creative team. UK &amp; Sri Lanka.</p>
        </div>
        <div className="flex gap-16 flex-wrap">
          {[
            { heading: "Studio", links: [{ l: "Work", h: "#work" }, { l: "Services", h: "#services" }, { l: "Process", h: "#process" }, { l: "About", h: "#about" }] },
            { heading: "Services", links: [{ l: "Web Development", h: "#services" }, { l: "Branding & Design", h: "#services" }, { l: "Content & Media", h: "#services" }, { l: "Event Management", h: "#services" }] },
            { heading: "Contact", links: [{ l: "hello@skayl.co.uk", h: "mailto:hello@skayl.co.uk" }, { l: "Instagram", h: "#" }, { l: "LinkedIn", h: "#" }] },
          ].map((col) => (
            <div key={col.heading}>
              <h4 className="text-[rgba(245,240,225,0.18)] mb-5" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase" }}>{col.heading}</h4>
              {col.links.map((link) => (<Link key={link.l} href={link.h} className="block text-[rgba(245,240,225,0.4)] hover:text-[#F5F0E1] mb-3 transition-colors duration-200" style={{ fontFamily: "Inter, sans-serif", fontSize: 14 }}>{link.l}</Link>))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p className="text-[rgba(245,240,225,0.18)]" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 12, letterSpacing: "0.04em" }}>© 2025 SKAYL. All rights reserved.</p>
        <div className="flex gap-5">
          {["Instagram", "LinkedIn", "Twitter"].map((s) => (<Link key={s} href="#" className="text-[rgba(245,240,225,0.18)] hover:text-[#E64A19] transition-colors duration-200" style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s}</Link>))}
        </div>
      </div>
    </footer>
  );
}
