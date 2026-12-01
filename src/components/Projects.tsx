"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Code, Server, ArrowRight, X, Eye, Layers } from "lucide-react";
import { projects, projectCategories } from "@/data/projects";
import { clsx } from "clsx";

interface ProjectDetailModalProps {
  project: typeof projects[0];
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-main/90 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Modal Content */}
        <motion.div
          ref={modalRef}
          className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass-lg rounded-3xl"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <motion.button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-xl glass-card text-white/60 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Close modal"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X className="w-5 h-5" />
          </motion.button>

          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent-primary/20 text-accent-primary">
                  {project.category}
                </span>
                {project.status === "IN PROGRESS" && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-electric-orange/20 text-electric-orange animate-pulse">
                    {project.status}
                  </span>
                )}
                {project.status === "COMPLETED" && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-electric-green/20 text-electric-green">
                    {project.status}
                  </span>
                )}
              </div>

              <h2 id="modal-title" className="font-display text-display-sm font-bold text-white mb-4">
                {project.name}
              </h2>

              <p className="text-body-lg text-white/70 max-w-3xl">
                {project.longDescription}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="mb-8 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg glass-card text-sm font-medium text-white/80 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* Features */}
              <div>
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <Code className="w-5 h-5 text-accent-primary" />
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <motion.li
                      key={feature}
                      className="flex items-start gap-3 text-white/70"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="w-5 h-5 flex-shrink-0 mt-0.5 text-accent-primary">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Implementation */}
              <div>
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <Server className="w-5 h-5 text-accent-secondary" />
                  Technical Implementation
                </h3>
                <ul className="space-y-3">
                  {project.implementation.map((impl, index) => (
                    <motion.li
                      key={impl}
                      className="flex items-start gap-3 text-white/70"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="w-5 h-5 flex-shrink-0 mt-0.5 text-accent-secondary">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                      </div>
                      <span>{impl}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Architecture Visualization for CampusCore */}
            {project.architecture && (
              <div className="mb-8 p-6 glass-card rounded-2xl">
                <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-electric-cyan" />
                  System Architecture
                </h3>
                <ArchitectureVisualization architecture={project.architecture} />
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Github className="w-5 h-5" />
                  View Source Code
                </motion.a>
              )}
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Demo
                </motion.a>
              )}
              {!project.githubUrl && !project.liveUrl && (
                <span className="text-white/50 text-sm self-center px-4">
                  Links coming soon
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// CampusCore Architecture Visualization Component
import { ProjectArchitecture } from "@/data/projects";

const ArchitectureVisualization = ({ architecture }: { architecture: ProjectArchitecture }) => {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  if (!architecture) return null;

  const services = architecture.services;
  const flow = architecture.flow;

  return (
    <div className="space-y-6">
      {/* Service Grid */}
      <div className="relative">
        {/* Connection Lines */}
        <svg className="absolute inset-0 -z-10 pointer-events-none" viewBox="0 0 800 400" preserveAspectRatio="none">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#9274FF" />
            </marker>
          </defs>
          {/* Gateway to Eureka */}
          <path
            d="M400 80 L400 140"
            stroke="#9274FF"
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity="0.5"
            markerEnd="url(#arrowhead)"
          />
          {/* Eureka to Services */}
          {services.slice(2).map((_, i) => (
            <path
              key={i}
              d={`M400 200 L${200 + i * 100} 280`}
              stroke="#65B8FF"
              strokeWidth="1.5"
              strokeDasharray="4,4"
              opacity="0.4"
            />
          ))}
        </svg>

        {/* Service Nodes */}
        <div className="relative flex flex-col items-center gap-8">
          {/* API Gateway */}
          <ServiceNode
            service={services[0]}
            isActive={hoveredService === services[0].name}
            onHover={() => setHoveredService(services[0].name)}
            onLeave={() => setHoveredService(null)}
            level={0}
          />

          {/* Eureka */}
          <ServiceNode
            service={services[1]}
            isActive={hoveredService === services[1].name}
            onHover={() => setHoveredService(services[1].name)}
            onLeave={() => setHoveredService(null)}
            level={1}
          />

          {/* Microservices Row */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {services.slice(2).map((service) => (
              <ServiceNode
                key={service.name}
                service={service}
                isActive={hoveredService === service.name}
                onHover={() => setHoveredService(service.name)}
                onLeave={() => setHoveredService(null)}
                level={2}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Request Flow */}
      <div className="p-4 glass-card rounded-xl">
        <h4 className="font-medium text-white/80 mb-4 flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-accent-primary" />
          Request Flow
        </h4>
        <div className="space-y-2">
          {flow.map((step, index) => (
            <motion.div
              key={step}
              className="flex items-center gap-3 text-sm text-white/70 px-3 py-2 glass-card rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <span className="w-6 h-6 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                {index + 1}
              </span>
              <span>{step}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {hoveredService && (
        <motion.div
          className="p-4 glass-card rounded-xl border-l-4 border-accent-primary"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="font-medium text-accent-primary mb-2">{hoveredService}</h4>
          <p className="text-white/70 text-sm">
            {services.find(s => s.name === hoveredService)?.description}
          </p>
        </motion.div>
      )}
    </div>
  );
};

const ServiceNode = ({
  service,
  isActive,
  onHover,
  onLeave,
  level
}: {
  service: { name: string; port: number; description: string };
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  level: number;
}) => {
  const colors = [
    "from-accent-primary to-electric-pink",
    "from-accent-secondary to-electric-cyan",
    "from-electric-cyan to-electric-green",
  ];

  return (
    <motion.div
      className={clsx(
        "relative px-5 py-3 glass-card rounded-xl border transition-all duration-300",
        "flex items-center gap-3 min-w-[200px] max-w-[280px]",
        isActive
          ? "border-accent-primary/50 shadow-[0_0_20px_rgba(146,116,255,0.4),0_0_40px_rgba(101,184,255,0.2)] scale-105"
          : "border-white/10 hover:border-accent-primary/30"
      )}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      whileHover={{ y: -2 }}
      style={{ zIndex: isActive ? 10 : 1 }}
    >
      <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", colors[level])}>
        <Server className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h5 className="font-semibold text-white truncate">{service.name}</h5>
          <span className="px-2 py-0.5 rounded text-xs font-mono text-accent-primary bg-accent-primary/10">
            :{service.port}
          </span>
        </div>
        <p className="text-white/50 text-xs truncate">{service.description}</p>
      </div>
      {isActive && (
        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: colors[level].replace("from-", "").replace(" to-", "") }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
};

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category.includes(activeCategory));

  return (
    <section id="projects" className="relative py-24 md:py-32 lg:py-40 bg-main">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 radial-glow" style={{ top: "20%", right: "20%" }} />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-30" />
      <div className="absolute inset-0 -z-10 noise-overlay" />

      <div className="relative z-10 section-container">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle text-center">PORTFOLIO</p>
          <h2 className="section-title text-center">Things I've Built.</h2>
          <p className="section-description mx-auto mt-6">
            Real-world applications solving complex problems. Each project represents a journey from concept to production-ready code.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          role="tablist"
          aria-label="Project categories"
        >
          {projectCategories.map((category) => (
            <motion.button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={clsx(
                "px-5 py-2 rounded-xl font-medium text-sm transition-all duration-300",
                "focus-visible-ring",
                activeCategory === category
                  ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-[0_0_20px_rgba(146,116,255,0.4),0_0_40px_rgba(101,184,255,0.2)]"
                  : "glass-card text-white/70 hover:text-white hover:bg-white/10 border border-white/10"
              )}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: projectCategories.indexOf(category) * 0.05 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All Button */}
        {activeCategory === "All" && projects.length > 4 && (
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.button
              className="btn-secondary flex items-center gap-2 mx-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject!}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

const ProjectCard = ({
  project,
  index,
  onClick
}: {
  project: typeof projects[0];
  index: number;
  onClick: () => void;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.article
      ref={cardRef}
      className="group relative glass-card rounded-2xl overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onClick={onClick}
      whileHover={{ y: -8, scale: 1.01 }}
      style={{ willChange: "transform" }}
    >
      {/* Gradient Border */}
      <div
        className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "linear-gradient(135deg, rgba(146,116,255,0.2), rgba(101,184,255,0.2))" }}
      />
      <div className="absolute inset-[1px] bg-main" />

      {/* Image/Visual Preview */}
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-transparent to-accent-secondary/10" />
        <div className="absolute inset-0 grid-pattern opacity-20" />

        {/* Project-specific visual concept */}
        <ProjectVisualConcept project={project} />

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className={clsx(
            "px-3 py-1 rounded-full text-xs font-medium",
            project.status === "IN PROGRESS"
              ? "bg-electric-orange/20 text-electric-orange animate-pulse"
              : "bg-electric-green/20 text-electric-green"
          )}>
            {project.status}
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1 rounded-full text-xs font-medium glass-card text-white/80 border border-white/10">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10">
        <h3 className="font-display text-heading-md font-bold text-white mb-3 group-hover:text-accent-primary transition-colors">
          {project.name}
        </h3>

        <p className="text-white/60 text-sm mb-5 line-clamp-2">
          {project.shortDescription}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-medium glass-card text-white/70 border border-white/10"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-medium glass-card text-white/50 border border-white/10">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
          <motion.button
            onClick={(e) => { e.stopPropagation(); onClick(); }}
            className="flex-1 btn-secondary text-center text-sm py-2.5"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Eye className="w-4 h-4 mr-1" />
            View Details
          </motion.button>

          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2.5 rounded-xl glass-card text-white/60 hover:text-accent-primary hover:bg-accent-primary/10 transition-all"
              aria-label="View source code"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github className="w-5 h-5" />
            </motion.a>
          )}
        </div>
      </div>

      {/* Hover Glow Effect */}
      <motion.div
        className="absolute inset-0 -z-10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(ellipse at center, rgba(146, 116, 255, 0.3) 0%, transparent 70%)" }}
      />
    </motion.article>
  );
};

const ProjectVisualConcept = ({ project }: { project: typeof projects[0] }) => {
  switch (project.id) {
    case 1: // Payment System
      return (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="w-full max-w-md space-y-4">
            {/* Dashboard Header */}
            <div className="glass-card rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-white">Merchant Dashboard</span>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3 text-center">
                {["$12.4K", "247", "12", "99.9%"].map((stat, i) => (
                  <div key={i} className="p-3 glass-card rounded-lg">
                    <p className="font-display text-xl font-bold text-accent-primary">{stat}</p>
                    <p className="text-xs text-white/50">{i === 0 ? "Revenue" : i === 1 ? "Txns" : i === 2 ? "Refunds" : "Uptime"}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Transaction Table Mock */}
            <div className="glass-card rounded-xl p-4 border border-white/10 max-h-48 overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-white">Recent Transactions</span>
                <span className="text-xs text-electric-green font-medium">Live</span>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { id: "TXN_001", merchant: "TechStore", amount: "$299.00", status: "Completed" },
                  { id: "TXN_002", merchant: "FashionHub", amount: "$89.50", status: "Pending" },
                  { id: "TXN_003", merchant: "GadgetWorld", amount: "$1,249.00", status: "Completed" },
                  { id: "TXN_004", merchant: "BookNook", amount: "$45.00", status: "Refunded" },
                ].map((txn) => (
                  <div key={txn.id} className="flex items-center justify-between px-3 py-2 glass-card rounded-lg">
                    <div className="flex-1">
                      <p className="font-mono text-white/80">{txn.id}</p>
                      <p className="text-xs text-white/50">{txn.merchant}</p>
                    </div>
                    <span className="font-medium text-white mr-4">{txn.amount}</span>
                    <span className={clsx(
                      "px-2 py-0.5 rounded text-xs font-medium",
                      txn.status === "Completed" ? "bg-green-500/20 text-green-400" :
                      txn.status === "Pending" ? "bg-yellow-500/20 text-yellow-400" :
                      "bg-red-500/20 text-red-400"
                    )}>
                      {txn.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 2: // CampusCore
      return (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="w-full max-w-lg">
            {/* Architecture Diagram */}
            <div className="glass-card rounded-xl p-6 border border-white/10">
              <h4 className="font-semibold text-white mb-6 text-center">Microservices Architecture</h4>
              <div className="relative">
                {/* Central Gateway */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2">
                  <ServiceBox name="API Gateway" port={8080} color="from-accent-primary to-electric-pink" />
                </div>

                {/* Eureka */}
                <div className="absolute top-24 left-1/2 -translate-x-1/2">
                  <ServiceBox name="Eureka Server" port={8761} color="from-accent-secondary to-electric-cyan" />
                </div>

                {/* Services Row */}
                <div className="absolute top-56 left-0 right-0 flex justify-center gap-2 md:gap-4">
                  {["Student", "Faculty", "Attendance", "Result"].map((name, i) => (
                    <ServiceBox
                      key={name}
                      name={`${name} Service`}
                      port={8081 + i}
                      color={i % 2 === 0 ? "from-electric-cyan to-electric-green" : "from-electric-pink to-accent-primary"}
                    />
                  ))}
                </div>

                {/* Connection Lines */}
                <svg className="absolute inset-0 pointer-events-none -z-10" viewBox="0 0 100 200" preserveAspectRatio="none">
                  {/* Gateway to Eureka */}
                  <line
                    x1="50" y1="50" x2="50" y2="90"
                    stroke="#9274FF" strokeWidth="2" strokeDasharray="5,5" opacity="0.5"
                  />
                  {/* Eureka to Services */}
                  {[20, 40, 60, 80].map((x, i) => (
                    <line
                      key={i}
                      x1="50" y1="130" x2={x} y2="170"
                      stroke="#65B8FF" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.4"
                    />
                  ))}
                </svg>
              </div>
              <div className="h-64" />
            </div>
          </div>
        </div>
      );

    case 3: // E-Commerce
      return (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="w-full max-w-md space-y-4">
            {/* Product Grid Mock */}
            <div className="glass-card rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-white">Product Catalog</span>
                <div className="flex gap-2">
                  <input type="text" placeholder="Search products..." className="px-3 py-1.5 rounded-lg bg-main border border-white/10 text-white text-sm w-40" readOnly />
                  <select className="px-3 py-1.5 rounded-lg bg-main border border-white/10 text-white text-sm" disabled>
                    <option>All Categories</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Wireless Headphones", price: "$199", img: "🎧" },
                  { name: "Smart Watch", price: "$299", img: "⌚" },
                  { name: "Laptop Stand", price: "$49", img: "💻" },
                  { name: "Mechanical Keyboard", price: "$129", img: "⌨️" },
                ].map((product) => (
                  <div key={product.name} className="glass-card rounded-lg p-3 text-center group">
                    <div className="text-4xl mb-2">{product.img}</div>
                    <p className="font-medium text-white text-sm truncate">{product.name}</p>
                    <p className="text-accent-primary font-bold">{product.price}</p>
                    <button className="mt-2 w-full py-1.5 rounded-lg bg-accent-primary/20 text-accent-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Summary */}
            <div className="glass-card rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-white">Shopping Cart</span>
                <span className="text-accent-primary font-bold">3 items</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-white/70">
                  <span>Subtotal</span>
                  <span className="font-medium">$676.00</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Shipping</span>
                  <span className="font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-white font-semibold border-t border-white/10 pt-2">
                  <span>Total</span>
                  <span className="text-accent-primary">$676.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 4: // Email Service
      return (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="w-full max-w-md space-y-4">
            {/* Email Dashboard */}
            <div className="glass-card rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-white">Email Service Dashboard</span>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">Active</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center mb-4">
                {[
                  { label: "Sent Today", value: "1,234", color: "text-accent-secondary" },
                  { label: "Delivered", value: "99.2%", color: "text-electric-green" },
                  { label: "Failed", value: "0.8%", color: "text-electric-orange" },
                ].map((stat) => (
                  <div key={stat.label} className="p-3 glass-card rounded-lg">
                    <p className="font-display text-xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
                    <p className="text-xs text-white/50">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Templates */}
            <div className="glass-card rounded-xl p-4 border border-white/10 max-h-48 overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-white">Email Templates</span>
                <button className="px-3 py-1 rounded-lg bg-accent-primary/20 text-accent-primary text-xs font-medium">
                  New Template
                </button>
              </div>
              <div className="space-y-2">
                {[
                  { name: "Welcome Email", type: "Transactional", status: "Active" },
                  { name: "Password Reset", type: "Security", status: "Active" },
                  { name: "Order Confirmation", type: "Transactional", status: "Active" },
                  { name: "Newsletter", type: "Marketing", status: "Draft" },
                ].map((tmpl) => (
                  <div key={tmpl.name} className="flex items-center justify-between px-3 py-2 glass-card rounded-lg">
                    <div>
                      <p className="font-medium text-white text-sm">{tmpl.name}</p>
                      <p className="text-xs text-white/50">{tmpl.type}</p>
                    </div>
                    <span className={clsx(
                      "px-2 py-0.5 rounded text-xs font-medium",
                      tmpl.status === "Active" ? "bg-green-500/20 text-green-400" :
                      "bg-yellow-500/20 text-yellow-400"
                    )}>
                      {tmpl.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="absolute inset-0 flex items-center justify-center">
          <Code className="w-16 h-16 text-white/10" />
        </div>
      );
  }
};

const ServiceBox = ({
  name,
  port,
  color
}: {
  name: string;
  port: number;
  color: string;
}) => (
  <div className={clsx("px-3 py-2 rounded-lg text-center text-xs font-medium shadow-lg", color)}>
    <p className="text-white">{name}</p>
    <p className="text-white/70 font-mono">:{port}</p>
  </div>
);