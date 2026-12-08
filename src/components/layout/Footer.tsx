"use client";

import React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative z-10 flex flex-col justify-between min-h-[75svh] px-[var(--gutter)] pt-20 pb-0 overflow-hidden bg-[#121212] text-[#f3f0e7]">
      {/* Top Mail + Back to Top */}
      <div className="flex flex-wrap justify-between items-start gap-6">
        <div className="min-w-0">
          <p className="m-0 mb-2.5 font-mono text-xs uppercase tracking-wider text-[#8d897e]">
            Write to me
          </p>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="block font-display font-semibold text-[clamp(22px,4.5vw,76px)] leading-none tracking-[-0.04em] text-[#f3f0e7] hover:text-[#ff5b2e] transition-colors break-all"
          >
            {portfolioData.personal.email}
          </a>
        </div>

        <a
          href="#top"
          className="shrink-0 px-4 py-2 rounded-full border border-white/30 font-mono text-xs text-[#f3f0e7] hover:border-[#ff5b2e] hover:text-[#ff5b2e] transition-colors whitespace-nowrap"
        >
          Back to top ↑
        </a>
      </div>

      {/* Middle Breathing Room */}
      <div className="flex-1 min-h-[80px]" />

      {/* 3-Column Mono Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_1.1fr_auto] gap-6 pt-6 border-t border-white/15 font-mono text-xs items-end">
        <nav aria-label="Footer Pages">
          <p className="m-0 mb-2.5 uppercase tracking-wider text-[#8d897e]">Pages</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            <a href="#top" className="hover:text-[#ff5b2e] transition-colors">Home</a>
            <a href="#decide" className="hover:text-[#ff5b2e] transition-colors">Approach</a>
            <a href="#work" className="hover:text-[#ff5b2e] transition-colors">Work</a>
            <a href="#about" className="hover:text-[#ff5b2e] transition-colors">About</a>
            <a href="#stack" className="hover:text-[#ff5b2e] transition-colors">Stack</a>
          </div>
        </nav>

        <nav aria-label="Footer Socials">
          <p className="m-0 mb-2.5 uppercase tracking-wider text-[#8d897e]">Social</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {portfolioData.personal.socials.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target={s.platform === "email" ? undefined : "_blank"}
                rel={s.platform === "email" ? undefined : "noopener noreferrer"}
                className="hover:text-[#ff5b2e] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>

        <nav aria-label="Tools">
          <p className="m-0 mb-2.5 uppercase tracking-wider text-[#8d897e]">Tools</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            <Link href="/resume" className="hover:text-[#ff5b2e] transition-colors">
              ATS Resume Builder
            </Link>
          </div>
        </nav>

        <p className="m-0 text-[#8d897e]">
          © {new Date().getFullYear()} {portfolioData.personal.name}
        </p>
      </div>

      {/* Oversized Footer Wordmark */}
      <div className="relative -mx-[var(--gutter)] px-[var(--gutter)] overflow-hidden select-none pointer-events-none">
        <p
          aria-hidden="true"
          className="m-0 mt-2 pt-[0.06em] pb-[0.12em] text-center font-display font-extrabold text-[19vw] leading-[0.78] tracking-[-0.055em] text-[#3a1fff]/90 whitespace-nowrap"
          style={{ fontVariationSettings: '"opsz" 96' }}
        >
          pranav
        </p>
      </div>
    </footer>
  );
}
