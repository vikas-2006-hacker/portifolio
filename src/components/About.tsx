"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, Code, Server, Shield, Zap } from "lucide-react";
import { profile } from "@/data/profile";
import { clsx } from "clsx";

const highlights = [
  {
    icon: GraduationCap,
    title: "Computer Science Student",
    description: "B.Tech at KL University with 8.8/10 CGPA, expected graduation 2028",
    color: "from-accent-primary to-accent-secondary",
  },
  {
    icon: Code,
    title: "Full-Stack Development",
    description: "Building end-to-end applications with React, Next.js, Spring Boot, and modern tooling",
    color: "from-accent-secondary to-electric-cyan",
  },
  {
    icon: Server,
    title: "Backend Engineering",
    description: "Designing scalable microservices, REST APIs, and distributed systems architecture",
    color: "from-electric-cyan to-electric-green",
  },
  {
    icon: Shield,
    title: "Secure Authentication",
    description: "JWT, RBAC, TOTP MFA, OAuth 2.0 - production-grade security implementations",
    color: "from-electric-pink to-accent-primary",
  },
  {
    icon: Target,
    title: "Problem Solving",
    description: "150+ DSA problems solved across LeetCode and HackerRank platforms",
    color: "from-electric-orange to-electric-pink",
  },
  {
    icon: Zap,
    title: "Payment Technology",
    description: "Building secure transaction systems with real-time processing capabilities",
    color: "from-electric-green to-electric-cyan",
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 lg:py-40 bg-main">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 radial-glow" style={{ top: "0%", left: "50%" }} />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-30" />
      <div className="absolute inset-0 -z-10 noise-overlay" />

      <div className="relative z-10 section-container">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle text-center">INTRODUCTION</p>
          <h2 className="section-title text-center">Beyond The Code.</h2>
          <p className="section-description mx-auto mt-6 text-lg">
            {profile.introduction}
          </p>
        </motion.div>

        {/* Profile Info & Stats Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Side - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="font-display text-heading-lg font-semibold text-white">
                Computer Science Undergraduate
              </h3>
              <div className="flex flex-wrap items-center gap-4 text-white/60">
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-accent-primary" />
                  {profile.university}
                </span>
                <span className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-accent-secondary" />
                  {profile.degree}
                </span>
                <span className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-electric-cyan" />
                  Class of {profile.graduationYear}
                </span>
              </div>
              <p className="text-body-lg text-white/70 leading-relaxed">
                {profile.introduction}
              </p>

              {/* Interests */}
              <div>
                <h4 className="font-medium text-white mb-4">Technical Interests</h4>
                <div className="flex flex-wrap gap-3">
                  {profile.interests.map((interest, index) => (
                    <motion.span
                      key={interest}
                      className="px-4 py-2 rounded-lg glass-card text-sm text-white/80 border border-white/5 hover:border-accent-primary/50 hover:bg-accent-primary/10 transition-all"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              {profile.stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-4 glass-card rounded-xl"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  <p className="font-display text-3xl font-bold text-gradient-warm">{stat.value}</p>
                  <p className="text-sm text-white/50 uppercase tracking-wider mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  className={clsx(
                    "group relative p-6 glass-card rounded-2xl overflow-hidden",
                    "hover:border-accent-primary/30 transition-all duration-500"
                  )}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Gradient Border */}
                  <div
                    className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: highlight.color }}
                  />
                  <div className="absolute inset-[1px] bg-main" />

                  <div className="relative flex items-start gap-4 z-10">
                    <motion.div
                      className={clsx(
                        "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                        "group-hover:scale-110 transition-transform duration-300"
                      )}
                      style={{ background: highlight.color }}
                      whileHover={{ rotate: 180 }}
                      transition={{ duration: 0.5 }}
                    >
                      <highlight.icon className="w-6 h-6 text-white" />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-white group-hover:text-accent-primary transition-colors">
                        {highlight.title}
                      </h4>
                      <p className="text-white/60 text-sm mt-1 leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>

                    <motion.div
                      className="w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: highlight.color.split(" ")[0].replace("from-", "") }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};