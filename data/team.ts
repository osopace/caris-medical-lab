import type { StaticImageData } from "next/image";
import carisCEOImage from "../public/caris-ceo.png";

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string | StaticImageData;
  qualifications: string[];
}

export const teamMembers: TeamMember[] = [
  {
    name: "MLS Christian Isaac Ubi",
    role: "Founder, CEO & Lead Medical Laboratory Scientist",
    bio: "Healthcare executive with over 20 years of experience in haematology, blood transfusion science, laboratory management, and blood banking. Founder of Caris Medical Laboratory Services and Blood Bank, Lagos — licensed by MLSCN and dedicated to accessible, high-quality diagnostics.",
    image: carisCEOImage,
    qualifications: [
      "BMLS (Hons), Haematology & Blood Group Serology",
      "Licensed Practitioner — MLSCN",
      "Chairman, AMLSN Shomolu/Bariga & Mainland Chapter",
      "Secretary General, Blood Bank Society of Nigeria (BBSN), Lagos",
      "Member: AMLSN · BBSN · GMLD · HCPAN",
    ],
  },
  {
    name: "Mrs. Ngozi Adeyemi",
    role: "Head of Microbiology & Infection Screening",
    bio: "Specialist in clinical microbiology with deep expertise in culture, sensitivity, and serology panels. Leads Caris's infection screening services with meticulous quality control.",
    image:
      "/caris-team-ngozi.png",
    qualifications: [
      "BSc Microbiology — University of Lagos",
      "MSc Medical Microbiology",
      "MLSCN Licensed",
    ],
  },
  {
    name: "Mr. Seun Balogun",
    role: "Chemical Pathology & Quality Assurance",
    bio: "Leads chemical pathology testing — including hormonal panels, lipid profiles, and metabolic workups — while overseeing lab-wide quality assurance and ISO compliance protocols.",
    image:
      "/caris-team-seun.png",
    qualifications: [
      "BSc Medical Laboratory Science",
      "ISO 15189 Quality Auditor",
      "10+ years clinical chemistry experience",
    ],
  },
  {
    name: "Ms. Amara Okonkwo",
    role: "Blood Bank Technician & Haematology",
    bio: "Specialises in blood group serology, compatibility testing, and full blood count workups. Integral to the lab's blood banking operations and haematology services.",
    image:
      "/caris-team-amara.png",
    qualifications: [
      "BMLS — University of Ibadan",
      "Blood Bank Certification, BBSN",
      "Haematology & Transfusion Specialist",
    ],
  },
];
