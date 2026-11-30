"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import {
  Printer,
  ArrowLeft,
  Plus,
  Copy,
  CheckCircle2,
  ShieldCheck,
  HelpCircle,
  Upload,
  Trash2,
  Edit2,
  ChevronUp,
  ChevronDown,
  RotateCcw,
  Sparkles,
  X,
  FileCheck,
  SlidersHorizontal,
} from "lucide-react";

export interface ATSProject {
  id: string;
  title: string;
  roleOrCategory: string;
  technologies: string;
  bullets: string[];
  selected: boolean;
}

// 100% Combined projects from both Internshala & FlowCV resumes
const COMBINED_RESUME_PROJECTS: ATSProject[] = [
  {
    id: "mindmatrix",
    title: "MindMatrix Navigator – Student Stress Support Navigator",
    roleOrCategory: "2nd Prize Winner @ Amrita LLM Hackathon",
    technologies: "Python, LLMs, Hankel Matrices, DMD, NLP, Flask, Streamlit",
    bullets: [
      "Secured 2nd Prize at the Amrita LLM Hackathon for developing an intelligent student stress support and crisis triage navigator.",
      "Engineered mathematical behavioral tracking using Hankel Matrices and Dynamic Mode Decomposition (DMD) to compute real-time stability indices.",
      "Implemented fine-tuned LLM conversational triage protocols to detect mental health distress, recommend personalized coping resources, and route emergency institutional support.",
    ],
    selected: true,
  },
  {
    id: "visca-barca",
    title: "VISCA BARCA – Possession Tracking via Automatic Tracking",
    roleOrCategory: "More than a Hack 2027 • Sports Analytics & Kinematics",
    technologies: "Python, Kinematic Modeling, Viterbi Algorithm, Spatial Vector Analysis, Tracking Data",
    bullets: [
      "Co-developed deterministic possession tracking pipeline analyzing 199,319 tactical frames (FC Barcelona vs Athletic Club) for More than a Hack 2027.",
      "Architected 3-state Gated Viterbi Decoding algorithm constraining state transitions to verified spatial control windows (< 1.5m for >= 0.5s) and Smart Tagging restarts.",
      "Engineered multi-cue dead-ball detection combining ball velocity vectors, player proximity thresholds, and acceleration derivatives, executing in under 60 seconds.",
    ],
    selected: true,
  },
  {
    id: "heritage-ai",
    title: "Heritage AI – Ancient Tamil Manuscript Translation",
    roleOrCategory: "Computer Vision & Multimodal AI",
    technologies: "Python, OpenCV, Gemini Multimodal API, Speech-to-Text, Streamlit",
    bullets: [
      "Architected digital preservation platform to scan, clean, and segment damaged palm-leaf manuscripts using OpenCV adaptive thresholding and morphological filters.",
      "Integrated Gemini Multimodal Vision API for archaic Tamil character recognition, contextual semantic comprehension, and multilingual translation.",
      "Engineered real-time speech synthesis layer to generate spoken audio narration, expanding historical research accessibility for historians and linguists.",
    ],
    selected: true,
  },
  {
    id: "docqa",
    title: "DocQA – RAG-Based Document Question Answering System",
    roleOrCategory: "Retrieval-Augmented Generation",
    technologies: "Python, LangChain, Sentence Transformers, HNSW Indexing, Streamlit",
    bullets: [
      "Developed enterprise document question-answering system supporting multi-page PDF, DOCX, and TXT files with zero hallucinations.",
      "Engineered sub-second semantic retrieval using dense sentence embeddings and Hierarchical Navigable Small World (HNSW) vector indexing.",
      "Implemented deterministic citation attribution mapping every generated response back to verifiable source document pages and paragraphs.",
    ],
    selected: true,
  },
  {
    id: "cloud-assistant",
    title: "Cloud-Based AI Multimodal Assistant",
    roleOrCategory: "Cloud Computing & Microsoft Azure",
    technologies: "Python, Flask, Gemini API, Microsoft Azure App Services, Azure Blob Storage, Speech-to-Text",
    bullets: [
      "Built and deployed scalable conversational AI platform on Microsoft Azure with automated session caching and cloud blob storage.",
      "Integrated multi-format document/PDF analysis, dynamic model switching, and real-time audio voice input for hands-free querying.",
    ],
    selected: true,
  },
  {
    id: "plant-disease",
    title: "Plant Disease Detection System",
    roleOrCategory: "Deep Learning & Computer Vision",
    technologies: "Python, TensorFlow/Keras, MobileNetV2, OpenCV, Streamlit",
    bullets: [
      "Developed automated crop disease diagnostic system utilizing transfer learning with MobileNetV2 to identify pathologies from plant leaf imagery.",
      "Trained deep convolutional neural networks in TensorFlow/Keras on plant disease datasets, achieving high classification precision for early disease prevention.",
      "Deployed an interactive Streamlit web dashboard providing instant image diagnosis, confidence scoring, and agricultural remedies.",
    ],
    selected: true,
  },
  {
    id: "quantum-stego",
    title: "Secure Quantum Image Steganography",
    roleOrCategory: "Quantum Computing & Information Security",
    technologies: "Python, Qiskit, Quantum Circuits, PSNR/SSIM, NumPy",
    bullets: [
      "Formulated quantum image steganography protocol embedding secret images inside carrier images using Novel Enhanced Quantum Representation (NEQR) and Quantum Least Significant Bit (LSB) substitution.",
      "Implemented quantum circuits in Python with Qiskit, utilizing quantum logic gates for information embedding and extraction.",
      "Evaluated image fidelity via PSNR and SSIM metrics, analyzing quantum circuit gate counts and circuit depths.",
    ],
    selected: true,
  },
  {
    id: "ipl-analysis",
    title: "IPL Cricket Data Analytics",
    roleOrCategory: "Data Science & Exploratory Analytics",
    technologies: "Python, Pandas, NumPy, Matplotlib, Seaborn",
    bullets: [
      "Performed comprehensive end-to-end data analytics on Indian Premier League (IPL) cricket datasets to extract strategic performance patterns.",
      "Analyzed team and player performance metrics, venue toss dynamics, and match scoring trends across multiple seasons.",
      "Created publication-quality data visualizations using Matplotlib and Seaborn to translate complex statistical distributions into intuitive visual insights.",
    ],
    selected: true,
  },
  {
    id: "fire-margin-nasa",
    title: "Fire-Margin – Evidence-Graded NASA Microgravity Combustion Safety",
    roleOrCategory: "NASA Space Apps Challenge 2026 • Aerospace Analytics",
    technologies: "Python, NASA PSI Database, Microgravity Analytics, Conformal Prediction",
    bullets: [
      "Developed evidence-graded fire safety and microgravity combustion diagnostic platform for lunar/Mars habitat atmospheres (34% O2, 0.558 atm).",
      "Analyzed 24 NASA microgravity combustion investigations from public PSI repository data, uncovering 80% disruption rates in FLEX tests at O2 >= 25%.",
      "Engineered interactive flame outcome predictor with conformal prediction intervals and empirical experiment recommendation ranking.",
    ],
    selected: true,
  },
  {
    id: "one-copy",
    title: "One Copy – Idempotent Form Submission & Distributed Recovery Platform",
    roleOrCategory: "Toggle Wars Track 01 • Distributed Systems & A/B Testing",
    technologies: "Python, FastAPI, Next.js, PostgreSQL, Neon, Flagsmith Cloud, Vercel",
    bullets: [
      "Architected high-reliability submission recovery platform resolving 11:59 PM deadline network drop failure modes in grant and contest portals.",
      "Conducted live Flagsmith production A/B experiment (919) evaluating 60-second single-entry recovery rates versus duplicate submission reduction.",
      "Deployed resilient multi-tier cloud infrastructure across Vercel, Render backend microservices, and Neon serverless PostgreSQL.",
    ],
    selected: true,
  },
  {
    id: "air-aware-ai",
    title: "AirAware AI – Urban Environmental Telemetry & Health Assistant",
    roleOrCategory: "Hack2Skill PromptWars • Generative AI & Telemetry",
    technologies: "JavaScript, Open-Meteo API, Google Gemini AI, Vercel Serverless, Chart.js",
    bullets: [
      "Engineered full-stack urban air quality application pairing live Open-Meteo atmospheric telemetry with Google Gemini AI for personalized health advice.",
      "Built interactive dashboard featuring dual-standard US/European AQI gauges, 12-hour forecasting, and 6-pollutant breakdown (PM2.5, PM10, NO2, O3, CO, SO2).",
      "Integrated secure Vercel serverless API endpoints with rule-based fallback for low-emission lifestyle and indoor ventilation guidance.",
    ],
    selected: true,
  },
];

