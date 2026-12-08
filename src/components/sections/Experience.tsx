"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const riderRef = useRef<SVGGElement>(null);
  const [reachedIdx, setReachedIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const trail = trailRef.current;
    const rider = riderRef.current;
    if (!section || !trail || !rider) return;

    const totalLen = trail.getTotalLength();
    trail.style.strokeDasharray = `${totalLen} ${totalLen}`;

    const setAt = (p: number) => {
      trail.style.strokeDashoffset = String(totalLen * (1 - p));
      const pt = trail.getPointAtLength(totalLen * p);
      rider.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      setReachedIdx(p < 0.25 ? 0 : p < 0.65 ? 1 : 2);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAt(1);
      return;
    }

    setAt(0);
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      end: "bottom 75%",
      scrub: 0.4,
      onUpdate: (self) => setAt(self.progress),
    });

    return () => st.kill();
  }, []);

  const { experience, education } = portfolioData;

  const steps = [
    {
      num: "01",
      tag: education[0]?.period || "2024 – 2028",
      title: education[0]?.institution || "Amrita Vishwa Vidyapeetham",
      subtitle: education[0]?.degree || "B.Tech in Artificial Intelligence & Data Science",
      points: education[0]?.highlights || [],
      skills: ["Machine Learning", "Deep Learning", "Computer Vision", "Cloud"],
    },
    {
      num: "02",
      tag: "Research & Competitions",
      title: "Empirical AI & Hackathons",
      subtitle: "2nd Prize LLM Hackathon · TN Startup Finalist · NASA Space Apps",
      points: [
        "Co-authoring empirical research on ML benchmark validity, zero-day OOD detection, and XAI attribution posteriors.",
        "Built MindMatrix Navigator (Hankel + DMD) and Fire-Margin lunar combustion predictor.",
      ],
      skills: ["Bayesian DL", "Uncertainty Quantification", "XAI", "Conformal Prediction"],
    },
    {
      num: "03",
      tag: experience[0]?.period || "Nov 2025 – Dec 2025",
      title: experience[0]?.company || "SD Innovations Pvt. Ltd",
      subtitle: `${experience[0]?.role || "Front-End Development & Data Science Intern"} · ${experience[0]?.location || "Chennai"}`,
      points: experience[0]?.highlights || [],
      skills: experience[0]?.skills || [],
    },
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-[#3a1fff] text-[#f3f0e7] overflow-hidden"
    >
      <div className="px-[var(--gutter)]">
        <p className="eyebrow !text-white/80 before:!text-[#f3f0e7]">
          From Research to Production
        </p>
        <h2 className="m-0 font-display font-extrabold text-[clamp(52px,10vw,168px)] leading-[0.86] tracking-[-0.06em]">
          The Path.
        </h2>
      </div>

      <div className="relative mt-14 px-[var(--gutter)]">
        {/* True SVG Curve + Exact getPointAtLength Rider */}
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden lg:block w-full h-24 mb-10 overflow-visible pointer-events-none"
        >
          <path
            d="M 20 60 C 260 10, 420 110, 620 60 C 820 10, 980 110, 1180 60"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
          <path
            ref={trailRef}
            d="M 20 60 C 260 10, 420 110, 620 60 C 820 10, 980 110, 1180 60"
            fill="none"
            stroke="#f3f0e7"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,0.65))" }}
          />
          <g ref={riderRef} transform="translate(20, 60)">
            <circle r="18" fill="rgba(255,255,255,0.25)" className="animate-rider-pulse" />
            <circle r="7" fill="#ffffff" />
          </g>
        </svg>

        {/* Step Cards */}
        <ol className="m-0 p-0 list-none grid grid-cols-1 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => {
            const reached = reachedIdx >= i;
            return (
              <li
                key={step.num}
                className={`border border-white/20 bg-white/[0.06] backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                  reached ? "opacity-100 translate-y-0" : "opacity-45 translate-y-4"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4 font-mono text-xs text-white/75">
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[#3a1fff] font-semibold">
                      {step.num}
                    </span>
                    <span>{step.tag}</span>
                  </div>
                  <h3 className="m-0 font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 mb-4 font-mono text-xs text-[#f3f0e7]/80">
                    {step.subtitle}
                  </p>
                  <ul className="m-0 p-0 list-none space-y-2.5 text-sm leading-relaxed text-white/90">
                    {step.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-[#ff5b2e] font-bold">→</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-wrap gap-1.5">
                  {step.skills.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/25 text-white/90"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
