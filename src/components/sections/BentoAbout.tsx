"use client";

import React, { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";
import {
  Award,
  GraduationCap,
  MapPin,
  Clock,
  Compass,
  TrendingUp,
} from "lucide-react";
import { motion } from "framer-motion";

export function BentoAbout() {
  const { bento } = portfolioData;
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          hour12: true,
        }).format(new Date());
        setLocalTime(timeStr);
      } catch {
        setLocalTime("8:30 PM IST");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            About & Overview
          </h2>
          <p className="mt-2 text-sm sm:text-base text-foreground/60 max-w-xl">
            A snapshot of my background, engineering philosophy, and technical track record.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Bio & Focus (Spans 2 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="md:col-span-2 rounded-2xl border border-border bg-card/60 hover:bg-card p-6 sm:p-8 flex flex-col justify-between transition-colors shadow-sm"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-accent-primary mb-3">
                <Compass className="w-4 h-4 text-accent-primary" />
                <span>Philosophy & Mission</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
                {bento.bioCard.heading}
              </h3>
              <div className="space-y-3 text-foreground/75 text-sm sm:text-base leading-relaxed">
                {bento.bioCard.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <span className="text-xs uppercase tracking-wider text-foreground/50 font-semibold block mb-3">
                Research Areas:
              </span>
              <div className="flex flex-wrap gap-2">
                {bento.bioCard.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-accent-primary/10 border border-accent-primary/20 text-indigo-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2: Impact Metrics (Spans 1 column) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-2xl border border-border bg-card/60 hover:bg-card p-6 sm:p-8 flex flex-col justify-between transition-colors shadow-sm"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-4">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Verified Milestones</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-6">
                {bento.metricsCard.title}
              </h3>

              <div className="space-y-6">
                {bento.metricsCard.metrics.map((metric, idx) => (
                  <div key={idx} className="border-b border-border/50 pb-4 last:border-b-0 last:pb-0">
                    <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                      {metric.value}
                    </div>
                    <div className="text-xs uppercase text-foreground/80 font-semibold mt-1">
                      {metric.label}
                    </div>
                    <div className="text-xs text-foreground/60 mt-1 leading-snug">
                      {metric.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 3: Education & Credentials (Spans 1 column) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-2xl border border-border bg-card/60 hover:bg-card p-6 sm:p-8 flex flex-col justify-between transition-colors shadow-sm"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 mb-4">
                <GraduationCap className="w-4 h-4 text-purple-400" />
                <span>Education & Credentials</span>
              </div>

              <div className="mb-6">
                <h4 className="text-base font-bold text-foreground">
                  {bento.educationCard.institution}
                </h4>
                <p className="text-xs text-accent-primary mt-1 font-medium">
                  {bento.educationCard.degree}
                </p>
                <p className="text-xs text-foreground/60 mt-1">
                  {bento.educationCard.year}
                </p>
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider text-foreground/50 block mb-2 font-medium">
                  Certifications:
                </span>
                <ul className="space-y-2">
                  {bento.educationCard.certifications.map((cert, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-foreground/75 flex items-start gap-2"
                    >
                      <Award className="w-3.5 h-3.5 text-accent-secondary flex-shrink-0 mt-0.5" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Location, Timezone & Availability (Spans 2 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="md:col-span-2 rounded-2xl border border-border bg-card/60 hover:bg-card p-6 sm:p-8 flex flex-col justify-between transition-colors shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>Location & Availability</span>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {bento.statusCard.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <div className="text-xs text-foreground/50 uppercase font-medium">Base Location</div>
                  <div className="text-lg font-bold text-foreground mt-1">
                    {bento.statusCard.location}
                  </div>
                  <div className="text-xs text-foreground/60 mt-0.5">
                    {bento.statusCard.timezone}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-foreground/50 uppercase font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Local Time (Chennai / IST)
                  </div>
                  <div className="text-lg font-mono font-bold text-accent-secondary mt-1">
                    {localTime || "8:30 PM IST"}
                  </div>
                  <div className="text-xs text-foreground/60 mt-0.5">
                    Available for Indian & international remote collaborations
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <span className="text-xs uppercase tracking-wider text-foreground/50 block mb-2 font-medium">
                Open To Discussions Regarding:
              </span>
              <div className="flex flex-wrap gap-2">
                {bento.statusCard.availableFor.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-xs rounded-lg border border-border bg-background/50 text-foreground/80 font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
