"use client";

import React, { useEffect } from "react";
import { ProjectItem } from "@/types/portfolio";
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden"
        data-lenis-prevent
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#121212]/70 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 14 }}
          transition={{ duration: 0.22, ease: [0.7, 0, 0.2, 1] }}
          className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#f3f0e7] text-[#121212] border border-[rgba(18,18,18,0.2)] shadow-[0_32px_90px_rgba(0,0,0,0.4)] overflow-hidden my-auto"
        >
          {/* Header */}
          <div className="shrink-0 p-6 sm:p-8 border-b border-[rgba(18,18,18,0.14)] flex justify-between items-start gap-4 bg-[#e8e3d6]/60">
            <div>
              <p className="eyebrow !mb-2">{project.category}</p>
              <h2 className="m-0 font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-[#121212]">
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-full border border-[rgba(18,18,18,0.18)] text-[#121212] hover:bg-[#121212] hover:text-[#f3f0e7] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div
            className="flex-1 min-h-0 p-6 sm:p-8 space-y-6 overflow-y-auto overscroll-contain"
            data-lenis-prevent
          >
            <p className="m-0 text-base leading-relaxed text-[#121212]">
              {project.detailedDescription}
            </p>

            {/* Problem & Architecture */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-[rgba(18,18,18,0.14)] bg-white/70">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff5b2e] mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>Problem Statement</span>
                </div>
                <p className="m-0 text-sm text-[#55524b] leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>

              <div className="p-4 border border-[rgba(18,18,18,0.14)] bg-white/70">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#3a1fff] mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Architecture Approach</span>
                </div>
                <p className="m-0 text-sm text-[#55524b] leading-relaxed">
                  {project.architectureApproach}
                </p>
              </div>
            </div>

            {/* Key Impact */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#55524b] mb-3">
                Key Impact &amp; Benchmarks
              </h3>
              <ul className="m-0 p-0 list-none space-y-2">
                {project.keyImpact.map((impact, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#121212]">
                    <CheckCircle2 className="w-4 h-4 text-[#3a1fff] mt-0.5 shrink-0" />
                    <span>{impact}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Tags */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#55524b] mb-2.5">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-3 py-1 rounded-full border border-[rgba(18,18,18,0.14)] bg-[#e8e3d6]/60 text-[#121212]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="shrink-0 p-5 sm:px-8 border-t border-[rgba(18,18,18,0.14)] bg-[#e8e3d6]/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#121212] font-mono text-xs text-[#121212] hover:bg-[#121212] hover:text-[#f3f0e7] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3a1fff] font-mono text-xs text-[#f3f0e7] hover:bg-[#ff5b2e] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live / Repository</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="font-mono text-xs text-[#55524b] hover:text-[#121212]"
            >
              Close [ESC]
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
