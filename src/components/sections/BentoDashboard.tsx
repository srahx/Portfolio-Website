"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { ArrowUpRight, MapPin, Sparkles, Mail, Briefcase } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { personalInfo, skillTags } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";

export function BentoDashboard() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-[#8b5cf6]/5 blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-[#8b5cf6]/5 blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-4 w-full relative z-10">
        
        {/* Tile 1: Main Intro (Spans 2 cols, 2 rows) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 md:row-span-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-8 lg:p-10 flex flex-col justify-between group hover:border-[#333333] transition-all duration-500 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-32 bg-[#8b5cf6]/5 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="flex justify-between items-start mb-8 relative z-10">
            <div className="h-20 w-20 overflow-hidden rounded-2xl ring-1 ring-[#1a1a1a]">
              <Image
                src="/images/profile.jpg"
                alt="Profile Picture"
                width={80}
                height={80}
                className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                priority
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/20 bg-[#8b5cf6]/10 px-3 py-1 text-xs text-[#8b5cf6] font-mono">
              <span className="h-2 w-2 rounded-full bg-[#8b5cf6] animate-pulse" />
              Available for Work
            </div>
          </div>

          <div className="relative z-10">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
              I'm <span className="text-[#8b5cf6]">{personalInfo.name.split(" ")[0]}</span>
            </h1>
            <div className="h-[60px] sm:h-[80px] text-xl sm:text-2xl font-medium text-white">
              <Typewriter
                options={{
                  strings: ['Software Engineer', 'AI/ML Developer', 'Full-Stack Creator'],
                  autoStart: true,
                  loop: true,
                  wrapperClassName: "text-white",
                  cursorClassName: "text-[#8b5cf6]",
                }}
              />
            </div>
            <p className="mt-4 text-sm text-gray-400 max-w-md font-mono leading-relaxed">
              {personalInfo.headline}
            </p>
          </div>
        </motion.div>

        {/* Tile 2: About Snippet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-8 group hover:border-[#333333] transition-all duration-500 flex gap-6 items-center"
        >
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-[#8b5cf6]" size={20} />
              <h2 className="text-white font-display text-xl font-bold">About</h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {personalInfo.about.split('.').slice(0, 2).join('.')}...
            </p>
          </div>
          <div className="hidden sm:block h-32 w-32 shrink-0 overflow-hidden rounded-3xl border border-[#1a1a1a] grayscale group-hover:grayscale-0 transition-all duration-500">
            <Image
              src="/images/casual.jpg"
              alt="Casual Photo"
              width={128}
              height={128}
              className="h-full w-full object-cover object-[center_10%] scale-110"
            />
          </div>
        </motion.div>

        {/* Tile 3: Top Skills Marquee/Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:col-span-1 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-6 flex flex-col justify-center items-center group hover:border-[#333333] transition-all duration-500"
        >
          <div className="flex flex-wrap gap-2 justify-center">
            {skillTags.slice(0, 5).map((tag) => (
              <Badge key={tag} variant="outline" className="font-mono text-[10px] border-[#1a1a1a] text-gray-400 group-hover:border-[#f43f5e]/30 group-hover:text-[#f43f5e] transition-colors">
                {tag}
              </Badge>
            ))}
            <Badge variant="outline" className="font-mono text-[10px] border-[#1a1a1a] text-gray-500">
              +{skillTags.length - 5} more
            </Badge>
          </div>
        </motion.div>

        {/* Tile 4: Location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="md:col-span-1 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-6 flex flex-col justify-center items-center gap-3 group hover:border-[#333333] transition-all duration-500"
        >
          <div className="h-12 w-12 rounded-full bg-[#111] border border-[#1a1a1a] flex items-center justify-center text-[#8b5cf6] group-hover:scale-110 transition-transform">
            <MapPin size={24} />
          </div>
          <p className="font-mono text-xs text-gray-400 text-center">
            {personalInfo.location}
          </p>
        </motion.div>

        {/* Tile 5: Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="md:col-span-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-6 flex items-center justify-around group hover:border-[#333333] transition-all duration-500"
        >
          {[
            { icon: GitHubIcon, href: personalInfo.github, label: "GitHub" },
            { icon: LinkedInIcon, href: personalInfo.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex flex-col items-center gap-2 group/icon"
            >
              <div className="h-14 w-14 rounded-2xl border border-[#1a1a1a] bg-[#111] flex items-center justify-center transition-all duration-300 group-hover/icon:bg-[#f43f5e] group-hover/icon:border-[#f43f5e] group-hover/icon:-translate-y-1">
                <Icon size={24} className="text-gray-400 transition-colors group-hover/icon:text-black" />
              </div>
              <span className="font-mono text-[10px] text-gray-500 group-hover/icon:text-gray-300 transition-colors">
                {label}
              </span>
            </a>
          ))}
        </motion.div>

        {/* Tile 6: Quick Action (Projects Link) */}
        <motion.a
          href="#projects"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="md:col-span-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] p-8 flex items-center justify-between group hover:border-[#f43f5e] transition-all duration-500"
        >
          <div>
            <h3 className="text-white font-display text-2xl font-bold mb-1">View Projects</h3>
            <p className="text-gray-400 text-sm font-mono">See what I've been building.</p>
          </div>
          <div className="h-12 w-12 rounded-full bg-[#111] border border-[#1a1a1a] flex items-center justify-center text-gray-400 group-hover:bg-[#f43f5e] group-hover:border-[#f43f5e] group-hover:text-black transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110">
            <ArrowUpRight size={24} />
          </div>
        </motion.a>

      </div>
    </section>
  );
}
