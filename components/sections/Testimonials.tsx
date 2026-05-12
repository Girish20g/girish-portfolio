"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { personalInfo } from "@/lib/data";

const githubUsername = "Girish20g";
const githubProfileUrl = personalInfo.github;

const achievements = [
  {
    emoji: "⚡",
    title: "Performance Champion",
    description: "Boosted enterprise app performance by 30% via caching & lazy loading",
  },
  {
    emoji: "🧪",
    title: "Test Coverage Leader",
    description: "Increased test coverage by 40%, reducing post-release defects by 25%",
  },
  {
    emoji: "🤖",
    title: "AI Integration Pioneer",
    description: "Built AI-powered platforms using Google Gemini API with type-safe outputs",
  },
  {
    emoji: "🏅",
    title: "Leadership Recognition",
    description: "Recognized for proactive ownership during critical release cycles",
  },
];

// Language bar with colors
const topLangs = [
  { name: "TypeScript", percent: 42, color: "#3178c6" },
  { name: "JavaScript", percent: 28, color: "#f7df1e" },
  { name: "CSS/SCSS", percent: 14, color: "#cc6699" },
  { name: "HTML", percent: 9, color: "#e34c26" },
  { name: "Other", percent: 7, color: "#64748b" },
];

interface GithubUser {
  public_repos: number;
  followers: number;
  following: number;
  public_gists: number;
}

function GitHubStatBox({
  label,
  value,
  icon,
}: {
  label: string;
  value: number | string;
  icon: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 p-3 rounded-xl bg-muted/50 border border-border">
      <span className="text-lg">{icon}</span>
      <span className="text-lg font-display font-bold text-foreground">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  const [ghUser, setGhUser] = useState<GithubUser | null>(null);
  const [ghLoading, setGhLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.github.com/users/${githubUsername}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.public_repos !== undefined) setGhUser(data);
      })
      .catch(() => {})
      .finally(() => setGhLoading(false));
  }, []);

  return (
    <section id="achievements" className="section-padding bg-muted/20">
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
            Impact & Recognition
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-2">
            Key <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Achievement Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((item, i) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{ y: -4, boxShadow: "0 0 20px var(--glow-primary)" }}
                className="p-5 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300"
              >
                <span className="text-3xl mb-3 block">{item.emoji}</span>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* GitHub Panel */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-5"
          >
            <h3 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="text-primary">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub Profile
            </h3>

            {/* Live GitHub Stats */}
            <div className="p-5 rounded-2xl border border-border bg-card">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-4">
                Public Stats
              </p>
              {ghLoading ? (
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-20 rounded-xl bg-muted/50 animate-pulse" />
                  ))}
                </div>
              ) : ghUser ? (
                <div className="grid grid-cols-3 gap-3">
                  <GitHubStatBox label="Repos" value={ghUser.public_repos} icon="📦" />
                  <GitHubStatBox label="Followers" value={ghUser.followers} icon="👥" />
                  <GitHubStatBox label="Following" value={ghUser.following} icon="🔗" />
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Stats temporarily unavailable
                </p>
              )}
            </div>

            {/* Top Languages — always visible, client-side rendered */}
            <div className="p-5 rounded-2xl border border-border bg-card">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-4">
                Top Languages
              </p>

              {/* Stacked bar */}
              <div className="flex rounded-full overflow-hidden h-3 mb-4 gap-0.5">
                {topLangs.map((lang) => (
                  <motion.div
                    key={lang.name}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    style={{ backgroundColor: lang.color }}
                    className="h-full first:rounded-l-full last:rounded-r-full"
                  />
                ))}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {topLangs.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span>{lang.name}</span>
                    <span className="text-foreground/60 font-medium">{lang.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card text-sm font-semibold text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 self-start group"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              View Full GitHub Profile
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
