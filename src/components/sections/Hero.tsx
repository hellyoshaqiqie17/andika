"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, ArrowRight, Bot, Terminal, Cpu } from "lucide-react";
import Button from "@/components/ui/Button";
import FloatingElement from "@/components/ui/FloatingElement";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-off-white grid-bg px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
      {/* Floating decorative elements */}
      <FloatingElement className="absolute top-20 left-[10%] z-10" delay={0}>
        <div className="bg-soft-purple brutal-card p-4 rotate-[-12deg]">
          <Bot size={32} className="text-dark" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute top-32 right-[15%] z-10" delay={1.5}>
        <div className="bg-mint-green brutal-card p-4 rotate-[8deg]">
          <Terminal size={28} className="text-dark" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute bottom-40 left-[8%] z-10" delay={2}>
        <div className="bg-pink-pastel brutal-card p-4 rotate-[15deg]">
          <Cpu size={30} className="text-dark" />
        </div>
      </FloatingElement>

      <FloatingElement className="absolute bottom-32 right-[12%] z-10" delay={0.5}>
        <div className="bg-lemon-yellow brutal-card p-4 rotate-[-8deg]">
          <Zap size={32} className="text-dark" />
        </div>
      </FloatingElement>

      {/* Animated orb/mascot */}
      <motion.div
        className="absolute right-[20%] top-[30%] w-32 h-32 md:w-48 md:h-48"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 360],
        }}
        transition={{
          scale: { duration: 4, repeat: Infinity },
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
        }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-soft-purple via-pink-pastel to-mint-green brutal-card flex items-center justify-center">
          <Sparkles size={48} className="text-dark" />
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-20 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[80vh] text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="sticker bg-mint-green inline-flex items-center gap-2">
            <Sparkles size={14} />
            AI-Powered Solutions
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-dark leading-[0.9] tracking-tight mb-6"
        >
          Building
          <br />
          <span className="text-soft-purple">Autonomous</span>
          <br />
          AI Experiences
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-dark/70 max-w-2xl mb-10"
        >
          For The Future. We create intelligent agents that transform how businesses operate in the digital age.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button variant="primary" size="lg" className="flex items-center gap-2">
            Get Started
            <ArrowRight size={20} />
          </Button>
          <Button variant="outline" size="lg">
            View Projects
          </Button>
        </motion.div>

        {/* Floating stats cards */}
        <div className="absolute left-4 sm:left-8 lg:left-16 bottom-20 hidden md:block">
          <FloatingElement delay={0.5}>
            <div className="bg-off-white brutal-card p-4 rotate-[-5deg]">
              <p className="text-3xl font-bold text-dark">50+</p>
              <p className="text-sm text-dark/60">AI Agents Built</p>
            </div>
          </FloatingElement>
        </div>

        <div className="absolute right-4 sm:right-8 lg:right-16 bottom-32 hidden md:block">
          <FloatingElement delay={1}>
            <div className="bg-pink-pastel brutal-card p-4 rotate-[5deg]">
              <p className="text-3xl font-bold text-dark">99%</p>
              <p className="text-sm text-dark/60">Accuracy Rate</p>
            </div>
          </FloatingElement>
        </div>
      </div>

      {/* Marquee text at bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-dark py-3 overflow-hidden">
        <div className="marquee-container">
          <div className="marquee-content text-off-white font-semibold text-sm uppercase tracking-wider">
            <span className="mx-8">AI AGENTS</span>
            <span className="mx-8">•</span>
            <span className="mx-8">AUTOMATION</span>
            <span className="mx-8">•</span>
            <span className="mx-8">MACHINE LEARNING</span>
            <span className="mx-8">•</span>
            <span className="mx-8">FUTURE TECH</span>
            <span className="mx-8">•</span>
            <span className="mx-8">AI AGENTS</span>
            <span className="mx-8">•</span>
            <span className="mx-8">AUTOMATION</span>
            <span className="mx-8">•</span>
            <span className="mx-8">MACHINE LEARNING</span>
            <span className="mx-8">•</span>
            <span className="mx-8">FUTURE TECH</span>
            <span className="mx-8">•</span>
          </div>
        </div>
      </div>
    </section>
  );
}
