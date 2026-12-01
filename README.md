# Ganugula Naga Venkata Vikas - Futuristic 3D Developer Portfolio

A premium, Awwwards-level developer portfolio built with React, Three.js, Framer Motion, and Tailwind CSS. Features cinematic 3D animations, interactive backgrounds, and a modern futuristic design.

## 🚀 Features

- **Cinematic Hero Section** - Full-screen 3D scene with interactive floating sphere and particle systems
- **Smooth Animations** - Framer Motion + GSAP for premium transitions and scroll-triggered animations
- **3D Graphics** - React Three Fiber + Drei for performant WebGL experiences
- **Responsive Design** - Mobile-first approach with desktop enhancements
- **Custom Cursor** - Magnetic cursor with follower effect on desktop
- **Project Showcases** - Detailed modals with architecture visualizations
- **Interactive Skills** - Animated proficiency bars with category filtering
- **Contact Form** - Validated form with demo submission handling
- **Performance Optimized** - Lazy loading, code splitting, and efficient rendering

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system
- **3D**: Three.js + React Three Fiber + Drei
- **Animation**: Framer Motion + GSAP
- **Icons**: Lucide React
- **Utilities**: clsx + tailwind-merge

## 📦 Installation

```bash
# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔧 Configuration

### Required Updates

Before deploying, update these placeholder values:

1. **Social Links** (`src/data/profile.ts`):
   ```typescript
   github: "https://github.com/your-actual-username",
   linkedin: "https://linkedin.com/in/your-actual-username",
   ```

2. **Project Links** (`src/data/projects.ts`):
   Add actual GitHub repository URLs and live demo URLs for each project.

3. **Resume** (`src/data/profile.ts`):
   Add your actual resume PDF to `public/resume.pdf` and update the path.

4. **Domain** (`index.html`):
   Update Open Graph URLs to your actual domain.

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Navbar.tsx       # Navigation with mobile menu
│   ├── Hero.tsx         # Cinematic 3D hero section
│   ├── About.tsx        # About section with stats
│   ├── Skills.tsx       # Interactive skills with categories
│   ├── Projects.tsx     # Project cards with detail modals
│   ├── CodingExperience.tsx # DSA problems showcase
│   ├── Education.tsx    # Timeline education section
│   ├── Contact.tsx      # Contact form with validation
│   ├── Footer.tsx       # Footer with links
│   └── Loader.tsx       # Initial loading screen
├── three/               # Three.js components
│   ├── HeroScene.tsx    # Main 3D scene composition
│   ├── FloatingSphere.tsx # Shader-based animated sphere
│   └── ParticleBackground.tsx # Particle system
├── data/                # Static data
│   ├── profile.ts       # Personal info & navigation
│   ├── projects.ts      # Project data
│   └── skills.ts        # Skills, certifications, strengths
├── styles/
│   └── globals.css      # Tailwind + custom styles
├── App.tsx              # Main app component
└── main.tsx             # Entry point
```

## 🎨 Design System

### Colors
- **Primary**: Electric Purple (`#a855f7`) → Electric Blue (`#0ea5e9`)
- **Background**: Deep Black (`#050505`) with Midnight Navy variants
- **Accents**: Electric Cyan (`#06b6d4`), Electric Pink (`#ec4899`)

### Typography
- **Display**: Space Grotesk
- **Body**: Inter
- **Mono**: JetBrains Mono

### Animations
- Custom keyframes for fade, slide, scale, float, pulse-glow
- Respects `prefers-reduced-motion` media query
- Staggered entrance animations with Framer Motion

## 🚀 Deployment

### Netlify
```bash
# Build command
npm run build

# Publish directory
dist
```

### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables
No environment variables required for basic functionality.

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus visible states
- Reduced motion support
- Color contrast compliance
- Screen reader friendly

## ⚡ Performance

- Code splitting with dynamic imports
- Optimized Three.js rendering (60fps target)
- Lazy-loaded heavy components
- Efficient re-renders with React.memo
- Compressed assets in production build
- Service worker ready (add Workbox for PWA)

## 📝 License

MIT License - feel free to use as inspiration for your own portfolio!

## 🙏 Credits

- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) for 3D
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide](https://lucide.dev/) for icons
- [GSAP](https://greensock.com/gsap/) for advanced animations

---

Built with ❤️ by Ganugula Naga Venkata Vikas