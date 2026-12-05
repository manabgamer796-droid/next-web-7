export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  popular: boolean;
  range?: readonly [number, number];
  scope: string[];
};

/** Update package names, ranges and descriptions here. Final quotes remain requirement-based. */
export const pricingPlans: PricingPlan[] = [
  {
    name: "LANDING PAGE",
    price: "$199–299",
    description: "A focused page for a business, campaign, launch or focused online presence.",
    popular: false,
    range: [199, 299],
    scope: ["A focused single-page experience", "Responsive interface design", "Content and enquiry needs agreed in scope"],
  },
  {
    name: "BUSINESS WEBSITE",
    price: "$399–699",
    description: "A professional multi-page website designed to present your business clearly and build trust.",
    popular: true,
    range: [399, 699],
    scope: ["A multi-page business presence", "Consistent page and navigation design", "Business content and contact journeys"],
  },
  {
    name: "PREMIUM WEBSITE",
    price: "$799–1,499",
    description: "A more tailored digital experience with a broader scope and carefully crafted interactions.",
    popular: false,
    range: [799, 1499],
    scope: ["A more tailored website experience", "Broader content and interaction planning", "Project-specific functionality agreed upfront"],
  },
  {
    name: "ADVANCED CUSTOM",
    price: "Custom quotation",
    description: "For web applications and bespoke requirements that need a project-specific plan.",
    popular: false,
    scope: ["Discovery for bespoke requirements", "Custom functionality and integration planning", "A tailored scope and quotation"],
  },
];

const usd = new Intl.NumberFormat("en-US");
const appNames = ["FOCUSED WEB APP", "BUSINESS PLATFORM", "PREMIUM WEB APP", "ADVANCED CUSTOM APP"];
const appScopes = [
  ["One focused business workflow", "Purpose-built screens and user journey", "Data and access needs agreed in scope"],
  ["Connected business workflows", "Dashboard and management interface planning", "Roles and integrations defined in discovery"],
  ["A broader application experience", "Multiple connected journeys and modules", "Testing and launch planning for the agreed scope"],
  ["SaaS-style and bespoke platform discovery", "Complex workflows and integration assessment", "A project-specific delivery plan and quotation"],
];

/** App ranges are derived, not independently priced: exactly twice the website basis. */
export const webAppPlans: PricingPlan[] = pricingPlans.map((plan, index) => {
  const range: readonly [number, number] | undefined = plan.range ? [plan.range[0] * 2, plan.range[1] * 2] : undefined;
  return {
    name: appNames[index] ?? "CUSTOM WEB APP",
    price: range ? `$${usd.format(range[0])}–${usd.format(range[1])}` : "Custom quotation",
    description: ["A focused application for a clearly defined task or workflow.", "A business platform shaped around your operational requirements.", "A more extensive application with carefully planned user experiences.", "For bespoke platforms requiring a dedicated discovery and delivery plan."][index] ?? plan.description,
    popular: plan.popular,
    scope: appScopes[index] ?? [],
    ...(range ? { range } : {}),
  };
});
