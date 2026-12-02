import developmentImage from "@/assets/development.webp.asset.json";
import hospitalityImage from "@/assets/hospitality.webp.asset.json";
import interiorsImage from "@/assets/interiors.webp.asset.json";

export type Service = {
  number: string;
  title: string;
  description: string;
  icon: "business" | "application" | "commerce" | "hospitality" | "property" | "portfolio" | "landing" | "custom";
  image?: string;
  imageAlt?: string;
};

export const services: Service[] = [
  { number: "01", title: "BUSINESS WEBSITES", description: "Professional websites that build trust and present businesses effectively.", icon: "business" },
  { number: "02", title: "WEB APPLICATIONS", description: "Custom web-based applications designed around specific business needs.", icon: "application", image: developmentImage.url, imageAlt: "Web development code on a professional laptop" },
  { number: "03", title: "E-COMMERCE", description: "Modern online stores and product experiences.", icon: "commerce" },
  { number: "04", title: "RESTAURANT & CAFÉ WEBSITES", description: "Beautiful digital experiences for restaurants and hospitality businesses.", icon: "hospitality", image: hospitalityImage.url, imageAlt: "A warm modern restaurant interior" },
  { number: "05", title: "REAL ESTATE WEBSITES", description: "Property showcases, galleries and professional real estate experiences.", icon: "property", image: interiorsImage.url, imageAlt: "A refined contemporary property interior" },
  { number: "06", title: "PORTFOLIO WEBSITES", description: "Personal and professional portfolios.", icon: "portfolio" },
  { number: "07", title: "LANDING PAGES", description: "Focused pages for businesses, campaigns and launches.", icon: "landing" },
  { number: "08", title: "CUSTOM DIGITAL SOLUTIONS", description: "Bespoke website and application experiences.", icon: "custom" },
];
