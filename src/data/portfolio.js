export const personalInfo = {
  name: "Imteyaz Alam",
  shortName: "Imteyaz",
  role: "AI Engineer & Backend Developer",
  tagline: "Building production-grade RAG pipelines, AI developer tools, and high-throughput backend systems.",
  availability: "Open to SWE & AI Engineering Roles",
  location: "Greater Noida, India",
  education: {
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    college: "Galgotias College of Engineering and Technology",
    duration: "2024 – 2028",
    cgpa: "8.09 / 10",
  },
  description:
    "I architect intelligent applications and resilient backend infrastructure—specializing in Python, FastAPI, hybrid retrieval RAG systems, Graph Neural Networks, and low-latency distributed APIs.",
  aboutParagraphs: [
    "I'm an Artificial Intelligence and Machine Learning undergraduate at Galgotias College of Engineering and Technology (CGPA: 8.09/10), focused on bridging applied AI research with production backend engineering.",
    "From engineering multi-tenant RAG platforms with int8 ONNX rerankers and strict citation validation to sole-developing a 10K-concurrent-user news publishing backend during my SDE internship, I care deeply about measurable accuracy, low memory footprints, and clean system architecture.",
    "Beyond system building, I actively practice algorithmic problem-solving with 450+ problems solved on LeetCode and a 1,645 contest rating."
  ],
  email: "imteyaza2004@gmail.com",
  phone: "+91-7352503744",
  github: "https://github.com/Imteyaz-428",
  linkedin: "https://www.linkedin.com/in/imteyaz428",
  leetcode: "https://leetcode.com/Imteyaz30",
  profileImage: "/images/profile.jpg",
  resume: "/resume.pdf",
};

export const stats = [
  { label: "Academic CGPA", value: "8.09", sub: "B.Tech AIML" },
  { label: "DSA Solved", value: "450+", sub: "LeetCode (1,645 Rating)" },
  { label: "RAG Hit@1", value: "92.9%", sub: "Up from 78.6% via Reranking" },
  { label: "Backend RAM", value: "~170MB", sub: "int8 ONNX Optimization" },
];

export const experience = [
  {
    role: "Software Development Engineer Intern",
    company: "Khatakhat Logistics Pvt. Ltd.",
    location: "Remote / India",
    duration: "May 2026 – July 2026",
    type: "Internship",
    summary:
      "Sole developer of Ichel News Network (INN), a pre-launch digital news publishing platform engineered for high concurrency and search engine discoverability.",
    points: [
      "Architected and built the FastAPI + PostgreSQL backend powering content management and multi-stage editorial workflows.",
      "Engineered for a 10K concurrent-user target using Redis caching (5-minute TTL) to cut database load and validated throughput via system stress testing.",
      "Implemented Next.js Server-Side Rendering (SSR) to optimize search engine crawlability and Google News indexing.",
      "Developed a dedicated React admin dashboard for article lifecycle, media assets, and publishing workflow management.",
      "Containerized MinIO via Docker Compose as an S3-compatible object storage layer for local development and media handling.",
      "Authored the end-to-end Product Requirements Document (PRD), defining system architecture, REST API contracts, and relational data models."
    ],
    tech: ["FastAPI", "PostgreSQL", "Redis", "Next.js SSR", "React", "MinIO", "Docker"]
  }
];

export const skillCategories = [
  {
    title: "AI & Generative AI",
    icon: "brain",
    skills: [
      "LLMs",
      "RAG Pipelines",
      "Hybrid Search (RRF)",
      "Cross-Encoder Reranking",
      "Embeddings",
      "LangChain",
      "AI Agents",
      "Graph Neural Networks",
      "ONNX Runtime"
    ]
  },
  {
    title: "Backend & Systems",
    icon: "server",
    skills: [
      "FastAPI",
      "REST APIs",
      "SQLAlchemy",
      "Alembic",
      "JWT & RBAC",
      "SSE Streaming",
      "Docker & Compose",
      "Next.js SSR"
    ]
  },
  {
    title: "Machine Learning",
    icon: "cpu",
    skills: [
      "PyTorch",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Feature Engineering"
    ]
  },
  {
    title: "Databases & Storage",
    icon: "database",
    skills: [
      "PostgreSQL",
      "pgvector",
      "Redis",
      "MySQL",
      "MinIO (S3)"
    ]
  },
  {
    title: "Programming Languages",
    icon: "code",
    skills: ["Python", "C++", "Java", "JavaScript (ES6+)", "SQL"]
  },
  {
    title: "Core CS & DevOps",
    icon: "terminal",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Git & GitHub",
      "GitHub Actions (CI)",
      "Pytest"
    ]
  }
];

