"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const PALETTE = ["#121212", "#ff5b2e", "#3a1fff"] as const;
const SNAP_QUIPS = [
  "Back on the grid 😉",
  "Nice, but 1:1 was cleaner",
  "Pixel-accurate, please",
  "We tuned that kerning for hours",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLHeadingElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLSpanElement>(null);
  const paletteRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLDivElement>(null);
  const guideLabelRef = useRef<HTMLSpanElement>(null);
  const claimRef = useRef<HTMLParagraphElement>(null);
  const markPathRef = useRef<SVGPathElement>(null);
  const ghostARef = useRef<HTMLDivElement>(null);
  const ghostASayRef = useRef<HTMLSpanElement>(null);
  const ghostBRef = useRef<HTMLDivElement>(null);
  const ghostBSayRef = useRef<HTMLSpanElement>(null);

  const [accent, setAccent] = useState<string>("#3a1fff");
  const [frameMode, setFrameMode] = useState<"Desktop" | "Mobile">("Desktop");

  useEffect(() => {
    const section = sectionRef.current;
    const word = wordRef.current;
    const frame = frameRef.current;
    const box = boxRef.current;
    const sizeEl = sizeRef.current;
    const palette = paletteRef.current;
    const guide = guideRef.current;
    const guideLabel = guideLabelRef.current;
    const claim = claimRef.current;
    const markPath = markPathRef.current;
    const ghostA = ghostARef.current;
    const ghostASay = ghostASayRef.current;
    const ghostB = ghostBRef.current;
    const ghostBSay = ghostBSayRef.current;

    if (
      !section ||
      !word ||
      !frame ||
      !box ||
      !sizeEl ||
      !palette ||
      !guide ||
      !guideLabel ||
      !claim ||
      !markPath ||
      !ghostA ||
      !ghostASay ||
      !ghostB ||
      !ghostBSay
    ) {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = !window.matchMedia("(hover: hover)").matches;

    const placeGhost = (el: HTMLDivElement, x: number, y: number, show = true) => {
      const sr = section.getBoundingClientRect();
      el.style.opacity = show ? "1" : "0";
      el.style.transform = `translate3d(${x - sr.left}px, ${y - sr.top}px, 0)`;
    };

    const sayGhost = (sayEl: HTMLSpanElement, text: string, ms = 1800) => {
      sayEl.textContent = text;
      sayEl.style.opacity = "1";
      sayEl.style.transform = "translateY(0)";
      window.setTimeout(() => {
        sayEl.style.opacity = "0";
        sayEl.style.transform = "translateY(4px)";
      }, ms);
    };

    const hideGhost = (el: HTMLDivElement) => {
      el.style.opacity = "0";
    };

    const setRect = (el: HTMLElement, r: { left: number; top: number; width: number; height: number }) => {
      const sr = section.getBoundingClientRect();
      el.style.transform = `translate3d(${r.left - sr.left}px, ${r.top - sr.top}px, 0)`;
      el.style.width = `${r.width}px`;
      el.style.height = `${r.height}px`;
    };

    const updateScaleBox = (scale: number) => {
      word.style.transform = scale === 1 ? "" : `scale(${scale})`;
      const wr = word.getBoundingClientRect();
      setRect(box, {
        left: wr.left - 12,
        top: wr.top - 10,
        width: wr.width + 24,
        height: wr.height + 20,
      });
      const fs = parseFloat(getComputedStyle(word).fontSize);
      sizeEl.textContent = `Bricolage · ${Math.round(fs * scale)} px`;
    };

    setFrameMode(window.innerWidth < 760 ? "Mobile" : "Desktop");
    const markLen = markPath.getTotalLength();
    markPath.style.strokeDasharray = `${markLen} ${markLen}`;

    if (reduced) {
      markPath.style.strokeDashoffset = "0";
      return;
    }

    // Prepare initial hidden states matching sbwebdesign.ch ut()
    markPath.style.strokeDashoffset = String(markLen);
    gsap.set(".hero-reveal", { opacity: 0, y: 20 });
    setAccent("#121212");

    const state = { frame: 0, scale: 0.45, line: 0 };
    updateScaleBox(state.scale);

    const getFrameTarget = () => {
      const sr = section.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(section.querySelector(".hero-inner")!).paddingLeft) || 24;
      return {
        left: sr.left + pad * 0.5,
        top: sr.top + 74,
        width: sr.width - pad,
        height: sr.height - 96,
      };
    };

    const getMarkPoint = (t: number) => {
      const pt = markPath.getPointAtLength(markLen * t);
      const ctm = markPath.getScreenCTM();
      return ctm ? new DOMPoint(pt.x, pt.y).matrixTransform(ctm) : new DOMPoint(0, 0);
    };

    let introActive = true;
    const tl = gsap.timeline({
      delay: 0.65,
      onComplete: () => {
        introActive = false;
      },
    });

    // 1. Ghost A draws outer Desktop/Mobile frame
    tl.call(() => {
      const t = getFrameTarget();
      placeGhost(ghostA, t.left, t.top, true);
      frame.style.opacity = "1";
      setRect(frame, { ...t, width: 0, height: 0 });
    }, [], 0);

    tl.to(
      state,
      {
        frame: 1,
        duration: 0.8,
        ease: "power2.inOut",
        onUpdate: () => {
          const t = getFrameTarget();
          const w = t.width * state.frame;
          const h = t.height * state.frame;
          setRect(frame, { left: t.left, top: t.top, width: w, height: h });
          placeGhost(ghostA, t.left + w, t.top + h, true);
        },
      },
      0.25
    );

    // 2. Ghost B lands on wordmark
    tl.call(
      () => {
        const wr = word.getBoundingClientRect();
        placeGhost(ghostB, wr.left + wr.width * 0.56, wr.top + wr.height * 0.62, true);
        sayGhost(ghostBSay, "Bricolage, 800", 1500);
      },
      [],
      1.05
    );

    // 3. Bounding box scales wordmark from 0.45 -> 1.0
    tl.call(
      () => {
        box.style.opacity = "1";
        updateScaleBox(state.scale);
        const br = box.getBoundingClientRect();
        placeGhost(ghostA, br.right, br.bottom, true);
      },
      [],
      1.6
    );

    tl.to(
      state,
      {
        scale: 1,
        duration: 0.95,
        ease: "power2.inOut",
        onUpdate: () => {
          updateScaleBox(state.scale);
          const br = box.getBoundingClientRect();
          placeGhost(ghostA, br.right, br.bottom, true);
        },
      },
      1.85
    );

    // 4. Palette pops in & Ghost B picks #3a1fff
    tl.call(
      () => {
        const br = box.getBoundingClientRect();
        const sr = section.getBoundingClientRect();
        palette.style.transform = `translate3d(${Math.min(
          br.right - sr.left - 110,
          sr.width - 190
        )}px, ${Math.max(76, br.top - sr.top - 52)}px, 0)`;
        palette.style.opacity = "1";
        const cobaltBtn = palette.lastElementChild as HTMLElement | null;
        if (cobaltBtn) {
          const cr = cobaltBtn.getBoundingClientRect();
          placeGhost(ghostB, cr.left + cr.width / 2, cr.top + cr.height / 2, true);
        }
      },
      [],
      2.9
    );

    tl.call(
      () => {
        setAccent("#3a1fff");
        sayGhost(ghostBSay, "#3a1fff 💙", 1400);
      },
      [],
      3.35
    );

    tl.call(
      () => {
        palette.style.opacity = "0";
        box.style.opacity = "0";
        gsap.to(".hero-reveal", {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.08,
        });
      },
      [],
      3.85
    );

    // 5. Ghost A draws the orange underline stroke
    tl.call(
      () => {
        const pt = getMarkPoint(0);
        placeGhost(ghostA, pt.x, pt.y, true);
      },
      [],
      4.15
    );

    tl.to(
      state,
      {
        line: 1,
        duration: 0.8,
        ease: "power2.inOut",
        onUpdate: () => {
          markPath.style.strokeDashoffset = String(markLen * (1 - state.line));
          const pt = getMarkPoint(state.line);
          placeGhost(ghostA, pt.x, pt.y, true);
        },
      },
      4.35
    );

    // 6. Measurement guide + finish
    tl.call(
      () => {
        const wr = word.getBoundingClientRect();
        const cr = claim.getBoundingClientRect();
        const sr = section.getBoundingClientRect();
        const gx = cr.left + 40;
        guide.style.transform = `translate3d(${gx - sr.left}px, ${wr.bottom - sr.top}px, 0)`;
        guide.style.height = `${Math.max(0, cr.top - wr.bottom)}px`;
        guideLabel.textContent = String(Math.round(cr.top - wr.bottom));
        guide.style.opacity = "1";
      },
      [],
      5.2
    );

    tl.call(
      () => {
        guide.style.opacity = "0";
        frame.style.opacity = "0";
        hideGhost(ghostB);
        sayGhost(ghostASay, isTouch ? "Ready ✓" : "Done. Drag the frame 👆", 2400);
      },
      [],
      5.85
    );

    tl.call(() => hideGhost(ghostA), [], 8.0);

    // Interactive drag-to-scale bounding box (matching sbwebdesign.ch ft())
    const drag = { scale: 1 };
    let dragging = false;
    let startScale = 1;
    let startDist = 1;

    const getCenter = () => {
      const wr = word.getBoundingClientRect();
      return { x: wr.left + wr.width / 2, y: wr.top + wr.height / 2 };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || introActive) return;
      if (dragging) {
        const c = getCenter();
        const dist = Math.hypot(e.clientX - c.x, e.clientY - c.y);
        drag.scale = gsap.utils.clamp(0.38, 1.38, (startScale * dist) / startDist);
        updateScaleBox(drag.scale);
        return;
      }
      const wr = word.getBoundingClientRect();
      const near =
        e.clientX > wr.left - 40 &&
        e.clientX < wr.right + 40 &&
        e.clientY > wr.top - 40 &&
        e.clientY < wr.bottom + 40;
      if (near && box.style.opacity !== "1") {
        updateScaleBox(drag.scale);
      }
      box.style.opacity = near ? "1" : "0";
      box.style.pointerEvents = near ? "auto" : "none";
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement)?.closest("[data-handle]")) return;
      e.preventDefault();
      gsap.killTweensOf(drag);
      dragging = true;
      startScale = drag.scale;
      const c = getCenter();
      startDist = Math.max(20, Math.hypot(e.clientX - c.x, e.clientY - c.y));
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      const movedEnough = Math.abs(drag.scale - 1) > 0.06;
      gsap.to(drag, {
        scale: 1,
        duration: 1.05,
        ease: "elastic.out(1, 0.45)",
        onUpdate: () => updateScaleBox(drag.scale),
      });
      if (movedEnough) {
        const wr = word.getBoundingClientRect();
        placeGhost(ghostB, wr.right - 20, wr.top + 20, true);
        sayGhost(ghostBSay, SNAP_QUIPS[Math.floor(Math.random() * SNAP_QUIPS.length)], 2000);
        window.setTimeout(() => hideGhost(ghostB), 2100);
      }
    };

    const onSectionLeave = () => {
      if (!dragging && !introActive) {
        box.style.opacity = "0";
        box.style.pointerEvents = "none";
      }
    };

    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onSectionLeave);
    box.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    // Scrubbed Scroll Exit matching sbwebdesign.ch
    const exitTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "65% top",
        scrub: 0.4,
      },
    });
    exitTl.to(word, { yPercent: -35, opacity: 0, ease: "power1.in" }, 0);
    exitTl.to(".hero-reveal", { y: -50, opacity: 0, ease: "power1.in" }, 0.08);

    return () => {
      tl.kill();
      exitTl.kill();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onSectionLeave);
      box.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-[#f3f0e7] text-[#121212]"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(18,18,18,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,18,18,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Build Overlay Layer (matching .build in sbwebdesign.ch) */}
      <div aria-hidden="true" className="absolute inset-0 z-20 pointer-events-none">
        {/* Outer Viewport Frame */}
        <div
          ref={frameRef}
          className="absolute left-0 top-0 border border-[#3a1fff] opacity-0 transition-opacity duration-300"
        >
          <span className="absolute -left-px bottom-[calc(100%+6px)] flex items-center gap-1.5 font-mono text-[11px] text-[#3a1fff] whitespace-nowrap">
            <svg viewBox="0 0 12 12" className="w-[11px] h-[11px] fill-none stroke-current stroke-[1.2]">
              <path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" />
            </svg>
            Hero · <em className="not-italic">{frameMode}</em>
          </span>
        </div>

        {/* Wordmark Interactive Bounding Box */}
        <div
          ref={boxRef}
          className="absolute left-0 top-0 border-[1.5px] border-[#3a1fff] opacity-0 transition-opacity duration-200"
        >
          <i data-handle="nw" className="absolute -left-[6px] -top-[6px] w-[11px] h-[11px] border-[1.5px] border-[#3a1fff] bg-white cursor-nwse-resize" />
          <i data-handle="ne" className="absolute -right-[6px] -top-[6px] w-[11px] h-[11px] border-[1.5px] border-[#3a1fff] bg-white cursor-nesw-resize" />
          <i data-handle="sw" className="absolute -left-[6px] -bottom-[6px] w-[11px] h-[11px] border-[1.5px] border-[#3a1fff] bg-white cursor-nesw-resize" />
          <i data-handle="se" className="absolute -right-[6px] -bottom-[6px] w-[11px] h-[11px] border-[1.5px] border-[#3a1fff] bg-white cursor-nwse-resize" />
          <span
            ref={sizeRef}
            className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] px-2 py-0.5 rounded-[3px] bg-[#3a1fff] text-white font-mono text-[11px] whitespace-nowrap"
          />
        </div>

        {/* Floating Color Palette */}
        <div
          ref={paletteRef}
          className="absolute left-0 top-0 flex gap-2 p-2 rounded-xl bg-white shadow-[0_12px_30px_rgba(0,0,0,0.14)] opacity-0 transition-opacity duration-300"
        >
          {PALETTE.map((c) => (
            <span
              key={c}
              className={`w-6 h-6 rounded-full transition-transform ${
                accent === c ? "scale-110 ring-2 ring-offset-2 ring-[#3a1fff]" : ""
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        {/* Vertical Measurement Guide */}
        <div
          ref={guideRef}
          className="absolute left-0 top-0 w-px bg-[#ff5b2e] opacity-0 transition-opacity duration-300"
        >
          <span
            ref={guideLabelRef}
            className="absolute left-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-[#ff5b2e] text-white font-mono text-[10px]"
          />
        </div>

        {/* Two Collaborative Ghost Cursors */}
        <div
          ref={ghostARef}
          className="absolute left-0 top-0 z-30 opacity-0 transition-opacity duration-300"
        >
          <svg viewBox="0 0 22 22" className="w-5 h-5 text-[#3a1fff] drop-shadow">
            <path
              d="M3 2l15 8.2-6.6 1.6L8 18.4z"
              fill="currentColor"
              stroke="#fff"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
          <span
            ref={ghostASayRef}
            className="ml-4 -mt-1 inline-block px-2.5 py-1 rounded-full bg-[#3a1fff] text-white font-mono text-[11px] whitespace-nowrap shadow-md opacity-0 transition-all duration-200"
          />
        </div>

        <div
          ref={ghostBRef}
          className="absolute left-0 top-0 z-30 opacity-0 transition-opacity duration-300"
        >
          <svg viewBox="0 0 22 22" className="w-5 h-5 text-[#ff5b2e] drop-shadow">
            <path
              d="M3 2l15 8.2-6.6 1.6L8 18.4z"
              fill="currentColor"
              stroke="#fff"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
          <span
            ref={ghostBSayRef}
            className="ml-4 -mt-1 inline-block px-2.5 py-1 rounded-full bg-[#ff5b2e] text-white font-mono text-[11px] whitespace-nowrap shadow-md opacity-0 transition-all duration-200"
          />
        </div>
      </div>

      {/* Inner 3-row editorial layout */}
      <div className="hero-inner relative z-10 grid grid-rows-[auto_1fr_auto] h-full px-[var(--gutter)] pt-[92px] pb-7 pointer-events-none">
        {/* Top Kicker */}
        <p className="m-0 flex flex-wrap justify-between gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#55524b]">
          <span className="hero-reveal">{portfolioData.personal.role}</span>
          <span className="hero-reveal hidden sm:inline">Chennai, India · IST (UTC+5:30)</span>
        </p>

        {/* Giant Display Wordmark */}
        <div className="self-center flex items-center justify-center">
          <h1
            ref={wordRef}
            className="m-0 font-display font-extrabold text-[18vw] leading-[0.82] tracking-[-0.065em] whitespace-nowrap select-none transition-colors duration-500"
            style={{ color: accent, fontVariationSettings: '"opsz" 96' }}
          >
            pranav
          </h1>
        </div>

        {/* Bottom Claim + Scroll Cue */}
        <div className="flex flex-wrap justify-between items-end gap-6">
          <div className="hero-reveal max-w-xl">
            <p
              ref={claimRef}
              className="m-0 font-display font-bold text-[clamp(26px,3.2vw,52px)] leading-[1.02] tracking-[-0.035em] max-w-[19ch]"
            >
              AI systems built with{" "}
              <span
                className="relative inline-block text-[#3a1fff] pointer-events-auto"
                onMouseEnter={() => {
                  if (!markPathRef.current) return;
                  const len = markPathRef.current.getTotalLength();
                  if (!gsap.isTweening(markPathRef.current)) {
                    gsap.fromTo(
                      markPathRef.current,
                      { strokeDashoffset: len },
                      { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }
                    );
                  }
                }}
              >
                precision.
                <svg
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute left-[-2%] bottom-[-0.24em] w-[104%] h-[0.32em] overflow-visible"
                >
                  <path
                    ref={markPathRef}
                    d="M4 12C70 6 120 19 180 19S265 8 296 12"
                    fill="none"
                    stroke="#ff5b2e"
                    strokeWidth="7"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
            </p>
            <p className="mt-3 mb-0 font-mono text-xs sm:text-sm text-[#55524b] max-w-[58ch]">
              B.Tech AI &amp; Data Science @ Amrita Vishwa Vidyapeetham · Multimodal Vision, RAG &amp; Cloud Systems.
            </p>
          </div>

          <a
            href="#decide"
            className="hero-reveal pointer-events-auto hidden sm:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#121212] hover:text-[#3a1fff] transition-colors"
          >
            Scroll <span className="inline-block animate-nod">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
