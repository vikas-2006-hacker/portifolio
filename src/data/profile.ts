export const profile = {
  name: "G N V Vikas",
  fullName: "GANUGULA NAGA VENKATA VIKAS",
  title: "FULL-STACK DEVELOPER | SOFTWARE ENGINEER",
  location: "Andhra Pradesh, India",
  university: "KL University",
  degree: "B.Tech in Computer Science and Engineering",
  graduationYear: 2028,
  cgpa: "8.8/10",
  introduction: "I build scalable full-stack applications, secure backend systems and modern digital experiences through thoughtful engineering.",
  interests: [
    "Full-Stack Development",
    "Backend Engineering",
    "Software Engineering",
    "Microservices Architecture",
    "Secure Payment Technology"
  ],
  contact: {
    email: "gvenkatavikas@gmail.com",
    phone: "+91-9642465118",
    github: "https://github.com/vikas-2006-hacker",
    linkedin: "https://www.linkedin.com/in/ganugula-024a28364/",
  },
  stats: [
    { label: "CGPA", value: "8.8/10" },
    { label: "Problems Solved", value: "150+" },
    { label: "Graduation", value: "2028" },
  ],
  resumeUrl: "/resume.pdf",
};

export const socialLinks = [
  { name: "GitHub", href: profile.contact.github, icon: "github", ariaLabel: "View GitHub profile" },
  { name: "LinkedIn", href: profile.contact.linkedin, icon: "linkedin", ariaLabel: "View LinkedIn profile" },
  { name: "Email", href: `mailto:${profile.contact.email}`, icon: "mail", ariaLabel: "Send email" },
];

export const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Coding", href: "#coding" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];