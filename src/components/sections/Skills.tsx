"use client";

import { motion } from "framer-motion";
import { radarSkills, skillTags, skills } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SkillRadar } from "@/components/shared/SkillRadar";
import { Badge } from "@/components/ui/badge";

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 bg-card-glow" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Skills"
          title="Technical Expertise"
          description="A diverse toolkit spanning AI/ML, full-stack development, and cybersecurity."
        />

        <div className="grid items-center gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-8"
            >
              <h3 className="mb-6 text-center font-display text-xl font-bold text-white">
                Skill Radar
              </h3>
              <SkillRadar data={radarSkills} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-6"
            >
              {skillTags.map((tag, i) => (
                <motion.div
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Badge variant="outline" className="font-mono">{tag}</Badge>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="space-y-6 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-8 h-full">
            <h3 className="font-display text-xl font-bold text-white mb-6">Proficiency Level</h3>
            <div className="space-y-5">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs text-[#8b5cf6]">
                      {skill.category}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#111]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                      className="h-full rounded-full bg-[#8b5cf6]"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
