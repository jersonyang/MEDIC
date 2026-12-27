import { project } from "./project";

export interface TeamMember {
  name: string;
  role: string;
  major?: string;
  photo: string;
  portraitScale?: number;
  linkedin?: string;
  bio: string;
  work?: { label: string; href: string };
}

export const team: TeamMember[] = [
  {
    name: "Joshua An",
    portraitScale: 1.25,
    linkedin: "https://www.linkedin.com/in/joshua-m-an",
    role: "Faculty Liaison",
    major: "Computer Engineering",
    photo: "images/team/joshua-an.jpg",
    bio: "Joshua coordinates the team’s work with Professor Man and helps prepare proposals and presentations for potential sponsors. His planned tests cover the payload enclosure and communication between components.",
  },
  {
    name: "Jacoby Blanke",
    linkedin: "https://www.linkedin.com/in/jacoby-blanke-a67462225/",
    role: "Sponsor Outreach",
    major: "Computer Engineering",
    photo: "images/team/jacoby-blanke.png",
    bio: "Jacoby submitted the team’s successful L3Harris sponsorship application and reached out to Stevens alumni for support. His planned tests cover the electronics, power supply and sensors.",
  },
  {
    name: "Shaun George",
    linkedin: "https://www.linkedin.com/in/shaun-george-bb8977284/",
    portraitScale: 1.12,
    role: "Hardware Research",
    major: "Computer Engineering",
    photo: "images/team/shaun-george.jpg",
    bio: "Shaun compares components and materials for the aircraft and coordinates the team’s senior design submissions. He also plans to test how the detection algorithms work together on the onboard computer.",
  },
  {
    name: "Tyler Kometani",
    portraitScale: 1.1,
    linkedin: "https://www.linkedin.com/in/tyler-kometani-47664233b",
    role: "Lead Engineer",
    major: "Electrical Engineering",
    photo: "images/team/tyler-kometani.jpg",
    bio: "Tyler leads hardware design. He selected the aircraft’s hardware architecture and built the parts list the team uses to estimate costs. His planned tests focus on aircraft assembly and flight control.",
  },
  {
    name: "Marvin Mody",
    linkedin: "https://www.linkedin.com/in/marvinrm",
    role: "Lead Developer",
    major: "Computer Engineering",
    photo: "images/team/marvin-mody.png",
    bio: "Marvin leads software development, from detecting potholes and cracks in road photos to displaying findings for review. His testing plan includes measuring how accurately the model identifies damage.",
    work: { label: "Explore the detection software", href: project.detectionRepositoryUrl },
  },
  {
    name: "Jerson Yang",
    linkedin: "https://www.linkedin.com/in/jersonyang/",
    portraitScale: 1.19,
    role: "Project Manager",
    major: "Computer Engineering",
    photo: "images/team/jerson-yang.jpg",
    bio: "Jerson coordinates hardware and software work, manages the schedule and defines what MEDIC will demonstrate at the Senior Design Expo. He plans to verify manufactured parts and check how accurately GPS locates each finding.",
  },
  {
    name: "Professor Hong Man",
    role: "Faculty Advisor",
    photo: "images/advisors/hong-man.jpg",
    bio: "Professor Man advises MEDIC and serves as associate chair for undergraduate studies in Electrical and Computer Engineering at Stevens. His research on detecting and locating objects in images relates directly to MEDIC’s work identifying pavement damage.",
    work: { label: "Stevens faculty profile", href: "https://www.stevens.edu/profile/hman" },
  },
  {
    name: "Professor Kevin Lu",
    role: "Senior Design Instructor",
    photo: "images/advisors/kevin-lu.jpg",
    bio: "Professor Lu teaches the team’s senior design course, CPE 423. He is a teaching professor in Electrical and Computer Engineering and associate dean for undergraduate studies at Stevens. His industry experience includes research leadership at Broadcom and Telcordia.",
    work: { label: "Stevens faculty profile", href: "https://www.stevens.edu/profile/klu2" },
  },
];
