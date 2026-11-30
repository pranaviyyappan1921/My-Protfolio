"use client";

import React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ArrowUp, FileText } from "lucide-react";

export function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border py-12 bg-background/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Brand and Copyright */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-7 h-7 rounded-md bg-foreground text-background font-mono text-xs font-bold">
            {personal.monogram}
          </div>
          <span className="text-xs text-foreground/60">
            © {new Date().getFullYear()} {personal.name}. Crafted with Next.js in Chennai, India.
          </span>
        </div>

        {/* Center: ATS Resume link & Vercel */}
        <div className="flex items-center gap-4 text-xs font-mono text-foreground/60">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 text-accent-primary hover:underline font-sans"
          >
            <FileText className="w-3.5 h-3.5" />
            ATS Resume Builder
          </Link>
          <span>•</span>
          <span className="text-foreground/45">Zero-Config Vercel Ready</span>
        </div>

        {/* Right: Scroll to top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-1.5 text-xs text-foreground/60 hover:text-foreground transition-colors p-1"
          aria-label="Back to top"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
