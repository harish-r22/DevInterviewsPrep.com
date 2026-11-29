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
};

export const getCurriculum = (track: string) => curriculum[track as TrackSlug];
