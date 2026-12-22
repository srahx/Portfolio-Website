"use client";

import { motion } from "framer-motion";
import { Award, FlaskConical, Star, Trophy } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";

const iconMap = {
  award: Award,
  trophy: Trophy,
  star: Star,
  flask: FlaskConical,
};

export function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="absolute inset-0 bg-card-glow" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Achievements"
          title="Recognition & Honors"
          description="Milestones that reflect dedication, excellence, and impact."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{
                  y: -8,
                  rotateY: 5,
                  transition: { duration: 0.3 },
                }}
                className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl group relative overflow-hidden p-6 text-center preserve-3d hover:border-[#333333] transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111] border border-[#1a1a1a]"
                >
                  <Icon size={24} className="text-[#8b5cf6]" />
                </motion.div>
                <h3 className="font-display text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
