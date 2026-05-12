"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MapPin, Calendar, ExternalLink } from "lucide-react";
import { experiences } from "@/lib/data";

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="section-padding">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            {"Where I've Worked"}
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
            style={{ originY: 0 }}
            className="timeline-line"
          />

          <div className="pl-12 flex flex-col gap-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={prefersReducedMotion ? {} : { opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[49px] top-6 w-5 h-5 rounded-full border-2 border-primary bg-background flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>

                {/* Card */}
                <div className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-glow transition-all duration-300">
                  {/* Top Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      {/* Company Initial */}
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-bold font-display text-lg">
                        {exp.company[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-lg font-display font-bold text-foreground">
                            {exp.role}
                          </h3>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              exp.type === "Internship"
                                ? "bg-amber-400/10 text-amber-400 border border-amber-400/20"
                                : "bg-primary/10 text-primary border border-primary/20"
                            }`}
                          >
                            {exp.type}
                          </span>
                        </div>
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:text-primary-hover transition-colors font-medium flex items-center gap-1 w-fit"
                        >
                          {exp.company}
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 sm:items-end text-sm text-muted-foreground flex-shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={13} />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={13} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Client */}
                  {exp.client && (
                    <div className="mb-4 px-3 py-2 rounded-lg bg-muted/60 border border-border text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground/70">Client: </span>
                      {exp.client}
                    </div>
                  )}

                  {/* Achievements */}
                  <ul className="space-y-2.5 mb-5">
                    {exp.achievements.map((ach, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="text-primary mt-1 flex-shrink-0">▸</span>
                        {ach}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.techUsed.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-lg border border-border bg-muted text-muted-foreground font-medium hover:border-primary/30 hover:text-primary transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
