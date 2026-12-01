export const skills = {
  programming: [
    { name: "Java", icon: "java", color: "#ED8B00", proficiency: 90 },
    { name: "Python", icon: "python", color: "#3776AB", proficiency: 85 },
    { name: "C++", icon: "cpp", color: "#00599C", proficiency: 80 },
    { name: "JavaScript", icon: "javascript", color: "#F7DF1E", proficiency: 88 },
    { name: "TypeScript", icon: "typescript", color: "#3178C6", proficiency: 85 },
  ],
  frontend: [
    { name: "HTML5", icon: "html5", color: "#E34F26", proficiency: 95 },
    { name: "CSS3", icon: "css3", color: "#1572B6", proficiency: 90 },
    { name: "React.js", icon: "react", color: "#61DAFB", proficiency: 90 },
    { name: "Next.js", icon: "nextjs", color: "#000000", proficiency: 85 },
    { name: "Bootstrap", icon: "bootstrap", color: "#7952B3", proficiency: 85 },
    { name: "Tailwind CSS", icon: "tailwind", color: "#06B6D4", proficiency: 90 },
  ],
  backend: [
    { name: "Spring Boot", icon: "spring", color: "#6DB33F", proficiency: 90 },
    { name: "Spring Cloud", icon: "springcloud", color: "#6DB33F", proficiency: 85 },
    { name: "Node.js", icon: "nodejs", color: "#339933", proficiency: 85 },
    { name: "Express.js", icon: "express", color: "#000000", proficiency: 85 },
    { name: "REST APIs", icon: "api", color: "#FF6C37", proficiency: 90 },
    { name: "JavaMail API", icon: "mail", color: "#EA4335", proficiency: 80 },
  ],
  database: [
    { name: "MySQL", icon: "mysql", color: "#4479A1", proficiency: 85 },
    { name: "JDBC", icon: "jdbc", color: "#ED8B00", proficiency: 80 },
    { name: "JPA/Hibernate", icon: "hibernate", color: "#59666C", proficiency: 80 },
  ],
  concepts: [
    { name: "Data Structures & Algorithms", icon: "algorithm", color: "#FF6B6B", proficiency: 88 },
    { name: "Object-Oriented Programming", icon: "oop", color: "#4ECDC4", proficiency: 90 },
    { name: "DBMS", icon: "dbms", color: "#45B7D1", proficiency: 85 },
    { name: "Microservices Architecture", icon: "microservices", color: "#96CEB4", proficiency: 88 },
    { name: "Operating Systems", icon: "os", color: "#FFEAA7", proficiency: 80 },
    { name: "Software Engineering", icon: "software", color: "#DDA0DD", proficiency: 85 },
    { name: "Web Technologies", icon: "web", color: "#98D8C8", proficiency: 88 },
  ],
  security: [
    { name: "JWT Authentication", icon: "jwt", color: "#000000", proficiency: 90 },
    { name: "Role-Based Access Control", icon: "rbac", color: "#667EEA", proficiency: 88 },
    { name: "TOTP Multi-Factor Auth", icon: "totp", color: "#764BA2", proficiency: 85 },
    { name: "OAuth 2.0", icon: "oauth", color: "#F55050", proficiency: 80 },
  ],
  tools: [
    { name: "Git", icon: "git", color: "#F05032", proficiency: 90 },
    { name: "GitHub", icon: "github", color: "#181717", proficiency: 90 },
    { name: "Postman", icon: "postman", color: "#FF6C37", proficiency: 85 },
    { name: "VS Code", icon: "vscode", color: "#007ACC", proficiency: 95 },
    { name: "IntelliJ IDEA", icon: "intellij", color: "#000000", proficiency: 85 },
    { name: "Docker", icon: "docker", color: "#2496ED", proficiency: 75 },
  ],
  deployment: [
    { name: "Netlify", icon: "netlify", color: "#00C7B7", proficiency: 85 },
    { name: "Railway", icon: "railway", color: "#0B0D0E", proficiency: 80 },
    { name: "Vercel", icon: "vercel", color: "#000000", proficiency: 85 },
  ],
};

export const skillCategories = [
  { key: "programming", label: "Programming Languages", icon: "code" },
  { key: "frontend", label: "Frontend", icon: "layout" },
  { key: "backend", label: "Backend", icon: "server" },
  { key: "database", label: "Database", icon: "database" },
  { key: "concepts", label: "Core Concepts", icon: "brain" },
  { key: "security", label: "Security", icon: "shield" },
  { key: "tools", label: "Tools & IDEs", icon: "wrench" },
  { key: "deployment", label: "Deployment", icon: "cloud" },
];

export const certifications = [
  {
    name: "Full Stack Web Development Training",
    issuer: "Professional Training Program",
    year: "2024",
    icon: "graduation-cap",
  },
  {
    name: "Data Structures and Algorithms Learning Track",
    issuer: "Competitive Programming Platform",
    year: "2024",
    icon: "award",
  },
];

export const strengths = [
  { name: "Problem Solving", icon: "puzzle", description: "Breaking down complex challenges into manageable solutions" },
  { name: "Analytical Thinking", icon: "search", description: "Data-driven approach to engineering decisions" },
  { name: "Team Collaboration", icon: "users", description: "Effective communication and cross-functional teamwork" },
  { name: "Communication", icon: "message-square", description: "Clear technical communication for diverse audiences" },
];