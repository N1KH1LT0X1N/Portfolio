// ═══════════════════════════════════════════════════════════════════════════
// NIKHIL PISE — PORTFOLIO DATA
// Applied AI Engineer · ML Developer
// ═══════════════════════════════════════════════════════════════════════════

export const personalInfo = {
  name: "Nikhil Pise",
  fullName: "Nikhil Pravin Pise",
  title: "Applied AI Engineer · ML Developer",
  rotatingTaglines: [
    "Applied AI Engineer · ML Developer",
    "On-Device SLMs & LiteRT-LM",
    "Autonomous Multi-Agent Architect",
    "Production FastMCP Ecosystems",
  ],
  description:
    "Pre-final CS (Data Science) @ SVKM's DJSCE · Head of ML @ DJS S4DS · Building on-device SLMs, autonomous agents, and resilient ML systems.",
  email: "nikhilpise2006@gmail.com",
  location: "Mumbai, India",
  github: "https://github.com/nikhilpravinpise",
  huggingface: "https://huggingface.co/T0X1N",
  linkedin: "https://linkedin.com/in/nikhil-pravin-pise",
  terminal: "https://nikhilpravinpise.github.io",
  portfolio: "https://nikhilpise.tech",
  resume: "https://drive.google.com/file/d/1Ko71VMfA1KPwpCn1ZUlVsdhpl9jxbSo_/view?usp=sharing",
  avatar: "https://avatars.githubusercontent.com/u/88765828?v=4",
};

export const stats = {
  repositories: 54,
  cgpa: 9.14,
  hackathons: "8+",
  followers: 27,
  contributions: 1052,
};

export const education = {
  institution: "SVKM's Dwarkadas Jivanlal Sanghvi College of Engineering",
  shortName: "DJ Sanghvi (DJSCE)",
  degree: "B.Tech in Computer Science & Engineering (Data Science)",
  period: "Sept 2024 – Present",
  cgpa: "9.14/10",
  location: "Mumbai, India",
  subjects: ["Machine Learning", "Deep Learning", "NLP", "Data Mining", "Big Data", "Algorithms"],
};

export interface ExperienceItem {
  id: number;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  status: "active" | "completed";
}

export const experience: ExperienceItem[] = [
  {
    id: 1,
    role: "Summer ML Research Intern",
    organization: "IIT Guwahati",
    period: "Jun 2026 – Present",
    location: "Guwahati, India",
    highlights: [
      "Reproduced a federated-learning intrusion-detection method and uncovered a mathematical flaw across 120 diagnostics.",
      "Extended the method to address privacy and server-knowledge limitations; evaluated 19 competing approaches across 960 cloud experiments, with statistical validation and automated reproducibility checks.",
    ],
    metrics: [
      { label: "CLOUD EXPERIMENTS", value: "960" },
      { label: "DIAGNOSTICS", value: "120" },
      { label: "APPROACHES EVALUATED", value: "19" },
    ],
    status: "active",
  },
];

export interface ExtracurricularItem {
  id: number;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  status: "active" | "completed";
}

export const extracurriculars: ExtracurricularItem[] = [
  {
    id: 1,
    role: "Head of ML",
    organization: "DJS S4DS (Data Science Society)",
    period: "Jul 2026 – Present",
    location: "Mumbai, India",
    highlights: [
      "Lead the ML vertical, directing technical curriculum, mentoring members, and overseeing ML projects, initiatives, and technical workshops.",
      "Designed hard-difficulty Extract 4.0 challenge problem statements featuring edge-case datasets and objective programmatic rubrics.",
      "Organized & supported DataHack 4.0, driving 1,609+ registrations and 646+ competing teams across Core ML, Agentic AI, Gen AI, and XAI.",
    ],
    metrics: [
      { label: "REGISTRATIONS", value: "1,609+" },
      { label: "COMPETING TEAMS", value: "646+" },
      { label: "DOMAINS", value: "4" },
    ],
    status: "active",
  },
];

export type ProjectStatus = "live" | "archived" | "in-progress";

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  github?: string;
  demo?: string;
  featured: boolean;
  category: "ai" | "mcp" | "ml" | "web" | "tools";
  badge?: string;
}

