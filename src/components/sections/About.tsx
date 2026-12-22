"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Code2, Brain, Shield, Rocket } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";

const highlights = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Deep learning, computer vision, and intelligent system design.",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "End-to-end web applications with modern frameworks and APIs.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Security assessments, vulnerability analysis, and secure coding.",
  },
  {
    icon: Rocket,
    title: "Entrepreneurship",
    description: "Founder of AgriNex — building impactful digital products.",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="About Me"
          title="Crafting the Future with Code"
          description="Passionate about building technology that makes a real difference."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 relative glass border border-white/5 bg-[#0a0a0a]/80 rounded-[2rem] p-8 lg:p-10 overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-32 bg-blue-500/10 blur-[100px] rounded-full mix-blend-screen transition-opacity group-hover:opacity-100 opacity-50" />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="mb-6 h-20 w-20 overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-2xl">
                  <Image
                    src="/images/casual.jpg"
                    alt="About Picture"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                </div>
                <h3 className="font-display text-3xl font-bold text-white mb-2">
                  {personalInfo.name}
                </h3>
                <p className="font-mono text-xs uppercase tracking-widest text-blue-400 mb-6">
                  CSE Undergraduate · {personalInfo.location}
                </p>
              </div>
              <p className="leading-relaxed text-gray-400 text-sm md:text-base max-w-xl">
                {personalInfo.about}
              </p>
            </div>
          </motion.div>

          <div className="grid grid-rows-4 gap-4 lg:gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="glass border border-white/5 bg-[#0a0a0a]/80 rounded-3xl p-5 flex items-center gap-4 group hover:bg-[#111111] transition-colors"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/5 transition-all group-hover:bg-blue-500/20 group-hover:text-blue-400">
                  <item.icon size={20} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                  <p className="mt-1 text-xs text-gray-500 line-clamp-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
