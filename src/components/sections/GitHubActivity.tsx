"use client";

import { motion } from "framer-motion";
import { GitBranch, GitCommit, Star } from "lucide-react";
import { githubRepos, personalInfo } from "@/data/portfolio";
import { SectionHeader } from "@/components/shared/SectionHeader";

const languageColors: Record<string, string> = {
  Python: "bg-yellow-400",
  TypeScript: "bg-blue-400",
  JavaScript: "bg-yellow-300",
};

const activityData = [
  { month: "Jan", commits: 12 },
  { month: "Feb", commits: 18 },
  { month: "Mar", commits: 25 },
  { month: "Apr", commits: 15 },
  { month: "May", commits: 32 },
  { month: "Jun", commits: 28 },
  { month: "Jul", commits: 22 },
  { month: "Aug", commits: 35 },
  { month: "Sep", commits: 20 },
  { month: "Oct", commits: 30 },
  { month: "Nov", commits: 24 },
  { month: "Dec", commits: 16 },
];

const maxCommits = Math.max(...activityData.map((d) => d.commits));

export function GitHubActivity() {
  return (
    <section id="github" className="section-padding relative">
      <div className="absolute inset-0 bg-card-glow" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Open Source"
          title="GitHub Activity"
          description="Building in public — contributing to open source and personal projects."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">
                Contribution Activity
              </h3>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-[#8b5cf6] transition-colors hover:text-white"
              >
                <GitCommit size={14} />
                View Profile
              </a>
            </div>

            <div className="flex h-48 items-end gap-2">
              {activityData.map((data, i) => (
                <motion.div
                  key={data.month}
                  initial={{ height: 0 }}
                  whileInView={{
                    height: `${(data.commits / maxCommits) * 100}%`,
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="group relative flex-1"
                >
                  <div className="h-full w-full rounded-t-md bg-[#111] transition-all hover:bg-[#f43f5e]" />
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-500">
                    {data.month}
                  </span>
                  <div className="absolute -top-8 left-1/2 hidden -translate-x-1/2 rounded bg-[#111] border border-[#1a1a1a] px-2 py-1 text-xs text-white group-hover:block">
                    {data.commits} commits
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-4">
            {githubRepos.map((repo, i) => (
              <motion.a
                key={repo.name}
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ x: 4 }}
                className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl group flex items-center gap-4 p-5 transition-all hover:border-[#f43f5e]/30"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111] border border-[#1a1a1a]">
                  <GitBranch size={18} className="text-gray-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-white group-hover:text-[#f43f5e]">
                      {repo.name}
                    </h4>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Star size={12} />
                      {repo.stars}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-gray-400">
                    {repo.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      languageColors[repo.language] || "bg-gray-400"
                    }`}
                  />
                  <span className="text-xs text-muted-foreground">
                    {repo.language}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