export const projects: Project[] = [
  {
    id: "cairn",
    title: "Cairn — Offline FEMA Building Triage",
    description:
      "Gemma 4 (2B) running fully on-device via LiteRT-LM, guiding post-earthquake FEMA P-154 evidence collection into sealed packets with zero cloud dependency. Hard governance boundary: Gemma describes damage, outputs pass JSON schema validation, and Dart computes priority bands — 657+ tests, zero failures.",
    tech: ["Flutter", "Dart", "Gemma 4", "LiteRT-LM", "Riverpod", "JSON Schema", "Android"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Cairn",
    featured: true,
    category: "ai",
    badge: "657+ Tests · Zero Cloud",
  },
  {
    id: "project-aether",
    title: "Project Aether — Medium Research & MCP",
    description:
      "GraphQL-first scraper with a 3-tier fallback (GraphQL → HTTPX → Playwright), cutting extraction time from 30s to ~2s (15x speedup). Shipped as an Apify Actor, 10-tool Claude Desktop FastMCP server, and Gradio UI with Gemini research synthesis and circuit-breaker resilience. 4th Place in Anthropic x Gradio Hackathon.",
    tech: ["Python", "FastMCP", "Apify SDK", "Playwright", "curl_cffi", "Gemini 2.5", "Gradio"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Medium-Agent",
    demo: "https://huggingface.co/spaces/T0X1N/Medium-MCP",
    featured: true,
    category: "mcp",
    badge: "Anthropic 4th Place · 15x Speedup",
  },
  {
    id: "parmar",
    title: "Parmar — AI Outbound Sales Qualification",
    description:
      "Production-ready open-source template for AI-powered outbound calling with Vapi, FastAPI, and Twilio. Features circuit breakers, jittered retries, job leasing with stale recovery, and webhook deduplication, validated by 789 backend tests and 3 CI security scanners.",
    tech: ["FastAPI", "Python", "SQLModel", "SQLAlchemy", "React 19", "Vite", "Vapi", "Twilio"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Parmar",
    featured: true,
    category: "ai",
    badge: "789 Tests · 3 CI Scanners",
  },
  {
    id: "zervechurn",
    title: "ZerveChurn — SaaS Churn Analytics & GNNs",
    description:
      "End-to-end user-behavior analytics and churn-prediction pipeline on 409K events and 5.4K users. Features Soft Voting ensemble (0.9414 ROC-AUC on leakage-free holdout), custom PyTorch GraphSAGE embeddings, causal inference, and automated weekly executive reports.",
    tech: ["Python", "pandas", "scikit-learn", "PyTorch", "GraphSAGE", "Streamlit", "Plotly"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/ZerveChurn",
    demo: "https://zervechurn.streamlit.app/",
    featured: true,
    category: "ml",
    badge: "0.9414 ROC-AUC · 409K Events",
  },
  {
    id: "mythforge",
    title: "MythForge — Mythological Universe Engine",
    description:
      "Generates full mythological universes, pantheons, and histories using Gemini, LlamaIndex, and Gradio, with RAG-based lore Q&A and interactive world exploration. Won 4th place at the Gradio x Anthropic MCP 1st Birthday Hackathon.",
    tech: ["Python", "Gemini 2.5", "LlamaIndex", "Gradio", "RAG", "Hugging Face"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/MythForge",
    demo: "https://huggingface.co/spaces/MCP-1st-Birthday/mythforge",
    featured: true,
    category: "ai",
    badge: "4th Place · Anthropic Hackathon",
  },
  {
    id: "winsweep",
    title: "WinSweep — Windows Disk Cleaner in Rust",
    description:
      "Safe, high-performance Windows disk cleaner written in Rust featuring dual GUI + CLI interfaces. Cleans and optimizes caches across 33+ package managers, browser data, WSL distributions, and Docker environments.",
    tech: ["Rust", "Tauri", "CLI", "Windows API", "Docker", "WSL"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/WinSweep",
    featured: true,
    category: "tools",
    badge: "Rust · Dual GUI + CLI",
  },
  {
    id: "pramana-ai",
    title: "Pramana.AI — Biomedical Research Multi-Agent",
    description:
      "AI-powered biomedical research platform built with LangGraph, Groq, and React 19. Orchestrates 5 specialized reasoning agents, real-time token streaming, and Model Context Protocol (MCP) tool integration for synthesis.",
    tech: ["TypeScript", "LangGraph", "Groq", "React 19", "FastAPI", "MCP"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Pramana.AI",
    featured: false,
    category: "ai",
    badge: "5 Specialized Agents",
  },
  {
    id: "agentic-ragbot",
    title: "Agentic-RagBot — Medical Biomarker RAG",
    description:
      "Multi-agent RAG system analyzing blood test biomarkers with 6 specialist AI agents and clinical medical knowledge retrieval. Generates structured triage reports with reference range explanations and diagnostic reasoning.",
    tech: ["Python", "LangChain", "RAG", "ChromaDB", "Gradio", "Hugging Face"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Agentic-RagBot",
    demo: "https://huggingface.co/spaces/T0X1N/Agentic-RagBot",
    featured: false,
    category: "ai",
    badge: "6 Specialist Agents",
  },
  {
    id: "mediguard",
    title: "MediGuard AI — Clinical Triage WhatsApp Platform",
    description:
      "AI-powered clinical triage system combining blood-test disease prediction with an automated WhatsApp conversational agent. Built for Redact 2025 (Top 13 Finalist) using XGBoost classifiers, FastAPI backend, and WhatsApp Web API.",
    tech: ["FastAPI", "Python", "XGBoost", "React 19", "Twilio", "WhatsApp Web API"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/MediGuard",
    demo: "https://mediguard-chatbot-frontend.vercel.app",
    featured: false,
    category: "ai",
    badge: "Redact 2025 Top 13",
  },
  {
    id: "sbi-punarmilan",
    title: "SBI-Punarmilan — Agentic Asset Reclamation",
    description:
      "Agentic AI system reuniting SBI account holders with forgotten money in dormant accounts and matured FDs. Uses an intercept model across touchpoints, identity-gated disclosure, a deterministic eligibility engine, and a Neo4j shadow graph.",
    tech: ["TypeScript", "Python", "Neo4j", "Agentic AI", "Next.js", "Shadow Graph"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/SBI-Punarmilan",
    demo: "https://ggw-sbi-purnamilan.vercel.app",
    featured: false,
    category: "ai",
    badge: "Neo4j Graph · Intercept Model",
  },
  {
    id: "saral-ai",
    title: "Saral.AI — Research Paper Content Engine",
    description:
      "Transforms dense academic research papers into multi-format educational videos, podcasts, mind maps, and visual narratives using AI. Top 10 National Finalist at Megathon 2025 (IIIT Hyderabad).",
    tech: ["Python", "C", "Whisper", "Gemini", "FastAPI", "Multi-Format Gen"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Saral.AI",
    featured: false,
    category: "ai",
    badge: "Megathon 2025 Top 10",
  },
  {
    id: "amnesiac",
    title: "Amnesiac — Reverse-Turing Interrogation Game",
    description:
      "Reverse-Turing webcam interrogation game where an autonomous AI interrogator (A.M.N.) uses real-time webcam feed, microphone analysis, pulse detection, and micro-expression tracking to determine if the player is human.",
    tech: ["Python", "OpenCV", "Gradio", "PyTorch", "Audio DSP", "Hugging Face"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/amnesiac",
    demo: "https://huggingface.co/spaces/build-small-hackathon/amnesiac",
    featured: false,
    category: "ai",
    badge: "Pulse & Micro-Expression AI",
  },
  {
    id: "vibe-coding-tutor",
    title: "Vibe-Coding Tutor — Persistent Planning Claude Skill",
    description:
      "Manus-style persistent planning Claude Code Skill for the vibe-coding era: structured planning, hierarchical scratchpads, dependency graphs, and autonomous error recovery that remembers, reasons, and builds with you.",
    tech: ["Python", "Claude Code", "MCP", "Prompt Engineering", "Stateful Agent"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/vibe-coding-tutor",
    featured: false,
    category: "ai",
    badge: "Manus-Style Architecture",
  },
  {
    id: "research-paper-chatbot",
    title: "Research Paper WhatsApp Chatbot",
    description:
      "Automated WhatsApp chatbot for searching, summarizing, asking questions, and discussing academic papers via natural conversation. Features hybrid vector search and structured PDF extraction.",
    tech: ["Python", "FastAPI", "Twilio", "ChromaDB", "TypeScript", "Vercel"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Research-Paper-Chatbot",
    demo: "https://research-paper-chatbot-frontend.vercel.app/",
    featured: false,
    category: "ai",
    badge: "Twilio & Gemini RAG",
  },
  {
    id: "road-safety-chatbot",
    title: "Road Safety Intervention Recommender",
    description:
      "AI-powered engineering advisory system recommending road safety infrastructure interventions based on Indian Road Congress (IRC) standards, using Google Gemini API and hybrid RAG search.",
    tech: ["Python", "Streamlit", "Gemini API", "ChromaDB", "RAG"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Road-Safety-Intervention-Chatbot",
    demo: "https://road-safety-intervention-chatbot.streamlit.app/",
    featured: false,
    category: "ai",
    badge: "IRC Standards · Hybrid RAG",
  },
  {
    id: "spotifymcp",
    title: "SpotifyMCP — Production Claude Desktop Server",
    description:
      "Production-ready Model Context Protocol (MCP) server for Spotify. Enables Claude Desktop and AI agents to search music, control playback, manage playlists, analyze listening stats, and queue tracks via OAuth 2.0.",
    tech: ["Python", "FastMCP", "Spotify Web API", "OAuth 2.0", "AsyncIO"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/SpotifyMCP",
    featured: false,
    category: "mcp",
    badge: "FastMCP · OAuth 2.0",
  },
  {
    id: "freelancemcp",
    title: "FreelanceMCP — AI Gig Aggregator Server",
    description:
      "AI-powered freelance gig aggregator MCP server for Claude Desktop. Searches freelance gigs across platforms, generates customized proposals, analyzes market rates, and optimizes profiles using ChatGroq AI (7 GitHub stars).",
    tech: ["Python", "FastMCP", "ChatGroq", "BeautifulSoup", "Claude Desktop"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/FreelanceMCP",
    featured: false,
    category: "mcp",
    badge: "7 Stars · ChatGroq AI",
  },
  {
    id: "chainloyalty-mcp",
    title: "ChainLoyalty-MCP — Web3 Loyalty MCP Server",
    description:
      "AI-powered loyalty platform management server built with mcp-use and published on npm (@t0x1n/chainloyalty-mcp-server). Enables agents to query events, inspect rewards, debug incentive rules, and track platform referrals.",
    tech: ["TypeScript", "mcp-use", "Web3", "Node.js", "npm Package"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/ChainLoyalty-MCP",
    demo: "https://www.npmjs.com/package/@t0x1n/chainloyalty-mcp-server",
    featured: false,
    category: "mcp",
    badge: "Published on npm",
  },
  {
    id: "lumea",
    title: "Lumea — Unified Medical Platform",
    description:
      "AI-powered healthcare platform featuring OCR medical report analysis, empathetic voice assistants, and generic drug bioequivalence discovery, powered by dual-graph memory for long-term patient context.",
    tech: ["Python", "FastAPI", "OCR", "Graph Memory", "Hugging Face"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Lumea",
    demo: "https://huggingface.co/spaces/hetanshwaghela/Lumea-Unified-Medical-Platform",
    featured: false,
    category: "ml",
    badge: "Dual-Graph Memory · OCR",
  },
  {
    id: "fifa-plotting",
    title: "FIFA Analytics & Advanced Plotting",
    description:
      "Comprehensive exploratory data analysis and wage-prediction modeling spanning 7 FIFA seasons (2017–2023) across 18,000+ players, featuring multidimensional visualizations and statistical feature engineering.",
    tech: ["Python", "Jupyter", "pandas", "Seaborn", "Plotly", "EDA"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Fifa-Plotting",
    featured: false,
    category: "ml",
    badge: "7 Seasons EDA · 18K+ Players",
  },
  {
    id: "apex",
    title: "Apex — GitHub Copilot Model Orchestrator",
    description:
      "Intelligent model orchestration and prompt amplification extension for GitHub Copilot, published on the Visual Studio Code Marketplace. Enhances Copilot with task-aware routing, budget optimization, and cross-model critique.",
    tech: ["TypeScript", "VS Code Extension API", "Prompt Engineering", "Copilot API"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Apex",
    demo: "https://marketplace.visualstudio.com/items?itemName=NikhilPise.apex-ai",
    featured: false,
    category: "tools",
    badge: "VSCode Marketplace Extension",
  },
  {
    id: "veritext-ai",
    title: "VeriTextAI — Academic Integrity Platform",
    description:
      "Advanced academic integrity and plagiarism detection platform engineered for educators. Detects paraphrasing, cross-lingual plagiarism, and AI-generated text, integrating into LMS workflows.",
    tech: ["TypeScript", "React", "Python", "NLP", "LMS API"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/VeriTextAI",
    featured: false,
    category: "tools",
    badge: "AI Detection · LMS Integration",
  },
  {
    id: "sanchaya",
    title: "Sanchaya — Faculty Career & Appraisal System",
    description:
      "Intelligent faculty career platform organizing academic work, publications, research evidence, grants, emails, student outcomes, and appraisals in one unified place. SIH Internal Hackathon Winner.",
    tech: ["Python", "FastAPI", "React", "PostgreSQL", "Document Parsing"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Sanchaya",
    demo: "https://ggw-sih-internal-hackathon.vercel.app",
    featured: false,
    category: "tools",
    badge: "SIH Internal Winner",
  },
  {
    id: "odooxamalthea",
    title: "OdooXAmalthea — Multi-Tenant ERP System",
    description:
      "Full-stack ERP and Project Management system featuring a multi-tenant PostgreSQL schema, interactive Kanban board, and modular RESTful API built with React and Node.js.",
    tech: ["JavaScript", "React", "Node.js", "PostgreSQL", "REST API"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/OdooXAmalthea",
    featured: false,
    category: "tools",
    badge: "Multi-Tenant PostgreSQL",
  },
  {
    id: "sahipay",
    title: "SahiPay — Voice-First Trust Network for Bharat",
    description:
      "Voice-First Financial Trust Network for Bharat bridging the literacy gap with vernacular AI voice-banking, alternative credit scoring algorithms, and a grandma-friendly high-contrast UI. Adappt Hackathon.",
    tech: ["JavaScript", "React", "Voice AI", "WebRTC", "Financial Scoring"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/SahiPay",
    demo: "https://sahipay.vercel.app",
    featured: false,
    category: "web",
    badge: "Vernacular Voice Banking",
  },
  {
    id: "synapse",
    title: "Synapse — Decentralized AI Model Marketplace",
    description:
      "Decentralized on-chain AI model marketplace: mint model weights as verifiable NFTs, stake tokens to serve inference, and settle every API call on Ethereum Sepolia using Lit Protocol and Ponder indexing.",
    tech: ["Solidity", "Next.js", "FastAPI", "Ponder", "Lit Protocol", "Web3"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Synapse",
    featured: false,
    category: "web",
    badge: "Ethereum Sepolia · Lit Protocol",
  },
  {
    id: "chainloyalty",
    title: "ChainLoyalty — Web3 Loyalty & Rewards Engine",
    description:
      "Full-stack Web3 loyalty API platform with blockchain reward distribution, dynamic NFT achievement badges, and enterprise customer management. Published on npm (@gitgonewild/chainloyalty).",
    tech: ["TypeScript", "Solidity", "Node.js", "REST API", "Smart Contracts"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/ChainLoyalty",
    demo: "https://www.npmjs.com/package/@gitgonewild/chainloyalty",
    featured: false,
    category: "web",
    badge: "Published on npm",
  },
  {
    id: "receipts",
    title: "Receipts — Social Goal Proofs with GPS & AI",
    description:
      "Turn goals into verifiable proofs. Make commitments, verify them via GPS coordinates and photo evidence, and receive shareable proof receipts. Friends can verify wins or 'Call Cap' with AI roasts.",
    tech: ["Flutter", "Dart", "Firebase", "Geolocation", "AI Roasts"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/Receipts",
    demo: "https://287wji4l6wylxjen3cu0.share.dreamflow.app/",
    featured: false,
    category: "web",
    badge: "Flutter · GPS Verification",
  },
  {
    id: "studyflux",
    title: "StudyFlux — Adaptive AI Learning Ecosystem",
    description:
      "Personalized AI-powered learning platform with adaptive spaced-repetition flashcards, multilingual support, contextual textbook Q&A, and real-time retention dashboards.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "OpenAI API", "Vercel"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/StudyFlux",
    demo: "https://study-flux.vercel.app",
    featured: false,
    category: "web",
    badge: "Adaptive Flashcards & Q&A",
  },
  {
    id: "vidyasetu",
    title: "VidyaSetu — Institutional Academic Platform",
    description:
      "Comprehensive digital platform designed to empower students, faculty, and administrators in managing academic portfolios, achievements, and institutional accreditation workflows.",
    tech: ["JavaScript", "React", "Node.js", "Express", "MongoDB"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/VidyaSetu",
    featured: false,
    category: "web",
    badge: "Student & Faculty Governance",
  },
  {
    id: "smartsearch-influencer",
    title: "SmartSearch — AI Multi-Platform Influencer Outreach",
    description:
      "AI-powered influencer discovery and cold outreach automation platform. Scrapes and analyzes creator profiles across YouTube, Instagram, and TikTok, extracts business contact info, and generates personalized outreach emails with LLM personalization.",
    tech: ["Python", "LLM Extraction", "Web Scraping", "FastAPI", "AsyncIO"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/SmartSearch-Influencer-Email-Outreach",
    featured: false,
    category: "ai",
    badge: "Multi-Platform · Automated Outreach",
  },
  {
    id: "nodpi",
    title: "NoDPI — Deep Packet Inspection Bypass Utility",
    description:
      "High-performance network utility in Python that evades Deep Packet Inspection (DPI) censorship by implementing TCP window size spoofing, SNI fragmentation, and out-of-order packet reassembly.",
    tech: ["Python", "Networking", "TCP/IP", "DPI Bypass", "Sockets"],
    status: "live",
    github: "https://github.com/nikhilpravinpise/NoDPI",
    featured: false,
    category: "tools",
    badge: "SNI Fragmentation · TCP Spoofing",
  }
];

export interface Skill {
  name: string;
  level?: string;
  category: "languages" | "ml" | "ai" | "tools";
}

export const skills: Record<string, Skill[]> = {
  languages: [
    { name: "Python (Advanced)", category: "languages" },
    { name: "C / C++", category: "languages" },
    { name: "Java", category: "languages" },
    { name: "JavaScript (ES6+)", category: "languages" },
    { name: "Dart", category: "languages" },
    { name: "SQL", category: "languages" },
    { name: "Bash", category: "languages" },
    { name: "HTML5 / CSS3", category: "languages" },
  ],
  ml: [
    { name: "PyTorch", category: "ml" },
    { name: "TensorFlow", category: "ml" },
    { name: "Scikit-Learn", category: "ml" },
    { name: "Pandas & NumPy", category: "ml" },
    { name: "Graph Neural Networks", category: "ml" },
    { name: "Causal Inference", category: "ml" },
    { name: "Feature Engineering", category: "ml" },
  ],
  ai: [
    { name: "LLMs & On-Device SLMs", category: "ai" },
    { name: "Model Context Protocol (MCP)", category: "ai" },
    { name: "LiteRT-LM & Gemma 4", category: "ai" },
    { name: "LangGraph Multi-Agent", category: "ai" },
    { name: "Hybrid RAG Systems", category: "ai" },
    { name: "Hugging Face & Transformers", category: "ai" },
    { name: "Vapi Voice Agents", category: "ai" },
  ],
  tools: [
    { name: "FastAPI & Flask", category: "tools" },
    { name: "React 19 & Vite", category: "tools" },
    { name: "Flutter (Android)", category: "tools" },
    { name: "Docker & Compose", category: "tools" },
    { name: "Git & GitHub Actions", category: "tools" },
    { name: "GraphQL & REST APIs", category: "tools" },
    { name: "Webhooks & OAuth 2.1", category: "tools" },
  ],
};

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  link?: string;
}

export const certifications: Certification[] = [
  {
    id: "ml-specialization",
    title: "Machine Learning Specialization",
    issuer: "Stanford Online & DeepLearning.AI",
    date: "Sept 2025",
    description: "Supervised learning, neural networks, unsupervised learning, recommender systems, and reinforcement learning.",
  },
  {
    id: "mcp-intro",
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    date: "Aug 2025",
    description: "Foundational architecture, client-server transport protocols, and tool definitions for Claude Desktop.",
  },
  {
    id: "mcp-advanced",
    title: "Advanced Topics in Model Context Protocol",
    issuer: "Anthropic",
    date: "Aug 2025",
    description: "Advanced MCP server construction, dynamic resources, prompt templates, and security patterns.",
  },
  {
    id: "cs50ai",
    title: "CS50AI: Introduction to Artificial Intelligence",
    issuer: "Harvard University",
    date: "June 2025",
    description: "Search, knowledge representation, probability, optimization, machine learning, neural networks, and NLP.",
  },
  {
    id: "cs50x",
    title: "CS50X: Introduction to Computer Science",
    issuer: "Harvard University",
    date: "Sept 2024",
    description: "Algorithmic thinking, data structures, memory management in C, SQL, and web applications.",
  },
  {
    id: "cs50p",
    title: "CS50P: Programming with Python",
    issuer: "Harvard University",
    date: "Aug 2024",
    description: "Object-oriented programming, unit testing, regular expressions, file I/O, and library design in Python.",
  },
];

export interface Achievement {
  id: string;
  title: string;
  event: string;
  organizer: string;
  date: string;
  description: string;
  icon: "trophy" | "medal" | "star" | "award";
}

export const achievements: Achievement[] = [
  {
    id: "mcp-birthday",
    title: "4th Place — MCP's 1st Birthday",
    event: "Gradio x Anthropic MCP Hackathon",
    organizer: "Anthropic & Gradio",
    date: "Dec 2025",
    description: "Built Project Aether — GraphQL-first Medium scraping, 10-tool MCP server, and AI research synthesis ecosystem for Claude Desktop.",
    icon: "trophy",
  },
  {
    id: "technograd",
    title: "2nd Runner-Up",
    event: "Technograd 4.0",
    organizer: "DJS NSDC",
    date: "Nov 2025",
    description: "National AI-ML hackathon solving complex predictive modeling challenges under strict latency constraints.",
    icon: "medal",
  },
  {
    id: "hackathon-finalist",
    title: "8+ National Hackathon Finalist",
    event: "Megathon 2025 (Top 10) & Redact 2025 (Top 13)",
    organizer: "IIIT Hyderabad, SPIT Mumbai & Premier Hackathons",
    date: "2025 – Present",
    description: "Consistently ranked among top engineering teams nationally across AI agent, healthtech, and fintech domains.",
    icon: "star",
  },
  {
    id: "asteroid-discoveries",
    title: "3 Preliminary Asteroid Discoveries",
    event: "Citizen Science Asteroid Search Campaign",
    organizer: "IASC x NASA",
    date: "Dec 2025",
    description: "Identified and cataloged 3 preliminary near-Earth asteroid candidates through computer-aided astronomical image analysis.",
    icon: "award",
  },
];

export type SectionId =
  | "home"
  | "about"
  | "experience"
  | "extracurriculars"
  | "projects"
  | "skills"
  | "certifications"
  | "achievements"
  | "blog"
  | "contact";

export interface SectionDef {
  id: SectionId;
  label: string;
}

/**
 * Single source of truth for the page's sections, in DOM order.
 * Navbar, mobile menu and FloatingDock all derive from this, and
 * src/test/nav-consistency.test.tsx asserts it matches what Index renders.
 */
export const sections: SectionDef[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "extracurriculars", label: "Extracurriculars" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export const navLinks = sections
  .filter((section) => section.id !== "home")
  .map((section) => ({ href: `#${section.id}`, label: section.label }));

// Curated subset of sections surfaced as quick links in the footer.
export const footerSectionIds: SectionId[] = [
  "about",
  "experience",
  "extracurriculars",
  "projects",
  "contact",
];

export interface UpcomingArticle {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  readTime: string;
  topics: string[];
}

export const upcomingArticles: UpcomingArticle[] = [
  {
    id: "on-device-slm",
    title: "Running Gemma 4 On-Device via LiteRT-LM in Flutter",
    description: "A deep dive into deploying quantized on-device SLMs with zero cloud dependency and strict JSON-schema safety bounds.",
    category: "On-Device AI",
    status: "Writing in Progress",
    readTime: "8 min read",
    topics: ["Gemma 4", "LiteRT-LM", "Flutter", "Edge AI"],
  },
  {
    id: "production-mcp",
    title: "Building Fault-Tolerant MCP Servers with FastMCP",
    description: "Architectural patterns for production-grade Model Context Protocol servers: tool fallbacks, circuit breakers, and rate limiters.",
    category: "MCP & Agents",
    status: "Research Phase",
    readTime: "10 min read",
    topics: ["MCP", "Claude", "FastMCP", "Resilience"],
  },
  {
    id: "graph-neural-networks",
    title: "GraphSAGE2 for SaaS User Retention & Churn Prediction",
    description: "Overcoming residual label leakage in high-volume event logs using PyTorch graph embeddings and causal validation.",
    category: "Machine Learning",
    status: "Drafting",
    readTime: "12 min read",
    topics: ["GraphSAGE", "PyTorch", "Causal ML", "Data Science"],
  },
];
