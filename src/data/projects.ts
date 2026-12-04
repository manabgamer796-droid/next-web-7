import qorviImage from "@/assets/qorvi-current.webp.asset.json";
import mintMugImage from "@/assets/mint-mug-current.webp.asset.json";
import farvyraImage from "@/assets/farvyra-current.webp.asset.json";
import vyronImage from "@/assets/vyron-gaming-arena-current.webp.asset.json";
import aureliaImage from "@/assets/aurelia-spaces-stories-current.webp.asset.json";
import aureonImage from "@/assets/aureon-estates-current.webp.asset.json";

export type Project = {
  name: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  url: string;
  displayOrder: number;
  visible: boolean;
};

/**
 * Edit this file to update the portfolio. Change any text, image, URL or order;
 * set visible to false to hide a project without deleting its entry.
 */
export const projects: Project[] = [
  {
    name: "QORVI",
    category: "Productivity web application",
    description: "A calm digital workspace that brings plans, ideas and everyday priorities into one focused experience.",
    image: qorviImage.url,
    imageAlt: "Current QORVI productivity website with its refined mint-green interface",
    url: "https://qorvi-playback-263.vercel.app/",
    displayOrder: 1,
    visible: true,
  },
  {
    name: "MINT & MUG",
    category: "Restaurant & café website",
    description: "A warm hospitality experience designed around inviting visuals, menus and the simple pleasure of a café visit.",
    image: mintMugImage.url,
    imageAlt: "Mint & Mug café website homepage",
    url: "https://mint-mug.vercel.app/",
    displayOrder: 2,
    visible: true,
  },
  {
    name: "FARVYRA",
    category: "Agriculture technology",
    description: "A forward-looking digital presence that makes intelligent agriculture feel clear, credible and accessible.",
    image: farvyraImage.url,
    imageAlt: "FARVYRA intelligent agriculture website homepage",
    url: "https://farvyra.vercel.app/",
    displayOrder: 3,
    visible: true,
  },
  {
    name: "VYRON GAMING ARENA",
    category: "Gaming & entertainment",
    description: "An energetic gaming destination with bold typography, immersive visuals and a clear competitive spirit.",
    image: vyronImage.url,
    imageAlt: "VYRON Gaming Arena website homepage",
    url: "https://vyron-gaming-arena.vercel.app/",
    displayOrder: 4,
    visible: true,
  },
  {
    name: "AURELIA SPACES & STORIES",
    category: "Interiors & architecture",
    description: "An editorial architecture portfolio that gives spaces, materials and visual stories room to breathe.",
    image: aureliaImage.url,
    imageAlt: "Aurelia Spaces & Stories interiors website homepage",
    url: "https://aurelia-spaces-stories.vercel.app/",
    displayOrder: 5,
    visible: true,
  },
  {
    name: "AUREON ESTATES",
    category: "Real estate website",
    description: "A refined property experience for presenting premium residences with elegant galleries and clear enquiry paths.",
    image: aureonImage.url,
    imageAlt: "Aureon Estates premium property website homepage",
    url: "https://aureon-estate-atelier.vercel.app/",
    displayOrder: 6,
    visible: true,
  },
];

export const visibleProjects = projects
  .filter((project) => project.visible)
  .sort((a, b) => a.displayOrder - b.displayOrder);
