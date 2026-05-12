"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useReducedMotion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { Mail, Download, ArrowRight } from "lucide-react";
import type { Variants } from "framer-motion";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
import { personalInfo, aboutMe } from "@/lib/data";

const ROLES = [
  "Senior Frontend Developer",
  "Full Stack Engineer",
  "React & TypeScript Expert",
  "AI-Integrated App Builder",
];

function useTypingEffect(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (charIndex < current.length) {
        timeout = setTimeout(() => {
          setDisplay(current.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, speed);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), pause);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplay(current.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        }, speed / 2);
      } else {
        setIsDeleting(false);
        setWordIndex((w) => (w + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, words, speed, pause]);

  return display;
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";

function useScrambleText(target: string, startDelay = 200) {
  const [text, setText] = useState("");
  const frameRef = useRef(0);

  useEffect(() => {
    let frame = 0;
    let started = false;
    const totalFrames = target.length * 3;

    const timer = setTimeout(() => {
      started = true;
      const animate = () => {
        frame++;
        const progress = frame / totalFrames;
        const revealedCount = Math.floor(progress * target.length);

        const scrambled = target
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < revealedCount) return char;
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("");

        setText(scrambled);

        if (frame < totalFrames + 5) {
          frameRef.current = requestAnimationFrame(animate);
        } else {
          setText(target);
        }
      };
      frameRef.current = requestAnimationFrame(animate);
    }, startDelay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frameRef.current);
    };
  }, [target, startDelay]);

  return text || target;
}

