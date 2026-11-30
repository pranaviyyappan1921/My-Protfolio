import { PortfolioConfig } from "@/types/portfolio";

export const portfolioData: PortfolioConfig = {
  personal: {
    name: "Pranav Moorthy",
    monogram: "PM",
    role: "AI & Data Science Engineer",
    headline: "Building intelligent AI systems, computer vision models & cloud-native web applications.",
    tagline:
      "B.Tech Artificial Intelligence & Data Science student at Amrita Vishwa Vidyapeetham. Experienced in developing multimodal AI, computer vision translation pipelines, RAG systems, and cloud applications on Microsoft Azure.",
    location: "Chennai, Tamil Nadu, India",
    availability: "Available for AI/ML & Software Engineering Internships",
    email: "pranaviyyappan1921@gmail.com",
    resumeUrl: "/resume", // Interactive ATS-friendly Resume Builder
    socials: [
      {
        platform: "github",
        url: "https://github.com/pranaviyyappan1921",
        label: "GitHub",
      },
      {
        platform: "linkedin",
        url: "https://linkedin.com/in/pranavmoorthy",
        label: "LinkedIn",
      },
      {
        platform: "leetcode",
        url: "https://leetcode.com/u/pranaviyyappan1921",
        label: "LeetCode",
      },
      {
        platform: "email",
        url: "mailto:pranaviyyappan1921@gmail.com",
        label: "Email",
      },
    ],
  },

  bento: {
    bioCard: {
      heading: "Transforming cutting-edge AI research into real-world impact",
      paragraphs: [
        "I am an Artificial Intelligence and Data Science engineer specializing in Bayesian deep learning, uncertainty quantification, computer vision, and secure system architectures. Co-author of empirical research investigating benchmark validity, zero-day attack detection, and explanation signals across NIDS datasets.",
        "With hands-on experience at SD Innovations and award-winning hackathon entries, I combine mathematical rigor with clean, production-oriented software engineering.",
      ],
      focusAreas: [
        "Uncertainty Quantification (UQ & Bayesian Deep Learning)",
        "Zero-Day & Out-of-Distribution (OOD) Detection",
        "Explainable AI (XAI & Attribution Posteriors)",
        "ML Benchmark Validity & Security Hygiene",
        "Computer Vision & Multimodal AI",
        "Retrieval-Augmented Generation (RAG) & Dynamic Systems",
      ],
    },
    metricsCard: {
      title: "Key Milestones",
      metrics: [
        {
          value: "2nd Prize",
          label: "LLM Hackathon Winner",
          description: "Awarded at Amrita Vishwa Vidyapeetham for MindMatrix Navigator student stress support AI.",
        },
        {
          value: "Finalist",
          label: "TN Startup Thoothukudi",
          description: "Selected as finalist at TN Startup Thoothukudi 2026.",
        },
        {
          value: "12+",
          label: "Shipped Projects",
          description: "Spanning NASA Space Apps, Cloud Idempotency, Urban AI, Multimodal Vision, and Sports Kinematics.",
        },
        {
          value: "3",
          label: "Professional Certifications",
          description: "NPTEL Deep Learning, NPTEL Internet of Things (IoT), and Google Cloud Data Analytics.",
        },
      ],
    },
    educationCard: {
      degree: "B.Tech in Artificial Intelligence & Data Science",
      institution: "Amrita Vishwa Vidyapeetham",
      year: "2024 – 2028 (Undergraduate)",
      certifications: [
        "NPTEL: Deep Learning (IIT / SWAYAM)",
        "NPTEL: Introduction to Internet of Things (IoT)",
        "Google Cloud Data Analytics Professional Certificate",
        "Participant: NASA Space Apps Challenge & Google DeepMind",
      ],
    },
    statusCard: {
      status: "Actively Seeking Opportunities",
      location: "Chennai, Tamil Nadu, India",
      timezone: "Indian Standard Time (IST, UTC+5:30)",
      availableFor: [
        "AI / ML Engineering Internships",
        "Full-Stack Web Development Roles",
        "Applied Data Science & Analytics",
        "Open-Source & Collaborative Research",
      ],
    },
  },

  projects: [
    {
      id: "fire-margin-nasa",
      title: "Fire-Margin – NASA Space Apps Challenge",
      category: "Aerospace Analytics & Safety",
      summary: "Evidence-graded combustion safety and flame outcome predictor for lunar habitat atmospheres (NASA Space Apps 2026).",
      detailedDescription:
        "Fire-Margin evaluates fire safety for Moon and Mars habitat atmospheres (34% O2, 8.2 psia / 0.558 atm) using public NASA PSI repository data. It features a transparent 0-100 evidence ranking model, conformal flame burn-rate predictor, and empirical gap-closing experiment recommendations.",
      problemStatement:
        "NASA lunar habitats operate under high-oxygen, low-pressure conditions (34% O2, 0.558 atm) where public solid material combustion data ceases at 22.2% O2, creating an uncharacterized fire safety risk.",
      architectureApproach:
        "Synthesized 24 NASA combustion investigations from the PSI repository, formulated droplet disruption probability models across 30 FLEX tests, and built an interactive flame predictor with conformal prediction intervals and empirical experiment prioritization.",
      keyImpact: [
        "Analyzed 24 NASA microgravity combustion investigations across public PSI repositories",
        "Discovered 80% disruption rate in FLEX tests at O2 >= 25% under sub-atmospheric pressure",
        "Developed interactive flame outcome predictor with conformal confidence intervals",
      ],
      tags: ["Python", "Aerospace Analytics", "NASA PSI", "Conformal Prediction", "Microgravity"],
      githubUrl: "https://github.com/pranaviyyappan1921/NASA-HACKATHON",
      liveUrl: "https://github.com/pranaviyyappan1921/NASA-HACKATHON",
      graphicVariant: "analytics",
      featured: true,
    },
    {
      id: "one-copy",
      title: "One Copy – Submission Idempotency Platform",
      category: "Distributed Systems & Cloud Reliability",
      summary: "Idempotent submission recovery platform preventing duplicate entries and dropped submissions under network failure.",
      detailedDescription:
        "Built for Toggle Wars Track 01 ('Test Something Real') by Team Spidey Sense. One Copy resolves the high-stakes 11:59 PM deadline failure mode on grant and hackathon portals by evaluating status-check recovery flows versus blind retries using live Flagsmith production experiments.",
      problemStatement:
        "When web submissions drop due to network connection timeouts, blind retries cause duplicate submissions or missed deadlines on portals lacking backend idempotency tokens.",
      architectureApproach:
        "Engineered a resilient cloud architecture deployed across Vercel, Render, and Neon PostgreSQL. Integrated Flagsmith Cloud A/B testing (Production Experiment 919) measuring 60-second single-entry recovery rates and duplicate prevention.",
      keyImpact: [
        "Integrated live Flagsmith production experiment (919) measuring single-entry receipt recovery",
        "Multi-tier deployment across Vercel, Render backend microservices, and Neon PostgreSQL",
        "Validated client-side recovery workflows minimizing duplicate submissions during dropped HTTP replies",
      ],
      tags: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Flagsmith", "A/B Testing", "Vercel"],
      githubUrl: "https://github.com/pranaviyyappan1921/ONE-COPY",
      liveUrl: "https://web-two-sigma-w7mbp23lzt.vercel.app/",
      graphicVariant: "distributed",
      featured: true,
    },
    {
      id: "air-aware-ai",
      title: "AirAware AI – Urban Environmental Assistant",
      category: "Environmental Telemetry & Generative AI",
      summary: "Full-stack air quality telemetry web app pairing live Open-Meteo feeds with Google Gemini AI (Hack2Skill PromptWars).",
      detailedDescription:
        "AirAware AI was built for Hack2Skill PromptWars Challenge 6. It pairs real-time Open-Meteo atmospheric telemetry and geocoding with Google Gemini AI to deliver actionable health, commuting, and indoor ventilation routines during severe winter smog events.",
      problemStatement:
        "Raw air quality index numbers lack actionable, lifestyle-specific context, leaving families and commuters uncertain on when to ventilate homes or adapt daily travel.",
      architectureApproach:
        "Constructed a full-stack telemetry dashboard with dual-scale US AQI / European AQI gauges, 12-hour predictive trend graphs, detailed 6-pollutant breakdown (PM2.5, PM10, NO2, O3, CO, SO2), and secure Vercel serverless Gemini AI endpoints.",
      keyImpact: [
        "Built for Hack2Skill PromptWars Challenge 6 (Urban Air Quality Assistant)",
        "Integrated dual-scale AQI gauges with 12-hour predictive forecast trend graphs",
        "Secure Vercel serverless functions with Google Gemini AI and honest rule-based fallback",
      ],
      tags: ["JavaScript", "Open-Meteo API", "Google Gemini AI", "Vercel", "Environmental Telemetry"],
      githubUrl: "https://github.com/pranaviyyappan1921/Air-aware-Ai",
      liveUrl: "https://github.com/pranaviyyappan1921/Air-aware-Ai",
      graphicVariant: "neural",
      featured: true,
    },
    {
      id: "doraemon-ecm27",
      title: "Doraemon ECM27 – Embedded Systems & Hardware",
      category: "Embedded Systems & Hardware",
      summary: "Engineering repository for embedded control systems and hardware challenge workflows.",
      detailedDescription:
        "A dedicated hardware and embedded systems repository exploring microcontroller interfacing, sensor integration, and real-time processing protocols.",
      problemStatement:
        "Developing unified hardware-software telemetry requires dedicated modular architecture for embedded peripherals and sensor calibration.",
      architectureApproach:
        "Structured repository for microcontroller firmware, hardware schematics, and sensor communication protocols.",
      keyImpact: [
        "Modular embedded control architecture for sensor interfacing",
        "Version-controlled hardware design and embedded routines",
      ],
      tags: ["Embedded Systems", "Hardware", "IoT", "Microcontrollers", "C/C++"],
      githubUrl: "https://github.com/pranaviyyappan1921/doraemon-ecm27",
      liveUrl: "https://github.com/pranaviyyappan1921/doraemon-ecm27",
      graphicVariant: "distributed",
      featured: false,
    },
    {
      id: "visca-barca",
      title: "VISCA BARCA – Ball Possession Tracking",
      category: "Sports Analytics & Kinematics",
      summary: "Entry for More than a Hack 2027: Decodes ball possession across 199,319 tactical frames using 3-state Gated Viterbi.",
      detailedDescription:
        "VISCA BARCA is an automated tactical tracking and ball possession classification system engineered for the More than a Hack 2027 competition (FC Barcelona vs. Athletic Club). Processing 199,319 high-frequency tracking frames, it deterministically labels ball possession (Home, Away, or Dead-ball) without training labels or manual annotations.",
      problemStatement:
        "Tracking coordinates in professional football contain significant sensor noise and loose-ball ambiguity, causing standard nearest-player methods to generate spurious, fragmented possession switches.",
      architectureApproach:
        "Engineered a multi-stage kinematic pipeline: per-frame ball velocity and player proximity extraction, multi-cue dead-ball scoring, Smart Tagging restart detection, and a 3-state Gated Viterbi decoder restricting team transitions strictly to verified physical control events (< 1.5m for >= 0.5s).",
      keyImpact: [
        "Classified 199,319 tactical tracking frames for More than a Hack 2027 (Phase 1)",
        "Engineered structural 3-state Gated Viterbi decoder eliminating false possession transitions",
        "Deterministic zero-parameter pipeline executing full match evaluation in under 60 seconds",
      ],
      tags: ["Python", "Viterbi Algorithm", "Kinematic Analysis", "Sports Analytics", "Spatial Tracking"],
      githubUrl: "https://github.com/antonyjasfer/VISCA-BARCA-mtah2027",
      liveUrl: "https://github.com/antonyjasfer/VISCA-BARCA-mtah2027",
      graphicVariant: "analytics",
      featured: true,
    },
    {
      id: "heritage-ai",
      title: "Heritage AI – Ancient Tamil Translation",
      category: "Multimodal AI & Computer Vision",
      summary: "AI platform to digitize, transcribe, and translate historical ancient Tamil manuscripts with audio speech synthesis.",
      detailedDescription:
        "Heritage AI is a digital preservation system engineered to bridge centuries of linguistic heritage. It applies computer vision to scan, clean, and segment damaged palm-leaf manuscripts, feeding them into multimodal Gemini AI pipelines for accurate archaic Tamil transliteration, multilingual translation, and audio speech narration.",
      problemStatement:
        "Centuries-old palm leaf manuscripts written in ancient Tamil scripts are rapidly deteriorating physically and remain inaccessible to modern readers due to archaic typography and dialect barriers.",
      architectureApproach:
        "Built a multi-stage image processing pipeline with OpenCV (adaptive thresholding, morphological noise removal, contrast enhancement) feeding into Gemini Vision Multimodal API for contextual OCR, paired with a web audio synthesis layer for real-time speech translation.",
      keyImpact: [
        "Successfully digitized ancient Tamil inscriptions with high-fidelity multilingual translation",
        "Integrated dual multimodal support: optical character analysis + audio speech output",
        "Developed clean interactive web interface for historians and linguists",
      ],
      tags: ["Python", "OpenCV", "Gemini API", "Multimodal AI", "Speech-to-Text", "Streamlit"],
      githubUrl: "https://github.com/pranaviyyappan1921",
      liveUrl: "https://github.com/pranaviyyappan1921",
      graphicVariant: "neural",
      featured: true,
    },
    {
      id: "mindmatrix",
      title: "MindMatrix Navigator",
      category: "Conversational AI & Dynamical Systems",
      summary: "2nd Prize Winner at LLM Hackathon: Student stress crisis detection system with Hankel Matrix behavioral analysis.",
      detailedDescription:
        "MindMatrix Navigator is an intelligent student wellness and crisis intervention system. Combining conversational LLM agents with dynamical systems analysis, it detects stress triggers, assesses crisis levels in real-time, and provides personalized coping recommendations.",
      problemStatement:
        "Academic stress and student mental health crises often escalate undetected due to the lack of timely, confidential, and mathematically grounded behavioral tracking.",
      architectureApproach:
        "Engineered an LLM-driven conversational classifier integrated with Hankel Matrices and Dynamic Mode Decomposition (DMD) to calculate a behavioral Stability Index, tracking longitudinal mental health trends alongside crisis triage protocols.",
      keyImpact: [
        "Won 2nd Prize at the Amrita Vishwa Vidyapeetham LLM Hackathon (Aug 2026)",
        "Combines LLM intent classification with rigorous Hankel Matrix behavioral stability tracking",
        "Delivers automated resource routing and emergency crisis contact dispatching",
      ],
      tags: ["Python", "LLMs", "Hankel Matrices", "DMD", "Crisis Detection", "NLP", "Flask"],
      githubUrl: "https://github.com/pranaviyyappan1921",
      liveUrl: "https://github.com/pranaviyyappan1921",
      graphicVariant: "analytics",
      featured: true,
    },
    {
      id: "docqa-rag",
      title: "DocQA – RAG Document Intelligence",
      category: "Retrieval-Augmented Generation",
      summary: "Production-ready document QA system supporting PDF, DOCX, and TXT with sentence embeddings and HNSW semantic retrieval.",
      detailedDescription:
        "DocQA enables enterprise document search and natural-language inquiry across voluminous unstructured files. Utilizing dense vector embeddings and HNSW similarity search, it retrieves exact passages and generates source-cited answers with zero hallucination.",
      problemStatement:
        "Keyword search in enterprise documents fails to understand semantic relationships, leading to missed insights and slow manual review.",
      architectureApproach:
        "Implemented recursive character text splitting, cosine similarity ranking with HNSW vector indexing, and prompt engineering using Retrieval-Augmented Generation (RAG) to ensure strict factual grounding with line-item citations.",
      keyImpact: [
        "Multi-format ingestion supporting PDF, DOCX, and raw text files",
        "Sub-second vector retrieval with dense semantic chunking",
        "Clear source attribution with page and section references for verification",
      ],
      tags: ["Python", "RAG", "HNSW Indexing", "Sentence Transformers", "Streamlit", "LangChain"],
      githubUrl: "https://github.com/pranaviyyappan1921",
      liveUrl: "https://github.com/pranaviyyappan1921",
      graphicVariant: "vectordb",
      featured: true,
    },
    {
      id: "cloud-chatbot",
      title: "Cloud-Based AI Multimodal Assistant",
      category: "Cloud Computing & Azure",
      summary: "Scalable Flask-based conversational AI system deployed on Microsoft Azure with document context & speech synthesis.",
      detailedDescription:
        "An enterprise cloud chatbot supporting interactive document analysis, dynamic model switching, chat session memory, and voice input. Deployed and monitored on Microsoft Azure cloud infrastructure.",
      problemStatement:
        "Local AI assistants lack enterprise cloud scalability, automated storage tiering, and multi-format document understanding.",
      architectureApproach:
        "Constructed a modular Flask backend connected to Gemini API, integrated Azure Blob Storage for chat history and document caching, and configured speech-to-text audio input for hands-free querying.",
      keyImpact: [
        "Zero-downtime deployment on Microsoft Azure App Services",
        "Supports dynamic multi-model selection and real-time audio voice input",
        "Full PDF document analysis and automated chat history persistence",
      ],
      tags: ["Python", "Flask", "Gemini API", "Microsoft Azure", "Cloud Services", "Speech-to-Text"],
      githubUrl: "https://github.com/pranaviyyappan1921",
      liveUrl: "https://github.com/pranaviyyappan1921",
      graphicVariant: "distributed",
      featured: true,
    },
  ],

  skills: [
    {
      category: "AI, Machine Learning & Vision",
      description: "Deep learning models, computer vision frameworks, and generative AI systems.",
      skills: [
        { name: "Python", highlight: true },
        { name: "TensorFlow & Keras", highlight: true },
        { name: "PyTorch", highlight: true },
        { name: "OpenCV", highlight: true },
        { name: "Generative AI / LLMs", highlight: true },
        { name: "RAG Architectures", highlight: true },
        { name: "MobileNetV2", highlight: false },
        { name: "NumPy & Pandas", highlight: false },
      ],
    },
    {
      category: "Web & Full-Stack Development",
      description: "Responsive front-end interfaces, API backends, and interactive dashboards.",
      skills: [
        { name: "JavaScript", highlight: true },
        { name: "HTML5 & CSS3", highlight: true },
        { name: "Flask", highlight: true },
        { name: "Streamlit", highlight: true },
        { name: "REST APIs", highlight: false },
        { name: "Next.js & React", highlight: true },
        { name: "Tailwind CSS", highlight: false },
        { name: "UI/UX Responsiveness", highlight: false },
      ],
    },
    {
      category: "Cloud, Data & Emerging Tech",
      description: "Cloud infrastructure, data analytics pipelines, and quantum algorithms.",
      skills: [
        { name: "Microsoft Azure", highlight: true },
        { name: "Google Cloud Analytics", highlight: true },
        { name: "SQL (Database Systems)", highlight: true },
        { name: "Qiskit (Quantum Computing)", highlight: false },
        { name: "Internet of Things (IoT)", highlight: false },
        { name: "Linux & Bash", highlight: false },
        { name: "Git & GitHub", highlight: true },
        { name: "Data Visualization", highlight: false },
      ],
    },
    {
      category: "Languages & Core Foundations",
      description: "Programming paradigms, data structures, and mathematical computation.",
      skills: [
        { name: "Python", highlight: true },
        { name: "Java", highlight: true },
        { name: "C", highlight: false },
        { name: "MATLAB", highlight: false },
        { name: "Data Structures & Algorithms", highlight: true },
        { name: "Dynamic Mode Decomposition", highlight: false },
      ],
    },
  ],

  experience: [
    {
      role: "Front-End Development & Data Science Intern",
      company: "SD Innovations Pvt. Ltd",
      companyUrl: "https://github.com/pranaviyyappan1921",
      location: "Chennai, Tamil Nadu",
      period: "Nov 2025 - Dec 2025",
      type: "Internship",
      highlights: [
        "Developed responsive and user-friendly web pages using HTML5, CSS3, and JavaScript, improving layout structure and accessibility.",
        "Collaborated with engineering team on practical data science workflows, analytical problem-solving, and web interface integrations.",
        "Strengthened technical knowledge across software development lifecycle, code reviews, and cross-functional team communication.",
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "Python", "Data Science", "Web Development"],
    },
  ],

  education: [
    {
      degree: "B.Tech in Artificial Intelligence and Data Science (AID)",
      institution: "Amrita Vishwa Vidyapeetham",
      period: "2024 - 2028 (Undergraduate)",
      highlights: [
        "Specializing in Machine Learning, Deep Learning, Computer Vision, and Cloud Architectures",
      ],
    },
  ],

  contact: {
    heading: "Let's connect & build",
    subheading:
      "I am actively seeking AI/ML engineering internships, full-stack development roles, and collaborative research opportunities. Feel free to reach out directly!",
    emailPrompt: "Reach out via email or connect on LinkedIn / GitHub:",
    officeHoursNotice: "Based in Chennai, Tamil Nadu (IST / UTC+5:30). Quick response time within 24 hours.",
  },
};
