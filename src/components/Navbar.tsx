"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { navigation, socialLinks, profile } from "@/data/profile";
import { clsx } from "clsx";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "glass-lg py-3 px-5 sm:px-8 lg:px-10"
            : "py-5 px-5 sm:px-8 lg:px-10 bg-transparent"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-4">
          {/* Logo */}
          <motion.a
            href="#home"
            className="shrink-0 whitespace-nowrap font-display text-[clamp(0.65rem,1.35vw,1.05rem)] font-semibold tracking-[-0.055em] text-white"
            aria-label="Go to homepage"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {profile.fullName}
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-6">
            {navigation.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className={clsx(
                  "font-medium text-sm relative py-2 transition-colors",
                  activeSection === item.href.replace("#", "")
                    ? "text-accent-primary"
                    : "text-white/70 hover:text-white"
                )}
                whileHover={{ y: -2 }}
              >
                {item.name}
                <motion.span
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary origin-center"
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: activeSection === item.href.replace("#", "") ? 1 : 0
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Desktop Social & Actions */}
          <div className="hidden items-center gap-3 xl:flex">
            {socialLinks.slice(0, 2).map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glass-card text-white/60 hover:text-white hover:bg-white/10 hover:border-accent-primary/30 transition-all duration-300"
                aria-label={social.ariaLabel}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                {social.icon === "github" && <Github className="w-5 h-5" />}
                {social.icon === "linkedin" && <Linkedin className="w-5 h-5" />}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              className="btn-primary px-6 py-2.5 text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Let&apos;s Connect</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="rounded-lg glass-card p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-main/95 backdrop-blur-xl flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex flex-col items-center justify-center flex-1 gap-8 px-6">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="font-display text-2xl font-medium text-white/80 hover:text-accent-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                >
                  {item.name}
                </motion.a>
              ))}

              <div className="flex items-center gap-6 pt-8 border-t border-white/10 w-full max-w-xs justify-center">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass-card text-white/60 hover:text-white hover:bg-white/10 hover:border-accent-primary/30 transition-all"
                    aria-label={social.ariaLabel}
                    whileHover={{ scale: 1.15 }}
                  >
                    {social.icon === "github" && <Github className="w-6 h-6" />}
                    {social.icon === "linkedin" && <Linkedin className="w-6 h-6" />}
                    {social.icon === "mail" && <Mail className="w-6 h-6" />}
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.button
              className="absolute bottom-8 left-1/2 -translate-x-1/2 btn-primary px-8 py-3"
              onClick={() => setMobileMenuOpen(false)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span>Let&apos;s Connect</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary z-50 origin-left"
        style={{ transformOrigin: "left center" }}
        animate={{ scaleX: scrolled ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        aria-hidden="true"
      />
    </>
  );
};