# 🚀 Express.js + TypeScript + Prisma + BullMQ Boilerplate

A modern, production-ready, modular boilerplate for building robust and scalable REST APIs using Express.js, TypeScript, and Biome.js. Pre-configured with Prisma ORM, BullMQ background jobs, PostgreSQL, Redis, JWT authentication, role-based access control (RBAC), and full Docker containerization.

---

## 🛠️ Tech Stack & Highlights

*   **Runtime:** Node.js (with native `--env-file` support)
*   **Language:** TypeScript (Type-safe routing, controllers, and services)
*   **Framework:** Express.js (v5)
*   **Database ORM:** Prisma ORM v7 (PostgreSQL with soft-deletes via Prisma extensions)
*   **Job Queue:** BullMQ & Redis (Reliable background task processing)
*   **Security:** Helmet, CORS, and Express-Rate-Limit
*   **Validation:** Zod schemas for request payload validation
*   **Code Quality:** Biome.js (extremely fast linting, formatting, and analysis)
*   **Testing:** Jest & Supertest
*   **Containerization:** Docker & Docker Compose (ready for Dev and Prod environments)

---

## 📂 Project Architecture & Folder Structure

The project follows a **modular architecture**, keeping related controllers, services, repositories, routes, and validation schemas grouped together.

```bash
src
├── app.ts                  # Express application setup (middleware registration)
├── index.ts                # Server entrypoint (startup, database connection, graceful shutdown)
├── worker.ts               # Background job worker processor
├── config/                 # Configuration files (environment variables, Redis connection)
│   ├── env.ts              # Zod environment variable validator & exporter
│   └── redis.ts            # Redis client configuration
├── constants/              # Global constants (roles, token types, permissions, URLs)
├── database/               # Database files & configurations
│   ├── generated/          # Auto-generated Prisma client
│   ├── prisma.ts           # Prisma client instantiation with driver adapter
│   └── prisma-soft-deletion.ts # Soft-delete extension hook for database queries
├── helpers/                # Framework and routing helpers
├── jobs/                   # BullMQ job queues, workers, and processors
│   ├── index.ts            # Queue manager (queue definition & cleanup)
│   ├── processors/         # Background job logic/runners
│   ├── queues/             # Job creators & dispatchers
│   └── workers/            # BullMQ worker handlers
├── middleware/             # Express middlewares
│   ├── authenticate.ts     # JWT session authenticator
│   ├── authorize.ts        # RBAC role authorizer
│   ├── cors.ts             # CORS options configuration
│   ├── error.ts            # Standardized API error converter and handler
│   ├── logger.ts           # Request logging middleware
│   ├── rate-limit.ts       # Rate-limiting per IP
│   └── validate.ts         # Zod validator middleware
├── modules/                # Domain-specific modular business logic
│   ├── auth/               # User authentication module
│   ├── email/              # Email processing & providers (SMTP / Brevo)
│   ├── token/              # Token management (Refresh/Access) repository & service
│   └── user/               # User profile & registration module
├── types/                  # Global TypeScript declaration files
└── utils/                  # Miscellaneous utility functions (errors, string helpers, date, etc.)
```

---

## ⚙️ Environment Variables

The application uses standard `.env` configuration files. Below are the supported environment variables:

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NODE_ENV` | Running environment (`development` \| `production` \| `test`) | `development` |
| `PORT` | Local port the HTTP server listens on | `5000` |
| `DATABASE_URL` | PostgreSQL connection string | `postgres://postgres:secret@db:5432/mydb` |
| `REDIS_HOST` | Hostname of the Redis database for background jobs | `localhost` |
| `REDIS_PORT` | Port of the Redis database | `6379` |
| `BULL_PREFIX` | Prefix identifier for BullMQ keys in Redis | `bull` |
| `JOB_CONCURRENCY`| Maximum number of concurrent jobs processed by the worker | `5` |

---

## 🚀 Getting Started

### Prerequisites

*   Node.js (v22+ for local development)
*   Docker & Docker Compose
*   GNU Make (for the Makefile commands)
*   PostgreSQL & Redis (if running locally without Docker)

### Installation

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment template and customize your settings:
   ```bash
   cp .env.example .env
   ```

---

## 🛠️ Available Scripts & Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Express server locally in development mode (with `--watch`) |
| `npm run start` | Starts the built production Express server (`dist/index.js`) |
| `npm run build` | Compiles TypeScript code into the output directory (`dist`) |
| `npm run dev:worker` | Starts the BullMQ worker locally in development mode (with `--watch`) |
| `npm run start:worker` | Starts the built production background job worker |
| `npm run test` | Executes Jest test suites |
| `npm run lint` | Lints code in `src` using Biome.js |
| `npm run biome:check` | Analyzes code quality and formatting correctness |
| `npm run biome:format` | Automatically formats codebase using Biome.js |

### Database Commands (Prisma ORM)

| Command | Action |
| :--- | :--- |
| `npm run db:generate` | Generates the type-safe Prisma client based on `schema.prisma` |
| `npm run db:migrate` | Runs Prisma migrations in development mode |
| `npm run db:deploy` | Applies pending database migrations in production |
| `npm run db:push` | Directly synchronizes the Prisma schema with the database (no migration files) |
| `npm run db:studio` | Opens an interactive database GUI in the browser |
| `npm run db:reset` | Resets the database schema and wipes all data |

### Makefile Shortcuts

| Command | Action |
| :--- | :--- |
| `make dev` | Starts both the local Express server and BullMQ worker in development mode |
| `make dev-stop` | Stops local development `node` processes (`src/index.ts` and `src/worker.ts`) |
| `make build` | Compiles TypeScript code into `dist` |
| `make start` | Starts both the built production Express server and BullMQ worker locally |
| `make stop` | Stops local production `node` processes (`dist/index.js` and `dist/worker.js`) |

---

## 🐳 Docker Deployment

The repository includes pre-configured Docker Compose setups for rapid development and staging/production deployments. In development, Compose generates the Prisma client into the shared source mount before starting the API and worker.

### Development Environment
Spins up PostgreSQL, Redis, the Express App, and the BullMQ worker container with hot-reloading:
```bash
# Build and start containers
make up

# Follow container logs
make logs

# Stop and tear down containers
make down
```

### Production Environment
Builds optimized production-grade images and runs them in detached (daemon) mode:
```bash
# Build and run production containers
make up-prod

# Follow production container logs
make logs-prod

# Stop and tear down production containers
make down-prod
```

---

## 🧪 Testing

Jest and Supertest are fully configured for unit and integration testing.

```bash
# Run tests
npm run test
```


