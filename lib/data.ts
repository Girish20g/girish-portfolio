import type {
  PersonalInfo,
  AboutMe,
  Skills,
  Experience,
  Project,
  Education,
  Certification,
} from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Girish Gaba",
  title: "Senior Frontend Developer",
  tagline: "Building high-performance web apps with React, TypeScript & AI integrations.",
  email: "girishgaba.dev@gmail.com",
  phone: "+91 7988887472",
  location: "India",
  linkedin: "https://www.linkedin.com/in/girish-gaba-178893137/",
  github: "https://github.com/Girish20g",
  twitter: "",
  website: "",
  resumeUrl: "/resume.pdf",
  availableForWork: true,
  photoUrl: "/photo.jpg",
};

export const aboutMe: AboutMe = {
  shortBio:
    "Senior Frontend Developer with 5+ years of experience crafting scalable, high-performance web applications. Passionate about clean architecture, AI integrations, and pixel-perfect UI.",
  longBio:
    "I'm a Senior Frontend Developer with 5+ years of experience building scalable, high-performance web applications using React, TypeScript, and modern frontend architectures. I've delivered real-time enterprise systems, SaaS platforms, and AI-integrated full-stack applications across industrial automation and community collaboration domains. My experience spans the full stack — from React-based UIs to Node.js APIs and .NET Core backends. I'm passionate about code quality, leveraging AI tools like GitHub Copilot and ChatGPT to accelerate development, and driving measurable improvements in performance and maintainability. When I'm not coding, I'm exploring new technologies and contributing to impactful products.",
  funFacts: [
    { emoji: "⚡", fact: "Boosted app performance by 30% with advanced caching & lazy loading" },
    { emoji: "🤖", fact: "Built an AI-powered resume platform with Google Gemini API" },
    { emoji: "🎸", fact: "Increased test coverage by 40%, cutting post-release defects by 25%" },
    { emoji: "🌐", fact: "Worked across industrial automation, social platforms & AI products" },
  ],
  yearsOfExperience: 5,
  companiesWorked: 1,
  projectsBuilt: 10,
  currentlyLearning: "AI agent architectures, LangChain, and advanced Next.js App Router patterns",
};

export const skills: Skills = {
  languages: ["TypeScript", "JavaScript (ES6+)", "Python", "HTML5", "CSS3/SCSS"],
  frameworks: [
    "React",
    "Next.js",
    "Node.js",
    "Express",
    ".NET Core",
    "Redux",
    "Redux-Saga",
    "Framer Motion",
    "React Router 7",
    "GraphQL",
    "ElectronJS",
  ],
  databases: ["MongoDB", "Firebase"],
  tools: [
    "Git",
    "Azure DevOps",
    "Jest",
    "Cypress",
    "Vite",
    "Webpack",
    "Docker",
    "Kubernetes",
    "CI/CD",
  ],
  cloud: ["AWS", "Firebase", "Vercel"],
  concepts: [
    "Microservices",
    "REST APIs",
    "SignalR / WebSockets",
    "JWT Authentication",
    "Agile/Scrum",
    "System Design",
    "Zod Schema Validation",
    "Performance Optimization",
    "Responsive Web Design",
  ],
};

export const experiences: Experience[] = [
  {
    company: "GeekyAnts India Pvt. Ltd",
    role: "Senior Software Engineer",
    duration: "July 2024 – Present",
    location: "India",
    type: "Full-time",
    client: "ABB (Industrial Automation) — Streaming Calculation Engineering Tool",
    description:
      "GeekyAnts is a product studio specializing in cross-platform and enterprise applications. Currently leading frontend development for ABB's industrial automation platform.",
    achievements: [
      "Led development of a reusable ReactJS/TypeScript component library, optimizing UI performance and ensuring pixel-perfect design across multiple browsers.",
      "Applied modular, scalable design systems across a multi-browser enterprise application, reducing component duplication and improving long-term maintainability.",
      "Collaborated with UX designers and product stakeholders to align frontend architecture with business objectives, driving measurable improvements in client engagement.",
      "Acted as frontend point of contact for internal teams, resolving critical production issues and delivering performance patches in high-pressure scenarios.",
    ],
    techUsed: ["React", "TypeScript", "SCSS", "Redux", "Azure DevOps", "Jest"],
    companyUrl: "https://geekyants.com",
  },
  {
    company: "GeekyAnts India Pvt. Ltd",
    role: "Software Engineer",
    duration: "July 2021 – June 2024",
    location: "India",
    type: "Full-time",
    client: "ABB — Streaming Calculation Engineering Tool (Jan 2023 – Jun 2024) · Liviit – Community Social Collaboration Platform (Jul 2021 – Dec 2022)",
    description:
      "Full-stack engineer working across two major clients — an industrial automation platform (ABB) and a community collaboration SaaS (Liviit).",
    achievements: [
      "Engineered reusable ReactJS/TypeScript UI components for a real-time industrial data platform, reducing feature development time across multiple sprints.",
      "Implemented advanced caching strategies and lazy loading, boosting application performance by 30% and reducing server load.",
      "Introduced automated testing with Jest and React Testing Library, increasing test coverage by 40% and reducing post-release defects by 25%.",
      "Refactored legacy codebase to improve maintainability, eliminate render-blocking issues, and enhance Lighthouse performance scores.",
      "Partnered with backend teams to design and integrate scalable REST APIs and real-time SignalR data streams for live calculation updates.",
      "Built a full-featured community web application from scratch using React, Redux, and Redux-Saga supporting calendar management, to-do tracking, shared media, and audio/video group messaging.",
      "Integrated Firebase push notifications, improving real-time user engagement and platform retention.",
      "Implemented Stripe subscription mechanism enabling seamless and secure in-app payment processing.",
      "Integrated Comet Chat SDK for real-time direct and group messaging with audio/video calling, and Google Maps API for location-based community discovery.",
    ],
    techUsed: [
      "React",
      "TypeScript",
      "Redux",
      "Redux-Saga",
      "SignalR",
      "Jest",
      "Firebase",
      "Stripe",
      "Google Maps API",
      "Comet Chat SDK",
    ],
    companyUrl: "https://geekyants.com",
  },
  {
    company: "GeekyAnts India Pvt. Ltd",
    role: "Software Engineer Intern",
    duration: "May 2020 – June 2021",
    location: "India",
    type: "Internship",
    description:
      "Internship focused on cross-platform desktop development and data visualization dashboards.",
    achievements: [
      "Developed a cross-platform real-time desktop music player using ElectronJS, React, and WebSockets (Socket.io), enabling synchronized room-based streaming for multiple concurrent users.",
      "Built interactive charts and data visualization components for a React-based dashboard, enhancing user insights and data accessibility.",
    ],
    techUsed: ["ElectronJS", "React", "Socket.io", "JavaScript", "CSS"],
    companyUrl: "https://geekyants.com",
  },
];

