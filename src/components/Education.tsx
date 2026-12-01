"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, MapPin, Calendar, Target } from "lucide-react";
import { clsx } from "clsx";

const education = {
  university: "KL University",
  degree: "B.Tech in Computer Science and Engineering",
  location: "Andhra Pradesh, India",
  graduationYear: 2028,
  cgpa: "8.8/10",
  coursework: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Software Engineering",
    "Web Technologies",
    "Computer Networks",
    "Design and Analysis of Algorithms",
  ],
};

const timelineItems = [
  {
    year: "2024 - Present",
    title: "B.Tech Computer Science and Engineering",
    institution: "KL University",
    location: "Andhra Pradesh, India",
    description: "Pursuing undergraduate degree with focus on software engineering, data structures, algorithms, and full-stack development. Current CGPA: 8.8/10",
    achievements: [
      "Dean's List - Consistent Academic Excellence",
      "Active Member - CodeChef Campus Chapter",
      "Participant - Smart India Hackathon 2024",
      "Completed - Full Stack Web Development Training",
    ],
    current: true,
  },
  {
    year: "2022 - 2024",
    title: "Intermediate (MPC)",
    institution: "Narayana Junior College",
    location: "Andhra Pradesh, India",
    description: "Pre-university education with Mathematics, Physics, and Chemistry. Strong foundation in analytical thinking and problem-solving.",
    achievements: [
      "Secured 95%+ in Mathematics",
      "JEE Advanced Qualified",
      "State-level Olympiad Participant",
    ],
    current: false,
  },
  {
    year: "2020 - 2022",
    title: "Secondary Education (CBSE)",
    institution: "Kendriya Vidyalaya",
    location: "Andhra Pradesh, India",
    description: "Completed secondary education with emphasis on Science and Mathematics. Developed early interest in programming and technology.",
    achievements: [
      "CGPA 10/10 in Class 10",
      "Science Exhibition - District Winner",
      "Introduction to Python Programming",
    ],
    current: false,
  },
];

export const Education = () => {
  return (
    <section id="education" className="relative py-24 md:py-32 lg:py-40 bg-main">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 radial-glow" style={{ bottom: "0%", right: "10%" }} />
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
          <p className="section-subtitle text-center">ACADEMIC JOURNEY</p>
          <h2 className="section-title text-center">Education Timeline.</h2>
          <p className="section-description mx-auto mt-6">
            Building a strong foundation in computer science through rigorous academic training and hands-on project experience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Current Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-lg rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-transparent to-accent-secondary/10" />
              <div className="relative z-10">

                {/* University Header */}
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent-primary/20 text-accent-primary mb-2 inline-block">
                      Currently Enrolled
                    </span>
                    <h3 className="font-display text-heading-lg font-bold text-white mb-1">
                      {education.university}
                    </h3>
                    <p className="text-accent-primary font-medium">{education.degree}</p>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="grid grid-cols-2 gap-4 mb-8 p-4 glass-card rounded-xl">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-accent-secondary" />
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider">Location</p>
                      <p className="text-white font-medium">{education.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-electric-cyan" />
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider">Graduation</p>
                      <p className="text-white font-medium">Class of {education.graduationYear}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-electric-green" />
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider">CGPA</p>
                      <p className="text-white font-medium">{education.cgpa}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-electric-pink" />
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider">Focus</p>
                      <p className="text-white font-medium text-sm">Full-Stack & Backend</p>
                    </div>
                  </div>
                </div>

                {/* Relevant Coursework */}
                <div>
                  <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-accent-primary" />
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {education.coursework.map((course: string, index: number) => (
                      <motion.span
                        key={course}
                        className="px-4 py-2 rounded-lg glass-card text-sm text-white/80 border border-white/5 hover:border-accent-primary/50 hover:bg-accent-primary/10 transition-all"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {course}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-primary to-accent-secondary" />

              {timelineItems.map((item, index) => (
                <motion.div
                  key={item.year}
                  className="relative pl-20 pb-12"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-1 w-16 flex items-center justify-center">
                    <motion.div
                      className={clsx(
                        "w-4 h-4 rounded-full border-4 flex-shrink-0 z-10",
                        item.current
                          ? "bg-accent-primary border-accent-primary/30 animate-pulse-glow"
                          : "bg-main border-accent-primary/50"
                      )}
                      whileHover={{ scale: 1.5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.current && (
                        <div className="absolute inset-0 rounded-full bg-accent-primary opacity-30 animate-pulse" />
                      )}
                    </motion.div>
                  </div>

                  {/* Timeline Content */}
                  <div className="glass-card rounded-2xl p-6 hover:border-accent-primary/30 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent-primary/20 text-accent-primary">
                        {item.year}
                      </span>
                      {item.current && (
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-electric-green/20 text-electric-green animate-pulse">
                          Current
                        </span>
                      )}
                    </div>

                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-accent-primary font-medium text-sm mb-3">{item.institution}</p>
                    <p className="text-white/60 text-sm mb-4 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </p>

                    <p className="text-white/70 text-sm mb-4 leading-relaxed">{item.description}</p>

                    {/* Achievements */}
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider mb-2">Key Achievements</p>
                      <ul className="space-y-1">
                        {item.achievements.map((achievement, aIndex) => (
                          <motion.li
                            key={achievement}
                            className="flex items-center gap-2 text-white/60 text-sm"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: aIndex * 0.05 + 0.2 }}
                          >
                            <svg className="w-4 h-4 text-accent-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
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