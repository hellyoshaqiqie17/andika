"use client";

import { motion } from "framer-motion";
import SectionNumber from "@/components/ui/SectionNumber";

const technologies = [
  { name: "Python", category: "Language", color: "purple" },
  { name: "TypeScript", category: "Language", color: "mint" },
  { name: "Rust", category: "Language", color: "yellow" },
  { name: "PyTorch", category: "ML Framework", color: "pink" },
  { name: "TensorFlow", category: "ML Framework", color: "purple" },
  { name: "OpenAI", category: "API", color: "mint" },
  { name: "LangChain", category: "Framework", color: "yellow" },
  { name: "Hugging Face", category: "Platform", color: "pink" },
  { name: "FastAPI", category: "Backend", color: "purple" },
  { name: "Next.js", category: "Frontend", color: "mint" },
  { name: "Docker", category: "DevOps", color: "yellow" },
  { name: "Kubernetes", category: "DevOps", color: "pink" },
  { name: "AWS", category: "Cloud", color: "purple" },
  { name: "PostgreSQL", category: "Database", color: "mint" },
  { name: "Redis", category: "Cache", color: "yellow" },
  { name: "GraphQL", category: "API", color: "pink" },
];

const colorMap: Record<string, string> = {
  purple: "bg-soft-purple",
  mint: "bg-mint-green",
  yellow: "bg-lemon-yellow",
  pink: "bg-pink-pastel",
};

export default function TechStack() {
  return (
    <section className="w-full py-20 md:py-32 bg-off-white px-4 sm:px-6 lg:px-8 xl:px-12 border-t-4 border-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-16">
          <SectionNumber number="#05" color="pink" />
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-wider text-dark/60 mb-2"
            >
              Technologies
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-dark leading-tight"
            >
              Tech
              <br />
              <span className="text-lemon-yellow" style={{ textShadow: '3px 3px 0 #111' }}>Stack</span>
            </motion.h2>
          </div>
        </div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4 justify-center"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ scale: 1.05, rotate: -2 }}
              className={`
                sticker ${colorMap[tech.color]}
                text-base px-6 py-3 cursor-pointer
                transition-all duration-200
                hover:shadow-brutal-sm
              `}
            >
              <span className="font-bold">{tech.name}</span>
              <span className="text-dark/60 text-xs ml-2 uppercase tracking-wider">{tech.category}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Integration graphic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 p-8 bg-dark brutal-card"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4">
              <p className="text-4xl font-bold text-soft-purple mb-1">20+</p>
              <p className="text-off-white/60 text-sm">AI Models</p>
            </div>
            <div className="p-4">
              <p className="text-4xl font-bold text-mint-green mb-1">50+</p>
              <p className="text-off-white/60 text-sm">APIs Integrated</p>
            </div>
            <div className="p-4">
              <p className="text-4xl font-bold text-lemon-yellow mb-1">99.9%</p>
              <p className="text-off-white/60 text-sm">Uptime</p>
            </div>
            <div className="p-4">
              <p className="text-4xl font-bold text-pink-pastel mb-1">&lt;100ms</p>
              <p className="text-off-white/60 text-sm">Latency</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
