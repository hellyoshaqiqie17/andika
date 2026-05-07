"use client";

import { motion } from "framer-motion";
import { Lightbulb, Code, Rocket, Gauge } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionNumber from "@/components/ui/SectionNumber";

const steps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Discovery",
    description: "We analyze your business needs and identify opportunities for AI automation and enhancement.",
    color: "purple" as const,
  },
  {
    number: "02",
    icon: Code,
    title: "Development",
    description: "Our engineers build custom AI agents using cutting-edge ML models and frameworks.",
    color: "mint" as const,
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deployment",
    description: "Seamless integration into your existing infrastructure with full monitoring capabilities.",
    color: "yellow" as const,
  },
  {
    number: "04",
    icon: Gauge,
    title: "Optimization",
    description: "Continuous learning and improvement as the agent adapts to real-world usage patterns.",
    color: "pink" as const,
  },
];

export default function Workflow() {
  return (
    <section className="w-full py-20 md:py-32 bg-dark text-off-white px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-16">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="section-number bg-soft-purple text-dark border-off-white"
          >
            #04
          </motion.div>
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-wider text-off-white/60 mb-2"
            >
              Our Process
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-off-white leading-tight"
            >
              How We
              <br />
              <span className="text-mint-green">Build AI</span>
            </motion.h2>
          </div>
        </div>

        {/* Process steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-off-white/20 -z-10" />
              )}

              <Card color={step.color} className="p-6 h-full relative">
                {/* Step number */}
                <div className="absolute -top-3 -left-3 w-12 h-12 bg-dark border-3 border-off-white rounded-full flex items-center justify-center font-bold text-lg shadow-brutal">
                  {step.number}
                </div>

                <div className="pt-6">
                  <div className="p-3 bg-dark/10 rounded-xl border-2 border-dark w-fit mb-4">
                    <step.icon size={28} className="text-dark" />
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-2">{step.title}</h3>
                  <p className="text-dark/70 text-sm">{step.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Timeline visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 p-8 bg-off-white brutal-card"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-dark/60 text-sm uppercase tracking-wider mb-1">Average Timeline</p>
              <p className="text-4xl font-bold text-dark">2-4 Weeks</p>
            </div>
            <div className="flex-1 w-full md:w-auto">
              <div className="h-2 bg-dark/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-soft-purple via-mint-green to-pink-pastel"
                />
              </div>
              <div className="flex justify-between mt-2 text-sm text-dark/60">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-dark/60 text-sm uppercase tracking-wider mb-1">Success Rate</p>
              <p className="text-4xl font-bold text-dark">98%</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
