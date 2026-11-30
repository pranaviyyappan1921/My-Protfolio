"use client";

import React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ArrowRight, Mail, Github, Linkedin, FileText, Code2 } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const { personal } = portfolioData;

  const socialIcons: Record<string, React.ReactNode> = {
    github: <Github className="w-4 h-4" />,
    linkedin: <Linkedin className="w-4 h-4" />,
    leetcode: <Code2 className="w-4 h-4" />,
    email: <Mail className="w-4 h-4" />,
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-accent-primary/20 via-cyan-500/10 to-transparent blur-3xl pointer-events-none -z-10 rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.12] mb-6">
            Building intelligent{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-accent-primary to-cyan-400 bg-clip-text text-transparent">
              AI systems
            </span>{" "}
            & web applications.
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-base sm:text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {personal.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-primary to-indigo-600 hover:from-accent-primary/95 hover:to-indigo-500 text-white font-medium text-sm shadow-glow hover:shadow-indigo-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4" />
          </a>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border bg-card/70 hover:bg-card hover:border-accent-primary/40 text-foreground font-medium text-sm transition-all duration-200 shadow-sm"
          >
            <FileText className="w-4 h-4 text-accent-primary" />
            ATS Resume Builder
          </Link>
        </motion.div>

        {/* Social Icons Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center gap-3"
        >
          {personal.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-xl border border-border bg-card/60 text-foreground/70 hover:text-accent-primary hover:border-accent-primary/30 hover:bg-card hover:scale-105 transition-all duration-150"
              aria-label={social.label}
              title={social.label}
            >
              {socialIcons[social.platform] || <Mail className="w-4 h-4" />}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
