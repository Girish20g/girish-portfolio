export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  twitter: string;
  website: string;
  resumeUrl: string;
  availableForWork: boolean;
  photoUrl: string;
}

export interface AboutMe {
  shortBio: string;
  longBio: string;
  funFacts: { emoji: string; fact: string }[];
  yearsOfExperience: number;
  companiesWorked: number;
  projectsBuilt: number;
  currentlyLearning: string;
}

export interface Skills {
  languages: string[];
  frameworks: string[];
  databases: string[];
  tools: string[];
  cloud: string[];
  concepts: string[];
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  type: "Full-time" | "Contract" | "Internship" | "Freelance";
  description: string;
  achievements: string[];
  techUsed: string[];
  companyUrl: string;
  client?: string;
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  metrics: string;
  category: "Web App" | "CLI Tool" | "ML/AI" | "API" | "Open Source" | "Other";
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  duration: string;
  grade: string;
  achievements: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialUrl: string;
}
