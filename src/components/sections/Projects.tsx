"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Layers, Globe, Database, Bot } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionNumber from "@/components/ui/SectionNumber";

const projects = [
  {
    title: "NexusAI Platform",
    description: "Enterprise-grade multi-agent orchestration system handling 10M+ daily interactions.",
    color: "purple" as const,
    icon: Layers,
    tags: ["Python", "TensorFlow", "Kubernetes"],
    stats: "10M+ interactions/day",
  },
  {
    title: "ChatFlow Pro",
    description: "Intelligent customer service automation with 95% first-contact resolution rate.",
    color: "mint" as const,
    icon: Bot,
    tags: ["NLP", "OpenAI", "React"],
    stats: "95% resolution rate",
  },
  {
    title: "DataSynth Engine",
    description: "Real-time data synthesis and predictive analytics for financial markets.",
    color: "yellow" as const,
    icon: Database,
    tags: ["PyTorch", "AWS", "Pandas"],
    stats: "$2B+ processed",
  },
  {
    title: "WebMind Crawler",
    description: "Autonomous web intelligence gathering with semantic understanding capabilities.",
    color: "pink" as const,
    icon: Globe,
    tags: ["Scrapy", "BERT", "GraphQL"],
    stats: "50M+ pages indexed",
  },
];

export default function Projects() {
  return (
    <section className="w-full py-20 md:py-32 bg-off-white px-4 sm:px-6 lg:px-8 xl:px-12 border-t-4 border-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-16">
          <SectionNumber number="#03" color="yellow" />
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-wider text-dark/60 mb-2"
            >
              Featured Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-dark leading-tight"
            >
              Projects &
              <br />
              <span className="text-pink-pastel" style={{ textShadow: '3px 3px 0 #111' }}>Case Studies</span>
            </motion.h2>
          </div>
        </div>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card color={project.color} className="p-6 h-full group relative overflow-hidden">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-dark/10 rounded-xl border-2 border-dark">
                    <project.icon size={28} className="text-dark" />
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-off-white border-2 border-dark rounded-lg hover:bg-dark hover:text-off-white transition-colors"
                    >
                      <Github size={18} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-off-white border-2 border-dark rounded-lg hover:bg-dark hover:text-off-white transition-colors"
                    >
                      <ExternalLink size={18} />
                    </motion.button>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-dark mb-2">{project.title}</h3>
                <p className="text-dark/70 mb-4">{project.description}</p>

                {/* Stats badge */}
                <div className="sticker bg-off-white inline-block mb-4 font-semibold">
                  {project.stats}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="sticker bg-dark/10 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover decoration */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-dark/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <button className="brutal-btn bg-off-white px-8 py-4 text-lg font-semibold">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  );
}
