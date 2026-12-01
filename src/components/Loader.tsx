"use client";

import { motion } from "framer-motion";
import { Code, Zap, Server, Database } from "lucide-react";
import { clsx } from "clsx";

interface LoaderProps {
  isLoading: boolean;
  onComplete: () => void;
}

export const Loader = ({ isLoading, onComplete }: LoaderProps) => {
  if (!isLoading) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-main"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      onAnimationComplete={onComplete}
    >
      <div className="flex flex-col items-center gap-8">
        {/* Animated Logo */}
        <motion.div
          className="relative"
          animate={{
            rotate: [0, 360],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center relative">
            <Code className="w-12 h-12 text-white" />
            {/* Orbiting elements */}
            <motion.div
              className="absolute inset-0 rounded-2xl border-2 border-accent-primary/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-0 rounded-2xl border-2 border-accent-secondary/30"
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          className="font-display text-display-md font-bold text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Ganugula Naga Venkata Vikas
        </motion.h1>

        {/* Loading Text */}
        <motion.p
          className="text-white/60 text-sm uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Initializing Portfolio
        </motion.p>

        {/* Progress Bar */}
        <motion.div
          className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.7, duration: 2.5, ease: "easeInOut" }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full"
            animate={{ width: ["0%", "100%"] }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Tech Icons */}
        <motion.div
          className="flex items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, staggerChildren: 0.1 }}
        >
          {[
            { icon: Zap, color: "text-accent-primary", delay: 0 },
            { icon: Server, color: "text-accent-secondary", delay: 0.1 },
            { icon: Database, color: "text-electric-cyan", delay: 0.2 },
            { icon: Code, color: "text-electric-pink", delay: 0.3 },
          ].map(({ icon: Icon, color, delay }) => (
            <motion.div
              key={Icon.displayName || Icon.name}
              className={clsx("w-10 h-10 rounded-xl flex items-center justify-center", `bg-${color.replace("text-", "")}/10`, color)}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + delay, duration: 0.4 }}
              whileInView={{ rotate: [0, 360] }}
              viewport={{ once: true }}
            >
              <Icon className="w-5 h-5" />
            </motion.div>
          ))}
        </motion.div>

        {/* Loading Messages */}
        <motion.div
          className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <LoadingMessages />
        </motion.div>
      </div>
    </motion.div>
  );
};

const LoadingMessages = () => {
  const messages = [
    "Compiling shaders...",
    "Loading 3D assets...",
    "Initializing particle systems...",
    "Setting up animations...",
    "Almost ready...",
  ];

  return (
    <motion.p
      className="text-white/40 text-xs font-mono min-h-[20px]"
      animate={{}}
    >
      {messages.map((msg, i) => (
        <motion.span
          key={msg}
          className="block"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: i * 0.6, duration: 0.5 }}
        >
          {msg}
        </motion.span>
      ))}
    </motion.p>
  );
};