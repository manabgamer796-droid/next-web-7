import { describe, expect, it } from "vitest";
import { pricingPlans } from "@/data/pricing";
import { projects, visibleProjects } from "@/data/projects";
import { enquirySchema } from "@/lib/enquiry-schema";

describe("NEXT WEB pricing", () => {
  it("keeps landing pages at AED 199–299", () => {
    expect(pricingPlans.find((plan) => plan.name === "LANDING PAGE")?.price).toBe("AED 199–299");
  });
  it("keeps business websites at AED 399–699", () => {
    expect(pricingPlans.find((plan) => plan.name === "BUSINESS WEBSITE")?.price).toBe("AED 399–699");
  });
  it("keeps premium websites at AED 799–1,499", () => {
    expect(pricingPlans.find((plan) => plan.name === "PREMIUM WEBSITE")?.price).toBe("AED 799–1,499");
  });
  it("uses a custom quotation for advanced custom work", () => {
    expect(pricingPlans.find((plan) => plan.name === "ADVANCED CUSTOM")?.price).toBe("Custom quotation");
  });
});

describe("Selected work", () => {
  it("shows exactly the six requested projects", () => {
    expect(projects).toHaveLength(6);
    expect(visibleProjects.map((project) => project.name)).toEqual([
      "QORVI",
      "MINT & MUG",
      "FARVYRA",
      "VYRON GAMING ARENA",
      "AURELIA SPACES & STORIES",
      "AUREON ESTATES",
    ]);
  });

  it("keeps every project on its requested URL", () => {
    expect(visibleProjects.map((project) => project.url)).toEqual([
      "https://qorvi-playback-263.vercel.app/",
      "https://mint-mug.vercel.app/",
      "https://farvyra.vercel.app/",
      "https://vyron-gaming-arena.vercel.app/",
      "https://aurelia-spaces-stories.vercel.app/",
      "https://aureon-estate-atelier.vercel.app/",
    ]);
  });
});

describe("Project enquiry validation", () => {
  const valid = {
    name: "Aisha Rahman",
    email: "aisha@example.com",
    businessName: "North Studio",
    projectType: "Business website",
    requirements: "We need a five-page website with a project gallery and an enquiry form.",
    website: "",
  };

  it("accepts a complete enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("requires a name", () => {
    expect(enquirySchema.safeParse({ ...valid, name: "" }).success).toBe(false);
  });
  it("requires at least 20 characters of project requirements", () => {
    expect(enquirySchema.safeParse({ ...valid, requirements: "Too short" }).success).toBe(false);
  });
});
