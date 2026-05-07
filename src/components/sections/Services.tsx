"use client";

import { motion } from "framer-motion";
import { Bot, MessageSquare, BarChart3, Shield, Code2, Sparkles } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionNumber from "@/components/ui/SectionNumber";

const services = [
  {
    icon: Bot,
    title: "AI Chatbots",
    description: "Intelligent conversational agents that provide 24/7 customer support with natural language understanding.",
    color: "purple" as const,
    tags: ["NLP", "LLM", "RAG"],
  },
  {
    icon: MessageSquare,
    title: "Content Generation",
    description: "Automated content creation powered by advanced language models for blogs, social media, and marketing.",
    color: "mint" as const,
    tags: ["GPT", "Copywriting", "SEO"],
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "AI-driven insights and predictive analytics that transform raw data into actionable business intelligence.",
    color: "yellow" as const,
    tags: ["ML", "Forecasting", "BI"],
  },
  {
    icon: Shield,
    title: "Security Agents",
    description: "Autonomous cybersecurity systems that detect threats and respond to incidents in real-time.",
    color: "pink" as const,
    tags: ["Threat Detection", "SIEM", "SOAR"],
  },
  {
    icon: Code2,
    title: "DevOps Automation",
    description: "Smart CI/CD pipelines and infrastructure management with self-healing capabilities.",
    color: "purple" as const,
    tags: ["CI/CD", "IaC", "Monitoring"],
  },
  {
    icon: Sparkles,
    title: "Creative AI",
    description: "Generative AI solutions for design, media, and creative workflows that enhance human creativity.",
    color: "mint" as const,
    tags: ["GenAI", "Design", "Media"],
  },
];

export default function Services() {
  return (
    <section className="w-full py-20 md:py-32 bg-off-white px-4 sm:px-6 lg:px-8 xl:px-12 border-t-4 border-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-16">
          <SectionNumber number="#02" color="mint" />
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-wider text-dark/60 mb-2"
            >
              Capabilities
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-dark leading-tight"
            >
              Services &
              <br />
              <span className="text-mint-green" style={{ textShadow: '3px 3px 0 #111' }}>Solutions</span>
            </motion.h2>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card color={service.color} className="p-6 h-full group">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-dark/10 rounded-xl border-2 border-dark">
                    <service.icon size={28} className="text-dark" />
                  </div>
                  <motion.div
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ rotate: 15 }}
                  >
                    <Sparkles size={20} className="text-dark" />
                  </motion.div>
                </div>
                <h3 className="text-xl font-bold text-dark mb-2">{service.title}</h3>
                <p className="text-dark/70 text-sm mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="sticker bg-off-white text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
