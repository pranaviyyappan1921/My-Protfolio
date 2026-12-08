"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { Copy, Check, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const outroRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<SVGPathElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const outro = outroRef.current;
    const ribbon = ribbonRef.current;
    const cta = ctaRef.current;
    if (!outro || !ribbon || !cta) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const len = ribbon.getTotalLength();
    ribbon.style.strokeDasharray = `${len} ${len}`;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ribbon,
        { strokeDashoffset: len },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: outro,
            start: "top 85%",
            end: "bottom 50%",
            scrub: 0.6,
          },
        }
      );
    }, outro);

    // Magnetic circular CTA
    const onMove = (e: MouseEvent) => {
      const r = cta.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
      gsap.to(cta, { x: dx, y: dy, duration: 0.35, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(cta, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" });
    };

    cta.addEventListener("mousemove", onMove);
    cta.addEventListener("mouseleave", onLeave);

    return () => {
      cta.removeEventListener("mousemove", onMove);
      cta.removeEventListener("mouseleave", onLeave);
      ctx.revert();
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 3500);
  };

  return (
    <section id="contact" className="relative bg-[#f3f0e7] text-[#121212] overflow-hidden">
      {/* Outro Marquee + Magnetic Circular CTA */}
      <div
        ref={outroRef}
        className="relative grid place-items-center min-h-[75svh] md:min-h-[90svh] overflow-hidden border-t border-[rgba(18,18,18,0.14)]"
      >
        <svg
          className="absolute inset-0 z-0 w-full h-full overflow-visible pointer-events-none opacity-85"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={ribbonRef}
            d="M-100 820C300 900 520 760 600 600C680 440 620 300 720 290C880 280 900 470 820 560C740 650 600 560 640 440C700 260 1100 160 1540 60"
            stroke="#3a1fff"
            strokeWidth="42"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="opacity-20 md:opacity-90"
          />
        </svg>

        <div className="relative z-10 w-full overflow-hidden whitespace-nowrap select-none">
          <div className="inline-flex items-center animate-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="inline-flex items-center">
                <span className="px-[0.3em] font-display font-extrabold text-[clamp(72px,15vw,260px)] leading-none tracking-[-0.065em]">
                  LET&apos;S BUILD
                </span>
                <i className="not-italic font-display text-[clamp(36px,5.5vw,96px)] text-[#3a1fff]">
                  ✦
                </i>
                <span className="px-[0.3em] font-display font-extrabold text-[clamp(72px,15vw,260px)] leading-none tracking-[-0.065em]">
                  TOGETHER
                </span>
                <i className="not-italic font-display text-[clamp(36px,5.5vw,96px)] text-[#ff5b2e]">
                  ✦
                </i>
              </div>
            ))}
          </div>
        </div>

        <a
          ref={ctaRef}
          href="#contact-form"
          className="group relative z-20 md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 grid place-items-center w-[clamp(150px,15vw,220px)] aspect-square rounded-full bg-[#3a1fff] text-white text-center font-display font-semibold text-[clamp(16px,1.4vw,22px)] leading-[1.1] shadow-[0_20px_60px_rgba(58,31,255,0.4)] hover:bg-[#ff5b2e] transition-colors duration-300"
        >
          <span>
            Start a
            <br />
            Conversation
          </span>
          <i className="not-italic absolute bottom-[18%] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-rotate-45">
            →
          </i>
        </a>
      </div>

      {/* Direct Contact & Message Form */}
      <div
        id="contact-form"
        className="px-[var(--gutter)] py-20 md:py-24 border-t border-[rgba(18,18,18,0.14)] grid grid-cols-1 lg:grid-cols-2 gap-12"
      >
        <div className="space-y-6">
          <div>
            <p className="eyebrow">Direct Contact</p>
            <h2 className="m-0 font-display font-bold text-[clamp(32px,4.5vw,64px)] leading-[0.95] tracking-[-0.04em]">
              {portfolioData.contact.heading}
            </h2>
            <p className="mt-4 mb-0 text-base text-[#55524b] max-w-lg leading-relaxed">
              {portfolioData.contact.subheading}
            </p>
          </div>

          <div className="p-5 border border-[rgba(18,18,18,0.14)] bg-[#e8e3d6]/65 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="m-0 font-mono text-[11px] uppercase tracking-wider text-[#55524b]">
                Email
              </p>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="font-mono text-sm sm:text-base font-semibold text-[#121212] hover:text-[#3a1fff]"
              >
                {portfolioData.personal.email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[rgba(18,18,18,0.18)] bg-[#f3f0e7] font-mono text-xs hover:bg-[#121212] hover:text-[#f3f0e7] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#22c55e]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <p className="m-0 font-mono text-xs text-[#55524b]">
            {portfolioData.contact.officeHoursNotice}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 border border-[rgba(18,18,18,0.14)] bg-white/75 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block font-mono text-xs uppercase text-[#55524b] mb-1.5">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 bg-[#f3f0e7] border border-[rgba(18,18,18,0.18)] text-sm focus:outline-none focus:border-[#3a1fff]"
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-mono text-xs uppercase text-[#55524b] mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="you@domain.com"
                className="w-full px-3.5 py-2.5 bg-[#f3f0e7] border border-[rgba(18,18,18,0.18)] text-sm focus:outline-none focus:border-[#3a1fff]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block font-mono text-xs uppercase text-[#55524b] mb-1.5">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              required
              value={formState.subject}
              onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
              placeholder="Internship / Research / Project"
              className="w-full px-3.5 py-2.5 bg-[#f3f0e7] border border-[rgba(18,18,18,0.18)] text-sm focus:outline-none focus:border-[#3a1fff]"
            />
          </div>

          <div>
            <label htmlFor="message" className="block font-mono text-xs uppercase text-[#55524b] mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Tell me about your team or project..."
              className="w-full px-3.5 py-2.5 bg-[#f3f0e7] border border-[rgba(18,18,18,0.18)] text-sm resize-none focus:outline-none focus:border-[#3a1fff]"
            />
          </div>

          <button
            type="submit"
            disabled={submitted}
            className="w-full py-3 rounded-full bg-[#121212] text-[#f3f0e7] font-mono text-xs uppercase tracking-wider hover:bg-[#3a1fff] transition-colors flex items-center justify-center gap-2 disabled:bg-[#22c55e]"
          >
            {submitted ? (
              <>
                <Check className="w-4 h-4" />
                <span>Message Ready!</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
