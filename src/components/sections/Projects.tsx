"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/SocialIcons";
import { projects } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="perspective-1000 group"
    >
      <div className="bg-[#0a0a0a] border border-[#1a1a1a] relative overflow-hidden p-0 rounded-3xl transition-all duration-500 group-hover:bg-[#111111] group-hover:border-[#333333]">
        <div
          className={`h-2 bg-[#8b5cf6] opacity-50 transition-opacity group-hover:opacity-100`}
        />
        <div className="p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              {project.featured && (
                <Badge variant="gradient" className="mb-3">
                  Featured
                </Badge>
              )}
              <h3 className="font-display text-xl font-bold text-white">
                {project.title}
              </h3>
            </div>
            <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/10 hover:text-white"
                aria-label="View on GitHub"
              >
                <GitHubIcon size={16} />
              </button>
              <button
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/10 hover:text-white"
                aria-label="View project"
              >
                <ExternalLink size={16} />
              </button>
            </div>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="font-mono text-[10px]">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 bg-card-glow" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Projects"
          title="Featured Work"
          description="A showcase of intelligent systems, research projects, and production applications."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
