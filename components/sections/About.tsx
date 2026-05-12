"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Code2, Building2, GraduationCap, Lightbulb } from "lucide-react";
import { aboutMe, personalInfo } from "@/lib/data";

const statsData = [
  {
    icon: Briefcase,
    value: `${aboutMe.yearsOfExperience}+`,
    label: "Years of Experience",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Code2,
    value: `${aboutMe.projectsBuilt}+`,
    label: "Projects Built",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: Building2,
    value: `1`,
    label: "Company (Multi-client)",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    icon: GraduationCap,
    value: "9.35",
    label: "University CGPA",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
];

function SectionReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-wide">
        {/* Section Header */}
        <SectionReveal>
          <div className="mb-12">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              Who I Am
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-2">
              About <span className="gradient-text">Me</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left — Bio & Fun Facts */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            <SectionReveal delay={0.1}>
              <div className="space-y-4">
                <p className="text-foreground text-lg leading-relaxed">
                  {aboutMe.longBio}
                </p>
              </div>
            </SectionReveal>

            {/* Fun Facts */}
            <SectionReveal delay={0.2}>
              <div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-4">
                  A few things about me
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {aboutMe.funFacts.map((fact, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
                    >
                      <span className="text-2xl flex-shrink-0">{fact.emoji}</span>
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {fact.fact}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            {/* Currently */}
            <SectionReveal delay={0.3}>
              <div className="flex items-start gap-4 p-5 rounded-xl border border-primary/20 bg-primary/5">
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                  <Lightbulb size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">
                    Currently Exploring
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {aboutMe.currentlyLearning}
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right — Stats Grid */}
          <div className="lg:col-span-2">
            <SectionReveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                {statsData.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i, type: "spring" }}
                      whileHover={{ y: -4, boxShadow: "0 0 20px var(--glow-primary)" }}
                      className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border border-border bg-card text-center hover:border-primary/30 transition-all duration-200"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}
                      >
                        <Icon size={22} className={stat.color} />
                      </div>
                      <div>
                        <div
                          className={`text-3xl font-display font-bold ${stat.color}`}
                        >
                          {stat.value}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1 font-medium leading-tight">
                          {stat.label}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Email CTA */}
              <div className="mt-6 p-5 rounded-xl border border-border bg-card">
                <p className="text-sm text-muted-foreground mb-3">
                  {"Have a project in mind? Let's chat."}
                </p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm font-semibold text-primary hover:text-primary-hover transition-colors break-all"
                >
                  {personalInfo.email}
                </a>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
