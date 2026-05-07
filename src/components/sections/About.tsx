"use client";

import { motion } from "framer-motion";
import { Brain, Network, Workflow, Target } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionNumber from "@/components/ui/SectionNumber";

const features = [
  {
    icon: Brain,
    title: "Intelligent Learning",
    description: "Self-improving AI systems that adapt and evolve with your business needs.",
    color: "purple" as const,
  },
  {
    icon: Network,
    title: "Multi-Agent Systems",
    description: "Coordinated networks of specialized AI agents working in harmony.",
    color: "mint" as const,
  },
  {
    icon: Workflow,
    title: "Process Automation",
    description: "End-to-end workflow automation that scales with your operations.",
    color: "yellow" as const,
  },
  {
    icon: Target,
    title: "Precision Targeting",
    description: "Data-driven decision making with laser-focused accuracy.",
    color: "pink" as const,
  },
];

export default function About() {
  return (
    <section className="w-full py-20 md:py-32 bg-off-white px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-16">
          <SectionNumber number="#01" color="purple" />
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-wider text-dark/60 mb-2"
            >
              About The Agent
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-dark leading-tight"
            >
              Next-Gen
              <br />
              <span className="text-soft-purple">Intelligence</span>
            </motion.h2>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left: Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg md:text-xl text-dark/80 leading-relaxed">
              We build autonomous AI agents that don&apos;t just follow commands—they think, learn, and evolve. 
              Our systems integrate seamlessly into your workflow, becoming smarter with every interaction.
            </p>
            <p className="text-lg md:text-xl text-dark/80 leading-relaxed">
              From natural language processing to predictive analytics, our agents handle complex tasks 
              with human-like intuition and machine-level precision.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="sticker bg-mint-green">NLP</div>
              <div className="sticker bg-pink-pastel">Computer Vision</div>
              <div className="sticker bg-lemon-yellow">Predictive AI</div>
              <div className="sticker bg-soft-purple">Automation</div>
            </div>
          </motion.div>

          {/* Right: Visual element */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Card color="purple" className="p-8 h-full min-h-[300px] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="sticker bg-off-white">v2.0</div>
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded-full bg-mint-green border-2 border-dark"></div>
                  <div className="w-3 h-3 rounded-full bg-lemon-yellow border-2 border-dark"></div>
                  <div className="w-3 h-3 rounded-full bg-pink-pastel border-2 border-dark"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="font-mono text-sm bg-dark/10 rounded-lg p-4 border-2 border-dark">
                  <p className="text-dark/60">$ system.status</p>
                  <p className="text-green-600 font-semibold">● ONLINE</p>
                  <p className="text-dark/80 mt-2">Processing: 2,847 tasks</p>
                  <p className="text-dark/80">Uptime: 99.99%</p>
                  <p className="text-dark/80">Learning rate: 0.001</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card color={feature.color} className="p-6 h-full">
                <feature.icon size={40} className="text-dark mb-4" />
                <h3 className="text-xl font-bold text-dark mb-2">{feature.title}</h3>
                <p className="text-dark/70 text-sm">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
