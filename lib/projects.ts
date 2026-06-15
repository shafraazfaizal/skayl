export type Project = {
  slug: string;
  name: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  deliverables: string[];
  palette: string[];
  bg: string;
  accent: string;
  letter: string;
  span: string;
  tall: boolean;
  // Asset paths relative to /public
  brandAlchemySheet?: string;
  websiteUrl?: string;
  websiteScreenshot?: string;
  assets: {
    type: "image" | "video" | "website";
    src: string;
    caption?: string;
    span?: "full" | "half" | "third";
  }[];
};

export const projects: Project[] = [
  {
    slug: "autovive",
    name: "AutoVive",
    category: "Automotive · Car Wash Startup",
    year: "2024",
    tagline: "A 360° brand ecosystem for Sri Lanka's first fully digital car wash.",
    description:
      "Built a complete brand identity for AutoVive — from logo and visual system to team uniforms, site signage, pitch deck, and a full suite of social media assets. The brief: make a utility-based service feel world-class. The result: a cohesive, scalable brand built to raise capital and win customers.",
    deliverables: ["Logo & Visual Identity", "Brand System", "Social Media Design", "Pitch Deck", "Uniform Design", "Site Signage"],
    palette: ["#0A2B5C", "#00B4D8", "#FFFFFF", "#1A1A2E"],
    bg: "#06111a",
    accent: "#00B4D8",
    letter: "A",
    span: "col-span-1 lg:col-span-2",
    tall: false,
    brandAlchemySheet: "/work/autovive/brand-alchemy.png",
    assets: [
      { type: "image", src: "/work/autovive/brand-alchemy.png", caption: "Brand Architecture Overview", span: "full" },
    ],
  },
  {
    slug: "shajara",
    name: "Shajara Tea",
    category: "F&B · Ceylon Tea Brand",
    year: "2024",
    tagline: "Complete branding kit for a premium Ceylon tea brand targeting the Middle East.",
    description:
      "Developed the entire visual identity for Shajara — an elegant Arabic-inspired aesthetic rooted in Sri Lanka's tea heritage. Designed printable packaging, product labels, product photography direction, social media posts, and engaging reels. Every element crafted to align with the brand's cultural essence and premium positioning.",
    deliverables: ["Logo & Visual Identity", "Packaging Design", "Product Labels", "Product Photography", "Social Media Posts", "Reels"],
    palette: ["#2D5A27", "#B8860B", "#F5F0E1", "#1A0F08"],
    bg: "#070f07",
    accent: "#2D5A27",
    letter: "S",
    span: "col-span-1",
    tall: true,
    brandAlchemySheet: "/work/shajara/brand-alchemy.png",
    assets: [
      { type: "image", src: "/work/shajara/brand-alchemy.png", caption: "Brand Architecture Overview", span: "full" },
    ],
  },
  {
    slug: "lessonflow",
    name: "LessonFlow",
    category: "SaaS · EdTech Platform",
    year: "2024",
    tagline: "Full-stack SaaS platform built for UK driving instructors.",
    description:
      "Designed and developed LessonFlow end-to-end — a Next.js 15 SaaS platform for driving instructors to manage learners, schedule lessons, and communicate via WhatsApp. Includes a learner portal, ADI dashboard, Twilio WhatsApp integration, and Resend email automation. Built solo from concept to deployment.",
    deliverables: ["Full-Stack Development", "UI/UX Design", "Logo Design", "Brand Identity", "Supabase Architecture", "WhatsApp Integration"],
    palette: ["#E64A19", "#0F0505", "#F5F0E1", "#FF8A65"],
    bg: "#0f0605",
    accent: "#E64A19",
    letter: "L",
    span: "col-span-1",
    tall: true,
    websiteUrl: "https://lessonflow.uk",
    assets: [],
  },
  {
    slug: "framed-splendor",
    name: "Framed Splendor",
    category: "E-commerce · Premium Bathroom Mirrors",
    year: "2024",
    tagline: "Premium LED mirror brand with a full e-commerce build and brand identity.",
    description:
      "Built the complete digital presence for Framed Splendor — a UK-based premium bathroom LED mirror brand. Designed and developed a full React/Vite e-commerce site with eight product listings, a complete brand identity system, logo, and ongoing social media content. The brief was to position a product-led brand in the premium tier — and make it feel like it belonged there.",
    deliverables: ["E-commerce Development", "Brand Identity", "Logo Design", "Social Media Design", "Product Photography Direction", "Content Strategy"],
    palette: ["#C9A84C", "#0A0A0A", "#F5F0E1", "#8B7355"],
    bg: "#070a07",
    accent: "#C9A84C",
    letter: "F",
    span: "col-span-1 lg:col-span-2",
    tall: false,
    websiteUrl: "https://framedsplendor.co.uk",
    websiteScreenshot: "/work/framed-splendor/screenshot.png",
    assets: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
