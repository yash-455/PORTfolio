export interface ProjectLinks {
  live?: string;
  repo?: string;
}

export interface TechStackCategory {
  category: string;
  items: string[];
}

export interface SystemComponent {
  title: string;
  description: string;
}

export interface ProjectDetails {
  problemStatement: string;
  problemKeyPoints?: string[];
  systemDesignOverview: string;
  systemComponents?: SystemComponent[];
  features: string[];
  frontend: string;
  backend: string;
  database: string;
  architecture: string;
  techStackCategories?: TechStackCategory[];
}

export interface Project {
  id: string;
  title: string;
  tagline?: string;
  year?: string;
  role?: string;
  stack: string[];
  summary: string;
  details?: ProjectDetails;
  image?: string;
  images?: string[];
  links: ProjectLinks;
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    id: "trial-desk",
    title: "Trial-Desk",
    tagline: "AI-Powered Legal Assistant & Case Management Workspace",
    year: "2026",
    role: "Personal project · Built independently",
    stack: [
      "React.js",
      "FastAPI",
      "Python",
      "LangChain",
      "Google Gemini API",
      "OpenAI API",
      "MongoDB",
      "Material UI",
      "Pydantic",
    ],
    summary:
      "An AI-powered legal assistant workspace designed to streamline case management and legal research. It organizes client files and hearing schedules, automatically extracts summaries from complex legal briefs using LLMs, and provides an intelligent conversational assistant grounded in uploaded case documents for fast, context-aware analysis.",
    image: "/projects/trial-desk.svg",
    images: [
      "/projects/trial-desk.svg",
      "/projects/trial-desk-architecture.svg",
    ],
    details: {
      problemStatement:
        "Legal practitioners routinely navigate an overwhelming volume of unstructured case files, including court transcripts, client briefs, evidence records, and complex hearing schedules. Sifting through hundreds of pages of legal documents to locate specific arguments, precedents, or timelines is slow, manual, and prone to human oversight. Trial-Desk was engineered to solve this challenge by delivering a secure, consolidated workspace where legal professionals can manage case files and hearings, generate automated AI-driven document summaries, and converse with an intelligent assistant grounded directly in their case materials.",
      problemKeyPoints: [
        "Unstructured case files scattered across disparate folders and physical files",
        "Significant billable hours wasted manually scanning lengthy legal briefs and transcripts",
        "Risk of tracking hearing dates and court milestones without linked case records",
        "The critical requirement for factual accuracy without generative AI hallucinations",
      ],
      systemDesignOverview:
        "Trial-Desk employs a modern decoupled client-server architecture engineered for security, high throughput, and context-aware intelligence. The React Single Page Application communicates over HTTPS with a high-performance Python FastAPI backend. FastAPI exposes asynchronous REST endpoints protected by JWT authentication and validated by Pydantic models. For AI operations, LangChain orchestrates Google Gemini and OpenAI models to handle document parsing, semantic chunking, embedding generation, and vector retrieval. A hierarchical MongoDB document database structures users, clients, cases, hearings, and audit trails.",
      systemComponents: [
        {
          title: "FastAPI Asynchronous Gateway",
          description:
            "Serves as the high-throughput API gateway with asynchronous route handlers, strict Pydantic schemas, and JWT middleware safeguarding sensitive client-lawyer data.",
        },
        {
          title: "RAG & Document Intelligence Pipeline",
          description:
            "Utilizes LangChain to chunk uploaded PDFs, compute dense vector embeddings, and retrieve relevant paragraphs to feed into Gemini and OpenAI models for grounded summaries and Q&A.",
        },
        {
          title: "Relational-Style MongoDB Document Schema",
          description:
            "Models rich relationships connecting Users to Clients, Cases, Hearings, Document metadata, and Conversation logs with indexing tailored for rapid query resolution.",
        },
        {
          title: "React + Vite Legal Dashboard",
          description:
            "Crafted with Material UI and responsive component design, providing attorneys with an intuitive interface for case tracking, hearing calendars, and conversational legal Q&A.",
        },
      ],
      techStackCategories: [
        {
          category: "Frontend",
          items: ["React.js", "Vite", "Material UI", "Axios", "React Router"],
        },
        {
          category: "Backend",
          items: ["FastAPI", "Python", "Pydantic", "Uvicorn", "JWT Authentication"],
        },
        {
          category: "AI & LLM Services",
          items: ["LangChain", "Google Gemini API", "OpenAI API", "RAG Pipeline", "Vector Embeddings"],
        },
        {
          category: "Database & Storage",
          items: ["MongoDB", "PyMongo / Motor", "Local PDF File Storage"],
        },
      ],
      features: [
        "Structured information storage and client directory for legal practitioners",
        "Automated document summarization using Google Gemini and OpenAI LLMs",
        "Context-grounded chatbot answering questions directly from case documents",
        "End-to-end case and hearing calendar management",
        "Document ingestion with local storage and metadata indexing",
        "Granular conversational history tracking and AI usage auditing",
      ],
      frontend: "React.js (Vite, Material UI, Axios, React Router)",
      backend: "FastAPI with Python (Pydantic, Uvicorn, JWT)",
      database: "MongoDB (Hierarchical schema for Users, Clients, Cases & Hearings)",
      architecture: `Browser
  │
  │ React + Vite SPA
  │ (React Router, Material UI, Axios)
  │
  ▼
FastAPI REST API
  │
  ├── JWT Auth Middleware
  ├── Pydantic Schemas & Routers
  │
  ├──► MongoDB Collections
  │     ├── Users
  │     ├── Clients
  │     ├── Cases
  │     ├── Hearings
  │     └── Conversations
  │
  ├──► Local File Storage (PDF Briefs & Case Files)
  │
  └──► LangChain AI Engine
        │
        ├── Document Chunking & Text Extraction
        ├── Dense Vector Embeddings Generation
        ├── Semantic Similarity Search
        │
        ├──► Google Gemini API (Document Summaries & Reasoning)
        └──► OpenAI API (Conversational Q&A & Assistant)`,
    },
    links: {
      repo: "https://github.com/yash-455/Trial_Desk.git",
    },
    repoUrl: "https://github.com/yash-455/Trial_Desk.git",
  },
];
