"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, User, Briefcase, Code2, AlignLeft, FileText, Sun } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { personalInfo } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "projects", "skills", "experience", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection("");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NavItem = ({ href, icon, id, external = false }: { href: string; icon: React.ReactNode; id?: string; external?: boolean }) => {
    const isActive = activeSection === id;
    
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={cn(
          "relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300",
          isActive
            ? "bg-white/10 text-blue-400"
            : "text-muted-foreground hover:bg-white/5 hover:text-white"
        )}
      >
        {icon}
        {isActive && (
          <motion.div
            layoutId="active-nav-indicator"
            className="absolute -bottom-1 h-1 w-1 rounded-full bg-blue-400"
          />
        )}
      </a>
    );
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed left-1/2 top-6 z-50 -translate-x-1/2"
    >
      <nav className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0a0a0a]/90 px-4 py-2 shadow-2xl backdrop-blur-xl sm:gap-4 sm:px-6">
        
        {/* Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          <NavItem href="#" id="" icon={<Home size={20} strokeWidth={2.5} />} />
          <NavItem href="#about" id="about" icon={<User size={20} strokeWidth={2.5} />} />
          <NavItem href="#projects" id="projects" icon={<Briefcase size={20} strokeWidth={2.5} />} />
          <NavItem href="#skills" id="skills" icon={<Code2 size={20} strokeWidth={2.5} />} />
          <NavItem href="#experience" id="experience" icon={<AlignLeft size={20} strokeWidth={2.5} />} />
        </div>

        <div className="h-6 w-[1px] bg-white/10" />

        {/* Action / Social Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          <NavItem href="#contact" id="contact" icon={<FileText size={20} strokeWidth={2.5} />} />
          <NavItem href={personalInfo.github} icon={<GitHubIcon size={20} />} external />
          <NavItem href={personalInfo.linkedin} icon={<LinkedInIcon size={20} />} external />
        </div>

        <div className="h-6 w-[1px] bg-white/10" />

        {/* Theme Toggle */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-white/5 hover:text-white"
          aria-label="Toggle theme"
        >
          <Sun size={20} strokeWidth={2.5} />
        </button>
      </nav>
    </motion.header>
  );
}
