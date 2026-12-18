import type { StaticImageData } from "next/image";
import advocate1 from "@/public/images/supplied/team-1.png";
import advocate2 from "@/public/images/supplied/team-2.png";
import advocate3 from "@/public/images/supplied/team-3.png";
import advocate4 from "@/public/images/supplied/team-4.png";

export type Person = { role: string; focus: string; photo: StaticImageData };

// Demo photos and roles. Replace with the firm's confirmed advocates before launch.
export const team: Person[] = [
  { role: "Managing Partner", focus: "Property litigation and appeals", photo: advocate1 },
  { role: "Partner", focus: "Legal opinions and title review", photo: advocate2 },
  { role: "Senior Advocate", focus: "Appeals and writ petitions", photo: advocate3 },
  { role: "Associate Advocate", focus: "Drafting and company agreements", photo: advocate4 },
];
