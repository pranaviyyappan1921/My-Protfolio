"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function BentoAbout() {
  const { bento } = portfolioData;
  const sectionRef = useRef<HTMLElement>(null);
  const wordARef = useRef<HTMLParagraphElement>(null);
  const wordBRef = useRef<HTMLParagraphElement>(null);
  const xRef = useRef<HTMLParagraphElement>(null);
  const ribbonPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wordA = wordARef.current;
    const wordB = wordBRef.current;
    const xEl = xRef.current;
    const ribbonPath = ribbonPathRef.current;

    if (!section || !wordA || !wordB || !xEl || !ribbonPath) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Split words slide together on scroll
      gsap.fromTo(
        wordA,
        { xPercent: -35, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wordA,
            start: "top 85%",
            end: "center 45%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        wordB,
        { xPercent: 35, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wordB,
            start: "top 85%",
            end: "center 45%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        xEl,
        { rotation: -45, scale: 0.7 },
        {
          rotation: 0,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: xEl,
            start: "top 85%",
            end: "center 45%",
            scrub: 0.6,
          },
        }
      );

      // Ribbon stroke draw-in
      const len = ribbonPath.getTotalLength();
      ribbonPath.style.strokeDasharray = `${len} ${len}`;
      gsap.fromTo(
        ribbonPath,
        { strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ribbonPath,
            start: "top 85%",
            end: "bottom 35%",
            scrub: 0.7,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#f3f0e7] text-[#121212] pb-24 md:pb-32 overflow-x-clip"
    >
      {/* Split Statement: Research × Code */}
      <div className="flex flex-col md:flex-row items-center justify-center min-h-[65svh] md:min-h-[82svh] px-[var(--gutter)] overflow-hidden select-none">
        <p
          ref={wordARef}
          className="m-0 font-display font-extrabold text-[clamp(44px,11vw,190px)] leading-none tracking-[-0.06em] text-[#3a1fff]"
        >
          Research
        </p>
        <p
          ref={xRef}
          className="m-0 px-4 font-display font-extralight text-[clamp(40px,9vw,150px)] leading-none text-[#121212]"
        >
          ×
        </p>
        <p
          ref={wordBRef}
          className="m-0 font-mono font-semibold text-[clamp(36px,8.5vw,145px)] leading-none tracking-[-0.07em] text-[#ff5b2e]"
        >
          Code
        </p>
      </div>

      {/* Editorial Body with Sweeping Ribbon */}
      <div className="relative px-[var(--gutter)]">
        <svg
          className="absolute inset-0 z-0 w-full h-full overflow-visible pointer-events-none opacity-85"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={ribbonPathRef}
            d="M-80 280 C 260 60, 580 390, 920 180 C 1180 20, 1340 160, 1520 90"
            stroke="#3a1fff"
            strokeWidth="36"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="opacity-20 md:opacity-90"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[var(--gutter)] items-start">
          <div>
            <p className="eyebrow">About &amp; Research</p>
            <h2 className="m-0 font-display font-bold text-[clamp(36px,4.8vw,82px)] leading-[0.94] tracking-[-0.045em]">
              Mathematical rigour.
              <br />
              Production craft.
            </h2>
          </div>

          <div className="space-y-5 max-w-[54ch] bg-[#f3f0e7]/90 md:bg-[#f3f0e7]/85 backdrop-blur-sm p-5 sm:p-6 border border-[rgba(18,18,18,0.14)]">
            {bento.bioCard.paragraphs.map((p, i) => (
              <p key={i} className="m-0 text-base sm:text-lg leading-relaxed text-[#121212]">
                {p}
              </p>
            ))}

            <div className="pt-4 border-t border-[rgba(18,18,18,0.14)]">
              <p className="m-0 mb-3 font-mono text-xs uppercase tracking-wider text-[#55524b]">
                Research Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {bento.bioCard.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="font-mono text-xs px-3 py-1 rounded-full border border-[rgba(18,18,18,0.14)] bg-[#e8e3d6]/60 text-[#121212]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Milestones & Credentials Grid */}
        <div className="relative z-10 mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#e8e3d6]/80 border border-[rgba(18,18,18,0.14)] p-6 sm:p-8">
            <p className="eyebrow">{bento.metricsCard.title}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {bento.metricsCard.metrics.map((m) => (
                <div key={m.label} className="border-t border-[rgba(18,18,18,0.14)] pt-4">
                  <p className="m-0 font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.04em] text-[#3a1fff]">
                    {m.value}
                  </p>
                  <p className="mt-1 mb-1 font-display font-semibold text-base text-[#121212]">
                    {m.label}
                  </p>
                  <p className="m-0 text-xs leading-relaxed text-[#55524b]">{m.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#f3f0e7] border border-[rgba(18,18,18,0.14)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="eyebrow">Education &amp; Credentials</p>
              <h3 className="m-0 font-display font-bold text-2xl tracking-[-0.03em] text-[#121212]">
                {bento.educationCard.institution}
              </h3>
              <p className="mt-1 mb-4 font-mono text-xs text-[#55524b]">
                {bento.educationCard.degree} · {bento.educationCard.year}
              </p>
              <ul className="m-0 p-0 list-none space-y-2">
                {bento.educationCard.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2.5 text-sm text-[#121212]">
                    <span className="font-mono text-[#ff5b2e] font-bold">→</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[rgba(18,18,18,0.14)] flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="m-0 font-mono text-xs text-[#55524b]">Availability</p>
                <p className="m-0 font-display font-semibold text-sm text-[#121212]">
                  {bento.statusCard.status} · {bento.statusCard.location}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1 rounded-full bg-[#121212] text-[#f3f0e7]">
                <span className="w-2 h-2 rounded-full bg-[#7dff9b] animate-blink" />
                Open to Internships
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