const socialLinks = [
  { icon: GithubIcon, href: personalInfo.github, label: "GitHub" },
  { icon: LinkedinIcon, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

const statBadges = [
  { label: "Years Exp", value: `${aboutMe.yearsOfExperience}+` },
  { label: "Projects", value: `${aboutMe.projectsBuilt}+` },
  { label: "Companies", value: `${aboutMe.companiesWorked}` },
  { label: "CGPA", value: "9.35" },
];

const statBadgePositions = [
  { cls: "top-4 -left-14 lg:-left-16", delay: 0.8, floatY: -6 },
  { cls: "top-4 -right-14 lg:-right-16", delay: 0.9, floatY: -8 },
  { cls: "bottom-16 -left-14 lg:-left-16", delay: 1.0, floatY: -7 },
  { cls: "bottom-4 -right-14 lg:-right-16", delay: 1.1, floatY: -5 },
];

function Photo3DCard({
  prefersReducedMotion,
  statBadges,
}: {
  prefersReducedMotion: boolean;
  statBadges: { label: string; value: string }[];
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [14, -14]), springConfig);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-14, 14]), springConfig);
  const glowX = useSpring(useTransform(rawX, [-0.5, 0.5], [0, 100]), springConfig);
  const glowY = useSpring(useTransform(rawY, [-0.5, 0.5], [0, 100]), springConfig);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      rawX.set((e.clientX - rect.left) / rect.width - 0.5);
      rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [prefersReducedMotion, rawX, rawY]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, x: 40 }}
      animate={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      className="order-1 lg:order-2 flex justify-center"
    >
      <div className="relative" style={{ perspective: "900px" }}>
        {/* ── Floating glow orb behind card ── */}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 60%, rgba(34,211,238,0.22) 0%, rgba(20,184,166,0.10) 45%, transparent 75%)",
            filter: "blur(32px)",
            transform: "scale(1.18)",
            zIndex: 0,
          }}
        />

        {/* ── Stat Badges ── */}
        {statBadges.map((badge, i) => (
          // Entrance wrapper
          <motion.div
            key={badge.label}
            initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0 }}
            animate={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
            transition={{ delay: statBadgePositions[i].delay, type: "spring", stiffness: 200 }}
            className={`absolute ${statBadgePositions[i].cls} hidden sm:block z-20`}
          >
            {/* Float wrapper */}
            <motion.div
              animate={prefersReducedMotion ? {} : {
                y: [0, statBadgePositions[i].floatY, 0],
              }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center justify-center w-20 h-20 rounded-2xl border border-primary/20 bg-card/80 backdrop-blur-md"
              style={{ boxShadow: "0 4px 24px rgba(34,211,238,0.12), inset 0 1px 0 rgba(255,255,255,0.06)" }}
            >
              <span className="text-xl font-bold text-primary font-display leading-none">
                {badge.value}
              </span>
              <span className="text-[10px] text-muted-foreground font-medium text-center leading-tight mt-1 px-1">
                {badge.label}
              </span>
            </motion.div>
          </motion.div>
        ))}

        {/* ── 3D Card ── */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative z-10 cursor-pointer"
        >
          {/* Outer decorative ring — depth layer 1 */}
          <div
            className="absolute rounded-2xl border border-primary/10 pointer-events-none"
            style={{
              inset: "-10px",
              transform: "translateZ(-24px)",
              background: "rgba(34,211,238,0.03)",
              boxShadow: "0 0 40px rgba(34,211,238,0.08)",
            }}
          />
          {/* Outer decorative ring — depth layer 2 */}
          <div
            className="absolute rounded-2xl border border-primary/6 pointer-events-none"
            style={{
              inset: "-20px",
              transform: "translateZ(-48px)",
              background: "rgba(20,184,166,0.02)",
            }}
          />

          {/* Main photo frame */}
          <div
            className="relative overflow-hidden rounded-2xl w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96"
            style={{
              boxShadow:
                "0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,211,238,0.2), inset 0 1px 0 rgba(255,255,255,0.08)",
              transform: "translateZ(0px)",
            }}
          >
            <Image
              src={personalInfo.photoUrl}
              alt={`${personalInfo.name} — ${personalInfo.title}`}
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
            />

            {/* Dynamic shimmer highlight on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none rounded-2xl"
              style={{
                background: useTransform(
                  [glowX, glowY],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.1) 0%, transparent 55%)`
                ),
              }}
            />

            {/* Bottom gradient name overlay */}
            <div
              className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(9,23,42,0.85) 0%, transparent 100%)",
              }}
            />
            <div className="absolute bottom-3 left-4 right-4 pointer-events-none">
              <p className="text-xs text-primary font-semibold tracking-wider uppercase opacity-80">
                Open to Work
              </p>
            </div>
          </div>

          {/* Floating corner accent — top right */}
          <div
            className="absolute -top-3 -right-3 w-8 h-8 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm pointer-events-none"
            style={{ transform: "translateZ(20px)", boxShadow: "0 0 12px rgba(34,211,238,0.3)" }}
          />
          {/* Floating corner accent — bottom left */}
          <div
            className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full border border-teal-400/30 bg-teal-400/10 backdrop-blur-sm pointer-events-none"
            style={{ transform: "translateZ(16px)", boxShadow: "0 0 10px rgba(20,184,166,0.3)" }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const scrambledName = useScrambleText(personalInfo.name, 400);
  const typedRole = useTypingEffect(ROLES);

  const containerVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.15, delayChildren: 0.2 },
        },
      };

  const itemVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
      };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-gradient-mesh overflow-hidden"
    >
      {/* Background decorative blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96" style={{background: 'rgba(20,184,166,0.04)', borderRadius: '50%', filter: 'blur(80px)'}} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{background: 'radial-gradient(circle, rgba(34,211,238,0.03) 0%, transparent 70%)'}} />

      <div className="container-wide w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1 flex flex-col gap-6"
          >
            {/* Availability Badge */}
            {personalInfo.availableForWork && (
              <motion.div variants={itemVariants}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-success/30 bg-success/10 text-success text-sm font-medium w-fit">
                  <span className="pulse-dot" />
                  Available for new opportunities
                </div>
              </motion.div>
            )}

            {/* Name — Scramble Effect */}
            <motion.div variants={itemVariants}>
              <h1
                className="font-display font-bold leading-none text-foreground"
                style={{ fontSize: "clamp(48px, 7vw, 88px)" }}
              >
                {scrambledName}
                <span className="text-primary">.</span>
              </h1>
            </motion.div>

            {/* Animated Typing Role */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 h-8">
              <span className="text-xl md:text-2xl text-primary font-semibold font-display">
                {typedRole}
              </span>
              <span className="typing-cursor" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-muted-foreground text-lg leading-relaxed max-w-lg"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary-hover transition-all duration-200 shadow-glow hover:shadow-glow group"
                aria-label="View my work"
              >
                View My Work
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-muted/60 text-foreground font-semibold hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
                aria-label="Download resume"
              >
                <Download size={18} />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — 3D Photo Card */}
          <Photo3DCard prefersReducedMotion={!!prefersReducedMotion} statBadges={statBadges} />
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center mt-16"
        >
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-5 h-8 rounded-full border border-border flex items-start justify-center pt-1.5"
            >
              <div className="w-1 h-2 rounded-full bg-primary" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
