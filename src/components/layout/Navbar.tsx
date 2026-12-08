"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "Approach", href: "#decide" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [blob, setBlob] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastScrollY.current && !menuOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLinkEnter = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!navRef.current) return;
    const navRect = navRef.current.getBoundingClientRect();
    const linkRect = e.currentTarget.getBoundingClientRect();
    setBlob({
      left: linkRect.left - navRect.left,
      width: linkRect.width,
      visible: true,
    });
    setHoveredHref(href);
  };

  const handleNavLeave = () => {
    setBlob((prev) => ({ ...prev, visible: false }));
    setHoveredHref(null);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 flex items-center gap-4 px-[var(--gutter)] py-3 text-[#121212] pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] ${
          hidden ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        {/* Logo Pill */}
        <a
          href="#top"
          aria-label={`${portfolioData.personal.name}, Home`}
          className="group pointer-events-auto rounded-full border border-[rgba(18,18,18,0.14)] bg-[#f3f0e7]/85 backdrop-blur-md px-4 py-2 font-display text-[17px] font-extrabold tracking-[-0.03em] shadow-[0_10px_30px_-18px_rgba(18,18,18,0.45)] transition-colors hover:border-[#3a1fff]/40"
        >
          pranav
          <span className="font-light transition-all duration-500 group-hover:font-bold text-[#3a1fff]">
            .ai
          </span>
        </a>

        {/* Desktop Floating Pill Nav */}
        <nav
          ref={navRef}
          onMouseLeave={handleNavLeave}
          aria-label="Primary Navigation"
          className="relative hidden md:flex items-center ml-auto p-1 rounded-full border border-[rgba(18,18,18,0.14)] bg-[#f3f0e7]/85 backdrop-blur-md font-mono text-[13px] shadow-[0_10px_30px_-18px_rgba(18,18,18,0.45)] pointer-events-auto"
        >
          <i
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-0 rounded-full bg-[#3a1fff] pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.7,0,0.2,1)]"
            style={{
              width: blob.width,
              transform: `translateX(${blob.left}px)`,
              opacity: blob.visible ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map((item) => {
            const isLit = hoveredHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={(e) => handleLinkEnter(e, item.href)}
                className={`relative z-10 px-3.5 py-1.5 rounded-full transition-colors duration-300 ${
                  isLit ? "text-[#f3f0e7]" : "text-[#121212]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Resume CTA Pill */}
        <Link
          href="/resume"
          className="hidden sm:inline-flex items-center gap-2 pointer-events-auto rounded-full border border-[#121212] bg-[#f3f0e7]/85 backdrop-blur-md px-3.5 py-2 font-mono text-[13px] text-[#121212] hover:bg-[#121212] hover:text-[#f3f0e7] transition-colors duration-300 md:ml-0 ml-auto"
        >
          <span className="w-[7px] h-[7px] rounded-full bg-[#22c55e] animate-blink" />
          ATS Resume
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="md:hidden relative w-11 h-11 ml-auto sm:ml-0 pointer-events-auto rounded-full border border-[rgba(18,18,18,0.14)] bg-[#f3f0e7]/90 backdrop-blur-md shadow-[0_10px_30px_-18px_rgba(18,18,18,0.45)]"
        >
          <span
            className={`absolute left-3 right-3 top-1/2 h-[2px] bg-[#121212] transition-transform duration-300 ${
              menuOpen ? "rotate-45" : "-translate-y-[6px]"
            }`}
          />
          <span
            className={`absolute left-3 right-3 top-1/2 h-[2px] bg-[#121212] transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-3 right-3 top-1/2 h-[2px] bg-[#121212] transition-transform duration-300 ${
              menuOpen ? "-rotate-45" : "translate-y-[6px]"
            }`}
          />
        </button>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-30 md:hidden bg-[#121212] text-[#f3f0e7] flex flex-col justify-between px-[var(--gutter)] pt-28 pb-10 transition-all duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] ${
          menuOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-6"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline gap-4 font-display font-bold text-4xl tracking-[-0.04em] py-1 hover:text-[#ff5b2e] transition-colors"
            >
              <span className="font-mono text-xs text-[#8d897e]">0{idx + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
          <Link
            href="/resume"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex items-center gap-3 w-fit rounded-full bg-[#3a1fff] px-5 py-2.5 font-mono text-sm text-[#f3f0e7]"
          >
            <span className="w-2 h-2 rounded-full bg-[#7dff9b] animate-blink" />
            ATS Resume Builder →
          </Link>
        </nav>

        <div className="border-t border-white/15 pt-5 flex flex-wrap justify-between gap-4 font-mono text-xs text-[#8d897e]">
          <a href={`mailto:${portfolioData.personal.email}`} className="text-[#f3f0e7]">
            {portfolioData.personal.email}
          </a>
          <span>Chennai · IST (UTC+5:30)</span>
        </div>
      </div>
    </>
  );
}
