import founderImage from "@/assets/manab-founder-natural.jpeg.asset.json";

export type TeamMember = {
  name: string;
  role: string;
  description: string;
  photo: string;
  photoAlt: string;
  visible: boolean;
};

/** Add, edit or hide team profiles here. Never add someone without their approval. */
export const teamMembers: TeamMember[] = [
  {
    name: "MANAB SUTTRADHAR",
    role: "Founder of NEXT WEB | Web Developer",
    description: "Manab leads NEXT WEB with a focus on thoughtful design, clear communication and digital experiences shaped around each client’s requirements.",
    photo: founderImage.url,
    photoAlt: "Manab Suttradhar, founder and owner of NEXT WEB",
    visible: true,
  },
];

export const visibleTeamMembers = teamMembers.filter((member) => member.visible);
