// ═══════════════════════════════════════════════════════════════════════════
// NIKHIL PISE — PORTFOLIO DATA
// All personal information, projects, skills, and achievements
// ═══════════════════════════════════════════════════════════════════════════

export const personalInfo = {
  name: "Nikhil Pise",
  fullName: "Nikhil Pravin Pise",
  title: "ML Engineer & AI Agent Builder",
  tagline: "Building intelligent systems that solve real-world problems",
  description: "Data Science Sophomore at DJ Sanghvi College with a passion for Machine Learning, AI Agents, and MCP Server development. Transforming raw data into meaningful insights.",
  email: "nikhilpise2006@gmail.com",
  location: "Mumbai, India",
  github: "https://github.com/N1KH1LT0X1N",
  linkedin: "https://linkedin.com/in/nikhil-pravin-pise",
  resume: "https://drive.google.com/file/d/1XaNb-tvArvTUApwV8j0e7jS-6VZ5vCYo/view?usp=drive_link",
  avatar: "https://avatars.githubusercontent.com/u/88765828?v=4",
};

export const stats = {
  repositories: 26,
  cgpa: 9.235,
  hackathons: "10+",
  followers: 11,
};

export const education = {
  institution: "SVKM's Dwarkadas Jivanlal Sanghvi College of Engineering",
  shortName: "DJ Sanghvi",
  degree: "B.Tech in Computer Science & Engineering (Data Science)",
  period: "Sept 2024 – Present",
  cgpa: "9.235/10",
  location: "Mumbai, India",
  subjects: ["Machine Learning", "Deep Learning", "NLP", "Data Mining", "Big Data", "Algorithms"],
};

export const experience = [
  {
    id: 1,
    role: "ML Co-Committee Member",
    organization: "DJS S4DS",
    period: "Sept 2025 – Present",
    location: "Mumbai",
    highlights: [
      "FIFA Player Analytics: Analyzed 7 FIFA seasons (2017–2023) with EDA, cleaning & feature engineering",
      "Built wage-prediction models validated via cross-validation & explainability",
      "Authored hard-difficulty problem statements for Extract 4.0 with edge-case datasets",
    ],
    status: "active" as const,
  },
];

export type ProjectStatus = "live" | "archived" | "in-progress";
export type ProjectType = "personal" | "hackathon" | "academic";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  status: ProjectStatus;
  github?: string;
  demo?: string;
  featured: boolean;
  category: "mcp" | "ai" | "ml" | "web";
  type: ProjectType;
  isForked?: boolean;
}

