"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Terminal, Cpu, Layout, Cloud } from "lucide-react";
import { motion } from "framer-motion";

export function TechStack() {
  const { skills } = portfolioData;

  const categoryIcons: Record<string, React.ReactNode> = {
    "AI, Machine Learning & Vision": <Cpu className="w-4 h-4 text-purple-400" />,
    "Web & Full-Stack Development": <Layout className="w-4 h-4 text-cyan-400" />,
    "Cloud, Data & Emerging Tech": <Cloud className="w-4 h-4 text-emerald-400" />,
    "Languages & Core Foundations": <Terminal className="w-4 h-4 text-accent-primary" />,
  };

  return (
    <section id="stack" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Technologies & Stack
          </h2>
          <p className="mt-2 text-sm sm:text-base text-foreground/60 max-w-xl">
            Core technologies, AI frameworks, and cloud services I use to build scalable systems.
          </p>
        </div>

        {/* 4 Clean Categorized Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-2xl border border-border bg-card/60 hover:bg-card p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-sm"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-background/80 border border-border">
                    {categoryIcons[category.category] || <Terminal className="w-4 h-4 text-accent-primary" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {category.category}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-foreground/60 mb-5 leading-relaxed">
                  {category.description}
                </p>

                {/* Clean, attractive skill pills without pipes or years */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center px-3 py-1.5 rounded-lg border text-xs font-medium transition-all duration-150 cursor-default ${
                        skill.highlight
                          ? "bg-accent-primary/10 border-accent-primary/30 text-foreground font-semibold hover:border-accent-primary/50"
                          : "bg-background/60 border-border text-foreground/80 hover:border-foreground/30 hover:bg-background"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
