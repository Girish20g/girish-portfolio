"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { skills } from "@/lib/data";

type SkillCategory = keyof typeof skills;

const categories: { key: SkillCategory; label: string; emoji: string }[] = [
  { key: "languages", label: "Languages", emoji: "💻" },
  { key: "frameworks", label: "Frameworks & Libraries", emoji: "⚛️" },
  { key: "databases", label: "Databases", emoji: "🗄️" },
  { key: "tools", label: "Tools & DevOps", emoji: "🔧" },
  { key: "cloud", label: "Cloud & Services", emoji: "☁️" },
  { key: "concepts", label: "Concepts & Practices", emoji: "💡" },
];

// Color map for popular tech
const techColors: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  React: "#61DAFB",
  "Next.js": "#ffffff",
  "Node.js": "#339933",
  Python: "#3776AB",
  MongoDB: "#47A248",
  Firebase: "#FFCA28",
  Docker: "#2496ED",
  Kubernetes: "#326CE5",
  AWS: "#FF9900",
  Git: "#F05032",
  Redux: "#764ABC",
  GraphQL: "#E10098",
  "HTML5": "#E34F26",
  "CSS3/SCSS": "#CC6699",
  Jest: "#C21325",
  Vite: "#646CFF",
  Webpack: "#8DD6F9",
  "Framer Motion": "#0055FF",
  Cypress: "#17202C",
  "Google Maps API": "#4285F4",
  Stripe: "#635BFF",
  ".NET Core": "#512BD4",
  "ElectronJS": "#47848F",
};

function getBadgeAccent(tech: string) {
  return techColors[tech] || "var(--primary)";
}

export function TechStack() {
  const [activeTab, setActiveTab] = useState<SkillCategory>("languages");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const currentSkills = skills[activeTab];

  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            What I Work With
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2">
            My <span className="gradient-text">Toolkit</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl">
            Technologies and tools I use to build scalable, performant, and
            beautiful products.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                activeTab === cat.key
                  ? "bg-primary text-primary-foreground border-primary shadow-glow-sm font-bold"
                  : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
              aria-pressed={activeTab === cat.key}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-wrap gap-3"
        >
          {currentSkills.map((skill, i) => {
            const accent = getBadgeAccent(skill);
            return (
              <motion.div
                key={skill}
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04, type: "spring", stiffness: 200 }}
                whileHover={{ y: -2, scale: 1.05 }}
                className="skill-badge inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card text-sm font-medium text-foreground cursor-default"
                style={
                  {
                    "--badge-accent": accent,
                  } as React.CSSProperties
                }
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: accent }}
                />
                {skill}
              </motion.div>
            );
          })}
        </motion.div>

        {/* All skills count */}
        <motion.p
          initial={prefersReducedMotion ? {} : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-xs text-muted-foreground mt-8 text-center"
        >
          {Object.values(skills).flat().length}+ technologies across{" "}
          {categories.length} categories
        </motion.p>
      </div>
    </section>
  );
}