// Helper to transform raw text into action-verb driven ATS bullets
function formatDescriptionToATS(rawText: string, projectName: string): string[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const rawBullets: string[] = [];

  if (lines.length > 1) {
    for (const line of lines) {
      const clean = line.replace(/^[•\-\*\d\.\)]\s*/, "").trim();
      if (clean.length > 5) rawBullets.push(clean);
    }
  } else {
    const sentences = rawText
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 12);

    if (sentences.length > 0) {
      rawBullets.push(...sentences);
    } else {
      rawBullets.push(rawText.trim());
    }
  }

  const actionVerbs = [
    "Architected",
    "Engineered",
    "Developed",
    "Implemented",
    "Designed",
    "Formulated",
    "Optimized",
    "Deployed",
    "Integrated",
    "Streamlined",
    "Spearheaded",
  ];

  return rawBullets.map((bullet, idx) => {
    let clean = bullet.trim();
    clean = clean.replace(/^(i\s+built|i\s+made|i\s+developed|i\s+created|in\s+this\s+project\s+i|we\s+developed|we\s+built|we\s+made)\s+/i, "");
    
    const firstWord = clean.split(/\s+/)[0];
    const endsWithEd = /ed$/i.test(firstWord) || /built|designed|led|ran|crafted|trained/i.test(firstWord);

    if (!endsWithEd) {
      const chosenVerb = actionVerbs[idx % actionVerbs.length];
      clean = `${chosenVerb} ${clean.charAt(0).toLowerCase() + clean.slice(1)}`;
    } else {
      clean = clean.charAt(0).toUpperCase() + clean.slice(1);
    }

    if (!/[.!?]$/.test(clean)) {
      clean += ".";
    }

    return clean;
  });
}

