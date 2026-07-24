export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "Features", href: "#features", key: "features" },
  { label: "How It Works", href: "#how-it-works", key: "howItWorks" },
  { label: "Pricing", href: "#pricing", key: "pricing" },
  { label: "FAQ", href: "#faq", key: "faq" },
];

export const brandName = "HotCode AI Builder";
export const brandTagline = "The fastest way to build and ship websites with AI.";
export const primaryCTALabel = "Start Building Free";

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface FAQ {
  question: string;
  answer: string;
}