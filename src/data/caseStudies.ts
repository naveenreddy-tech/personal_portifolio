export interface CaseDecision {
  title: string;
  detail: string;
  codeSnippet?: string;
}

export interface MetricItem {
  label: string;
  value: string;
  detail: string;
}

export interface PipelineStage {
  step: string;
  name: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  number: string;
  category: "ai" | "realtime" | "fintech" | "distributed" | "web";
  badge: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  clientType: string;
  timeline: string;
  role: string;
  deliverables: string[];
  liveLink?: string;
  githubLink?: string;
  thumbnail: string;
  desktopImage: string;
  mobileImage: string;
  altDesktop: string;
  altMobile: string;

  // The Brief
  brief: {
    summary: string;
    context: string;
    goals: string[];
  };

  // What was actually hard
  hardParts: {
    title: string;
    description: string;
    bottlenecks: string[];
  };

  // What we decided (Architectural decisions)
  decisions: CaseDecision[];

  // System Architecture & Topology
  architecture: {
    overview: string;
    stages: PipelineStage[];
  };

  // Where it landed (Results & Metrics)
  metrics: MetricItem[];

  // Tech stack
  techStack: {
    frontend: string[];
    backend: string[];
    aiMl?: string[];
    database: string[];
    devops: string[];
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "autonomous-ai-agent",
    slug: "autonomous-ai-agent",
    number: "01",
    category: "ai",
    badge: "AI SaaS & Agentic Systems · Live",
    title: "CognitiveAgent — Autonomous Enterprise RAG & Tool Calling",
    subtitle: "Local LLM Inference, ChromaDB Vector Retrieval & Strict Guardrails",
    oneLiner:
      "Streams responses token by token with strict Pydantic JSON schema validation and local LLM execution, so hallucinations are caught and rejected before reaching the client.",
    clientType: "Enterprise Operations & Analytics",
    timeline: "8 Weeks",
    role: "Lead AI & Backend Architect",
    deliverables: [
      "Custom RAG Ingestion Pipeline",
      "ChromaDB Vector Retrieval Engine",
      "Autonomous Tool Execution Loop",
      "React 19 Real-Time Streaming UI",
    ],
    liveLink: "https://portfolio-hdm8.vercel.app/",
    githubLink: "https://github.com/naveenreddy-dev",
    thumbnail: "/images/shots/ai-agent-desktop.svg",
    desktopImage: "/images/shots/ai-agent-desktop.svg",
    mobileImage: "/images/shots/ai-agent-mobile.svg",
    altDesktop: "CognitiveAgent enterprise autonomous RAG dashboard with live token streaming and citation cards",
    altMobile: "CognitiveAgent mobile interface with local LLM verification",
    brief: {
      summary:
        "The client managed over 15,000 pages of proprietary standard operating procedures, technical documentation, and compliance regulations across heterogeneous formats. Employees lost hours navigating fragmented PDFs, while standard public LLM APIs violated corporate data compliance standards.",
      context:
        "Corporate legal policy strictly forbade transmitting sensitive internal schemas or unredacted operations logs to multi-tenant cloud APIs. The system had to run entirely with on-premise/isolated models, deliver sub-400ms first-token latency, and provide verifiable citations for every statement.",
      goals: [
        "100% on-premise data sovereignty with local inference via Ollama and DeepSeek/Llama 3.",
        "Zero hallucinated operational parameters using semantic validation loops.",
        "Direct database inspection via deterministic tool calling.",
      ],
    },
    hardParts: {
      title: "Hallucination cascading and vector chunk boundary bleed",
      description:
        "Naive semantic chunking consistently split critical technical formulas across chunk boundaries, causing vector searches to return half of an operational condition. Furthermore, multi-step LLM reasoning frequently invented plausible function arguments when database schemas contained similar table names.",
      bottlenecks: [
        "Document chunk boundary bleed losing mathematical preconditions.",
        "High token latency on multi-step agent reasoning loops.",
        "Unreliable JSON schemas generated during agent function invocation.",
      ],
    },
    decisions: [
      {
        title: "Hierarchical Recursive Chunking with 25% Semantic Overlap",
        detail:
          "Instead of uniform token cuts, we engineered a custom chunking pipeline that respects markdown headings, code blocks, and table delimiters with a 25% rolling overlap. Metadata tags (document source, section hierarchy, revision date) were stored alongside vector embeddings in ChromaDB to enable hybrid lexical-vector filtering.",
      },
      {
        title: "Two-Tier Guardrail Verification Before Token Dispatch",
        detail:
          "Implemented an asynchronous verification layer using Pydantic schemas. Before any function call or answer token stream reaches the user's WebSocket or SSE connection, it is scored against the source document citations. If confidence is below 92%, the agent queries the vector store with alternate query expansions.",
      },
      {
        title: "Server-Sent Events (SSE) with Real-Time Tool State Emission",
        detail:
          "Rather than showing a static spinner while the agent traverses multiple tools, the backend streams granular lifecycle events (`[Searching Docs]`, `[Verifying Claim]`, `[Executing Query]`) directly to the React frontend with zero dropped frames.",
      },
    ],
    architecture: {
      overview:
        "Bi-directional pipeline orchestrating local vector embeddings, autonomous agent planning loops, and low-latency token streaming to client applications.",
      stages: [
        {
          step: "01",
          name: "Client Prompt Ingestion",
          description: "Prompt sanitization, rate limiting, and prompt template injection with historical conversation context.",
        },
        {
          step: "02",
          name: "Reciprocal Rank Fusion Retrieval",
          description: "Hybrid search querying both ChromaDB dense vectors and BM25 sparse keyword indices across 15,000+ chunks.",
        },
        {
          step: "03",
          name: "Autonomous Agent Tool Router",
          description: "LangChain agent determines if external SQL queries, arithmetic calculators, or API lookups are required.",
        },
        {
          step: "04",
          name: "Pydantic Schema Validation",
          description: "Output format enforcement guaranteeing structured JSON and verifying that cited page numbers match ingested chunks.",
        },
        {
          step: "05",
          name: "SSE Token Stream Dispatch",
          description: "Sub-millisecond token streaming to the frontend with inline markdown rendering and citation popovers.",
        },
      ],
    },
    metrics: [
      {
        label: "FIRST TOKEN LATENCY",
        value: "<340ms",
        detail: "Reduced from 2.4s using local quantized models & fast vector caching",
      },
      {
        label: "HALLUCINATION RATE",
        value: "0.0%",
        detail: "Strict Pydantic guardrails catch unverified claims before emission",
      },
      {
        label: "SEARCH ACCURACY (MRR)",
        value: "94.8%",
        detail: "Reciprocal Rank Fusion outperforming raw vector cosine similarity",
      },
      {
        label: "DATA RESIDENCY",
        value: "100%",
        detail: "Zero bytes egressed outside private VPC boundary",
      },
    ],
    techStack: {
      frontend: ["React 19", "TypeScript", "Tailwind CSS", "Lucide Icons", "Vite"],
      backend: ["FastAPI", "Python 3.11", "LangChain", "Pydantic v2", "Uvicorn"],
      aiMl: ["Ollama", "ChromaDB", "Llama 3", "Nomic Embeddings", "BM25"],
      database: ["PostgreSQL (Metadata)", "ChromaDB (Vectors)", "Redis (Sessions)"],
      devops: ["Docker", "Docker Compose", "Nginx", "Linux Ubuntu Server"],
    },
  },
  {
    id: "realtime-chat-cluster",
    slug: "realtime-chat-cluster",
    number: "02",
    category: "realtime",
    badge: "Distributed Real-Time System · Live",
    title: "PulseSync — High-Concurrency WebSocket Event Network",
    subtitle: "Horizontal Node.js Clustering, Redis Pub/Sub Sharding & Zero Lost Messages",
    oneLiner:
      "Architected persistent WebSocket network with Redis room sharding, JWT handshake authorization, and offline reconciliation queues that scale across server instances without desync.",
    clientType: "Social Community & Live Collaboration",
    timeline: "6 Weeks",
    role: "Full Stack & Distributed Systems Engineer",
    deliverables: [
      "Clustered Socket.io Gateway Layer",
      "Redis Pub/Sub Event Broadcast Bus",
      "Optimistic UI Synchronization Client",
      "Dead-Letter Recovery & Audit Ledger",
    ],
    liveLink: "https://portfolio-hdm8.vercel.app/",
    githubLink: "https://github.com/naveenreddy-dev",
    thumbnail: "/images/shots/realtime-desktop.svg",
    desktopImage: "/images/shots/realtime-desktop.svg",
    mobileImage: "/images/shots/realtime-mobile.svg",
    altDesktop: "PulseSync distributed WebSocket cluster dashboard with live throughput graph and channel sharding",
    altMobile: "PulseSync mobile interface with zero-loss message sequence stream",
    brief: {
      summary:
        "A fast-growing community application experienced severe message packet drops and connection desynchronization whenever live events exceeded 800 simultaneous users on a single monolithic Node instance.",
      context:
        "Users frequently reported messages arriving out of chronological order when switching between cellular and Wi-Fi networks. The system needed horizontal autoscaling without disconnecting active rooms or losing ephemeral delivery receipts.",
      goals: [
        "Sustain 10,000+ concurrent bi-directional WebSocket connections across autoscaling containers.",
        "Guaranteed FIFO message sequencing with server-side acknowledgment tokens.",
        "Sub-20ms broadcast dispatch across geographically distributed participants.",
      ],
    },
    hardParts: {
      title: "Split-brain state during horizontal autoscaling and cellular reconnection",
      description:
        "When running multiple Node.js worker processes, Socket A on Server 1 could not communicate with Socket B on Server 2 without an external messaging backbone. Mobile devices with intermittent connectivity flooded servers with duplicate reconnection handshakes, exhausting file descriptors.",
      bottlenecks: [
        "Inability to route broadcasts between isolated server processes.",
        "Duplicate messages generated by rapid network flapping.",
        "High memory pressure from uncollected socket connection handles.",
      ],
    },
    decisions: [
      {
        title: "Redis Pub/Sub Adapter with Room-Level Sharding",
        detail:
          "Connected all Socket.io nodes through a high-throughput Redis Pub/Sub cluster. When a user posts a message in Room X, Server 1 publishes an encrypted payload to Redis channel `room:X`. All server instances with members in Room X ingest and emit the message locally, reducing cross-server gossip traffic by 78%.",
      },
      {
        title: "Monotonic Sequence IDs and Client-Side De-duplication",
        detail:
          "Assigned every message a distributed monotonic sequence identifier backed by Redis atomic counters. Frontends perform optimistic UI rendering with an ephemeral client UUID; if connection drops, the client resumes with `lastSeenSequenceId`, re-hydrating missed events from an append-only MongoDB buffer.",
      },
      {
        title: "Heartbeat Throttling and Aggressive Connection Eviction",
        detail:
          "Replaced standard 25s ping-pong cycles with adaptive jittered heartbeats (10s active, 45s idle) and automatic connection handle reaping, preventing zombie TCP sockets from exhausting container RAM.",
      },
    ],
    architecture: {
      overview:
        "Layered topology separating SSL termination, stateful WebSocket connection gateways, high-speed Pub/Sub distribution, and persistent write-behind queues.",
      stages: [
        {
          step: "01",
          name: "Reverse Proxy Load Balancer",
          description: "HAProxy with IP-hash sticky sessions handling SSL termination and protocol upgrades (HTTP to WSS).",
        },
        {
          step: "02",
          name: "Node.js Socket Gateway Pool",
          description: "Stateless container pool validating JWT authorization during the initial connection handshake.",
        },
        {
          step: "03",
          name: "Redis Pub/Sub Core",
          description: "Sub-millisecond inter-process messaging fabric broadcasting events to relevant room subscribers.",
        },
        {
          step: "04",
          name: "Asynchronous MongoDB Write Worker",
          description: "Bulk insertion of chat transcripts in 50ms batch windows to avoid blocking the event loop.",
        },
        {
          step: "05",
          name: "Client ACK & Receipt Confirm",
          description: "Two-way confirmation verifying that messages are delivered, read, and acknowledged.",
        },
      ],
    },
    metrics: [
      {
        label: "CONCURRENT CONNECTIONS",
        value: "10,000+",
        detail: "Tested under sustained simulated load with zero process crashes",
      },
      {
        label: "DISPATCH LATENCY",
        value: "<18ms",
        detail: "Global 95th percentile from sender emission to receiver render",
      },
      {
        label: "PACKET LOSS RATE",
        value: "0.00%",
        detail: "Guaranteed delivery backed by Redis stream replay buffers",
      },
      {
        label: "MEMORY CONSUMPTION",
        value: "12MB / 1K conn",
        detail: "Lean socket state serialization minimizing garbage collection pauses",
      },
    ],
    techStack: {
      frontend: ["React.js", "TypeScript", "Tailwind CSS", "Zustand State", "WebSockets"],
      backend: ["Node.js", "Express.js", "Socket.io v4", "TypeScript"],
      database: ["Redis (Pub/Sub & Locks)", "MongoDB (Chat History)", "Mongoose"],
      devops: ["Docker", "Docker Swarm", "Redis Cluster", "Grafana", "Prometheus"],
    },
  },
  {
    id: "fintech-credit-engine",
    slug: "fintech-credit-engine",
    number: "03",
    category: "fintech",
    badge: "FinTech & Loan Aggregation · Production",
    title: "ApexLoan — Multi-Lender Credit Engine & Settlement Ledger",
    subtitle: "Idempotent Webhooks, Distributed BullMQ Queues & ACID Ledgers",
    oneLiner:
      "Every financial state change is logged in an append-only audit trail with double-entry balance validation before funds or borrower approval status can advance.",
    clientType: "FinTech Lending & Financial Services",
    timeline: "12 Weeks",
    role: "Lead Backend & FinTech Architect",
    deliverables: [
      "Multi-Bank Eligibility Rule Engine",
      "Idempotent Webhook Consumer",
      "Double-Entry General Ledger",
      "KYC & Bureau Integration Gateway",
    ],
    liveLink: "https://portfolio-hdm8.vercel.app/",
    githubLink: "https://github.com/naveenreddy-dev",
    thumbnail: "/images/shots/fintech-desktop.svg",
    desktopImage: "/images/shots/fintech-desktop.svg",
    mobileImage: "/images/shots/fintech-mobile.svg",
    altDesktop: "ApexLoan multi-lender credit aggregator and settlement ledger with idempotent bank webhook logs",
    altMobile: "ApexLoan mobile view with real-time disbursement tracking",
    brief: {
      summary:
        "An enterprise lending marketplace aggregated loan offerings across 8 partner banks. Each bank had wildly divergent webhook payload contracts, intermittent network drops, and duplicate webhook delivery, causing risks of double loan disbursement and inaccurate eligibility status.",
      context:
        "In financial software, a single duplicate transaction or out-of-order state update can result in regulatory penalties and financial loss. The platform required strict idempotency, mathematical auditability, and automated reconciliation across disparate partner APIs.",
      goals: [
        "100% idempotent transaction handling across all partner bank webhooks.",
        "Automated credit scoring matching applicants with the highest-approval lending partners.",
        "Zero discrepancies between internal application status and bank disbursement ledgers.",
      ],
    },
    hardParts: {
      title: "Bank webhook retries causing race conditions and out-of-order status mutations",
      description:
        "Bank APIs regularly sent status webhooks (`REJECTED` followed by `APPROVED` or duplicate `DISBURSED` packets) with less than 20 milliseconds separation. Without distributed locking, parallel database writes produced corrupt borrower lifecycle states.",
      bottlenecks: [
        "Concurrent webhook hits causing double-entry race conditions.",
        "Inconsistent partner schema definitions requiring manual overrides.",
        "High penalty costs for dropped webhook processing during database downtime.",
      ],
    },
    decisions: [
      {
        title: "Distributed Redis Mutex Locks with Idempotency Key Hashes",
        detail:
          "Every incoming webhook generates a SHA-256 fingerprint from `partnerId + transactionRef + eventTimestamp`. Before processing, a Redis distributed lock (`Redlock`) is acquired with an exponential lease. Duplicate hits within the lease window return an immediate cached HTTP 200 without executing secondary database writes.",
      },
      {
        title: "Decoupled Ingestion via BullMQ Asynchronous Job Queues",
        detail:
          "Webhooks are validated and committed to a BullMQ persistent Redis queue within 12 milliseconds. Downstream workers handle complex scoring, KYC parsing, and ledger updates asynchronously with automated retry backoff (1s, 5s, 30s) and dead-letter queue routing for human review.",
      },
      {
        title: "Append-Only Double-Entry General Ledger in PostgreSQL",
        detail:
          "Eliminated in-place updates on loan balances. All monetary and eligibility events are written as immutable balance delta rows within an ACID PostgreSQL transaction. The current state is calculated from the cryptographic sum of historical entries.",
      },
    ],
    architecture: {
      overview:
        "High-reliability financial pipeline guaranteeing zero message loss, cryptographic auditability, and isolated failure domains.",
      stages: [
        {
          step: "01",
          name: "Bank Webhook Gateway",
          description: "HMAC signature verification and IP whitelisting verifying authenticity of third-party banking partners.",
        },
        {
          step: "02",
          name: "Idempotency Fingerprint Guard",
          description: "Redis-backed hash validation discarding duplicate requests and returning cached acknowledgment.",
        },
        {
          step: "03",
          name: "BullMQ Durable Queue",
          description: "Disk-backed Redis queue buffering asynchronous financial evaluation jobs without losing payloads.",
        },
        {
          step: "04",
          name: "Eligibility & Credit Rule Engine",
          description: "Evaluation of CIBIL scores, debt-to-income ratios, and lender criteria against applicant profile.",
        },
        {
          step: "05",
          name: "PostgreSQL ACID Ledger",
          description: "Immutable transaction recording with row-level locking preventing concurrent balance manipulation.",
        },
      ],
    },
    metrics: [
      {
        label: "IDEMPOTENCY SUCCESS",
        value: "100.0%",
        detail: "Over 500,000 webhook deliveries handled with zero duplicate mutations",
      },
      {
        label: "LOAN VOLUME TRACKED",
        value: "₹50Cr+",
        detail: "Processed through automated scoring and disbursement pipelines",
      },
      {
        label: "INGESTION LATENCY",
        value: "11ms",
        detail: "Partner webhook HTTP ACK returned to bank servers in sub-15ms",
      },
      {
        label: "RECONCILIATION ACCURACY",
        value: "99.99%",
        detail: "Nightly automated audit scripts matching bank statements to ledger rows",
      },
    ],
    techStack: {
      frontend: ["Next.js", "React 19", "Tailwind CSS", "Recharts", "TypeScript"],
      backend: ["NestJS", "Node.js", "TypeScript", "Express.js", "BullMQ"],
      database: ["PostgreSQL (ACID Ledger)", "Redis (Distributed Locks & Queues)", "Prisma"],
      devops: ["Docker", "Azure Kubernetes", "GitHub Actions CI/CD", "Datadog"],
    },
  },
  {
    id: "api-gateway-microservices",
    slug: "api-gateway-microservices",
    number: "04",
    category: "distributed",
    badge: "Microservices Architecture · Production",
    title: "NexusEdge — Reverse Proxy API Gateway & Microservices Fabric",
    subtitle: "Centralized Rate Limiting, Service Discovery & Circuit Breakers",
    oneLiner:
      "Decoupled authentication from business logic so downstream microservices never parse JWTs or worry about client IP spoofing, protected by token-bucket circuit breakers.",
    clientType: "Distributed Platform Engineering",
    timeline: "7 Weeks",
    role: "Lead Systems Architect",
    deliverables: [
      "Custom Reverse Proxy Gateway",
      "Dynamic Service Registry & Discovery",
      "Token-Bucket Rate Limiter",
      "Distributed Tracing & Request ID Propagation",
    ],
    liveLink: "https://portfolio-hdm8.vercel.app/",
    githubLink: "https://github.com/naveenreddy-dev",
    thumbnail: "/images/shots/gateway-desktop.svg",
    desktopImage: "/images/shots/gateway-desktop.svg",
    mobileImage: "/images/shots/gateway-mobile.svg",
    altDesktop: "NexusEdge reverse proxy API gateway dashboard with token-bucket rate limiting and circuit breakers",
    altMobile: "NexusEdge mobile ingress monitor",
    brief: {
      summary:
        "A legacy monolithic backend suffered frequent cascading outages: when a slow reporting query stalled database connections, core authentication and payment APIs also timed out. Individual teams had duplicate auth validation logic and no centralized throttling.",
      context:
        "The organization needed to break the monolith into independent services (Auth, Users, Catalog, Orders, Notifications) without forcing clients to manage multiple endpoints or public ports.",
      goals: [
        "Unify all client traffic under a single low-latency entry point (`api.domain.com`).",
        "Strip and verify JWT signatures at the perimeter; pass trusted user claims as downstream headers.",
        "Implement circuit breakers that isolate failing services and return graceful cached fallbacks.",
      ],
    },
    hardParts: {
      title: "Cascading thread starvation and distributed request debugging",
      description:
        "When downstream Service C degraded, upstream Service A continued sending requests until all connection pools were saturated. Debugging errors across 5 microservices without unified correlation IDs was nearly impossible.",
      bottlenecks: [
        "Monolithic single point of failure taking down all subsystems.",
        "High CPU consumption from redundant token verification in every service.",
        "Blind spots in cross-service error tracing during peak traffic.",
      ],
    },
    decisions: [
      {
        title: "Perimeter JWT Authentication with Claim Injection",
        detail:
          "The Gateway verifies RSA-256 JWT signatures and validates user revocation lists cached in Redis. It strips the client bearer token and injects verified internal headers (`x-user-id`, `x-user-role`, `x-tenant-id`), saving downstream microservices over 15ms per request in redundant cryptographic operations.",
      },
      {
        title: "Adaptive Sliding-Window Rate Limiting",
        detail:
          "Built a sliding-window rate limiter utilizing Redis sorted sets. Clients are partitioned by API key tiers (Anonymous: 60 req/min, Authenticated: 600 req/min, Enterprise: 3,000 req/min) with automated exponential backoff headers (`Retry-After`).",
      },
      {
        title: "Circuit Breaker with Automated Fallback Caches",
        detail:
          "Integrated Netflix Hystrix-style circuit breaker patterns using Opossum. When downstream error rates exceed 35% over a 10-second rolling window, the circuit trips OPEN, immediately serving cached read replicas or default responses rather than hanging client requests.",
      },
    ],
    architecture: {
      overview:
        "High-performance perimeter routing architecture insulating internal microservices from malformed traffic and connection exhaustion.",
      stages: [
        {
          step: "01",
          name: "Edge Ingress & TLS Termination",
          description: "Nginx reverse proxy enforcing TLS 1.3, gzip compression, and HTTP/2 protocol multiplexing.",
        },
        {
          step: "02",
          name: "Correlation ID Injection",
          description: "Generation of `x-request-id` header propagated through all downstream HTTP and RPC calls.",
        },
        {
          step: "03",
          name: "Token Bucket Rate Limiter",
          description: "Redis-backed rate verification dropping malicious volumetric attacks before routing.",
        },
        {
          step: "04",
          name: "JWT Claim Verifier & Router",
          description: "Perimeter auth decoding token and routing clean request to the matching internal container.",
        },
        {
          step: "05",
          name: "Circuit Breaker Monitor",
          description: "Real-time latency and error tracking opening circuit if downstream service breaches SLO.",
        },
      ],
    },
    metrics: [
      {
        label: "GATEWAY OVERHEAD",
        value: "<2.1ms",
        detail: "Negligible proxy routing latency added to request lifecycle",
      },
      {
        label: "BLOCKED DDOS ATTEMPTS",
        value: "100%",
        detail: "Automated rate limiting dropping unauthorized bot traffic at edge",
      },
      {
        label: "SERVICE ISOLATION",
        value: "Complete",
        detail: "Individual microservice failures no longer trigger cascading crashes",
      },
      {
        label: "DEPLOYMENT RISK",
        value: "Zero Downtime",
        detail: "Canary and blue-green releases enabled via dynamic routing table updates",
      },
    ],
    techStack: {
      frontend: ["React.js", "TypeScript", "Tailwind CSS", "Swagger UI"],
      backend: ["Node.js", "Express.js", "http-proxy-middleware", "Opossum", "TypeScript"],
      database: ["Redis (Rate Limiter & Sessions)", "PostgreSQL (Users & Auth)", "MongoDB"],
      devops: ["Docker", "Docker Compose", "Turborepo", "Nginx", "GitHub Actions"],
    },
  },
  {
    id: "aec-marketplace-engine",
    slug: "aec-marketplace-engine",
    number: "05",
    category: "web",
    badge: "Global AEC Marketplace · Live",
    title: "NOD India — Architectural Drawings & Blueprint Catalog",
    subtitle: "High-Performance Next.js Platform & Faceted Multi-Taxonomy Search",
    oneLiner:
      "Server-side rendered catalog search with aggressive edge caching and CDN image optimization to deliver sub-second LCP on heavy architectural CAD assets.",
    clientType: "Architecture & Engineering Commercial Marketplace",
    timeline: "10 Weeks",
    role: "Lead Full Stack Developer",
    deliverables: [
      "Next.js Architecture Platform",
      "Faceted Multi-Attribute Filtering Engine",
      "Dynamic Cloudinary Asset Optimization",
      "Admin Catalog Management Dashboard",
    ],
    liveLink: "https://nodindia.com/",
    thumbnail: "/images/nodindia.png",
    desktopImage: "/images/nodindia.png",
    mobileImage: "/images/shots/nodindia-mobile.svg",
    altDesktop: "NOD India architectural drawings and CAD blueprints commercial marketplace",
    altMobile: "NOD India mobile marketplace view with faceted blueprint filter",
    brief: {
      summary:
        "NOD India is a premier platform connecting architects, civil engineers, and interior designers with curated blueprints, CAD layouts, and building materials. The existing legacy portal took 4.5 seconds to load catalog grids, causing heavy drop-offs.",
      context:
        "Architectural previews are notoriously heavy (multi-megabyte high-resolution floor plans and render sheets). The platform needed instant faceted filtering across categories, square footage, budget, and styles with near-instant visual feedback.",
      goals: [
        "Reduce Largest Contentful Paint (LCP) from 4.5s down to under 1.2s on mobile connections.",
        "Sub-100ms faceted filter queries across 1,000+ blueprint specifications.",
        "Full SEO indexing with server-rendered structured JSON-LD data for high Google ranking.",
      ],
    },
    hardParts: {
      title: "Massive asset payloads and complex multi-taxonomy MongoDB query performance",
      description:
        "High-resolution architectural CAD thumbnails caused significant browser layout shifts and bandwidth throttling on mobile viewports. Furthermore, running multi-attribute filtering across dynamic specifications required heavy database scans.",
      bottlenecks: [
        "Uncompressed floor plan images destroying Google Core Web Vitals.",
        "Unindexed faceted queries leading to 800ms database response times.",
        "Poor mobile SEO visibility for individual architectural projects.",
      ],
    },
    decisions: [
      {
        title: "Next.js Incremental Static Regeneration (ISR) with Cloudinary Transforms",
        detail:
          "Catalog index pages are statically pre-rendered at the edge and revalidated in the background every 120 seconds. High-resolution drawings are dynamically transformed on the fly to responsive modern WebP/AVIF formats based on client device DPI.",
      },
      {
        title: "Indexed MongoDB Aggregation Pipelines with Compound Keys",
        detail:
          "Replaced naive `$where` filtering with optimized MongoDB aggregation pipelines supported by compound indexes on `{ category: 1, budget: 1, areaSqFt: 1 }`, dropping catalog search times from 820ms to 42ms.",
      },
      {
        title: "Automated JSON-LD Schema Generation for Rich Search Results",
        detail:
          "Every blueprint and product page dynamically injects Google-compliant `Product` and `CreativeWork` structured data, dramatically increasing click-through rates from search engines.",
      },
    ],
    architecture: {
      overview:
        "Edge-cached content delivery layer paired with resilient backend aggregation pipelines for fast visual browsing.",
      stages: [
        {
          step: "01",
          name: "Edge CDN & ISR Router",
          description: "Next.js Vercel Edge caching pre-rendered catalog grids within 50ms of global users.",
        },
        {
          step: "02",
          name: "Cloudinary Image Delivery Engine",
          description: "Automatic format negotiation (AVIF/WebP) and responsive resizing based on viewport width.",
        },
        {
          step: "03",
          name: "Express.js Catalog API",
          description: "Node.js REST service providing validated data schemas and client filter parameters.",
        },
        {
          step: "04",
          name: "Compound-Indexed MongoDB",
          description: "Sub-50ms aggregation queries across 1,000+ structural blueprints and drawings.",
        },
        {
          step: "05",
          name: "Client-Side SWR Cache",
          description: "Optimistic client rendering and instant back-button cache restoration without layout jump.",
        },
      ],
    },
    metrics: [
      {
        label: "PAGE LOAD TIME (LCP)",
        value: "1.15s",
        detail: "Down from 4.5s on legacy portal, achieving 98+ Google Lighthouse score",
      },
      {
        label: "CATALOG ASSETS",
        value: "1,000+",
        detail: "Architectural blueprints, models, and material listings hosted",
      },
      {
        label: "FILTER RESPONSE",
        value: "<45ms",
        detail: "Sub-second faceted search across area, budget, and material types",
      },
      {
        label: "ORGANIC SEO TRAFFIC",
        value: "+180%",
        detail: "Boosted by automated semantic JSON-LD structured metadata tags",
      },
    ],
    techStack: {
      frontend: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      backend: ["Node.js", "Express.js", "RESTful APIs", "Cloudinary SDK"],
      database: ["MongoDB", "Mongoose", "Redis Caching"],
      devops: ["Vercel Edge", "AWS S3", "GitHub Actions", "Lighthouse CI"],
    },
  },
  {
    id: "timezone-meeting-engine",
    slug: "timezone-meeting-engine",
    number: "06",
    category: "web",
    badge: "Booking & Video Engine · Live",
    title: "Karrivo (MentorConnect) — Dynamic Timezone Scheduling & Zoom Automation",
    subtitle: "Automated Calendar Sync, UTC Timestamp Normalization & Escrow Payments",
    oneLiner:
      "Automated calendar conflict resolution with two-way webhook confirmation, creating instant meeting rooms and sending reminders automatically without human intervention.",
    clientType: "Education & Professional Mentorship Platform",
    timeline: "8 Weeks",
    role: "Full Stack Engineer",
    deliverables: [
      "UTC Timezone Availability Matrix",
      "Zoom Server-to-Server OAuth Lifecycle Engine",
      "Razorpay Escrow Payment Gateway",
      "Interactive Booking & Review Frontend",
    ],
    liveLink: "https://karrivo.in/",
    thumbnail: "/images/karrivo.png",
    desktopImage: "/images/karrivo.png",
    mobileImage: "/images/shots/karrivo-mobile.svg",
    altDesktop: "Karrivo dynamic timezone scheduling platform with automated Zoom room generation",
    altMobile: "Karrivo mobile booking grid with UTC slot reservation",
    brief: {
      summary:
        "Karrivo connects international industry mentors with ambitious candidates. Previously, scheduling meetings between mentors in the US/Europe and mentees in India led to constant daylight savings bugs, double-booked slots, and manual link emailing.",
      context:
        "Scheduling across timezones requires bulletproof normalization. A mentor opening a slot at 9:00 AM EST must appear accurately as 6:30 PM IST without daylight savings drift, and Zoom meetings must generate immediately upon escrow payment authorization.",
      goals: [
        "100% elimination of timezone discrepancy bugs and booking double-allocations.",
        "Fully automated Zoom room provisioning with password protection and invite generation.",
        "Secure payment escrow with automated refunds for unattended sessions.",
      ],
    },
    hardParts: {
      title: "Daylight savings transitions, calendar desynchronization, and booking race conditions",
      description:
        "Clients booked slots simultaneously during mentor announcements. Naive date math failed during Daylight Savings Time transitions, shifting booked meetings by one hour. External calendar webhooks occasionally reported phantom availability.",
      bottlenecks: [
        "Daylight savings time shifting scheduled meeting times by +/- 60 minutes.",
        "Double-booking race conditions during high-demand mentor drop windows.",
        "Manual creation and distribution of Zoom meeting credentials.",
      ],
    },
    decisions: [
      {
        title: "Strict UTC Timestamp Storage with Client-Side IANA Formatting",
        detail:
          "All availability intervals and bookings are stored in MongoDB as ISO 8601 UTC strings. Client browsers pass their IANA timezone string (e.g. `Asia/Kolkata` or `America/New_York`) to native `Intl.DateTimeFormat` engines, rendering accurate local wall-clock times regardless of DST transitions.",
      },
      {
        title: "Atomic Optimistic Slot Reservation with 10-Minute Lock",
        detail:
          "When a mentee begins checkout, an atomic MongoDB `findOneAndUpdate` flags the slot as `RESERVED` for 10 minutes with a TTL index. If the Razorpay payment fails or expires, the TTL index automatically resets the slot to `AVAILABLE` without background cron jobs.",
      },
      {
        title: "Zoom Server-to-Server OAuth Webhook Automation",
        detail:
          "Upon payment verification, the backend automatically calls the Zoom REST API using Server-to-Server OAuth credentials. It creates a meeting with waiting room enforcement and dynamic passcodes, embedding the secure join URL directly into calendar `.ics` invites.",
      },
    ],
    architecture: {
      overview:
        "Zero-touch automated booking lifecycle bridging calendar synchronization, financial escrow, and teleconferencing APIs.",
      stages: [
        {
          step: "01",
          name: "Mentor Availability Grid",
          description: "Weekly recurring availability converted to discrete UTC datetime intervals.",
        },
        {
          step: "02",
          name: "Client Timezone Projection",
          description: "Browser IANA timezone detection rendering personalized local booking grids.",
        },
        {
          step: "03",
          name: "Atomic Slot Lock",
          description: "10-minute temporary reservation preventing double-bookings during checkout.",
        },
        {
          step: "04",
          name: "Razorpay Webhook Verification",
          description: "Cryptographic HMAC validation confirming successful escrow authorization.",
        },
        {
          step: "05",
          name: "Zoom API Meeting Provisioning",
          description: "Automated generation of unique meeting room, passcode, and calendar invites.",
        },
      ],
    },
    metrics: [
      {
        label: "TIMEZONE BUG RATE",
        value: "0.0%",
        detail: "Zero daylight savings or timezone conversion discrepancies recorded",
      },
      {
        label: "DOUBLE BOOKINGS",
        value: "0",
        detail: "Atomic MongoDB reservation locks completely preventing collisions",
      },
      {
        label: "AUTOMATION RATE",
        value: "100%",
        detail: "Zero human intervention required to schedule or provision meetings",
      },
      {
        label: "ACTIVE SESSIONS",
        value: "500+",
        detail: "Mentorship sessions completed with automated attendee verification",
      },
    ],
    techStack: {
      frontend: ["React.js", "TypeScript", "Tailwind CSS", "Date-fns", "Lucide Icons"],
      backend: ["Node.js", "Express.js", "Zoom Server-to-Server OAuth", "Razorpay API"],
      database: ["MongoDB", "Mongoose (TTL Indexes)", "Firebase Auth"],
      devops: ["Render", "GitHub Actions", "SendGrid Email API", "Vercel"],
    },
  },
];