export const projects = [
  {
    title: "Enterprise RAG Platform",
    category: "AI Engineering / Distributed Backend",
    subtitle: "Multi-tenant document Q&A engine with hybrid retrieval & ONNX reranking",
    description:
      "Production-grade multi-tenant document Q&A platform combining pgvector semantic search, BM25 full-text retrieval (RRF), cross-encoder reranking, and strict page-level citation validation.",
    metrics: [
      { label: "Hit@1 Accuracy", value: "78.6% → 92.9%" },
      { label: "MRR Score", value: "0.88 → 0.96" },
      { label: "Memory Footprint", value: "~170 MiB" },
      { label: "Test Coverage", value: "210+ Tests" }
    ],
    highlights: [
      "Built hybrid retrieval (vector + full-text via Reciprocal Rank Fusion) with a cross-encoder reranker, boosting Hit@1 to 92.9% and MRR to 0.96.",
      "Added LLM query rewriting for multi-turn follow-ups (Hit@5: 87.5% → 100%) and a citation validator achieving 33/33 accurate refusals on unanswerable queries with 0 false refusals.",
      "Slashed backend RAM to ~170 MiB by replacing PyTorch with a 22 MB int8 ONNX reranker at identical accuracy, plus automatic Gemini → Groq → DeepSeek LLM fallback.",
      "Implemented hierarchical RBAC, JWT refresh tokens, org-level tenant isolation, Alembic migrations, React SSE streaming UI, and GitHub Actions CI."
    ],
    stack: ["FastAPI", "React", "PostgreSQL", "pgvector", "Redis", "ONNX", "Docker", "GitHub Actions"],
    github: "https://github.com/Imteyaz-428/Enterprise-RAG-Platform",
    demo: "https://enterprise-rag-platform-three.vercel.app",
    featured: true
  },
  {
    title: "Code Guardian AI",
    category: "AI Developer Tools / Program Analysis",
    subtitle: "Static + Graph Neural Network vulnerability detection & automated patching",
    description:
      "An AI-powered code intelligence platform that parses repositories into structural graphs, predicts high-risk modules via a hybrid static + GNN pipeline, and verifies generated fixes in an isolated sandbox.",
    metrics: [
      { label: "Graph Views", value: "AST / CFG / Call" },
      { label: "Risk Model", value: "Static + GNN" },
      { label: "Verification", value: "Sandbox + Pytest" },
      { label: "Explainability", value: "Risk Attribution" }
    ],
    highlights: [
      "Engineered AST-based static analysis extracting code complexity metrics, dependency graphs, call graphs, and Control Flow Graphs (CFG).",
      "Built a hybrid risk assessment pipeline fusing deterministic static rules with Graph Neural Network (GNN) predictions and explainable risk insights.",
      "Integrated AI-powered patch generation paired with sandboxed verification enforcing Python syntax validation and automated test execution."
    ],
    stack: ["Python", "FastAPI", "React", "PyTorch", "GNN", "AST", "Docker"],
    github: "https://github.com/Imteyaz-428/Code-Guardian-AI",
    featured: true
  },
  {
    title: "CampusFlow AI",
    category: "AI / Full Stack",
    subtitle: "Intelligent campus workflow & student productivity assistant",
    description:
      "A modern AI-driven campus management and student assistance web application designed to streamline academic workflows and information discovery.",
    stack: ["React", "Tailwind CSS", "AI Integration", "REST APIs"],
    github: "https://github.com/Imteyaz-428/campusFlowAI",
    demo: "https://campus-flow-ai-navy.vercel.app",
    featured: false
  },
  {
    title: "AI Interview Coach",
    category: "Generative AI / EdTech",
    subtitle: "Interactive AI mock interview simulator with real-time feedback",
    description:
      "An AI-powered technical interview preparation platform generating role-specific questions, evaluating candidate responses, and providing actionable improvement insights.",
    stack: ["React", "Generative AI", "Prompt Engineering", "Web App"],
    github: "https://github.com/Imteyaz-428/AI-interview-coach",
    demo: "https://ai-interview-coach-frontend-three.vercel.app",
    featured: false
  },
  {
    title: "Gurgaon House Price Prediction",
    category: "Machine Learning / API",
    subtitle: "End-to-end real estate valuation model served via FastAPI",
    description:
      "A supervised machine learning regression pipeline trained on Gurgaon real estate data with feature engineering and interactive Swagger API documentation.",
    stack: ["Python", "Scikit-learn", "Pandas", "FastAPI", "Feature Engineering"],
    github: "https://github.com/Imteyaz-428/ML_project/tree/main/project_gurgaon",
    demo: "https://ml-project-glld.onrender.com/docs",
    featured: false
  }
];

export const achievements = [
  {
    title: "Innovative Challenge 2026 Finalist",
    detail: "Shortlisted for the Final Round of Innovative Challenge 2026 with Team Guardian Labs.",
    badge: "Finalist"
  },
  {
    title: "Flipkart GRiD Qualifier",
    detail: "Qualified for the national Flipkart GRiD engineering assessment (July 2026).",
    badge: "National Qualifier"
  },
  {
    title: "450+ LeetCode Problems & 1,645 Rating",
    detail: "Solved 450+ DSA problems across 21 rated contests, achieving a 1,645 contest rating.",
    badge: "Competitive Coding"
  },
  {
    title: "LeetCode 200 Days Badge 2026",
    detail: "Awarded the 200 Days Consistency Badge on LeetCode for sustained daily problem solving.",
    badge: "Consistency"
  }
];
