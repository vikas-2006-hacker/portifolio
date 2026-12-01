// Architecture type definition
export interface ProjectArchitecture {
  services: Array<{
    name: string;
    port: number;
    description: string;
  }>;
  flow: string[];
}

export const projects = [
  {
    id: 1,
    name: "PAYMENT AND MERCHANT TRANSACTION MANAGEMENT SYSTEM",
    status: "IN PROGRESS",
    shortDescription: "Developing a full-stack payment management platform with a merchant dashboard for monitoring customer transactions.",
    longDescription: "A comprehensive fintech platform enabling merchants to manage transactions, track payments, process refunds, and monitor financial activity through an intuitive dashboard. Built with modern security practices including JWT authentication and role-based access control.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "JWT"],
    features: [
      "Transaction creation and management",
      "Real-time payment status tracking",
      "Comprehensive transaction history",
      "Refund workflow automation",
      "JWT-based authentication",
      "Role-based authorization",
      "Input validation and sanitization",
      "Advanced transaction search",
      "Multi-criteria filtering",
      "Pagination for large datasets"
    ],
    implementation: [
      "RESTful API design with Express.js",
      "React frontend with responsive dashboard",
      "MySQL database with optimized queries",
      "JWT token management with refresh mechanism",
      "Role-based access control (Admin, Merchant, Viewer)",
      "Server-side validation and error handling"
    ],
    githubUrl: "", // Placeholder - add actual GitHub URL
    liveUrl: "", // Placeholder - add actual live demo URL
    image: "/projects/payment-dashboard.svg",
    category: "Full-Stack / FinTech",
    featured: true,
    mockupData: true,
  },
  {
    id: 2,
    name: "CAMPUSCORE – SCHOOL MANAGEMENT SYSTEM",
    status: "COMPLETED",
    shortDescription: "A microservices-based school management platform with separate services for student, faculty, attendance and result management.",
    longDescription: "CampusCore is a distributed microservices architecture demonstrating advanced backend engineering skills. The system implements service discovery, API gateway routing, and secure authentication with multi-factor authentication for faculty.",
    technologies: ["Java", "Spring Boot", "Spring Cloud", "React.js", "MySQL", "JWT", "Netflix Eureka"],
    features: [
      "Student Service - Complete student lifecycle management",
      "Faculty Service - Faculty profiles and assignments",
      "Attendance Service - Real-time attendance tracking",
      "Result Service - Examination and grading system",
      "Spring Cloud API Gateway - Unified entry point",
      "Netflix Eureka - Service discovery and registration",
      "JWT Authentication - Stateless auth across services",
      "Role-Based Access Control - Granular permissions",
      "Faculty TOTP MFA - Time-based OTP for faculty",
      "Frontend Session Management - Secure client state",
      "Protected Routes - Route-level authorization"
    ],
    implementation: [
      "Microservices decomposition with bounded contexts",
      "Inter-service communication via REST and Feign clients",
      "Centralized configuration with Spring Cloud Config",
      "Circuit breaker pattern for resilience",
      "Distributed tracing with Spring Cloud Sleuth",
      "Database per service pattern",
      "Event-driven architecture for notifications",
      "Docker containerization for deployment"
    ],
    githubUrl: "", // Placeholder - add actual GitHub URL
    liveUrl: "", // Placeholder - add actual live demo URL
    image: "/projects/campuscore-architecture.svg",
    category: "Microservices / Backend Engineering",
    featured: true,
    mockupData: false,
    architecture: {
      services: [
        { name: "API Gateway", port: 8080, description: "Routes requests to appropriate services" },
        { name: "Eureka Server", port: 8761, description: "Service discovery and registration" },
        { name: "Student Service", port: 8081, description: "Student data management" },
        { name: "Faculty Service", port: 8082, description: "Faculty data management" },
        { name: "Attendance Service", port: 8083, description: "Attendance tracking" },
        { name: "Result Service", port: 8084, description: "Results and grading" }
      ],
      flow: [
        "Client → API Gateway (Port 8080)",
        "Gateway → Eureka for service discovery",
        "Gateway routes to appropriate microservice",
        "Services communicate via Feign/REST",
        "Shared JWT validation across services"
      ]
    }
  },
  {
    id: 3,
    name: "FULL-STACK E-COMMERCE WEB APPLICATION",
    status: "COMPLETED",
    shortDescription: "A modern e-commerce platform with user authentication, product management, shopping cart, and order processing.",
    longDescription: "Full-featured e-commerce application demonstrating end-to-end full-stack development capabilities. Includes secure authentication, product catalog management, real-time cart updates, and order processing workflows.",
    technologies: ["React.js", "Next.js", "Spring Boot", "MySQL", "REST APIs"],
    features: [
      "User authentication and authorization",
      "Product catalog with categories",
      "Shopping cart with real-time updates",
      "Advanced product search and filtering",
      "Customer profile management",
      "Order processing and history",
      "RESTful API architecture",
      "MySQL persistence with JPA/Hibernate"
    ],
    implementation: [
      "Next.js frontend with SSR for SEO",
      "Spring Boot backend with layered architecture",
      "JWT-based stateless authentication",
      "Database design with normalized schema",
      "API versioning and documentation",
      "Input validation and error handling"
    ],
    githubUrl: "", // Placeholder - add actual GitHub URL
    liveUrl: "", // Placeholder - add actual live demo URL
    image: "/projects/ecommerce.svg",
    category: "Full-Stack / E-Commerce",
    featured: true,
    mockupData: false,
  },
  {
    id: 4,
    name: "EMAIL SERVICE APPLICATION",
    status: "COMPLETED",
    shortDescription: "Automated email communication system with REST API endpoints for dynamic notification delivery.",
    longDescription: "A robust email automation service built with Spring Boot and JavaMail API. Provides RESTful endpoints for sending transactional emails, notifications, and automated communications with comprehensive error handling.",
    technologies: ["Java", "Spring Boot", "JavaMail API", "Postman"],
    features: [
      "REST API endpoints for email operations",
      "Automated email communication",
      "Dynamic notification delivery",
      "Template-based email generation",
      "Comprehensive exception handling",
      "Backend endpoint testing with Postman",
      "SMTP configuration management",
      "Email queuing and retry logic"
    ],
    implementation: [
      "Spring Boot REST controller layer",
      "JavaMailSender integration",
      "Thymeleaf/Velocity template engine",
      "Async email processing with @Async",
      "Configuration profiles for dev/prod",
      "Unit and integration tests"
    ],
    githubUrl: "", // Placeholder - add actual GitHub URL
    liveUrl: "", // Placeholder - add actual live demo URL
    image: "/projects/email-service.svg",
    category: "Backend / Automation",
    featured: false,
    mockupData: false,
  }
];

export const projectCategories = [
  "All",
  "Full-Stack",
  "Backend Engineering",
  "Microservices",
  "FinTech",
  "E-Commerce",
  "Automation"
];