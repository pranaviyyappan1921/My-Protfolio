"use client";

import React, { useEffect, useState } from "react";

const WORD = "pranav";

export function Preloader() {
  const [percent, setPercent] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("pm-intro-seen") === "1";
      sessionStorage.setItem("pm-intro-seen", "1");
    } catch {
      // Ignore storage errors
    }

    if (reduced) {
      setDone(true);
      return;
    }

    const duration = seen ? 450 : 1400;
    const start = performance.now();
    let rafId = 0;
    let skipped = false;

    const skip = () => {
      skipped = true;
    };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    const tick = (now: number) => {
      const elapsed = now - start;
      const raw = skipped ? 1 : Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - raw, 2.2);
      setPercent(Math.round(eased * 100));

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        setTimeout(() => setDone(true), 420);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (done) return null;

  const emptyTop = `${Math.max(8, 92 - percent * 0.84)}%`;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] grid place-items-center bg-[#121212] text-[#f3f0e7] transition-all duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] ${
        leaving ? "opacity-0 -translate-y-4 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative select-none">
        <p className="m-0 font-display font-extrabold text-[clamp(56px,14vw,240px)] leading-none tracking-[-0.06em] whitespace-nowrap text-[#2b2b2a]">
          {WORD.split("").map((ch, i) => {
            const d = Math.abs(i - (WORD.length - 1) / 2);
            return (
              <span
                key={`base-${i}`}
                className="inline-block"
                style={{
                  animation: "loader-letter 0.85s cubic-bezier(0.16,1,0.3,1) backwards",
                  animationDelay: `${d * 0.03}s`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </p>

        <p
          className="absolute inset-0 m-0 font-display font-extrabold text-[clamp(56px,14vw,240px)] leading-none tracking-[-0.06em] whitespace-nowrap text-[#3a1fff]"
          style={{ clipPath: `inset(${emptyTop} 0 0 0)` }}
        >
          {WORD.split("").map((ch, i) => {
            const d = Math.abs(i - (WORD.length - 1) / 2);
            return (
              <span
                key={`fill-${i}`}
                className="inline-block"
                style={{
                  animation: "loader-letter 0.85s cubic-bezier(0.16,1,0.3,1) backwards",
                  animationDelay: `${d * 0.03}s`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </p>
      </div>

      <p className="absolute right-[var(--gutter)] bottom-7 m-0 font-mono text-sm tabular-nums text-[#8d897e]">
        <span className="text-[#f3f0e7]">{percent}</span>%
      </p>
    </div>
  );
}
