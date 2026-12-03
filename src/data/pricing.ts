export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  popular: boolean;
};

/** Update package names, ranges and descriptions here. Final quotes remain requirement-based. */
export const pricingPlans: PricingPlan[] = [
  {
    name: "LANDING PAGE",
    price: "AED 199–299",
    description: "A focused page for a business, campaign, launch or focused online presence.",
    popular: false,
  },
  {
    name: "BUSINESS WEBSITE",
    price: "AED 399–699",
    description: "A professional multi-page website designed to present your business clearly and build trust.",
    popular: true,
  },
  {
    name: "PREMIUM WEBSITE",
    price: "AED 799–1,499",
    description: "A more tailored digital experience with a broader scope and carefully crafted interactions.",
    popular: false,
  },
  {
    name: "ADVANCED CUSTOM",
    price: "Custom quotation",
    description: "For web applications and bespoke requirements that need a project-specific plan.",
    popular: false,
  },
];
