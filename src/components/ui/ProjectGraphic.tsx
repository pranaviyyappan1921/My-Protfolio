import React from "react";
import { cn } from "@/lib/utils";

interface ProjectGraphicProps {
  variant: "distributed" | "neural" | "vectordb" | "analytics";
  systemPath?: string;
  className?: string;
}

export function ProjectGraphic({ variant, systemPath, className }: ProjectGraphicProps) {
  const systemPaths: Record<string, string> = {
    neural: "heritage-ai // vision-ocr-gemini.py",
    analytics: "mindmatrix // hankel-dmd-tracker.py",
    vectordb: "docqa // hnsw-rag-index.py",
    distributed: "azure-cloud // multimodal-chatbot.py",
  };

  const path = systemPath || systemPaths[variant];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-neutral-950/90 select-none border-b border-white/[0.06] flex flex-col",
        className
      )}
    >
      {/* Console Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-black/40 backdrop-blur-md text-[11px] font-mono text-neutral-400">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
          <span className="ml-2 text-neutral-500 text-[10px] tracking-wider uppercase font-semibold">
            {path}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400/90">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="tracking-wider uppercase">Active Pipeline</span>
        </div>
      </div>

      {/* Graphic Canvas */}
      <div className="relative h-48 sm:h-52 w-full flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

        {variant === "neural" && (
          <svg
            className="relative z-10 w-full h-full max-h-44 text-purple-400"
            viewBox="0 0 420 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="heritageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="50%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#6366F1" />
              </linearGradient>
            </defs>

            {/* Ancient Palm Leaf OCR to Multimodal Translation Architecture */}
            <g>
              <rect x="50" y="55" width="65" height="50" rx="6" fill="#2E1065" stroke="#C084FC" strokeWidth="1.5" />
              <text x="82" y="78" fill="#F3E8FF" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                Palm Leaf
              </text>
              <text x="82" y="92" fill="#E9D5FF" fontSize="7" fontFamily="monospace" textAnchor="middle">
                OpenCV Filter
              </text>
            </g>

            {/* Neural Multimodal Stage */}
            <g>
              <circle cx="210" cy="50" r="14" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1.5" />
              <circle cx="210" cy="80" r="16" fill="#500724" stroke="#F472B6" strokeWidth="2" />
              <circle cx="210" cy="110" r="14" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1.5" />
              <text x="210" y="84" fill="#FDF2F8" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                Gemini AI
              </text>
            </g>

            {/* Translation Output & Audio Voice Synthesis */}
            <g>
              <rect x="305" y="40" width="80" height="36" rx="6" fill="#082F49" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="345" y="58" fill="#BAE6FD" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                Multilingual Text
              </text>
              <text x="345" y="69" fill="#7DD3FC" fontSize="7" fontFamily="monospace" textAnchor="middle">
                Tamil → English
              </text>

              <rect x="305" y="88" width="80" height="36" rx="6" fill="#064E3B" stroke="#10B981" strokeWidth="1.5" />
              <text x="345" y="106" fill="#A7F3D0" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                Speech Synthesis
              </text>
              <text x="345" y="117" fill="#6EE7B7" fontSize="7" fontFamily="monospace" textAnchor="middle">
                Audio Output
              </text>
            </g>

            {/* Data flow connections */}
            <line x1="115" y1="80" x2="194" y2="80" stroke="url(#heritageGrad)" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="226" y1="80" x2="305" y2="58" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="226" y1="80" x2="305" y2="106" stroke="#10B981" strokeWidth="1.5" />

            {/* Top Pipeline Badge */}
            <rect x="155" y="12" width="110" height="18" rx="4" fill="#3B0764" stroke="#A855F7" strokeWidth="1" />
            <text x="210" y="24" fill="#F3E8FF" fontSize="8" fontFamily="monospace" textAnchor="middle">
              Multimodal OCR Engine
            </text>
          </svg>
        )}

        {variant === "analytics" && (
          <svg
            className="relative z-10 w-full h-full max-h-44 text-cyan-400"
            viewBox="0 0 420 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Hankel Matrices & DMD Waveform */}
            <path
              d="M 50 110 Q 120 20 190 85 T 330 65 T 390 90"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.5"
            />
            {/* Crisis Alert Trigger */}
            <circle cx="190" cy="85" r="5" fill="#F43F5E" />
            <rect x="195" y="35" width="130" height="22" rx="5" fill="#881337" stroke="#F43F5E" strokeWidth="1.2" />
            <text x="260" y="49" fill="#FECDD3" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              ★ 2nd Prize • Hackathon Winner
            </text>

            {/* Hankel Decomposition Grid Representation */}
            <rect x="60" y="45" width="14" height="24" rx="2" fill="#0284C7" opacity="0.7" />
            <rect x="78" y="45" width="14" height="38" rx="2" fill="#0284C7" opacity="0.8" />
            <rect x="96" y="45" width="14" height="52" rx="2" fill="#38BDF8" />
            <text x="87" y="115" fill="#94A3B8" fontSize="8" fontFamily="monospace" textAnchor="middle">
              Hankel Matrices
            </text>

            <rect x="300" y="105" width="100" height="20" rx="4" fill="#0F172A" stroke="#06B6D4" strokeWidth="1" />
            <text x="350" y="118" fill="#CFFAFE" fontSize="8" fontFamily="monospace" textAnchor="middle">
              Stability Index: 0.94
            </text>
          </svg>
        )}

        {variant === "vectordb" && (
          <svg
            className="relative z-10 w-full h-full max-h-44 text-emerald-400"
            viewBox="0 0 420 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* RAG Vector Embedding & HNSW Indexing */}
            <circle cx="160" cy="75" r="38" fill="rgba(16, 185, 129, 0.08)" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="150" cy="70" r="4.5" fill="#34D399" />
            <circle cx="165" cy="85" r="5" fill="#10B981" />
            <circle cx="175" cy="68" r="4" fill="#6EE7B7" />
            <text x="160" y="125" fill="#6EE7B7" fontSize="8" fontFamily="monospace" textAnchor="middle">
              PDF / DOCX Embeddings
            </text>

            {/* Query Vector */}
            <line x1="80" y1="115" x2="160" y2="75" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle cx="80" cy="115" r="5" fill="#F59E0B" />
            <text x="80" y="134" fill="#FCD34D" fontSize="8" fontFamily="monospace" textAnchor="middle">
              User Query
            </text>

            {/* Retrieved Passage Callout */}
            <rect x="250" y="55" width="135" height="38" rx="6" fill="#064E3B" stroke="#10B981" strokeWidth="1.2" />
            <text x="317" y="72" fill="#A7F3D0" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              HNSW Cosine Match
            </text>
            <text x="317" y="84" fill="#6EE7B7" fontSize="7" fontFamily="monospace" textAnchor="middle">
              Source Attribution Cited
            </text>
          </svg>
        )}

        {variant === "distributed" && (
          <svg
            className="relative z-10 w-full h-full max-h-44 text-blue-400"
            viewBox="0 0 420 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Microsoft Azure Cloud Architecture */}
            <g>
              <rect x="60" y="55" width="70" height="50" rx="6" fill="#0E1626" stroke="#0284C7" strokeWidth="1.5" />
              <text x="95" y="78" fill="#E0F2FE" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                Client UI
              </text>
              <text x="95" y="92" fill="#7DD3FC" fontSize="7" fontFamily="monospace" textAnchor="middle">
                Speech / PDF
              </text>
            </g>

            <g>
              <circle cx="210" cy="80" r="22" fill="#0369A1" stroke="#38BDF8" strokeWidth="2" />
              <text x="210" y="84" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                Azure Flask
              </text>
            </g>

            <g>
              <rect x="290" y="55" width="85" height="50" rx="6" fill="#0E1626" stroke="#0284C7" strokeWidth="1.5" />
              <text x="332" y="78" fill="#E0F2FE" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                Gemini LLM
              </text>
              <text x="332" y="92" fill="#7DD3FC" fontSize="7" fontFamily="monospace" textAnchor="middle">
                Azure Blob Storage
              </text>
            </g>

            <line x1="130" y1="80" x2="188" y2="80" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="232" y1="80" x2="290" y2="80" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />

            <rect x="145" y="15" width="130" height="20" rx="4" fill="#0C4A6E" stroke="#0284C7" strokeWidth="1" />
            <text x="210" y="28" fill="#BAE6FD" fontSize="8" fontFamily="monospace" textAnchor="middle">
              Azure App Service Deployment
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
