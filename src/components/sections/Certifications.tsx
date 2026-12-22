"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Certifications"
          title="Credentials & Learning"
          description="Continuous learning across AI, cloud, security, and software engineering."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl group flex items-start gap-4 p-5 hover:border-[#333333] transition-all"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111] border border-[#1a1a1a] transition-all group-hover:border-[#f43f5e]/50">
                <Award size={18} className="text-[#8b5cf6]" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-medium text-white">{cert.name}</h3>
                <p className="mt-0.5 text-sm text-gray-400">
                  {cert.issuer}
                </p>
                <p className="mt-1 text-xs text-[#8b5cf6]">{cert.year}</p>
              </div>
              <ExternalLink
                size={14}
                className="mt-1 shrink-0 text-gray-500 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
