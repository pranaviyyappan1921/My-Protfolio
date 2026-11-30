"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import {
  Mail,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Clock,
  MapPin,
  Github,
  Linkedin,
} from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  const { personal, contact } = portfolioData;

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!formState.name || !formState.email || !formState.message) {
      setFormError("Please fill out your name, email, and message.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      const mailtoSubject = encodeURIComponent(
        formState.subject || `Inquiry from ${formState.name}`
      );
      const mailtoBody = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      window.location.href = `mailto:${personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    }, 600);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {contact.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-foreground/70 leading-relaxed">
            {contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
          {/* Left Column: Direct Inquiries (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="md:col-span-2 rounded-2xl border border-border bg-card/60 p-6 sm:p-7 space-y-6"
          >
            <div>
              <h3 className="text-lg font-bold text-foreground mb-1">
                Direct Contact
              </h3>
              <p className="text-xs text-foreground/60 leading-relaxed">
                {contact.emailPrompt}
              </p>
            </div>

            {/* Email Copy Card */}
            <div className="p-3.5 rounded-xl border border-border bg-background/50 flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-foreground/80 truncate">
                {personal.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-card-hover text-xs font-medium text-foreground transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-accent-primary"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-foreground/70" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Response Time & Office Notice */}
            <div className="p-4 rounded-xl border border-accent-primary/20 bg-accent-primary/5 text-xs text-foreground/75 space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-accent-primary">
                <Clock className="w-3.5 h-3.5" />
                Response Time
              </div>
              <p className="leading-relaxed">
                {contact.officeHoursNotice}
              </p>
            </div>

            {/* Social Links */}
            <div>
              <span className="text-xs uppercase text-foreground/50 block mb-2 font-medium">
                Profiles
              </span>
              <div className="flex flex-col space-y-1.5">
                {personal.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-foreground/75 hover:text-accent-primary transition-colors flex items-center justify-between py-1"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-foreground/40" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:col-span-3 rounded-2xl border border-border bg-card/60 p-6 sm:p-8"
          >
            {submitSuccess ? (
              <div className="py-12 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Message Ready</h3>
                <p className="text-sm text-foreground/70 max-w-sm mx-auto">
                  Thank you, {formState.name}. Your email draft has been generated. I look forward to connecting with you.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitSuccess(false);
                    setFormState({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-4 px-4 py-2 text-xs font-medium rounded-lg border border-border bg-card hover:bg-card-hover text-foreground transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  Send a Message
                </h3>

                {formError && (
                  <div className="p-3 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-foreground/70 mb-1"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background/60 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-accent-primary transition-all placeholder:text-foreground/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-foreground/70 mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background/60 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-accent-primary transition-all placeholder:text-foreground/30"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-medium text-foreground/70 mb-1"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Internship opportunity / Project inquiry"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background/60 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-accent-primary transition-all placeholder:text-foreground/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-foreground/70 mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Tell me about what you are building..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background/60 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-accent-primary transition-all placeholder:text-foreground/30 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-accent-primary to-indigo-600 hover:from-accent-primary/90 hover:to-indigo-500 text-white font-medium text-sm shadow-glow transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
