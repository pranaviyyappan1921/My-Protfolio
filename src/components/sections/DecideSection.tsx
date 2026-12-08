"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  { label: "Hypothesis" },
  { label: "Size" },
  { label: "Weight" },
  { label: "Spacing" },
  { label: "Colour" },
  { label: "Shipped ✓" },
];

export function DecideSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const dimsRef = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const keyRef = useRef<HTMLSpanElement>(null);
  const underlineSvgRef = useRef<SVGSVGElement>(null);

  const sizeValRef = useRef<HTMLElement>(null);
  const weightValRef = useRef<HTMLElement>(null);
  const spacingValRef = useRef<HTMLElement>(null);
  const lhValRef = useRef<HTMLElement>(null);
  const colorValRef = useRef<HTMLElement>(null);
  const colorSwatchRef = useRef<HTMLElement>(null);
  const detailValRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const board = boardRef.current;
    const text = textRef.current;
    const frame = frameRef.current;
    const dims = dimsRef.current;
    const numEl = numRef.current;
    const labelEl = labelRef.current;
    const keyEl = keyRef.current;
    const svgEl = underlineSvgRef.current;

    if (!section || !pin || !board || !text || !frame || !dims || !numEl || !labelEl || !keyEl || !svgEl) {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = gsap.parseEase("power2.inOut");
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const getMaxFs = () => {
      const bw = board.getBoundingClientRect().width;
      return Math.min(Math.max(26, bw * 0.082), 88);
    };

    const applyProgress = (p: number) => {
      const maxFs = getMaxFs();
      const s = [0, 1, 2, 3, 4].map((q) => ease(gsap.utils.clamp(0, 1, p * 5 - q)));

      const fs = lerp(18, maxFs, s[0]);
      const wght = lerp(400, 790, s[1]);
      const ls = lerp(0, -0.045, s[2]);
      const lh = lerp(lerp(1.5, 1.12, s[0]), 0.96, s[2]);
      const boardBg = gsap.utils.interpolate("#ffffff", "#f3f0e7", s[3]);
      const keyColor = gsap.utils.interpolate("#121212", "#3a1fff", s[3]);
      const draw = s[4];

      text.style.fontSize = `${fs.toFixed(2)}px`;
      text.style.fontWeight = `${Math.round(wght)}`;
      text.style.letterSpacing = `${ls.toFixed(4)}em`;
      text.style.lineHeight = `${lh.toFixed(3)}`;
      text.style.fontVariationSettings = `"opsz" ${Math.min(96, Math.max(12, fs * 0.75)).toFixed(0)}`;

      board.style.backgroundColor = boardBg;
      keyEl.style.color = keyColor;
      svgEl.style.clipPath = `inset(-50% ${(1 - draw) * 100}% -50% 0)`;

      // Update live inspector readouts
      if (sizeValRef.current) sizeValRef.current.textContent = String(Math.round(fs));
      if (weightValRef.current) weightValRef.current.textContent = String(Math.round(wght / 10) * 10);
      if (spacingValRef.current) spacingValRef.current.textContent = `${(ls * 100).toFixed(1)}%`;
      if (lhValRef.current) lhValRef.current.textContent = `${Math.round(lh * 100)}%`;
      if (colorValRef.current) colorValRef.current.textContent = s[3] > 0.5 ? "#3A1FFF" : "#121212";
      if (colorSwatchRef.current) colorSwatchRef.current.style.backgroundColor = keyColor;
      if (detailValRef.current) detailValRef.current.textContent = draw > 0.5 ? "On" : "Off";

      const stageIdx = Math.min(5, Math.round(p * 5));
      numEl.textContent = `0${stageIdx}`;
      labelEl.textContent = STAGES[stageIdx].label;

      // Update bounding frame around text
      const tr = text.getBoundingClientRect();
      const br = board.getBoundingClientRect();
      frame.style.transform = `translate3d(${tr.left - br.left - 8}px, ${tr.top - br.top - 6}px, 0)`;
      frame.style.width = `${tr.width + 16}px`;
      frame.style.height = `${tr.height + 12}px`;
      dims.textContent = `${Math.round(tr.width)} × ${Math.round(tr.height)}`;
    };

    if (reduced) {
      applyProgress(1);
      return;
    }

    applyProgress(0);

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      pin: pin,
      scrub: true,
      onUpdate: (self) => applyProgress(self.progress),
    });

    const onResize = () => applyProgress(st.progress);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      st.kill();
    };
  }, []);

  return (
    <section
      id="decide"
      ref={sectionRef}
      className="relative bg-[#121212] text-[#f3f0e7] h-[280vh]"
    >
      <div
        ref={pinRef}
        className="h-[100svh] flex flex-col justify-center px-[var(--gutter)] py-8 overflow-hidden"
      >
        {/* Top bar */}
        <header className="flex flex-wrap justify-between items-baseline gap-4 mb-4">
          <p className="eyebrow !m-0 !text-[#8d897e]">How I Engineer</p>
          <p className="m-0 font-mono text-xs text-[#8d897e]">
            Decision <b ref={numRef} className="text-white">00</b>/05{" "}
            <span
              ref={labelRef}
              className="ml-2 px-2.5 py-1 rounded-full bg-[#3a1fff] text-white"
            >
              Hypothesis
            </span>
          </p>
        </header>

        {/* Canvas + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-5 min-h-0">
          {/* Artboard */}
          <div
            ref={boardRef}
            className="relative flex items-center min-h-[260px] sm:min-h-[340px] mt-5 p-6 sm:p-10 lg:p-14 bg-white text-[#121212] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          >
            <p
              aria-hidden="true"
              className="absolute left-0 -top-6 flex items-center gap-1.5 m-0 font-mono text-[11px] text-[#c9c5ba]"
            >
              <svg viewBox="0 0 12 12" className="w-[11px] h-[11px] fill-none stroke-current stroke-[1.2]">
                <path d="M3.5 1v10M8.5 1v10M1 3.5h10M1 8.5h10" />
              </svg>
              <span>Manifest</span>
              <span className="text-[#8d897e]">· Desktop 1440</span>
            </p>

            {/* Live tracking frame */}
            <div
              ref={frameRef}
              aria-hidden="true"
              className="absolute left-0 top-0 z-10 border-[1.5px] border-[#3a1fff] pointer-events-none"
            >
              <i className="absolute -left-[5px] -top-[5px] w-[9px] h-[9px] border-[1.5px] border-[#3a1fff] bg-white" />
              <i className="absolute -right-[5px] -top-[5px] w-[9px] h-[9px] border-[1.5px] border-[#3a1fff] bg-white" />
              <i className="absolute -left-[5px] -bottom-[5px] w-[9px] h-[9px] border-[1.5px] border-[#3a1fff] bg-white" />
              <i className="absolute -right-[5px] -bottom-[5px] w-[9px] h-[9px] border-[1.5px] border-[#3a1fff] bg-white" />
              <span
                ref={dimsRef}
                className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+8px)] px-2 py-0.5 rounded-[3px] bg-[#3a1fff] text-white font-mono text-[10px] whitespace-nowrap"
              />
            </div>

            <h2 ref={textRef} className="relative m-0 w-fit max-w-full font-display text-[#121212]">
              An AI system is a thousand small decisions. I engineer every one{" "}
              <span ref={keyRef} className="relative whitespace-nowrap">
                by hand
                <svg
                  ref={underlineSvgRef}
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute left-[-2%] bottom-[-0.12em] w-[104%] h-[0.28em] overflow-visible"
                >
                  <path
                    d="M4 16 C 60 6, 120 22, 180 12 S 270 8, 296 14"
                    fill="none"
                    stroke="#ff5b2e"
                    strokeWidth="5"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
              .
            </h2>
          </div>

          {/* Right Inspector Panel */}
          <aside className="mt-0 lg:mt-5 bg-[#1b1b1a] border border-white/10 p-5 font-mono text-xs flex flex-col justify-between gap-4">
            <div>
              <p className="m-0 pb-3 border-b border-white/10 text-white font-semibold flex items-center gap-2">
                <span className="inline-flex w-5 h-5 items-center justify-center rounded bg-[#3a1fff] text-[10px]">
                  T
                </span>
                Manifest
              </p>

              <p className="mt-4 mb-2 text-[10px] uppercase tracking-wider text-[#8d897e]">
                Typography
              </p>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Font</span>
                  <b className="text-white font-normal">Bricolage</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Size</span>
                  <b ref={sizeValRef} className="text-white font-normal">18</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Weight</span>
                  <b ref={weightValRef} className="text-white font-normal">400</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Tracking</span>
                  <b ref={spacingValRef} className="text-white font-normal">0.0%</b>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d897e]">Leading</span>
                  <b ref={lhValRef} className="text-white font-normal">150%</b>
                </div>
              </div>

              <p className="mt-4 mb-2 text-[10px] uppercase tracking-wider text-[#8d897e]">
                Colour
              </p>
              <div className="flex justify-between items-center">
                <span className="text-[#8d897e] flex items-center gap-2">
                  <i ref={colorSwatchRef} className="inline-block w-3 h-3 rounded-sm bg-[#121212]" />
                  Accent
                </span>
                <b ref={colorValRef} className="text-white font-normal">#121212</b>
              </div>

              <p className="mt-4 mb-2 text-[10px] uppercase tracking-wider text-[#8d897e]">
                Details
              </p>
              <div className="flex justify-between">
                <span className="text-[#8d897e]">Underline</span>
                <b ref={detailValRef} className="text-[#ff5b2e] font-normal">Off</b>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
