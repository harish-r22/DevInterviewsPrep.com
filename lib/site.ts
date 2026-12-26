export const site = {
  name: "DevInterviewsPrep",
  domain: "DevInterviewsPrep.com",
  url: "https://harish-r22.github.io/DevInterviewsPrep.com",
  tagline: "Free, open-source interview prep for system design and modern AI engineering.",
  description:
    "Learn high-level system design, GenAI, RAG, agentic AI, MCP and machine learning for interviews. Free, open source and community-written.",
  repo: "https://github.com/harish-r22/DevInterviewsPrep.com",
  editBase: "https://github.com/harish-r22/DevInterviewsPrep.com/edit/main/content",
};

export type TrackSlug = "hld" | "genai" | "rag" | "agents" | "mcp" | "ml" | "genai-design";

export interface Track {
  slug: TrackSlug;
  title: string;
  short: string;
  description: string;
  icon: string; // lucide icon name, resolved in components/track-icon.tsx
  accent: string; // tailwind color stem
}

export const tracks: Track[] = [
  {
    slug: "hld",
    title: "High-Level System Design",
    short: "System Design",
    description: "Scalability, caching, sharding, queues, consistency, and classic design problems.",
    icon: "network",
    accent: "sky",
  },
  {
    slug: "genai",
    title: "GenAI & LLM Fundamentals",
    short: "GenAI",
    description: "Transformers, tokenization, sampling, fine-tuning, evaluation and reasoning models.",
    icon: "sparkles",
    accent: "violet",
  },
  {
    slug: "rag",
    title: "Retrieval-Augmented Generation",
    short: "RAG",
    description: "Chunking, embeddings, vector databases, hybrid search, reranking and RAG evaluation.",
    icon: "library",
    accent: "emerald",
  },
  {
    slug: "agents",
    title: "Agentic AI",
    short: "Agents",
    description: "Tool use, planning, memory, multi-agent patterns, guardrails and agent evaluation.",
    icon: "bot",
    accent: "amber",
  },
  {
    slug: "mcp",
    title: "Model Context Protocol",
    short: "MCP",
    description: "Hosts, clients and servers, primitives, transports, auth and MCP security.",
    icon: "plug",
    accent: "rose",
  },
  {
    slug: "ml",
    title: "Machine Learning & ML System Design",
    short: "ML",
    description: "ML fundamentals plus recommendation, ranking and fraud system design.",
    icon: "brain",
    accent: "teal",
  },
  {
    slug: "genai-design",
    title: "GenAI & Agentic System Design",
    short: "AI System Design",
    description: "Design LLM-powered products: RAG chatbots, AI agents, LLM gateways and inference serving.",
    icon: "boxes",
    accent: "indigo",
  },
];

export const getTrack = (slug: string) => tracks.find((t) => t.slug === slug);
