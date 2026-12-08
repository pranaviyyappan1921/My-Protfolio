"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";

export function TechStack() {
  return (
    <section
      id="stack"
      className="py-24 md:py-32 px-[var(--gutter)] bg-[#e8e3d6] text-[#121212] border-t border-[rgba(18,18,18,0.14)]"
    >
      <div className="mb-12">
        <p className="eyebrow">Technologies &amp; Stack</p>
        <h2 className="m-0 font-display font-extrabold text-[clamp(44px,7.5vw,120px)] leading-[0.88] tracking-[-0.055em]">
          Tools of the Craft.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[rgba(18,18,18,0.14)]">
        {portfolioData.skills.map((category, idx) => (
          <div
            key={category.category}
            className="p-6 sm:p-8 border-r border-b border-[rgba(18,18,18,0.14)] bg-[#f3f0e7]/65 hover:bg-[#f3f0e7] transition-colors duration-300 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="font-mono text-xs text-[#3a1fff]">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#55524b]">
                  {category.skills.length} items
                </span>
              </div>
              <h3 className="m-0 font-display font-bold text-2xl tracking-[-0.03em] text-[#121212]">
                {category.category}
              </h3>
              <p className="mt-2 mb-0 text-sm text-[#55524b] leading-relaxed">
                {category.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`font-mono text-xs px-3 py-1 rounded-full border transition-colors ${
                    skill.highlight
                      ? "border-[#121212] bg-[#121212] text-[#f3f0e7]"
                      : "border-[rgba(18,18,18,0.18)] bg-transparent text-[#121212]"
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
