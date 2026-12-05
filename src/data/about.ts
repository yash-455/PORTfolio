export interface ProfileFact {
  label: string;
  value: string;
}

export interface FocusPillar {
  title: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Publication {
  title: string;
  venue: string;
  year: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export const aboutProfileFacts: ProfileFact[] = [
  { label: "Location", value: "Ahmedabad, Gujarat, India" },
  { label: "Focus", value: "Backend & Applied GenAI" },
  { label: "Education", value: "B.E. Computer Engineering (2022–2026)" },
  { label: "Currently", value: "Looking for software development opportunities" },
];

export const currentlySummary = {
  headline: "Looking for a software development opportunity",
  description:
    "Focused on Python backend, AI backend, and full-stack software engineering roles where I can build reliable APIs, data-backed services, and practical LLM/RAG applications.",
  email: "patelyash8938@gmail.com",
};

export const focusPillars: FocusPillar[] = [
  {
    title: "Modular Backend Architecture",
    description:
      "Designing object-oriented Python services and asynchronous FastAPI endpoints with strict Pydantic schemas and JWT authentication.",
  },
  {
    title: "Applied LLM & RAG Pipelines",
    description:
      "Building retrieval-augmented generation workflows with LangChain, vector embeddings, OpenAI, and Google Gemini APIs for grounded Q&A and summarization.",
  },
  {
    title: "Data Modeling & API Craft",
    description:
      "Structuring MongoDB schemas for connected client, case, and conversation records alongside thorough API testing in Postman.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages & Backend",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Pydantic",
      "Uvicorn",
      "JWT Auth",
      "JavaScript",
      "HTML/CSS",
    ],
  },
  {
    category: "Generative AI & RAG",
    items: [
      "LLMs",
      "LangChain",
      "RAG",
      "Prompt Engineering",
      "OpenAI API",
      "Google Gemini API",
      "Embeddings",
      "Vector Search",
      "Document Summarization",
    ],
  },
  {
    category: "Databases & Storage",
    items: ["MongoDB", "PyMongo / Motor"],
  },
  {
    category: "Frontend & Tooling",
    items: [
      "React.js",
      "Next.js",
      "Material UI",
      "Git",
      "GitHub",
      "Postman",
    ],
  },
];

export const publication: Publication = {
  title:
    "Quantifying Model Fairness: An Explainable AI Approach to Detect and Reduce Bias in Neural Networks",
  venue:
    "International Journal of Research Publication and Reviews (IJRPR), Vol. 6, Issue 10",
  year: "2025",
  summary:
    "Explores explainable AI methods to measure, surface, and reduce algorithmic bias in neural network models.",
};

export const education: EducationItem = {
  period: "2022 – 2026",
  degree: "Bachelor of Engineering (B.E.), Computer Engineering",
  institution: "SAL College of Engineering",
  location: "Ahmedabad, Gujarat",
};

export const certifications: Certification[] = [
  {
    name: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    year: "2025",
  },
  {
    name: "Cybersecurity for Everyone",
    issuer: "University of Maryland, College Park (Coursera)",
    year: "2025",
  },
  {
    name: "AI for Entrepreneurship",
    issuer: "Intel / NITI Aayog Atal Innovation Mission",
    year: "2025",
  },
  {
    name: "Generative AI Industry Connect Session",
    issuer: "HCL GUVI",
    year: "2025",
  },
  {
    name: "How to Use Git and GitHub (Webinar)",
    issuer: "TOPS Technologies",
    year: "2024",
  },
];