export const projects: Project[] = [
  {
    title: "ResumeFit AI",
    tagline: "AI-powered resume analysis with 0–100 ATS match scoring",
    description:
      "A full-stack AI-powered platform that analyzes resumes against job descriptions using Google Gemini API, producing deterministic ATS match scores via Zod schema validation. Features secure JWT auth, PDF processing pipeline, AI-driven interview prep, and a scalable MVC backend.",
    techStack: [
      "React 19",
      "Node.js",
      "Express",
      "MongoDB",
      "Google Gemini API",
      "JWT",
      "Zod",
      "Puppeteer",
      "TypeScript",
    ],
    liveUrl: "https://resume-fit-ai-nu.vercel.app/",
    githubUrl: "https://github.com/Girish20g",
    featured: true,
    metrics: "Full-stack · AI-powered · ATS scoring",
    category: "ML/AI",
  },
  {
    title: "ABB Streaming Calculation Tool",
    tagline: "Real-time industrial data platform for live engineering calculations",
    description:
      "Enterprise-grade ReactJS/TypeScript application for ABB's industrial automation division. Handles real-time data streams via SignalR, featuring a reusable component library, advanced caching, and 40% increased test coverage.",
    techStack: ["React", "TypeScript", "SignalR", "Redux", "Jest", "SCSS"],
    liveUrl: "",
    githubUrl: "",
    featured: true,
    metrics: "30% perf boost · 25% fewer defects · Enterprise scale",
    category: "Web App",
  },
  {
    title: "Liviit — Community Platform",
    tagline: "Full-featured social collaboration platform with real-time messaging",
    description:
      "Built from scratch — a community web app with calendar management, to-do tracking, shared media, audio/video group messaging via Comet Chat, Stripe subscriptions, Firebase push notifications, and Google Maps location discovery.",
    techStack: [
      "React",
      "Redux",
      "Redux-Saga",
      "Firebase",
      "Stripe",
      "Comet Chat SDK",
      "Google Maps API",
    ],
    liveUrl: "",
    githubUrl: "",
    featured: true,
    metrics: "Real-time messaging · Payments · Location-based discovery",
    category: "Web App",
  },
  {
    title: "Sync Music Player",
    tagline: "Cross-platform desktop music player with synchronized room streaming",
    description:
      "A cross-platform real-time desktop music player using ElectronJS, React, and Socket.io. Enables synchronized room-based streaming for multiple concurrent users with interactive data visualizations.",
    techStack: ["ElectronJS", "React", "Socket.io", "JavaScript", "CSS"],
    liveUrl: "",
    githubUrl: "https://github.com/Girish20g",
    featured: false,
    metrics: "Multi-user sync · Cross-platform",
    category: "Other",
  },
];

export const education: Education[] = [
  {
    institution: "Chitkara University",
    degree: "Bachelor of Engineering",
    field: "Computer Science",
    duration: "Aug 2017 – Aug 2021",
    grade: "CGPA: 9.35 / 10.00",
    achievements: [
      "Graduated with distinction — 9.35 CGPA",
      "Strong foundation in data structures, algorithms, and system design",
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "Python Professional Certificate",
    issuer: "FreeCodeCamp",
    year: "2022",
    credentialUrl: "https://freecodecamp.org",
  },
  {
    name: "AWS Fundamentals",
    issuer: "Coursera",
    year: "2023",
    credentialUrl: "https://coursera.org",
  },
];
