"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function CTA() {
  return (
    <section className="w-full py-20 md:py-32 bg-off-white px-4 sm:px-6 lg:px-8 xl:px-12 border-t-4 border-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card color="purple" className="p-8 md:p-16 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-mint-green rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-pastel rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 text-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 sticker bg-mint-green mb-8"
              >
                <Sparkles size={14} />
                <span>Ready to build?</span>
              </motion.div>

              {/* Headline */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-dark leading-tight mb-6">
                Let&apos;s Create
                <br />
                <span className="text-soft-purple">Something</span>
                <br />
                Amazing
              </h2>

              {/* Description */}
              <p className="text-lg md:text-xl text-dark/70 max-w-2xl mx-auto mb-10">
                Ready to transform your business with autonomous AI? Let&apos;s discuss how we can build intelligent agents tailored to your needs.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg" className="flex items-center justify-center gap-2">
                  Start Your Project
                  <ArrowRight size={20} />
                </Button>
                <Button variant="outline" size="lg">
                  Schedule a Demo
                </Button>
              </div>

              {/* Trust indicators */}
              <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-dark/60">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-mint-green rounded-full" />
                  Free consultation
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-lemon-yellow rounded-full" />
                  No commitment required
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-pastel rounded-full" />
                  48h response time
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
