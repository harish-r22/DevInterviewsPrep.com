import type { TrackSlug } from "./site";

/**
 * The planned table of contents for each track. Pages that exist in /content are linked;
 * planned pages show as "Coming soon" so contributors can see what's missing.
 * Order here is the reading order (used for the sidebar and previous/next links).
 */
export interface CurriculumItem {
  slug: string;
  title: string;
}

export interface CurriculumSection {
  id: string;
  title: string;
  description: string;
  items: CurriculumItem[];
}

export const curriculum: Partial<Record<TrackSlug, CurriculumSection[]>> = {
  hld: [
    {
      id: "getting-started",
      title: "Getting started",
      description: "What interviewers look for, how to prepare, and a repeatable framework for any design question.",
      items: [
        { slug: "introduction", title: "Introduction & how to prepare" },
        { slug: "delivery-framework", title: "The delivery framework" },
        { slug: "numbers-to-know", title: "Numbers to know" },
      ],
    },
    {
      id: "core-concepts",
      title: "Core concepts",
      description: "The building blocks you'll combine in every design.",
      items: [
        { slug: "networking-essentials", title: "Networking essentials" },
        { slug: "api-design", title: "API design" },
        { slug: "data-modeling", title: "Data modeling" },
        { slug: "database-indexing", title: "Database indexing" },
        { slug: "caching", title: "Caching" },
        { slug: "sharding", title: "Sharding" },
        { slug: "consistent-hashing", title: "Consistent hashing" },
        { slug: "cap-theorem", title: "CAP theorem & consistency" },
      ],
    },
    {
      id: "patterns",
      title: "Patterns",
      description: "Recurring problems and the standard ways to solve them. Recognise these and half the interview is done.",
      items: [
        { slug: "scaling-reads", title: "Scaling reads" },
        { slug: "scaling-writes", title: "Scaling writes" },
        { slug: "real-time-updates", title: "Real-time updates" },
        { slug: "dealing-with-contention", title: "Dealing with contention" },
        { slug: "multi-step-processes", title: "Multi-step processes" },
        { slug: "handling-large-blobs", title: "Handling large files" },
        { slug: "long-running-tasks", title: "Managing long-running tasks" },
      ],
    },
    {
      id: "technologies",
      title: "Key technologies",
      description: "The handful of tools that show up in almost every answer, and what each one is actually good at.",
      items: [
        { slug: "postgresql", title: "PostgreSQL" },
        { slug: "redis", title: "Redis" },
        { slug: "kafka", title: "Kafka" },
        { slug: "cassandra", title: "Cassandra" },
        { slug: "dynamodb", title: "DynamoDB" },
        { slug: "elasticsearch", title: "Elasticsearch" },
        { slug: "api-gateway", title: "API gateways & load balancers" },
        { slug: "flink", title: "Stream processing (Flink)" },
        { slug: "zookeeper", title: "Coordination (ZooKeeper / etcd)" },
        { slug: "workflow-engines", title: "Workflow engines (Temporal)" },
      ],
    },
    {
      id: "advanced",
      title: "Advanced topics",
      description: "Deeper material for senior and staff interviews.",
      items: [
        { slug: "geospatial-indexing", title: "Proximity search & geospatial indexes" },
        { slug: "time-series-databases", title: "Time-series databases" },
        { slug: "probabilistic-data-structures", title: "Data structures for big data" },
        { slug: "change-data-capture", title: "Change data capture" },
        { slug: "vector-databases", title: "Vector databases" },
      ],
    },
    {
      id: "problems",
      title: "Problem breakdowns",
      description: "Full worked answers using the delivery framework, from easiest to hardest.",
      items: [
        { slug: "url-shortener", title: "URL shortener (Bitly)" },
        { slug: "rate-limiter", title: "Rate limiter" },
        { slug: "news-feed", title: "News feed (Facebook / X)" },
        { slug: "chat-app", title: "Chat app (WhatsApp)" },
        { slug: "ticket-booking", title: "Ticket booking (Ticketmaster)" },
        { slug: "file-storage", title: "File storage & sync (Dropbox)" },
        { slug: "ride-sharing", title: "Ride sharing (Uber)" },
        { slug: "video-streaming", title: "Video streaming (YouTube)" },
        { slug: "top-k", title: "Top-K / trending (YouTube top videos)" },
        { slug: "web-crawler", title: "Web crawler" },
        { slug: "notification-system", title: "Notification system" },
        { slug: "proximity-service", title: "Proximity service (Yelp)" },
        { slug: "photo-sharing", title: "Photo sharing (Instagram)" },
        { slug: "live-comments", title: "Live comments" },
        { slug: "ad-click-aggregator", title: "Ad click aggregator" },
        { slug: "post-search", title: "Post search" },
        { slug: "online-judge", title: "Coding judge (LeetCode)" },
        { slug: "dating-app", title: "Dating app (Tinder)" },
        { slug: "fitness-tracker", title: "Fitness tracker (Strava)" },
        { slug: "local-delivery", title: "Local delivery service" },
        { slug: "distributed-cache", title: "Distributed cache" },
        { slug: "job-scheduler", title: "Distributed job scheduler" },
        { slug: "online-auction", title: "Online auction" },
        { slug: "flash-sale", title: "Flash sale" },
        { slug: "news-aggregator", title: "News aggregator" },
        { slug: "price-tracker", title: "Price tracking service" },
        { slug: "stock-trading", title: "Stock trading app (Robinhood)" },
        { slug: "payment-system", title: "Payment system" },
        { slug: "collaborative-editor", title: "Collaborative editor (Google Docs)" },
        { slug: "metrics-monitoring", title: "Metrics & monitoring" },
        { slug: "online-chess", title: "Online chess" },
        { slug: "chatgpt", title: "Chat assistant (ChatGPT)" },
      ],
    },
  ],
  genai: [
    {
      id: "getting-started",
      title: "Getting started",
      description: "What GenAI interviews cover and how to use this track.",
      items: [{ slug: "introduction", title: "Introduction & how to prepare" }],
    },
    {
      id: "foundations",
      title: "Foundations",
      description: "How a large language model turns text into predictions, from tokens to transformer blocks.",
      items: [
        { slug: "how-llms-work", title: "How LLMs work" },
        { slug: "tokenization", title: "Tokenization" },
        { slug: "embeddings", title: "Embeddings & positional encoding" },
        { slug: "attention", title: "Attention" },
        { slug: "transformer-architecture", title: "The transformer architecture" },
      ],
    },
    {
      id: "training",
      title: "Training",
      description: "How models are pretrained, scaled, adapted and aligned.",
      items: [
        { slug: "pretraining", title: "Pretraining & scaling laws" },
        { slug: "fine-tuning", title: "Fine-tuning" },
        { slug: "peft-lora", title: "Parameter-efficient fine-tuning (LoRA)" },
        { slug: "alignment", title: "Alignment: RLHF, DPO & beyond" },
      ],
    },
    {
      id: "inference",
      title: "Inference",
      description: "How text is generated, and how to make generation fast and cheap.",
      items: [
        { slug: "decoding-sampling", title: "Decoding & sampling" },
        { slug: "inference-optimization", title: "Inference optimization" },
        { slug: "quantization", title: "Quantization & distillation" },
        { slug: "long-context", title: "Long context" },
      ],
    },
    {
      id: "applying-llms",
      title: "Applying LLMs",
      description: "Getting reliable, safe, measurable results from models in real products.",
      items: [
        { slug: "prompt-engineering", title: "Prompt engineering" },
        { slug: "structured-outputs", title: "Structured outputs & tool calling" },
        { slug: "reasoning-models", title: "Reasoning models" },
        { slug: "hallucinations", title: "Hallucinations" },
        { slug: "evaluation", title: "Evaluating LLMs" },
        { slug: "multimodal", title: "Multimodal models" },
        { slug: "llm-security", title: "LLM security" },
      ],
    },
  ],
  rag: [
    {
      id: "getting-started",
      title: "Getting started",
      description: "What RAG is, when to use it, and how the pieces fit together.",
      items: [
        { slug: "introduction", title: "Introduction: why RAG" },
        { slug: "rag-architecture", title: "RAG architecture end to end" },
      ],
    },
    {
      id: "ingestion",
      title: "Ingestion & indexing",
      description: "Turning messy documents into a searchable index.",
      items: [
        { slug: "document-processing", title: "Document parsing & preparation" },
        { slug: "chunking", title: "Chunking strategies" },
        { slug: "embedding-models", title: "Embedding models" },
        { slug: "vector-search", title: "Vector search & ANN indexes" },
      ],
    },
    {
      id: "retrieval",
      title: "Retrieval quality",
      description: "Finding the right passages, every time.",
      items: [
        { slug: "hybrid-search", title: "Hybrid search (BM25 + dense)" },
        { slug: "reranking", title: "Reranking" },
        { slug: "query-transformation", title: "Query transformation & routing" },
        { slug: "access-control", title: "Metadata filtering & access control" },
      ],
    },
    {
      id: "generation",
      title: "Generation",
      description: "Turning retrieved context into grounded, cited answers.",
      items: [
        { slug: "grounded-generation", title: "Context building & grounded answers" },
        { slug: "advanced-rag", title: "Advanced RAG: agentic, graph & multimodal" },
      ],
    },
    {
      id: "production",
      title: "Evaluation & production",
      description: "Measuring, debugging and running RAG at scale.",
      items: [
        { slug: "rag-evaluation", title: "Evaluating RAG" },
        { slug: "debugging-rag", title: "Debugging RAG failures" },
        { slug: "rag-in-production", title: "RAG in production" },
      ],
    },
  ],
  agents: [
    {
      id: "getting-started",
      title: "Getting started",
      description: "What agents are, and when you actually need one.",
      items: [{ slug: "introduction", title: "Introduction: workflows vs. agents" }],
    },
    {
      id: "foundations",
      title: "Foundations",
      description: "The building blocks every agent is made of.",
      items: [
        { slug: "agent-loop", title: "The agent loop (ReAct)" },
        { slug: "tool-design", title: "Tool design for agents" },
        { slug: "planning", title: "Planning & reflection" },
        { slug: "memory", title: "Memory & context engineering" },
      ],
    },
    {
      id: "patterns",
      title: "Patterns",
      description: "Proven architectures, from simple workflows to multi-agent systems.",
      items: [
        { slug: "workflow-patterns", title: "Workflow patterns" },
        { slug: "multi-agent", title: "Multi-agent systems" },
        { slug: "human-in-the-loop", title: "Human in the loop" },
        { slug: "computer-use", title: "Coding & computer-use agents" },
      ],
    },
    {
      id: "reliability",
      title: "Reliability & safety",
      description: "Making agents dependable, measurable and safe.",
      items: [
        { slug: "agent-evaluation", title: "Evaluating agents" },
        { slug: "agent-reliability", title: "Reliability & guardrails" },
        { slug: "agent-security", title: "Agent security" },
      ],
    },
    {
      id: "production",
      title: "Production",
      description: "Frameworks, durable execution and operations.",
      items: [
        { slug: "agent-frameworks", title: "Frameworks & durable execution" },
        { slug: "agents-in-production", title: "Agents in production" },
      ],
    },
  ],
  mcp: [
    {
      id: "getting-started",
      title: "Getting started",
      description: "What MCP is, and the problem it solves.",
      items: [
        { slug: "introduction", title: "Introduction: why MCP" },
        { slug: "architecture", title: "Architecture: hosts, clients & servers" },
      ],
    },
    {
      id: "protocol",
      title: "The protocol",
      description: "Messages, transports and the primitives servers and clients expose.",
      items: [
        { slug: "protocol-basics", title: "Protocol basics: messages, versions & discovery" },
        { slug: "transports", title: "Transports: stdio & Streamable HTTP" },
        { slug: "tools", title: "Tools" },
        { slug: "resources-and-prompts", title: "Resources & prompts" },
        { slug: "client-features", title: "Client features & multi round-trip requests" },
      ],
    },
    {
      id: "build-and-secure",
      title: "Build & secure",
      description: "Writing servers, authorizing access and defending against attacks.",
      items: [
        { slug: "building-servers", title: "Building MCP servers" },
        { slug: "authorization", title: "Authorization (OAuth 2.1)" },
        { slug: "mcp-security", title: "MCP security" },
      ],
    },
    {
      id: "production",
      title: "Production & ecosystem",
      description: "Running MCP at scale and how it compares with alternatives.",
      items: [{ slug: "mcp-in-production", title: "MCP in production & the ecosystem" }],
    },
  ],
  ml: [
    {
      id: "getting-started",
      title: "Getting started",
      description: "How ML system design interviews work, and a framework for any question.",
      items: [{ slug: "introduction", title: "Introduction & the ML design framework" }],
    },
    {
      id: "fundamentals",
      title: "ML fundamentals",
      description: "The core concepts every ML design answer relies on.",
      items: [
        { slug: "core-concepts", title: "Core ML concepts" },
        { slug: "evaluation-metrics", title: "Evaluation metrics & experimentation" },
      ],
    },
    {
      id: "building-blocks",
      title: "Building blocks",
      description: "The stages of a production ML system, from framing to monitoring.",
      items: [
        { slug: "problem-framing", title: "Problem framing" },
        { slug: "data-and-features", title: "Data, labels & features" },
        { slug: "training-pipelines", title: "Training pipelines" },
        { slug: "serving-and-inference", title: "Serving & inference" },
        { slug: "monitoring-and-mlops", title: "Monitoring & MLOps" },
        { slug: "recommendation-systems", title: "Recommendation system architecture" },
      ],
    },
    {
      id: "problems",
      title: "Design problems",
      description: "Classic ML system design questions, worked end to end.",
      items: [
        { slug: "video-recommendations", title: "Video recommendations (YouTube)" },
        { slug: "feed-ranking", title: "Social feed ranking" },
        { slug: "ad-click-prediction", title: "Ad click prediction" },
        { slug: "search-ranking", title: "Search ranking" },
        { slug: "fraud-detection", title: "Payment fraud detection" },
        { slug: "harmful-content-detection", title: "Harmful content detection" },
      ],
    },
  ],
  "genai-design": [
    {
      id: "getting-started",
      title: "Getting started",
      description: "How GenAI system design interviews differ, and a framework for answering them.",
      items: [{ slug: "introduction", title: "Introduction & the GenAI design framework" }],
    },
    {
      id: "building-blocks",
      title: "Building blocks",
      description: "Platform components shared by most LLM products.",
      items: [
        { slug: "llm-gateway", title: "LLM gateway" },
        { slug: "llmops", title: "LLMOps: evaluation, prompts & monitoring" },
      ],
    },
    {
      id: "problems",
      title: "Design problems",
      description: "LLM-powered products and platforms, designed end to end.",
      items: [
        { slug: "customer-support-chatbot", title: "Customer support chatbot" },
        { slug: "enterprise-knowledge-assistant", title: "Enterprise knowledge assistant" },
        { slug: "coding-assistant", title: "AI coding assistant" },
        { slug: "deep-research-agent", title: "Deep research agent" },
        { slug: "text-to-sql", title: "Text-to-SQL analytics assistant" },
        { slug: "document-extraction", title: "Document extraction pipeline" },
        { slug: "image-generation-service", title: "Image generation service" },
        { slug: "llm-inference-platform", title: "LLM inference platform" },
      ],
    },
  ],
};

export const getCurriculum = (track: string) => curriculum[track as TrackSlug];
