"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
} from "lucide-react";
import { profile, socialLinks } from "@/data/profile";
import { skills } from "@/data/skills";
import { HeroScene } from "@/three/HeroScene";

const featuredTechnologies = [
  skills.programming.find((skill) => skill.name === "Java"),
  skills.programming.find((skill) => skill.name === "TypeScript"),
  skills.frontend.find((skill) => skill.name === "React.js"),
  skills.backend.find((skill) => skill.name === "Spring Boot"),
  skills.database.find((skill) => skill.name === "MySQL"),
].filter((skill) => skill !== undefined);

export const Hero = () => {
  const { scrollY } = useScroll();
  const opacityTransform = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      id="home"
      className="hero-section relative isolate flex min-h-screen min-h-[100svh] items-center overflow-hidden bg-main"
    >
      <div className="hero-atmosphere absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-noise absolute inset-0 -z-10" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-[clamp(1.25rem,4vw,4rem)] pb-16 pt-24 lg:pb-20 lg:pt-28">
        <div className="hero-content-grid grid items-center gap-8 lg:gap-10">
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.035] px-4 py-2 backdrop-blur-md sm:mb-8"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.55)]" />
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-slate-200/80 sm:text-xs sm:tracking-[0.16em]">
                Available for Software Engineering Opportunities
              </span>
            </motion.div>

            <motion.div
              className="mb-5 sm:mb-6"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <p className="mb-1.5 font-light tracking-wide text-slate-300/75 sm:text-lg">
                Hi, I&apos;m
              </p>
              <h1 className="hero-name font-display font-bold text-white">
                GANUGULA NAGA VENKATA VIKAS
              </h1>
            </motion.div>

            <motion.p
              className="mb-5 font-display text-xs font-semibold tracking-[0.12em] text-slate-200/80 sm:text-sm md:text-base"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              FULL-STACK DEVELOPER
              <span className="mx-2 text-[#779DD9]/70 sm:mx-3">|</span>
              SOFTWARE ENGINEER
            </motion.p>

            <motion.p
              className="mb-5 max-w-2xl text-sm leading-7 text-[#A8B0C0] sm:mb-6 sm:text-base sm:leading-7"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
            >
              {profile.introduction}
            </motion.p>

            <motion.div
              className="mb-5 flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              aria-label="Technology experience"
            >
              {featuredTechnologies.map((technology) => (
                <span
                  key={technology.name}
                  className="rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-slate-200/80"
                >
                  {technology.name}
                </span>
              ))}
            </motion.div>

            <motion.div
              className="mb-7 flex items-start gap-2 text-xs text-slate-300/75 sm:mb-8 sm:text-sm"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#9A8BE8]" />
              <span className="min-w-0">
                {profile.university}
                <span className="mx-1.5 text-slate-500">·</span>
                {profile.degree}
                <span className="mx-1.5 text-slate-500">·</span>
                CGPA {profile.cgpa}
                <span className="mx-1.5 text-slate-500">·</span>
                Class of {profile.graduationYear}
              </span>
            </motion.div>

            <motion.div
              className="mb-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <motion.a
                href="#projects"
                className="btn-primary group w-full sm:w-auto"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center gap-2">
                  Explore My Projects
                  <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </motion.a>

              <motion.a
                href={profile.resumeUrl}
                className="btn-secondary w-full sm:w-auto"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                download
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Download Resume
                </span>
              </motion.a>

              <motion.a
                href="#contact"
                className="btn-secondary w-full sm:w-auto"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center gap-2">
                  Let&apos;s Connect
                  <ExternalLink className="h-4 w-4" />
                </span>
              </motion.a>
            </motion.div>

            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58 }}
            >
              <span className="mr-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-slate-400/75">
                Connect
              </span>
              {socialLinks.slice(0, 2).map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/[0.1] bg-white/[0.035] p-2.5 text-slate-300 transition-colors hover:border-[#8B78E8]/40 hover:bg-[#8B78E8]/10 hover:text-white"
                  aria-label={social.ariaLabel}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon === "github" && <Github className="h-4 w-4" />}
                  {social.icon === "linkedin" && <Linkedin className="h-4 w-4" />}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual relative mx-auto h-[250px] w-full max-w-[560px] sm:h-[320px] lg:h-[500px]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            <div className="hero-visual-glow absolute inset-[8%] rounded-full" />
            <HeroScene />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400/65 transition-colors hover:text-white sm:flex"
        style={{ opacity: opacityTransform }}
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll to explore"
      >
        <span className="text-[0.6rem] font-medium uppercase tracking-[0.2em]">
          Scroll to explore
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.035]">
          <ArrowDown className="h-4 w-4" />
        </span>
      </motion.a>
    </section>
  );
};
