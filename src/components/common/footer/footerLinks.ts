import { FooterSection } from "./types";

export const footerSections: FooterSection[] = [
  {
    title: "Shop",
    links: [
      { label: "Collections", href: "/collections" },
      { label: "Looks", href: "/looks" },
      { label: "Categories", href: "/categories" },
      { label: "AI Stylist", href: "/ai-stylist" },
    ],
  },

  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },

  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
    ],
  },

  {
    title: "Follow",
    links: [
      { label: "Instagram", href: "#" },
      { label: "Pinterest", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
];