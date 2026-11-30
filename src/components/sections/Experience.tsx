"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Calendar, MapPin, ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export function Experience() {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Work Experience & Education
          </h2>
          <p className="mt-2 text-sm sm:text-base text-foreground/60 max-w-xl">
            A track record of hands-on internship experience, hackathon honors, and academic foundations.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-border space-y-10">
          {/* Work Experience */}
          {experience.map((item, idx) => (
            <motion.div
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative group"
            >
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex items-center justify-center w-5 h-5 rounded-full bg-card border-2 border-accent-primary text-accent-primary group-hover:scale-125 transition-transform duration-200">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" />
              </div>

              <div className="rounded-2xl border border-border bg-card/60 hover:bg-card p-6 sm:p-7 transition-colors shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      {item.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-semibold text-accent-primary">
                        {item.company}
                      </span>
                      <span className="text-xs text-foreground/40">•</span>
                      <span className="text-xs text-foreground/60 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-border bg-background/50 text-foreground/75">
                      <Calendar className="w-3 h-3 text-foreground/50" />
                      {item.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {item.highlights.map((bullet, bulletIdx) => (
                    <li
                      key={bulletIdx}
                      className="text-sm text-foreground/80 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent-primary/70 mt-2" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {item.skills && (
                  <div className="mt-5 pt-4 border-t border-border flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-md border border-border/80 bg-background/40 text-foreground/70 font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Education */}
          {education.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex items-center justify-center w-5 h-5 rounded-full bg-card border-2 border-purple-400 text-purple-400 group-hover:scale-125 transition-transform duration-200">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              </div>

              <div className="rounded-2xl border border-border bg-card/60 hover:bg-card p-6 sm:p-7 transition-colors shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      {edu.institution}
                    </h3>
                    <div className="text-sm text-accent-primary font-medium mt-0.5">
                      {edu.degree}
                    </div>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-border bg-background/50 text-foreground/75">
                      <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                      {edu.period}
                    </span>
                  </div>
                </div>

                {edu.honors && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-3">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    {edu.honors}
                  </div>
                )}

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="mt-2 space-y-2">
                    {edu.highlights.map((bullet, bulletIdx) => (
                      <li
                        key={bulletIdx}
                        className="text-sm text-foreground/80 flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-purple-400/70 mt-2" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
