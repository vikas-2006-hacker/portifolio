"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Github, Linkedin, MapPin, Send, CheckCircle, AlertCircle, Loader2, Download, ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { clsx } from "clsx";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    } else if (formData.subject.trim().length < 5) {
      newErrors.subject = "Subject must be at least 5 characters";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitStatus("submitting");
    setSubmitMessage("");

    // Simulate form submission - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // For demo purposes, show success but note it's a demo
    setSubmitStatus("success");
    setSubmitMessage("Message sent successfully! (Demo mode - configure a backend service for real submissions)");

    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      color: "from-accent-primary to-electric-pink",
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.contact.phone,
      href: `tel:${profile.contact.phone}`,
      color: "from-accent-secondary to-electric-cyan",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/vikas-2006-hacker",
      href: profile.contact.github,
      color: "from-gray-400 to-gray-600",
      external: true,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/ganugula-024a28364",
      href: profile.contact.linkedin,
      color: "from-blue-500 to-blue-700",
      external: true,
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.location,
      href: "#",
      color: "from-electric-green to-electric-cyan",
      disabled: true,
    },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 lg:py-40 bg-main">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 radial-glow-blue" style={{ top: "50%", left: "10%" }} />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-30" />
      <div className="absolute inset-0 -z-10 noise-overlay" />

      <div className="relative z-10 section-container">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle text-center">GET IN TOUCH</p>
          <h2 className="section-title text-center">Have an Idea? Let&apos;s Build Something.</h2>
          <p className="section-description mx-auto mt-6">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Don&apos;t hesitate to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info & Social */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="min-w-0 space-y-6">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={clsx(
                    "group relative flex w-full min-w-0 items-center gap-4 p-5 glass-card rounded-2xl transition-all duration-300",
                    "hover:border-accent-primary/30 hover:shadow-[0_0_20px_rgba(146,116,255,0.2)]",
                    item.disabled && "pointer-events-none opacity-60"
                  )}
                  aria-label={item.label}
                  whileHover={{ x: 8 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div
                    className={clsx(
                      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                      item.color
                    )}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white/50 uppercase tracking-wider">{item.label}</p>
                    <p className="text-white font-medium truncate">{item.value}</p>
                  </div>
                  {!item.disabled && (
                    <motion.div
                      className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/5 group-hover:bg-accent-primary/20 transition-colors"
                      whileHover={{ rotate: 45, scale: 1.1 }}
                    >
                      {item.external ? (
                        <svg className="w-5 h-5 text-white/60 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      ) : (
                        <Send className="w-5 h-5 text-white/60 group-hover:text-white" />
                      )}
                    </motion.div>
                  )}
                </motion.a>
              ))}

              {/* Resume Download */}
              <motion.a
                href={profile.resumeUrl}
                download
                className="group relative flex items-center gap-4 p-5 glass-card rounded-2xl transition-all duration-300 hover:border-accent-primary/30 hover:shadow-[0_0_20px_rgba(146,116,255,0.2)] btn-primary w-full justify-center"
                whileHover={{ x: 4 }}
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
                <motion.div
                  className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/20 group-hover:bg-white/30 transition-colors"
                  whileHover={{ rotate: 45, scale: 1.1 }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-lg rounded-3xl p-8">
              <h3 className="font-display text-heading-md font-semibold text-white mb-6">
                Send a Message
              </h3>

              {/* Status Message */}
              <AnimatePresence>
                {submitStatus === "success" && (
                  <motion.div
                    className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center gap-3 text-green-400"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm">{submitMessage}</p>
                  </motion.div>
                )}
                {submitStatus === "error" && (
                  <motion.div
                    className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm">{submitMessage}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={clsx(
                        "w-full px-4 py-3.5 rounded-xl bg-white/5 border transition-all duration-300",
                        "placeholder:text-white/30",
                        "focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-transparent",
                        "disabled:bg-white/5 disabled:cursor-not-allowed",
                        errors.name ? "border-red-500/50 focus:ring-red-500/50" : "border-white/10 hover:border-white/20"
                      )}
                      placeholder="John Doe"
                      disabled={submitStatus === "submitting"}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <motion.p
                        id="name-error"
                        className="absolute bottom-[-20px] left-0 text-red-400 text-xs"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={clsx(
                        "w-full px-4 py-3.5 rounded-xl bg-white/5 border transition-all duration-300",
                        "placeholder:text-white/30",
                        "focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-transparent",
                        "disabled:bg-white/5 disabled:cursor-not-allowed",
                        errors.email ? "border-red-500/50 focus:ring-red-500/50" : "border-white/10 hover:border-white/20"
                      )}
                      placeholder="john@example.com"
                      disabled={submitStatus === "submitting"}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <motion.p
                        id="email-error"
                        className="absolute bottom-[-20px] left-0 text-red-400 text-xs"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-white/70 mb-2">
                    Subject
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={clsx(
                        "w-full px-4 py-3.5 rounded-xl bg-white/5 border transition-all duration-300",
                        "placeholder:text-white/30",
                        "focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-transparent",
                        "disabled:bg-white/5 disabled:cursor-not-allowed",
                        errors.subject ? "border-red-500/50 focus:ring-red-500/50" : "border-white/10 hover:border-white/20"
                      )}
                      placeholder="Project Inquiry / Collaboration / Just saying hi"
                      disabled={submitStatus === "submitting"}
                      aria-invalid={errors.subject ? "true" : "false"}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                    />
                    {errors.subject && (
                      <motion.p
                        id="subject-error"
                        className="absolute bottom-[-20px] left-0 text-red-400 text-xs"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.subject}
                      </motion.p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={clsx(
                        "w-full px-4 py-3.5 rounded-xl bg-white/5 border transition-all duration-300 resize-none",
                        "placeholder:text-white/30",
                        "focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-transparent",
                        "disabled:bg-white/5 disabled:cursor-not-allowed",
                        errors.message ? "border-red-500/50 focus:ring-red-500/50" : "border-white/10 hover:border-white/20"
                      )}
                      placeholder="Tell me about your project, idea, or just say hello..."
                      disabled={submitStatus === "submitting"}
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <motion.p
                        id="message-error"
                        className="absolute bottom-[-20px] left-0 text-red-400 text-xs"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.message}
                      </motion.p>
                    )}
                    <div className="absolute bottom-3 right-3 text-white/30 text-xs font-mono">
                      {formData.message.length}/5000
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className={clsx(
                    "w-full btn-primary py-4 flex items-center justify-center gap-3",
                    "disabled:opacity-50 disabled:cursor-not-allowed"
                  )}
                  disabled={submitStatus === "submitting"}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {submitStatus === "submitting" ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>

                <p className="text-center text-xs text-white/40">
                  By submitting this form, you agree to your data being processed for the purpose of responding to your inquiry.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};