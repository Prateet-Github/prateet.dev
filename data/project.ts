export const projects = [
  // {
  //   title: "FlowQ: Job Queue",
  //   description:
  //     "A Redis backed job queue in Go with crash recovery and batched pipelined processing.",
  //   tech: [
  //     "Go",
  //     "Redis",
  //     "Lua",
  //     "Docker"
  //   ],
  //   live: null,
  //   repo: "https://github.com/Prateet-Github/flowq",
  //   image: "/flowq.png",
  //   npm: null,
  // },
  {

    title: "Bifrost: Search Engine",
    description:
      "A lexical search engine with inverted index, query parsing, and ranking algorithms for efficient information retrieval.",
    tech: [
      "Go",
      "bbolt",
      "Makefile",
      "BM25",
    ],
    live: null,
    repo: "https://github.com/Prateet-Github/bifrost",
    image: "/bifrost.png",
    npm: null,
  },
  {
    title: "Sentinel: API Gateway",
    description:
      "An API gateway with reverse proxy, load balancing, circuit breaking, health checking, and rate limiting for microservices wirh a separate control plane.",
    tech: [
      "Go",
      "gRPC",
      "Protobuf",
      "SQLite",
    ],
    live: null,
    repo: "https://github.com/Prateet-Github/sentinel",
    image: "/sentinel.png",
    npm: null,
  },
  {
    title: "Streamit: Video Platform",
    description:
      "A distributed video streaming platform supporting asynchronous transcoding, HLS streaming, Redis analytics, and AWS S3 storage.",
    tech: [
      "Go",
      "Gin",
      "AWS S3",
      "FFmpeg",
      "Asynq",
      "Redis Streams",
      "MongoDB",
      "Next.js",
      "TanStack Query",
    ],
    live: "https://streamit-one-xi.vercel.app",
    repo: "https://github.com/Prateet-Github/streamit-server",
    image: "/streamit.png",
    npm: null,
  },
  {
    title: "Notify: Notification System",
    description:
      "A multi channel notification system supporting email, SMS, push, and in-app delivery with asynchronous processing.",
    tech: [
      "TypeScript",
      "NestJS",
      "Redis Pub/Sub",
      "BullMQ",
      "Firebase Cloud Messaging",
      "Twilio",
      "Resend",
      "PostgreSQL",
      "Nginx",
    ],
    live: null,
    repo: "https://github.com/Prateet-Github/notification-system",
    image: "/notification.png",
    npm: null,
  },
  {
    title: "Payit: Payment Service",
    description:
      "A fault tolerant payment service with idempotent APIs, race-condition-safe processing, retries, and asynchronous job handling.",
    tech: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Stripe",
    ],
    live: null,
    repo: "https://github.com/Prateet-Github/payment-service",
    image: "/payment.png",
    npm: null,
  },
  {
    title: "Getin: Ticket Booking Service",
    description:
      "A high performance ticket booking service with database transactions, optimistic locking, and asynchronous job processing for concurrent bookings.",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Redis",
      "Celery",
      "Stripe",
    ],
    live: null,
    repo: "https://github.com/Prateet-Github/getin",
    image: "/getin.png",
    npm: null,
  },
];
