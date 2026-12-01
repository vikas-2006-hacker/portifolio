"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart, Code, MapPin } from "lucide-react";
import { profile, socialLinks, navigation } from "@/data/profile";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 border-t border-white/10 bg-main">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 radial-glow" style={{ top: "0%", left: "50%" }} />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-20" />

      <div className="relative z-10 section-container">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.a
              href="#home"
              className="font-display text-xl font-bold text-white mb-4 inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {profile.fullName}
            </motion.a>
            <p className="text-white/60 text-sm mb-6 max-w-xs leading-relaxed">
              Full-Stack Developer & Software Engineer building scalable applications, secure systems, and modern web experiences through thoughtful engineering.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.slice(0, 3).map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-accent-primary/30 transition-all"
                  aria-label={social.ariaLabel}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon === "github" && <Github className="w-5 h-5" />}
                  {social.icon === "linkedin" && <Linkedin className="w-5 h-5" />}
                  {social.icon === "mail" && <Mail className="w-5 h-5" />}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <nav className="space-y-3" aria-label="Footer navigation">
              {navigation.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-white/60 hover:text-accent-primary transition-colors text-sm flex items-center gap-2"
                  whileHover={{ x: 4 }}
                >
                  <Code className="w-4 h-4" />
                  {item.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${profile.contact.email}`}
                className="flex items-center gap-3 text-white/60 hover:text-accent-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{profile.contact.email}</span>
              </a>
              <a
                href={`tel:${profile.contact.phone}`}
                className="flex items-center gap-3 text-white/60 hover:text-accent-primary transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>{profile.contact.phone}</span>
              </a>
              <div className="flex items-center gap-3 text-white/50">
                <MapPin className="w-4 h-4" />
                <span>{profile.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-semibold text-white mb-4">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {["React", "Spring Boot", "Java", "TypeScript", "Node.js", "MySQL", "Tailwind", "Docker"].map((tech) => (
                <motion.span
                  key={tech}
                  className="px-3 py-1 rounded-lg glass-card text-xs font-medium text-white/70 border border-white/10 hover:border-accent-primary/50 hover:text-white transition-all"
                  whileHover={{ scale: 1.05 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <motion.p
              className="text-white/40 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              © {currentYear} Ganugula Naga Venkata Vikas. All rights reserved.
              <span className="mx-2">·</span>
              Built with <Heart className="w-4 h-4 inline text-electric-pink" /> & <Code className="w-4 h-4 inline text-accent-primary" /> using React, Three.js & Tailwind CSS
            </motion.p>

            {/* Links */}
            <motion.div
              className="flex items-center gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-accent-primary transition-colors text-sm"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-accent-secondary transition-colors text-sm"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                className="text-white/40 hover:text-electric-pink transition-colors text-sm"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};