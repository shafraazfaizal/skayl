import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKAYL — Your In-House Creative Team",
  description: "Web development, branding, design, and content — one embedded team. UK & Sri Lanka.",
  openGraph: { title: "SKAYL", description: "Your in-house creative team.", url: "https://skayl.co.uk", siteName: "SKAYL", locale: "en_GB", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