export default function ResumePage() {
  const [atsProjects, setAtsProjects] = useState<ATSProject[]>(COMBINED_RESUME_PROJECTS);
  const [targetLayout, setTargetLayout] = useState<"1-page" | "master">("master");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  // Form states for project modal
  const [projectTitle, setProjectTitle] = useState("");
  const [projectCategory, setProjectCategory] = useState("");
  const [projectTech, setProjectTech] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);
  const [showATSGuide, setShowATSGuide] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // LocalStorage persistence
  useEffect(() => {
    try {
      const saved = localStorage.getItem("pm_combined_ats_resume_projects_v4");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAtsProjects(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const saveProjects = (newProjects: ATSProject[]) => {
    setAtsProjects(newProjects);
    try {
      localStorage.setItem("pm_combined_ats_resume_projects_v4", JSON.stringify(newProjects));
    } catch {
      // ignore
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleOpenAddModal = () => {
    setEditingProjectId(null);
    setProjectTitle("");
    setProjectCategory("");
    setProjectTech("");
    setProjectDescription("");
    setModalOpen(true);
  };

  const handleOpenEditModal = (project: ATSProject) => {
    setEditingProjectId(project.id);
    setProjectTitle(project.title);
    setProjectCategory(project.roleOrCategory);
    setProjectTech(project.technologies);
    setProjectDescription(project.bullets.join("\n"));
    setModalOpen(true);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm("Remove this project from your ATS resume?")) {
      const filtered = atsProjects.filter((p) => p.id !== id);
      saveProjects(filtered);
    }
  };

  const handleToggleProject = (id: string) => {
    const updated = atsProjects.map((p) =>
      p.id === id ? { ...p, selected: !p.selected } : p
    );
    saveProjects(updated);
  };

  const handleApplyPreset = (preset: "1-page" | "master") => {
    setTargetLayout(preset);
    if (preset === "1-page") {
      // Select top 4 core projects for strict 1-page fit
      const updated = atsProjects.map((p, idx) => ({
        ...p,
        selected: idx < 4,
      }));
      saveProjects(updated);
      setCopiedNotification("Switched to 1-Page Focus (Top 4 Projects)");
    } else {
      // Select all 7 projects
      const updated = atsProjects.map((p) => ({
        ...p,
        selected: true,
      }));
      saveProjects(updated);
      setCopiedNotification("Switched to Full Master Resume (All 7 Projects)");
    }
    setTimeout(() => setCopiedNotification(null), 2500);
  };

  const handleMoveProject = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= atsProjects.length) return;

    const copy = [...atsProjects];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;
    saveProjects(copy);
  };

  const handleResetDefaults = () => {
    if (confirm("Reset technical projects to the verified combined list from both resumes?")) {
      saveProjects(COMBINED_RESUME_PROJECTS);
      setCopiedNotification("Restored 100% combined verified projects!");
      setTimeout(() => setCopiedNotification(null), 2500);
    }
  };

  // Handle file upload (.txt, .md, .json)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      const baseName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
      if (!projectTitle) {
        setProjectTitle(baseName.charAt(0).toUpperCase() + baseName.slice(1));
      }
      setProjectDescription(text);
    };
    reader.readAsText(file);
  };

  const handleSaveProjectModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || !projectDescription.trim()) return;

    const formattedBullets = formatDescriptionToATS(projectDescription, projectTitle);

    if (editingProjectId) {
      const updated = atsProjects.map((p) => {
        if (p.id === editingProjectId) {
          return {
            ...p,
            title: projectTitle.trim(),
            roleOrCategory: projectCategory.trim() || "Technical Project",
            technologies: projectTech.trim() || "Python, Machine Learning",
            bullets: formattedBullets,
          };
        }
        return p;
      });
      saveProjects(updated);
      setCopiedNotification("Project updated successfully!");
    } else {
      const newProject: ATSProject = {
        id: `proj-${Date.now()}`,
        title: projectTitle.trim(),
        roleOrCategory: projectCategory.trim() || "Applied AI Project",
        technologies: projectTech.trim() || "Python, Machine Learning",
        bullets: formattedBullets,
        selected: true,
      };
      saveProjects([newProject, ...atsProjects]);
      setCopiedNotification("New project formatted & added!");
    }

    setTimeout(() => setCopiedNotification(null), 2500);
    setModalOpen(false);
  };

  // Visible projects according to checkbox selection
  const visibleProjects = atsProjects.filter((p) => p.selected);

  // Copy full resume as plain-text for ATS application portals (Workday, Greenhouse, Taleo)
  const handleCopyPlainText = () => {
    const plainText = `
IV. PRANAV MOORTHY
Chennai, Tamil Nadu, India | +91 8778542265 | pranaviyyappan1921@gmail.com
LinkedIn: https://linkedin.com/in/pranavmoorthy | GitHub: https://github.com/pranaviyyappan1921 | LeetCode: https://leetcode.com/u/pranaviyyappan1921

PROFESSIONAL SUMMARY
Undergraduate AI & Data Science Engineer at Amrita Vishwa Vidyapeetham with proven technical experience in machine learning, computer vision, full-stack web applications, and cloud architecture. Co-author of empirical research on zero-day attack detection and Bayesian uncertainty quantification; 2nd Prize Winner at the Amrita LLM Hackathon with internship experience at SD Innovations.
Research Areas: Bayesian Deep Learning, Uncertainty Quantification (UQ), Zero-Day Intrusion Detection, Out-of-Distribution (OOD) Detection, Explainable AI (XAI & Attribution Posteriors), ML Benchmark Validity.

RESEARCH & PUBLICATIONS
Zero-Days That Aren't: Benchmark Near-Duplicates Reverse the Evidence on Uncertainty and Explanation Signals for Novel-Attack Detection
• Audited leave-one-attack-family-out protocols across UNSW-NB15 and CIC-IDS2017, proving 77–85% of held-out zero-day flows are near-duplicates of known training traffic carrying conflicting labels.
• Formulated mathematical proof showing duplicated vectors force mutual information to vanish (Θ(1/n)) while predictive entropy stays high, causing false detector rankings.
• Demonstrated detector ranking reversal across 20 folds where mutual information achieves 0.898 AUROC on genuinely novel flows, beating predictive entropy on 20/20 folds.
• Derived Attribution-Posterior theory decomposing total attribution variance into predictive variance and scale-free Explanation Shape Uncertainty (ESU).

EDUCATION
Amrita Vishwa Vidyapeetham | Nagercoil / Coimbatore, Tamil Nadu, India
Bachelor of Technology (B.Tech) in Artificial Intelligence & Data Science (AID) | 08/2024 – 2028

TECHNICAL SKILLS
- Programming Languages: Python, Java, C, JavaScript, SQL, HTML5, CSS3, MATLAB
- AI & Machine Learning: OpenCV, TensorFlow/Keras, PyTorch, Generative AI / LLMs, RAG, MobileNetV2, Sentence Transformers, NumPy, Pandas, Data Visualization
- Web & Cloud Technologies: Flask, Streamlit, React, Next.js, Microsoft Azure Cloud Services, Azure Blob Storage, Google Cloud Analytics, REST APIs
- Tools & Methodologies: Linux, Git, GitHub Actions, Docker, Qiskit (Quantum Computing), HNSW Indexing, Internet of Things (IoT)

PROFESSIONAL EXPERIENCE
SD Innovations Pvt. Ltd. | Chennai, Tamil Nadu, India
Front-End Development & Data Science Intern | 11/2025 – 12/2025
• Developed responsive, user-friendly web pages and dashboards using HTML5, CSS3, and JavaScript, improving layout structure, accessibility, and cross-device performance.
• Formulated and executed practical data science pipelines for data cleaning, preprocessing, exploratory data analysis, and predictive model evaluation.
• Integrated RESTful API microservices to stream model inference data into client front-end interfaces, collaborating in an agile team environment.

KEY TECHNICAL PROJECTS
${visibleProjects
  .map(
    (p) =>
      `${p.title.toUpperCase()} [${p.roleOrCategory}]
Technologies: ${p.technologies}
${p.bullets.map((b) => `• ${b}`).join("\n")}`
  )
  .join("\n\n")}

HONORS & AWARDS
• 2nd Prize Winner – LLM Hackathon (MindMatrix Navigator), Amrita Vishwa Vidyapeetham, Nagercoil (Aug 2026)
• Finalist – TN Startup Thoothukudi (2026)
• Participant – Google DeepMind Challenge
• Participant – NASA International Space Apps Challenge

CERTIFICATIONS
• NPTEL Elite Certification – Deep Learning (IIT / SWAYAM)
• NPTEL Certification – Introduction to Internet of Things (IoT)
• Google Cloud Professional Certificate – Google Cloud Data Analytics

LANGUAGES
• English (Professional / Fluent), Tamil (Native), Telugu (Conversational)
    `.trim();

    navigator.clipboard.writeText(plainText);
    setCopiedNotification("ATS Plain-Text Copied to Clipboard!");
    setTimeout(() => setCopiedNotification(null), 2500);
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 selection:bg-indigo-500/30">
      {/* Top Controls Bar (Hidden during print) */}
      <header className="print:hidden sticky top-0 z-40 bg-neutral-950/95 border-b border-white/[0.08] backdrop-blur-md py-3 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Back & Title */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>

            <span className="hidden sm:inline-block w-px h-4 bg-neutral-700" />

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Combined Dual-PDF ATS Resume • 100% Scannable</span>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center flex-wrap gap-2">
            {/* 1-Page vs Master toggle */}
            <div className="inline-flex rounded-lg bg-neutral-800 p-0.5 border border-neutral-700 text-xs">
              <button
                type="button"
                onClick={() => handleApplyPreset("1-page")}
                className={`px-3 py-1 rounded-md transition-all font-medium ${
                  targetLayout === "1-page"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                1-Page Focus (4 Projects)
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset("master")}
                className={`px-3 py-1 rounded-md transition-all font-medium ${
                  targetLayout === "master"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Master Resume (All 7)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowATSGuide(!showATSGuide)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-300 hover:text-white bg-neutral-800/80 hover:bg-neutral-800 transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>ATS Guide</span>
            </button>

            <button
              type="button"
              onClick={handleCopyPlainText}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 transition-colors"
              title="Copy clean plain text for Greenhouse, Lever, and Workday application forms"
            >
              <Copy className="w-3.5 h-3.5 text-neutral-400" />
              <span>Copy ATS Text</span>
            </button>

            <button
              type="button"
              onClick={handleOpenAddModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-sm active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Upload / Paste Project</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-black hover:bg-neutral-200 transition-all shadow-sm active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Download PDF</span>
            </button>
          </div>
        </div>

        {/* ATS Score Explainer Drawer */}
        {showATSGuide && (
          <div className="max-w-6xl mx-auto mt-3 pt-3 border-t border-neutral-800 text-xs text-neutral-300 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <span className="font-semibold text-white block mb-0.5">1. Single-Column Harvard Standard</span>
              Top-to-bottom layout with zero tables, floating columns, or multi-box splits that fail in Workday & Taleo scanners.
            </div>
            <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <span className="font-semibold text-white block mb-0.5">2. Combined Dual-PDF Verification</span>
              Merges 100% of verified data from your Internshala and FlowCV resumes into one unified, impact-driven master format.
            </div>
            <div className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <span className="font-semibold text-white block mb-0.5">3. Tailored Job Application</span>
              Use the project checkboxes below to select specific projects matching any job description before printing or copying.
            </div>
          </div>
        )}
      </header>

      {/* Floating Notification */}
      {copiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-800 text-white border border-neutral-700 shadow-2xl text-xs font-medium animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{copiedNotification}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-10 print:p-0 print:max-w-none">
        {/* Banner with quick info & Project Selector (Hidden in print) */}
        <div className="print:hidden mb-6 space-y-3 p-4 rounded-xl bg-neutral-800/60 border border-neutral-700/60">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Combined ATS Resume (Internshala + FlowCV)
                </h2>
                <p className="text-xs text-neutral-400">
                  {visibleProjects.length} of {atsProjects.length} projects currently active. Check or uncheck projects to tailor for each application.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-neutral-400 hover:text-white hover:bg-neutral-700/60 transition-colors"
                title="Reset to default combined project list"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Verified Defaults</span>
              </button>
            </div>
          </div>

          {/* Quick Project Select Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-neutral-700/50">
            <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" /> Include on Resume:
            </span>
            {atsProjects.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleToggleProject(p.id)}
                className={`text-[11px] px-2.5 py-1 rounded-md font-mono transition-all border ${
                  p.selected
                    ? "bg-indigo-600/20 border-indigo-500/40 text-indigo-300 font-semibold"
                    : "bg-neutral-900 border-neutral-700 text-neutral-500 line-through"
                }`}
              >
                {p.title.split("–")[0].trim()}
              </button>
            ))}
          </div>
        </div>

        {/* ATS Resume Sheet (Pure white background for 100% scan fidelity) */}
        <div
          id="ats-resume-sheet"
          className="bg-white text-neutral-900 rounded-xl shadow-2xl p-8 sm:p-14 print:p-0 print:shadow-none print:rounded-none font-sans leading-normal text-[12.5px]"
          style={{ minHeight: "11in" }}
        >
          {/* HEADER SECTION */}
          <div className="text-center border-b border-neutral-300 pb-3 mb-4">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 uppercase mb-1">
              IV. Pranav Moorthy
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-neutral-700">
              <span>Chennai, Tamil Nadu, India</span>
              <span>•</span>
              <a
                href="mailto:pranaviyyappan1921@gmail.com"
                className="hover:underline text-neutral-900 font-medium"
              >
                pranaviyyappan1921@gmail.com
              </a>
              <span>•</span>
              <span>+91 8778542265</span>
              <span>•</span>
              <a
                href="https://linkedin.com/in/pranavmoorthy"
                target="_blank"
                rel="noreferrer"
                className="hover:underline text-neutral-900 font-medium"
              >
                linkedin.com/in/pranavmoorthy
              </a>
              <span>•</span>
              <a
                href="https://github.com/pranaviyyappan1921"
                target="_blank"
                rel="noreferrer"
                className="hover:underline text-neutral-900 font-medium"
              >
                github.com/pranaviyyappan1921
              </a>
              <span>•</span>
              <a
                href="https://leetcode.com/u/pranaviyyappan1921"
                target="_blank"
                rel="noreferrer"
                className="hover:underline text-neutral-900 font-medium"
              >
                leetcode.com/u/pranaviyyappan1921
              </a>
            </div>
          </div>

          {/* PROFESSIONAL SUMMARY */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1 mb-1.5">
              Professional Summary
            </h2>
            <p className="text-xs text-neutral-800 leading-relaxed mb-1.5">
              B.Tech Artificial Intelligence and Data Science undergraduate at Amrita Vishwa Vidyapeetham with hands-on technical experience in machine learning, computer vision, full-stack web applications, and cloud architecture. Co-author of empirical research investigating benchmark validity, zero-day intrusion detection, and Bayesian uncertainty quantification; 2nd Prize Winner at Amrita LLM Hackathon with industry internship experience at SD Innovations.
            </p>
            <p className="text-xs text-neutral-800">
              <strong>Research Areas:</strong> Bayesian Deep Learning, Uncertainty Quantification (UQ), Zero-Day Intrusion Detection, Out-of-Distribution (OOD) Detection, Explainable AI (XAI & Attribution Posteriors), ML Benchmark Validity.
            </p>
          </section>

          {/* EDUCATION */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1 mb-1.5">
              Education
            </h2>
            <div>
              <div className="flex justify-between items-baseline font-bold text-neutral-900 text-xs sm:text-[13px]">
                <span>Amrita Vishwa Vidyapeetham</span>
                <span className="font-normal text-neutral-600 text-xs">08/2024 – 2028</span>
              </div>
              <div className="flex justify-between items-baseline text-xs text-neutral-800">
                <span>Bachelor of Technology (B.Tech) in Artificial Intelligence & Data Science (AID)</span>
                <span className="italic text-neutral-600">Nagercoil / Coimbatore, Tamil Nadu, India</span>
              </div>
            </div>
          </section>

          {/* TECHNICAL SKILLS */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1 mb-1.5">
              Technical Skills
            </h2>
            <div className="text-xs text-neutral-800 space-y-1">
              <p>
                <strong>Programming Languages:</strong> Python, Java, C, JavaScript, SQL, HTML5, CSS3, MATLAB
              </p>
              <p>
                <strong>AI & Machine Learning:</strong> OpenCV, TensorFlow/Keras, PyTorch, Generative AI / LLMs, RAG, MobileNetV2, Sentence Transformers, NumPy, Pandas, Data Visualization
              </p>
              <p>
                <strong>Web & Cloud Technologies:</strong> Flask, Streamlit, React, Next.js, Microsoft Azure Cloud Services, Azure Blob Storage, Google Cloud Data Analytics, REST APIs
              </p>
              <p>
                <strong>Tools & Methodologies:</strong> Linux, Git, GitHub Actions, Docker, Qiskit (Quantum Computing), HNSW Vector Indexing, Internet of Things (IoT)
              </p>
            </div>
          </section>

          {/* PROFESSIONAL EXPERIENCE */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1 mb-1.5">
              Work Experience
            </h2>
            <div className="space-y-1">
              <div className="flex justify-between items-baseline font-bold text-neutral-900 text-xs sm:text-[13px]">
                <span>SD Innovations Pvt. Ltd.</span>
                <span className="font-normal text-neutral-600 text-xs">Nov 2025 – Dec 2025</span>
              </div>
              <div className="flex justify-between items-baseline text-xs text-neutral-800">
                <span className="font-semibold">Front-End Development & Data Science Intern</span>
                <span className="italic text-neutral-600">Chennai, Tamil Nadu, India</span>
              </div>
              <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-neutral-800 pt-0.5">
                <li className="leading-snug">
                  Developed responsive, accessible user interfaces using HTML5, CSS3, and JavaScript, improving layout structure and cross-device performance.
                </li>
                <li className="leading-snug">
                  Formulated and executed practical data science pipelines for data cleaning, preprocessing, exploratory analysis, and predictive model evaluation.
                </li>
                <li className="leading-snug">
                  Integrated RESTful API microservices to stream model inference data into client front-end dashboards, collaborating within an agile engineering team.
                </li>
              </ul>
            </div>
          </section>

          {/* RESEARCH & PUBLICATIONS */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1 mb-1.5">
              Research & Publications
            </h2>
            <div className="space-y-1">
              <div>
                <span className="font-bold text-neutral-900 text-xs sm:text-[13px] block">
                  Zero-Days That Aren&apos;t: Benchmark Near-Duplicates Reverse the Evidence on Uncertainty and Explanation Signals for Novel-Attack Detection
                </span>
              </div>
              <div className="text-[11px] text-neutral-700 font-mono">
                <strong>Domains:</strong> Bayesian Neural Networks, Uncertainty Quantification, Feature Attribution, OOD Detection
              </div>
              <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-neutral-800 pt-0.5">
                <li className="leading-snug">
                  Audited leave-one-attack-family-out protocols across UNSW-NB15 and CIC-IDS2017, proving 77–85% of held-out zero-day flows are near-duplicates of known training traffic carrying conflicting labels.
                </li>
                <li className="leading-snug">
                  Formulated mathematical proof showing duplicated vectors force mutual information to vanish (Θ(1/n)) while predictive entropy stays high, causing false detector rankings.
                </li>
                <li className="leading-snug">
                  Demonstrated detector ranking reversal across 20 folds where mutual information achieves 0.898 AUROC on genuinely novel flows, beating predictive entropy on 20/20 folds.
                </li>
                <li className="leading-snug">
                  Developed Attribution-Posterior theory decomposing total attribution variance into predictive variance and scale-free Explanation Shape Uncertainty (ESU).
                </li>
              </ul>
            </div>
          </section>

          {/* TECHNICAL PROJECTS */}
          <section className="mb-4">
            <div className="flex justify-between items-center border-b border-neutral-300 pb-1 mb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950">
                Key Technical Projects
              </h2>
              <span className="print:hidden text-[11px] text-neutral-500 font-normal">
                ({visibleProjects.length} active of {atsProjects.length} total)
              </span>
            </div>

            <div className="space-y-3.5">
              {visibleProjects.map((proj, idx) => (
                <div key={proj.id} className="group relative space-y-1">
                  {/* Interactive Controls (Hidden in print) */}
                  <div className="print:hidden absolute -right-2 -top-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white border border-neutral-300 rounded-lg shadow-sm px-1.5 py-0.5 z-10">
                    <button
                      type="button"
                      onClick={() => handleMoveProject(idx, "up")}
                      disabled={idx === 0}
                      className="p-1 text-neutral-500 hover:text-black disabled:opacity-30"
                      title="Move Up"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveProject(idx, "down")}
                      disabled={idx === visibleProjects.length - 1}
                      className="p-1 text-neutral-500 hover:text-black disabled:opacity-30"
                      title="Move Down"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(proj)}
                      className="p-1 text-indigo-600 hover:text-indigo-800"
                      title="Edit project"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-1 text-rose-600 hover:text-rose-800"
                      title="Remove from resume"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap justify-between items-baseline">
                    <span className="font-bold text-neutral-900 text-xs sm:text-[13px]">
                      {proj.title}
                    </span>
                    <span className="text-xs italic text-neutral-600">
                      {proj.roleOrCategory}
                    </span>
                  </div>

                  <div className="text-[11px] text-neutral-700 font-mono">
                    <strong>Tech:</strong> {proj.technologies}
                  </div>

                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-neutral-800">
                    {proj.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-snug">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* HONORS & AWARDS */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1 mb-1.5">
              Honors & Awards
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-neutral-800">
              <li>
                <strong>2nd Prize Winner</strong> – LLM Hackathon for MindMatrix Navigator, Amrita Vishwa Vidyapeetham, Nagercoil (30/08/2026).
              </li>
              <li>
                <strong>Finalist</strong> – TN Startup Thoothukudi (2026).
              </li>
              <li>
                <strong>Participant</strong> – Google DeepMind Challenge.
              </li>
              <li>
                <strong>Participant</strong> – NASA International Space Apps Challenge.
              </li>
            </ul>
          </section>

          {/* CERTIFICATIONS */}
          <section className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1 mb-1.5">
              Certifications
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-neutral-800">
              <li>
                <strong>NPTEL Elite Certification</strong> – Deep Learning (IIT / SWAYAM)
              </li>
              <li>
                <strong>NPTEL Certification</strong> – Introduction to Internet of Things (IoT)
              </li>
              <li>
                <strong>Google Cloud Professional Certificate</strong> – Google Cloud Data Analytics
              </li>
            </ul>
          </section>

          {/* LANGUAGES */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1 mb-1.5">
              Languages
            </h2>
            <p className="text-xs text-neutral-800">
              <strong>English</strong> (Fluent / Professional), <strong>Tamil</strong> (Native), <strong>Telugu</strong> (Conversational)
            </p>
          </section>
        </div>
      </main>

      {/* QUICK ADD / UPLOAD PROJECT MODAL (Hidden in print) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm print:hidden">
          <div className="bg-neutral-900 border border-neutral-700 rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1.5 text-indigo-400">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                Instant ATS Project Sync
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">
              {editingProjectId ? "Edit Resume Project" : "Add or Upload Project"}
            </h3>
            <p className="text-xs text-neutral-400 mb-5 leading-relaxed">
              Upload a project notes file (.txt, .md) or paste your raw description below. It automatically formats into high-impact, action-verb ATS bullets.
            </p>

            {/* File Upload Trigger */}
            <div className="mb-4">
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.json"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-dashed border-neutral-700 bg-neutral-950/60 hover:bg-neutral-950 hover:border-indigo-500/60 text-xs text-neutral-300 transition-colors"
              >
                <Upload className="w-4 h-4 text-indigo-400" />
                <span>Upload Project File (.txt, .md, .json)</span>
              </button>
            </div>

            <form onSubmit={handleSaveProjectModal} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Autonomous Drone Pathfinding AI"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg bg-neutral-950 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Category or Role
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Vision & Robotics"
                    value={projectCategory}
                    onChange={(e) => setProjectCategory(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-neutral-950 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Technologies Used
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Python, ROS, PyTorch, YOLOv8"
                    value={projectTech}
                    onChange={(e) => setProjectTech(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-lg bg-neutral-950 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Raw Description or Bullets *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Paste what you built, algorithms used, and measured outcome..."
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg bg-neutral-950 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              {/* Live Bullet Formatting Preview */}
              {projectDescription.trim().length > 10 && (
                <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-800 text-xs">
                  <div className="font-semibold text-neutral-400 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Formatted ATS Preview:</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-neutral-300">
                    {formatDescriptionToATS(projectDescription, projectTitle).map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium rounded-lg text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
                >
                  {editingProjectId ? "Update Resume" : "Format & Add to Resume"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Print Specific Styles */}
      <style jsx global>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          @page {
            margin: 0.45in;
            size: letter;
          }
        }
      `}</style>
    </div>
  );
}