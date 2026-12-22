"use client";

import { motion } from "framer-motion";
import { BookOpen, FlaskConical, Microscope } from "lucide-react";
import { research } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

const icons = [Microscope, FlaskConical, BookOpen];

export function Research() {
  return (
    <section id="research" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Research"
          title="Research Work"
          description="Contributing to cutting-edge research in AI, medical imaging, and nuclear physics."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {research.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl group relative overflow-hidden p-6 hover:border-[#333333] transition-all"
              >
                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#111] border border-[#1a1a1a]">
                    <Icon size={22} className="text-[#8b5cf6]" />
                  </div>
                  <Badge variant="outline" className="mb-3 border-[#1a1a1a] text-gray-400">
                    {item.status}
                  </Badge>
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#8b5cf6]">
                    {item.domain}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-gray-400">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
