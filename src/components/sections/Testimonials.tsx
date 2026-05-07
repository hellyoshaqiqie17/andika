"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionNumber from "@/components/ui/SectionNumber";

const testimonials = [
  {
    quote: "Their AI agents transformed our customer support. Response times dropped by 80% and customer satisfaction hit an all-time high.",
    author: "Sarah Chen",
    role: "CTO at TechFlow",
    color: "purple" as const,
    rating: 5,
  },
  {
    quote: "The multi-agent system they built handles our entire supply chain optimization. It's like having 100 analysts working 24/7.",
    author: "Marcus Johnson",
    role: "VP Operations at LogiScale",
    color: "mint" as const,
    rating: 5,
  },
  {
    quote: "Incredible ROI within the first month. The predictive analytics engine helped us identify market opportunities we never knew existed.",
    author: "Elena Rodriguez",
    role: "CEO at DataVentures",
    color: "yellow" as const,
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="w-full py-20 md:py-32 bg-off-white px-4 sm:px-6 lg:px-8 xl:px-12 border-t-4 border-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-16">
          <SectionNumber number="#06" color="purple" />
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-wider text-dark/60 mb-2"
            >
              Client Stories
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-dark leading-tight"
            >
              What They
              <br />
              <span className="text-soft-purple">Say</span>
            </motion.h2>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Card color={testimonial.color} className="p-6 h-full flex flex-col">
                {/* Quote icon */}
                <div className="mb-4">
                  <Quote size={32} className="text-dark/30" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-dark text-dark" />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-dark/80 text-lg leading-relaxed flex-1 mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="border-t-2 border-dark/10 pt-4">
                  <p className="font-bold text-dark">{testimonial.author}</p>
                  <p className="text-dark/60 text-sm">{testimonial.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-dark/60 text-sm uppercase tracking-wider mb-6">Trusted by innovative teams</p>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-50">
            {["TechFlow", "LogiScale", "DataVentures", "CloudNine", "ByteWise"].map((company) => (
              <span key={company} className="text-2xl font-bold text-dark/40">
                {company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
