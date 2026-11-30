"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { ProjectItem } from "@/types/portfolio";
import { ProjectModal } from "@/components/sections/ProjectModal";
import { ArrowUpRight, Github, ExternalLink, Award, Sparkles, Brain, FileSearch, Cloud, Activity, Volume2 } from "lucide-react";
import { motion } from "framer-motion";

export function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const projectMap: Record<string, ProjectItem> = {};
  projects.forEach((p) => {
    projectMap[p.id] = p;
  });

  const mindmatrix = projectMap["mindmatrix"] || projects[1] || projects[0];
  const heritage = projectMap["heritage-ai"] || projects[0];
  const docqa = projectMap["docqa-rag"] || projects[2];
  const cloudBot = projectMap["cloud-chatbot"] || projects[3];

  return (
    <section id="projects" className="py-24 md:py-32 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-accent-primary/10 border border-accent-primary/20 text-indigo-400 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected AI Systems</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
              Featured Work
            </h2>
          </div>
          <p className="text-sm sm:text-base text-foreground/60 max-w-md leading-relaxed">
            Applied machine learning, multimodal computer vision, and hackathon-winning architectures.
          </p>
        </div>

        {/* Creative Bento Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Card 1: FLAGSHIP HERO CARD - MindMatrix Navigator (Spans 12 cols) */}
          {mindmatrix && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => setSelectedProject(mindmatrix)}
              className="lg:col-span-12 group cursor-pointer rounded-3xl border border-amber-500/20 hover:border-amber-500/40 bg-gradient-to-br from-card/90 via-card/60 to-amber-950/20 backdrop-blur-xl p-8 sm:p-12 shadow-glass hover:shadow-glow transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Ambient Glow */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10 group-hover:bg-amber-500/15 transition-colors" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Side: Information & Narrative (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-400">
                      <Award className="w-4 h-4 text-amber-400" />
                      2nd Prize Winner @ Amrita LLM Hackathon
                    </span>
                    <span className="text-xs text-foreground/50 font-mono">
                      Conversational AI & Systems
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground group-hover:text-amber-300 transition-colors">
                    {mindmatrix.title}
                  </h3>

                  <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
                    AI-powered student crisis intervention system combining fine-tuned LLM conversational intelligence with Hankel Matrix & Dynamic Mode Decomposition (DMD) to track behavioral stability in real-time.
                  </p>

                  {/* Clean Tags & Actions */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {["Python", "LLMs", "Hankel Matrices", "DMD", "Crisis Detection"].map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-mono rounded-full bg-background/60 border border-border text-foreground/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 group-hover:translate-x-1 transition-transform">
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Right Side: Creative Visual Stage (5 cols) */}
                <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-neutral-950/90 p-6 flex flex-col justify-between space-y-6">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pb-3 border-b border-white/[0.08]">
                    <span className="flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-amber-400" />
                      DMD Stability Wave
                    </span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Active
                    </span>
                  </div>

                  {/* Interactive Dynamic Wave Graphic */}
                  <div className="relative h-32 flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 320 100" fill="none">
                      <path
                        d="M 10 50 Q 80 5 150 50 T 290 50"
                        stroke="url(#amberWave)"
                        strokeWidth="3"
                        fill="none"
                        className="animate-pulse"
                      />
                      <defs>
                        <linearGradient id="amberWave" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#F59E0B" />
                          <stop offset="50%" stopColor="#06B6D4" />
                          <stop offset="100%" stopColor="#6366F1" />
                        </linearGradient>
                      </defs>
                      <circle cx="150" cy="50" r="6" fill="#F59E0B" />
                      <circle cx="220" cy="28" r="4" fill="#06B6D4" />
                    </svg>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900/90 border border-white/[0.06] flex items-center justify-between text-xs font-mono">
                    <span className="text-neutral-400">Stability Index:</span>
                    <span className="text-emerald-400 font-bold">0.94 (Optimal)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Card 2: Heritage AI – Ancient Tamil Translation (Spans 6 cols on lg) */}
          {heritage && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onClick={() => setSelectedProject(heritage)}
              className="lg:col-span-6 group cursor-pointer rounded-3xl border border-purple-500/20 hover:border-purple-500/40 bg-gradient-to-br from-card/90 via-card/60 to-purple-950/20 backdrop-blur-xl p-8 sm:p-10 shadow-glass hover:shadow-glow transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10 group-hover:bg-purple-500/15 transition-colors" />

              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 border border-purple-500/30 text-purple-300">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    Multimodal Vision AI
                  </span>
                  {heritage.githubUrl && (
                    <a
                      href={heritage.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-full border border-border bg-background/50 hover:bg-background text-foreground/60 hover:text-foreground transition-all"
                      aria-label="GitHub repo"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:text-purple-300 transition-colors mb-3">
                  {heritage.title}
                </h3>

                <p className="text-sm sm:text-base text-foreground/75 leading-relaxed mb-6">
                  Digital preservation platform using OpenCV image enhancement and Gemini Multimodal AI to transcribe deteriorating palm-leaf manuscripts and synthesize audio narration.
                </p>

                {/* Creative Visual Pipeline Banner */}
                <div className="p-4 rounded-2xl bg-neutral-950/80 border border-white/[0.06] space-y-2.5 mb-6 text-xs font-mono">
                  <div className="flex items-center justify-between text-neutral-400">
                    <span>Palm Leaf Scan</span>
                    <span className="text-purple-400">OpenCV Noise Filter</span>
                  </div>
                  <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-gradient-to-r from-purple-500 to-indigo-500" />
                  </div>
                  <div className="flex items-center justify-between text-neutral-300">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <Volume2 className="w-3 h-3" />
                      Audio Narration
                    </span>
                    <span className="text-purple-300">Gemini OCR</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {["OpenCV", "Gemini API", "Python", "Streamlit"].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-mono rounded-full bg-background/50 border border-border text-foreground/70">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-semibold text-purple-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          )}

          {/* Card 3: DocQA – RAG Document Intelligence (Spans 6 cols on lg) */}
          {docqa && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onClick={() => setSelectedProject(docqa)}
              className="lg:col-span-6 group cursor-pointer rounded-3xl border border-emerald-500/20 hover:border-emerald-500/40 bg-gradient-to-br from-card/90 via-card/60 to-emerald-950/20 backdrop-blur-xl p-8 sm:p-10 shadow-glass hover:shadow-glow transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10 group-hover:bg-emerald-500/15 transition-colors" />

              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                    <FileSearch className="w-3.5 h-3.5 text-emerald-400" />
                    Retrieval-Augmented Generation
                  </span>
                  {docqa.githubUrl && (
                    <a
                      href={docqa.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-full border border-border bg-background/50 hover:bg-background text-foreground/60 hover:text-foreground transition-all"
                      aria-label="GitHub repo"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:text-emerald-300 transition-colors mb-3">
                  {docqa.title}
                </h3>

                <p className="text-sm sm:text-base text-foreground/75 leading-relaxed mb-6">
                  Intelligent document question-answering across multi-page PDF, DOCX, and TXT files using dense sentence embeddings and HNSW vector similarity search with verified citations.
                </p>

                {/* Creative Visual Vector Stage */}
                <div className="p-4 rounded-2xl bg-neutral-950/80 border border-white/[0.06] flex items-center justify-between mb-6 text-xs font-mono">
                  <div>
                    <div className="text-neutral-400">Embedding Search:</div>
                    <div className="text-emerald-300 font-semibold mt-1">HNSW Cosine Match &gt; 0.92</div>
                  </div>
                  <div className="text-right">
                    <div className="text-neutral-400">Latency:</div>
                    <div className="text-emerald-400 font-bold mt-1">&lt; 350ms</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {["Python", "RAG", "HNSW Vectors", "Streamlit"].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-mono rounded-full bg-background/50 border border-border text-foreground/70">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-semibold text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          )}

          {/* Card 4: Cloud-Based AI Multimodal Assistant (Spans 12 cols on lg) */}
          {cloudBot && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              onClick={() => setSelectedProject(cloudBot)}
              className="lg:col-span-12 group cursor-pointer rounded-3xl border border-cyan-500/20 hover:border-cyan-500/40 bg-gradient-to-br from-card/90 via-card/60 to-cyan-950/20 backdrop-blur-xl p-8 sm:p-10 shadow-glass hover:shadow-glow transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 group-hover:bg-cyan-500/15 transition-colors" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-4 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                    <Cloud className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Microsoft Azure Cloud Deployment</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:text-cyan-300 transition-colors">
                    {cloudBot.title}
                  </h3>

                  <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                    Interactive conversational AI system built with Flask and Gemini API, featuring real-time audio voice input, PDF document comprehension, and deployed on Microsoft Azure App Services.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {["Python", "Flask", "Gemini API", "Microsoft Azure", "Speech-to-Text"].map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs font-mono rounded-full bg-background/60 border border-border text-foreground/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end justify-between gap-6">
                  <div className="p-4 rounded-2xl bg-neutral-950/80 border border-white/[0.06] text-xs font-mono text-neutral-300 space-y-1.5 w-full md:w-64">
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Cloud Host:</span>
                      <span className="text-cyan-400">Azure App Services</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Storage:</span>
                      <span className="text-cyan-300">Azure Blob Storage</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Audio:</span>
                      <span className="text-emerald-400">Speech-to-Text</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                    <span>Explore Architecture & Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
