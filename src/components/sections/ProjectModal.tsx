"use client";

import React, { useEffect } from "react";
import { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, Cpu, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  // Close on Escape key and lock body scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
          aria-hidden="true"
        />

        {/* Modal Dialog Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full border border-border bg-card/80 text-foreground/70 hover:text-foreground hover:bg-card-hover transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary"
            aria-label="Close case study modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Metadata */}
          <div className="mb-6 pr-8">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="cyan">{project.category}</Badge>
              <span className="text-xs font-mono text-foreground/50">Case Study</span>
            </div>
            <h2
              id="case-study-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-foreground/70 text-sm leading-relaxed">
              {project.detailedDescription}
            </p>
          </div>

          <div className="space-y-6">
            {/* The Problem Statement */}
            <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-rose-500 uppercase tracking-wider mb-2">
                <AlertCircle className="w-4 h-4" />
                <span>The Problem</span>
              </div>
              <p className="text-sm text-foreground/85 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            {/* Architecture & Engineering Approach */}
            <div className="p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider mb-2">
                <Cpu className="w-4 h-4" />
                <span>Architecture & Systems Approach</span>
              </div>
              <p className="text-sm text-foreground/85 leading-relaxed">
                {project.architectureApproach}
              </p>
            </div>

            {/* Key Impact & Performance Metrics */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-accent-secondary uppercase tracking-wider mb-3">
                <CheckCircle2 className="w-4 h-4" />
                <span>Key Metrics & Measured Impact</span>
              </div>
              <ul className="space-y-2">
                {project.keyImpact.map((impact, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-foreground/85"
                  >
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent-secondary mt-2" />
                    <span>{impact}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Pills */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-foreground/60 uppercase tracking-wider mb-2">
                <Layers className="w-3.5 h-3.5" />
                <span>Technologies Used</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-end gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card/60 hover:bg-card hover:border-accent-primary/40 text-sm font-medium text-foreground transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-accent-primary to-indigo-600 hover:from-accent-primary/90 hover:to-indigo-500 text-sm font-medium text-white shadow-glow transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Deployment
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
