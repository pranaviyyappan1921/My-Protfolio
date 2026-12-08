"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { ProjectItem } from "@/types/portfolio";
import { ProjectModal } from "./ProjectModal";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const markGroupRef = useRef<SVGGElement>(null);

  const visibleProjects = showAll
    ? portfolioData.projects
    : portfolioData.projects.filter((p) => p.featured !== false);

  useEffect(() => {
    const section = sectionRef.current;
    const markGroup = markGroupRef.current;
    if (!section || !markGroup) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Draw-in orange signature mark on scroll
    const paths = Array.from(markGroup.querySelectorAll("path"));
    const ctx = gsap.context(() => {
      paths.forEach((p, idx) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len} ${len}`;
        gsap.fromTo(
          p,
          { strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "top 15%",
              scrub: 0.5 + idx * 0.1,
            },
          }
        );
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-[var(--gutter)] border-t border-[rgba(18,18,18,0.14)] bg-[#f3f0e7] text-[#121212] overflow-x-clip"
    >
      {/* Decorative orange signature mark drawn on scroll */}
      <div
        aria-hidden="true"
        className="absolute top-10 left-[34%] z-0 w-[min(64vw,900px)] aspect-[1000/400] text-[#ff5b2e]/20 md:text-[#ff5b2e]/85 pointer-events-none"
      >
        <svg viewBox="0 0 1000 400" fill="none" className="w-full h-full overflow-visible -rotate-[9deg]">
          <g
            ref={markGroupRef}
            stroke="currentColor"
            strokeWidth="32"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M70 290C120 285 190 210 205 140C215 90 200 55 180 62C158 70 160 130 170 200C178 255 185 290 200 295C225 302 250 260 262 220C268 205 272 196 276 196C280 230 282 270 292 292C305 305 330 270 345 225C350 210 360 260 392 294C405 270 425 225 440 200C448 188 455 205 445 215C470 230 500 240 520 230C560 215 575 190 555 185C525 180 505 230 515 265C525 300 570 300 600 275" />
            <path d="M276 128L278 132" />
            <path d="M672 80C670 140 664 190 660 232" />
            <path d="M656 292L657 294" />
          </g>
        </svg>
      </div>

      {/* Section Header */}
      <header className="relative z-10 mb-12">
        <p className="eyebrow">What I&apos;ve Built</p>
        <h2 className="m-0 font-display font-extrabold text-[clamp(52px,10vw,168px)] leading-[0.86] tracking-[-0.06em]">
          Selected Work.
        </h2>
      </header>

      {/* Editorial Numbered Project List */}
      <ol className="relative z-10 m-0 p-0 list-none">
        {visibleProjects.map((project, idx) => {
          const num = String(idx + 1).padStart(2, "0");

          return (
            <li
              key={project.id}
              className="border-t border-[rgba(18,18,18,0.14)] last:border-b"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group w-full text-left grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_6.5rem] items-baseline gap-3 md:gap-6 py-6 md:py-7 px-2 -mx-2 rounded-sm hover:bg-[#e8e3d6]/55 md:hover:pl-5 transition-all duration-300 ease-[cubic-bezier(0.7,0,0.2,1)]"
              >
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-mono text-xs text-[#55524b] group-hover:text-[#ff5b2e] transition-colors">
                      {num}
                    </span>
                    <span className="font-display font-semibold text-[clamp(22px,2.8vw,44px)] leading-[1.08] tracking-[-0.03em] text-[#121212] group-hover:text-[#3a1fff] transition-colors">
                      {project.title}
                    </span>
                  </div>
                  <p className="mt-2 mb-0 text-sm text-[#55524b] max-w-2xl">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap md:justify-end gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-[rgba(18,18,18,0.14)] text-[#121212] bg-[#f3f0e7]/90 group-hover:border-[#3a1fff]/30 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="hidden md:inline-flex justify-end items-center gap-1 font-mono text-xs text-[#55524b] group-hover:text-[#3a1fff] group-hover:translate-x-1 transition-all duration-300">
                  Case Study →
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative z-10 mt-8 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="inline-block px-5 py-3 rounded-full bg-[#121212] text-[#f3f0e7] font-mono text-xs uppercase tracking-wider hover:bg-[#3a1fff] transition-colors duration-300"
        >
          {showAll
            ? "Show Featured Only ↑"
            : `View All Projects (${portfolioData.projects.length}) →`}
        </button>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
