import qorviImage from "@/assets/qorvi-current.webp.asset.json";
import qorviImageVideo from "@/assets/qorvi-interface.mp4.asset.json";
import mintMugImage from "@/assets/mint-mug-current.webp.asset.json";
import mintMugImageVideo from "@/assets/mint-mug-interface.mp4.asset.json";
import aureonImage from "@/assets/aureon-estates-current.webp.asset.json";
import aureonImageVideo from "@/assets/aureon-estates-interface.mp4.asset.json";
import farvyraImage from "@/assets/farvyra-current.webp.asset.json";
import farvyraImageVideo from "@/assets/farvyra-interface.mp4.asset.json";
import aureliaImage from "@/assets/aurelia-spaces-stories-current.webp.asset.json";
import aureliaImageVideo from "@/assets/aurelia-spaces-stories-interface.mp4.asset.json";
import vyronImage from "@/assets/vyron-gaming-arena-current.webp.asset.json";
import vyronImageVideo from "@/assets/vyron-gaming-arena-interface.mp4.asset.json";

export type Service = {
  number: string;
  title: string;
  description: string;
  icon: "business" | "application" | "commerce" | "hospitality" | "property" | "portfolio" | "landing" | "custom";
  image: string;
  imageAlt: string;
  video: string;
};

export const services: Service[] = [
  { number: "01", title: "BUSINESS WEBSITES", description: "Professional websites that build trust and present businesses effectively.", icon: "business", image: farvyraImage.url, imageAlt: "Business Websites interface showcase", video: farvyraImageVideo.url },
  { number: "02", title: "WEB APPLICATIONS", description: "Custom web-based applications designed around specific business needs.", icon: "application", image: qorviImage.url, imageAlt: "Web Applications interface showcase", video: qorviImageVideo.url },
  { number: "03", title: "E-COMMERCE", description: "Modern online stores and product experiences.", icon: "commerce", image: mintMugImage.url, imageAlt: "E-Commerce interface showcase", video: mintMugImageVideo.url },
  { number: "04", title: "RESTAURANT & CAFÉ WEBSITES", description: "Beautiful digital experiences for restaurants and hospitality businesses.", icon: "hospitality", image: mintMugImage.url, imageAlt: "Restaurant & Café Websites interface showcase", video: mintMugImageVideo.url },
  { number: "05", title: "REAL ESTATE WEBSITES", description: "Property showcases, galleries and professional real estate experiences.", icon: "property", image: aureonImage.url, imageAlt: "Real Estate Websites interface showcase", video: aureonImageVideo.url },
  { number: "06", title: "PORTFOLIO WEBSITES", description: "Personal and professional portfolios.", icon: "portfolio", image: aureliaImage.url, imageAlt: "Portfolio Websites interface showcase", video: aureliaImageVideo.url },
  { number: "07", title: "LANDING PAGES", description: "Focused pages for businesses, campaigns and launches.", icon: "landing", image: vyronImage.url, imageAlt: "Landing Pages interface showcase", video: vyronImageVideo.url },
  { number: "08", title: "CUSTOM DIGITAL SOLUTIONS", description: "Bespoke website and application experiences.", icon: "custom", image: qorviImage.url, imageAlt: "Custom Digital Solutions interface showcase", video: qorviImageVideo.url },
];
