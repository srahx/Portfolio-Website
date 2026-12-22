"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          label="Experience"
          title="Professional Journey"
          description="Building expertise through internships, leadership, and hands-on engineering."
        />

        <div className="relative">
          <div className="absolute left-6 top-0 h-full w-px bg-[#1a1a1a] sm:left-1/2 sm:-translate-x-px" />

          {experience.map((item, i) => (
            <motion.div
              key={item.company + item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative mb-12 flex items-start gap-6 sm:gap-0 ${
                i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
              }`}
            >
              <div className="hidden w-1/2 sm:block" />

              <div className="absolute left-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#1a1a1a] bg-[#111] sm:left-1/2">
                <Briefcase size={18} className="text-[#8b5cf6]" />
              </div>

              <div
                className={`ml-14 w-full sm:ml-0 sm:w-1/2 ${
                  i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl group p-6 hover:border-[#333333] transition-all"
                >
                  <span className="text-xs font-medium uppercase tracking-wider text-[#8b5cf6]">
                    {item.period}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-gray-300">
                    @ {item.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">
                    {item.description}
                  </p>
                  <div
                    className={`mt-4 flex flex-wrap gap-2 ${
                      i % 2 === 0 ? "sm:justify-end" : ""
                    }`}
                  >
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-[#1a1a1a] text-gray-400">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
