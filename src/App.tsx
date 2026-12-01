"use client";

import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { CodingExperience } from "./components/CodingExperience";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Loader } from "./components/Loader";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./styles/globals.css";

const SafeSection = ({ children }: { children: React.ReactNode }) => (
  <ErrorBoundary fallback={<section className="min-h-[600px] flex items-center justify-center p-8" />}>
    {children}
  </ErrorBoundary>
);

export const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Simulate loading for better UX
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Smooth scroll polyfill for older browsers
    if (!("scrollBehavior" in document.documentElement.style)) {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js";
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  if (!mounted) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-main">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center animate-pulse-glow" />
      </div>
    );
  }

  return (
    <>
      <Loader isLoading={isLoading} onComplete={() => setIsLoading(false)} />
      <Navbar />
      <main className="min-h-screen">
        <SafeSection><Hero /></SafeSection>
        <SafeSection><About /></SafeSection>
        <SafeSection><Skills /></SafeSection>
        <SafeSection><Projects /></SafeSection>
        <SafeSection><CodingExperience /></SafeSection>
        <SafeSection><Education /></SafeSection>
        <SafeSection><Contact /></SafeSection>
      </main>
      <Footer />
    </>
  );
};
