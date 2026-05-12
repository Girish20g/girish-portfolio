"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { GraduationCap, Award, ExternalLink, Calendar } from "lucide-react";
import { education, certifications } from "@/lib/data";

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="section-padding">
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
            Academic Background
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2">
            Education &{" "}
            <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Education Cards */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <motion.h3
              initial={prefersReducedMotion ? {} : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-muted-foreground uppercase tracking-widest flex items-center gap-2"
            >
              <GraduationCap size={16} className="text-primary" /> Education
            </motion.h3>

            {education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                initial={prefersReducedMotion ? {} : { opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -3 }}
                className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-glow transition-all duration-300"
              >
                {/* Institution & Grade */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold font-display text-xl flex-shrink-0">
                      {edu.institution[0]}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-foreground text-lg">
                        {edu.institution}
                      </h4>
                      <p className="text-sm text-primary font-medium">
                        {edu.degree} in {edu.field}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-4">
                  <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar size={12} />
                    {edu.duration}
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                    🏆 {edu.grade}
                  </div>
                </div>

                {edu.achievements.length > 0 && (
                  <ul className="space-y-1.5">
                    {edu.achievements.map((ach, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="text-primary mt-0.5 flex-shrink-0">▸</span>
                        {ach}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <motion.h3
              initial={prefersReducedMotion ? {} : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-muted-foreground uppercase tracking-widest flex items-center gap-2"
            >
              <Award size={16} className="text-primary" /> Certifications
            </motion.h3>

            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={prefersReducedMotion ? {} : { opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className="group p-5 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-glow-sm transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                      {cert.issuer[0]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                  </div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${cert.name} credential`}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-primary transition-all flex-shrink-0"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}

            {/* Achievement Callout */}
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-5 rounded-xl border border-amber-500/20 bg-amber-500/5"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">🏅</span>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">
                    Recognition
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Recognized for proactive ownership during critical release cycles at GeekyAnts.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