// Personal Projects
export const personalProjects: Project[] = [
  {
    id: "medium-agent",
    title: "Medium-Agent",
    description: "📚 Turn Medium articles into audio, summaries, and AI reports. Features robust scraping with anti-bot bypass, Claude Desktop (MCP) integration, and Gradio UI.",
    tech: ["MCP", "Python", "Gradio", "LangChain"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/Medium-Agent",
    featured: true,
    category: "mcp",
    type: "personal",
  },
  {
    id: "freelance-mcp",
    title: "FreelanceMCP",
    description: "🚀 AI-powered freelance gig aggregator MCP server for Claude Desktop. Search gigs, generate proposals, negotiate rates & optimize profiles with ChatGroq AI.",
    tech: ["MCP", "Python", "ChatGroq", "Claude Desktop"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/FreelanceMCP",
    featured: true,
    category: "mcp",
    type: "personal",
  },
  {
    id: "spotify-mcp",
    title: "SpotifyMCP",
    description: "🎵 Production-ready MCP server for Spotify - Control playback, manage playlists, search music & more via AI assistants like Claude Desktop.",
    tech: ["MCP", "Python", "Spotify API", "OAuth 2.1"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/SpotifyMCP",
    featured: true,
    category: "mcp",
    type: "personal",
  },
  {
    id: "research-chatbot",
    title: "Research-Paper-Chatbot",
    description: "📝 A WhatsApp chatbot for asking, searching, summarizing and questioning research papers using Semantic Scholar & arXiv.",
    tech: ["Flask", "Twilio", "Gemini", "SQLite"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/Research-Paper-Chatbot",
    demo: "https://wa.me/14155238886?text=join%20pocket-afternoon",
    featured: true,
    category: "ai",
    type: "personal",
  },
  {
    id: "mediguard-chatbot",
    title: "MediGuard-Chatbot",
    description: "🤖 An automated WhatsApp bot that enables programmatic messaging, command handling, and custom interactions using WhatsApp Web API.",
    tech: ["JavaScript", "WhatsApp Web API", "Node.js"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/MediGuard-Chatbot",
    featured: false,
    category: "web",
    type: "personal",
  },
  {
    id: "fifa-analytics",
    title: "FIFA-Plotting",
    description: "😬 I was told to make graphs that might blow your minds, idk how, follow me as I fail miserably (spoiler alert - I did it).",
    tech: ["Python", "Pandas", "Matplotlib", "Scikit-learn"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/Fifa-Plotting",
    featured: true,
    category: "ml",
    type: "personal",
  },
];

// Hackathon Projects
export const hackathonProjects: Project[] = [
  {
    id: "pramana-ai",
    title: "Pramana.AI",
    description: "🧬 AI-powered biomedical research platform built with LangGraph, Groq, and React 19. Features 5 specialized agents, real-time streaming, and MCP integration.",
    tech: ["React 19", "LangGraph", "Groq", "MCP"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/Pramana.AI",
    featured: true,
    category: "ai",
    type: "hackathon",
  },
  {
    id: "saral-ai",
    title: "Saral.AI",
    description: "🎓 Transform research papers into educational videos, podcasts, mind maps, and visual stories using AI. Megathon 2025 Top 10 Finalist.",
    tech: ["AI", "Python", "NLP", "Video Generation"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/Saral.AI",
    featured: true,
    category: "ai",
    type: "hackathon",
    isForked: true,
  },
  {
    id: "mediguard",
    title: "MediGuard",
    description: "🩺 AI-powered clinical triage: blood-test disease prediction + WhatsApp bot integration using XGBoost and FastAPI.",
    tech: ["Python", "XGBoost", "FastAPI", "ML"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/MediGuard",
    featured: true,
    category: "ai",
    type: "hackathon",
    isForked: true,
  },
  {
    id: "sahipay",
    title: "SahiPay",
    description: "💸 A Voice-First Financial Trust Network for Bharat. Bridging the literacy gap with AI voice-banking, alternative credit scoring, and 'Grandma-friendly' UI.",
    tech: ["Voice AI", "FinTech", "React", "Accessibility"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/SahiPay",
    featured: true,
    category: "ai",
    type: "hackathon",
    isForked: true,
  },
  {
    id: "vidyasetu",
    title: "VidyaSetu",
    description: "📚 Comprehensive digital platform to empower students, faculty, and administrators in managing academic portfolios and institutional accreditation.",
    tech: ["React", "Node.js", "MongoDB", "EdTech"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/VidyaSetu",
    featured: false,
    category: "web",
    type: "hackathon",
  },
  {
    id: "road-safety",
    title: "Road Safety Intervention",
    description: "🛑 AI-powered system for recommending road safety interventions based on IRC standards using Gemini API and hybrid RAG search.",
    tech: ["Python", "Gemini API", "RAG", "Flask"],
    status: "live",
    github: "https://github.com/N1KH1LT0X1N/Road-Safety-Intervention-Chatbot",
    featured: true,
    category: "ai",
    type: "hackathon",
  },
];

// Combined featured projects for main display
export const featuredProjects: Project[] = [
  ...personalProjects.filter(p => p.featured),
  ...hackathonProjects.filter(p => p.featured),
];

export const cs50Projects: Project[] = [
  {
    id: "shopping",
    title: "Shopping",
    description: "K-NN classifier to predict online shopping purchase intent with sensitivity and specificity metrics",
    tech: ["Python", "Scikit-learn", "K-NN"],
    status: "archived",
    featured: false,
    category: "ml",
    type: "academic",
  },
  {
    id: "pagerank",
    title: "PageRank",
    description: "Google's PageRank with Markov Chain sampling and power iteration for web page ranking",
    tech: ["Python", "Probability", "Markov Chains"],
    status: "archived",
    featured: false,
    category: "ml",
    type: "academic",
  },
  {
    id: "traffic",
    title: "Traffic",
    description: "CNN to classify 43 German traffic signs with high accuracy using TensorFlow and OpenCV",
    tech: ["TensorFlow", "CNN", "OpenCV"],
    status: "archived",
    featured: false,
    category: "ml",
    type: "academic",
  },
  {
    id: "questions",
    title: "Questions",
    description: "Question-answering system using TF-IDF ranking and query term density analysis",
    tech: ["Python", "NLP", "TF-IDF"],
    status: "archived",
    featured: false,
    category: "ai",
    type: "academic",
  },
  {
    id: "crossword",
    title: "Crossword",
    description: "AI crossword generator using constraint satisfaction with AC-3 and backtracking",
    tech: ["Python", "CSP", "Backtracking"],
    status: "archived",
    featured: false,
    category: "ai",
    type: "academic",
  },
  {
    id: "tictactoe",
    title: "Tic-Tac-Toe",
    description: "Unbeatable AI using minimax with alpha-beta pruning and Pygame UI",
    tech: ["Python", "Minimax", "Pygame"],
    status: "archived",
    featured: false,
    category: "ai",
    type: "academic",
  },
  {
    id: "nim",
    title: "Nim",
    description: "Self-learning AI using Q-Learning with ε-greedy decision making",
    tech: ["Python", "RL", "Q-Learning"],
    status: "archived",
    featured: false,
    category: "ml",
    type: "academic",
  },
  {
    id: "minesweeper",
    title: "Minesweeper",
    description: "AI using logical inference and knowledge base reasoning to solve Minesweeper",
    tech: ["Python", "Logic", "Set Theory"],
    status: "archived",
    featured: false,
    category: "ai",
    type: "academic",
  },
  {
    id: "parser",
    title: "Parser",
    description: "NLP parser that extracts noun phrases using context-free grammar and NLTK",
    tech: ["Python", "NLTK", "NLP"],
    status: "archived",
    featured: false,
    category: "ai",
    type: "academic",
  },
  {
    id: "degrees",
    title: "Degrees",
    description: "BFS algorithm to find degrees of separation between actors through films",
    tech: ["Python", "BFS", "Graph"],
    status: "archived",
    featured: false,
    category: "ai",
    type: "academic",
  },
];

export interface Skill {
  name: string;
  category: "languages" | "ml" | "web" | "tools";
}

export const skills: Record<string, Skill[]> = {
  languages: [
    { name: "Python", category: "languages" },
    { name: "C/C++", category: "languages" },
    { name: "Java", category: "languages" },
    { name: "JavaScript", category: "languages" },
    { name: "SQL", category: "languages" },
    { name: "Bash", category: "languages" },
  ],
  ml: [
    { name: "PyTorch", category: "ml" },
    { name: "TensorFlow", category: "ml" },
    { name: "Scikit-learn", category: "ml" },
    { name: "Pandas", category: "ml" },
    { name: "NumPy", category: "ml" },
    { name: "Hugging Face", category: "ml" },
    { name: "LangChain", category: "ml" },
    { name: "OpenCV", category: "ml" },
  ],
  web: [
    { name: "Flask", category: "web" },
    { name: "FastAPI", category: "web" },
    { name: "React", category: "web" },
    { name: "HTML/CSS", category: "web" },
    { name: "REST APIs", category: "web" },
    { name: "Webhooks", category: "web" },
  ],
  tools: [
    { name: "Git/GitHub", category: "tools" },
    { name: "Docker", category: "tools" },
    { name: "MCP", category: "tools" },
    { name: "AWS", category: "tools" },
    { name: "Twilio", category: "tools" },
    { name: "SQLite", category: "tools" },
  ],
};

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  logo?: string;
}

export const certifications: Certification[] = [
  {
    id: "ml-stanford",
    title: "Machine Learning Specialization",
    issuer: "Stanford Online",
    date: "Sept 2025",
    description: "Core ML algorithms and applications",
  },
  {
    id: "mcp-anthropic",
    title: "Anthropic MCP Series",
    issuer: "Anthropic",
    date: "Aug 2025",
    description: "Introduction to MCPs and Advanced Topics",
  },
  {
    id: "cs50ai",
    title: "CS50's Introduction to AI with Python",
    issuer: "Harvard University",
    date: "June 2025",
    description: "7 weeks, 12 major AI projects",
  },
  {
    id: "cs50x",
    title: "CS50's Introduction to Computer Science",
    issuer: "Harvard University",
    date: "Sept 2024",
    description: "Algorithms, data structures, web development",
  },
  {
    id: "cs50p",
    title: "CS50's Introduction to Programming with Python",
    issuer: "Harvard University",
    date: "Aug 2024",
    description: "Core Python programming concepts",
  },
  {
    id: "aws-ml",
    title: "AWS Academy Machine Learning Foundations",
    issuer: "Amazon Web Services",
    date: "Dec 2024",
    description: "ML concepts and AWS services",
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
    id: "makex",
    title: "1st National Runner-up",
    event: "MakeX World Robotics Competition",
    organizer: "MakeX",
    date: "2023",
    description: "Competed at the national level in robotics competition",
    icon: "trophy",
  },
  {
    id: "technograd",
    title: "2nd Runner-Up",
    event: "Technograd 4.0",
    organizer: "DJS NSDC",
    date: "Nov 2025",
    description: "AI-ML Hackathon showcasing ML skills",
    icon: "medal",
  },
  {
    id: "megathon",
    title: "Top 10 Finalist",
    event: "Megathon 2025",
    organizer: "E-Cell IIIT Hyderabad",
    date: "Oct 2025",
    description: "Built Saral.AI - research paper transformation platform",
    icon: "star",
  },
  {
    id: "datahack",
    title: "Certificate of Appreciation",
    event: "DataHack 3.0",
    organizer: "DJS S4DS",
    date: "2024",
    description: "Recognized for Data Science and ML skills",
    icon: "award",
  },
  {
    id: "codechef",
    title: "2⭐ Rating",
    event: "CodeChef",
    organizer: "CodeChef",
    date: "Ongoing",
    description: "Participated in 10+ hackathons and contests",
    icon: "star",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#blog", label: "Blog" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

// ═══════════════════════════════════════════════════════════════════════════
// BLOG POSTS
// ═══════════════════════════════════════════════════════════════════════════

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "getting-started-with-mcp-servers",
    title: "Getting Started with MCP Servers",
    excerpt: "A comprehensive guide to building Model Context Protocol servers for Claude Desktop. Learn how to create powerful AI integrations that extend Claude's capabilities.",
    content: `# Getting Started with MCP Servers

The Model Context Protocol (MCP) is a powerful way to extend Claude Desktop's capabilities by creating custom servers that provide tools, resources, and prompts.

## What is MCP?

MCP is an open protocol that enables AI assistants like Claude to interact with external systems through a standardized interface. Think of it as a way to give Claude "superpowers" by connecting it to APIs, databases, and custom logic.

## Why Build MCP Servers?

- **Extend Claude's capabilities** with custom tools
- **Access external data sources** like databases and APIs
- **Automate workflows** through AI-powered integrations
- **Create reusable components** for AI applications

## Setting Up Your First Server

To get started, you'll need Python 3.10+ and the MCP SDK:

\`pip install mcp\`

### Basic Server Structure

Every MCP server follows a similar pattern: define tools, implement handlers, and expose resources.

## Best Practices

- Keep tools focused and single-purpose
- Provide clear descriptions for Claude
- Handle errors gracefully
- Use async operations for I/O

Building MCP servers opens up endless possibilities for AI integration. Start simple and iterate!`,
    date: "Dec 2025",
    readTime: "5 min",
    category: "MCP",
    tags: ["AI", "Claude", "MCP", "Python"],
    featured: true,
  },
  {
    id: "2",
    slug: "building-ai-agents-with-langgraph",
    title: "Building AI Agents with LangGraph",
    excerpt: "Explore how to create sophisticated AI agents using LangGraph's graph-based architecture for complex reasoning and multi-step tasks.",
    content: `# Building AI Agents with LangGraph

LangGraph provides a powerful framework for building stateful, multi-step AI agents that can reason and take actions.

## Why LangGraph?

Traditional LLM chains are linear, but real-world problems often require:

- Conditional branching
- Loops and iterations
- State management
- Parallel execution

LangGraph solves these with a graph-based architecture.

## Core Concepts

### Nodes
Functions that process state and return updates.

### Edges
Define flow between nodes, can be conditional.

### State
Shared context that persists across the graph.

## Building a Research Agent

Here's how to structure a multi-step research agent:

1. **Query Expansion** - Generate search variations
2. **Web Search** - Fetch relevant sources
3. **Content Extraction** - Parse and clean data
4. **Synthesis** - Combine findings into coherent output

## Real-World Applications

- Biomedical research assistants
- Code analysis and generation
- Document processing pipelines
- Customer support automation

LangGraph makes building complex agents intuitive and maintainable.`,
    date: "Nov 2025",
    readTime: "7 min",
    category: "AI",
    tags: ["AI", "LangGraph", "Agents", "Python"],
    featured: false,
  },
  {
    id: "3",
    slug: "machine-learning-fundamentals",
    title: "Machine Learning Fundamentals: A Practical Guide",
    excerpt: "Essential ML concepts every aspiring data scientist should know, from supervised learning to neural networks.",
    content: `# Machine Learning Fundamentals

Machine learning is transforming how we solve problems. Here's a practical guide to the essential concepts.

## Types of Learning

### Supervised Learning
Learn from labeled examples. Classification and regression.

### Unsupervised Learning
Find patterns in unlabeled data. Clustering and dimensionality reduction.

### Reinforcement Learning
Learn through trial and error. Agents and rewards.

## Key Algorithms

- **Linear Regression** - Predict continuous values
- **Logistic Regression** - Binary classification
- **Decision Trees** - Interpretable models
- **Random Forests** - Ensemble learning
- **Neural Networks** - Deep learning foundation

## The ML Pipeline

1. Data Collection
2. Preprocessing
3. Feature Engineering
4. Model Selection
5. Training
6. Evaluation
7. Deployment

## Common Pitfalls

- Overfitting to training data
- Data leakage
- Ignoring class imbalance
- Skipping cross-validation

## Tools of the Trade

- **Scikit-learn** for classical ML
- **PyTorch/TensorFlow** for deep learning
- **Pandas** for data manipulation
- **Matplotlib/Seaborn** for visualization

Start with simple models and increase complexity only when needed.`,
    date: "Oct 2025",
    readTime: "8 min",
    category: "ML",
    tags: ["Machine Learning", "Python", "Data Science"],
    featured: false,
  },
  {
    id: "4",
    slug: "whatsapp-bots-with-python",
    title: "Building WhatsApp Bots with Python",
    excerpt: "Learn how to create intelligent WhatsApp chatbots using Python, Twilio, and AI APIs for automated messaging.",
    content: `# Building WhatsApp Bots with Python

WhatsApp bots can automate customer support, send notifications, and create interactive experiences.

## Architecture Overview

The typical stack includes:
- Flask/FastAPI for the webhook server
- Twilio for WhatsApp API access
- AI APIs (Gemini, OpenAI) for intelligence

## Setting Up Twilio

1. Create a Twilio account
2. Set up a WhatsApp sandbox
3. Configure webhook URLs

## Handling Messages

Your webhook receives incoming messages and must respond within 15 seconds.

### Message Types
- Text messages
- Media (images, documents)
- Location data
- Interactive buttons

## Adding AI Intelligence

Integrate with AI APIs to:
- Answer questions naturally
- Summarize content
- Generate responses
- Process documents

## Use Cases

- **Research Assistant** - Search and summarize papers
- **Customer Support** - Handle FAQs automatically
- **Booking Systems** - Schedule appointments
- **Notifications** - Send alerts and updates

## Best Practices

- Handle rate limits gracefully
- Implement conversation state
- Provide fallback responses
- Log conversations for debugging

WhatsApp bots are powerful tools for automation and engagement.`,
    date: "Sept 2025",
    readTime: "6 min",
    category: "Web",
    tags: ["Python", "WhatsApp", "Twilio", "Bots"],
    featured: false,
  },
];
