# Express.js + TypeScript + Biome.js Boilerplate

## Project Setup

1. **Clone or download the repository.**

2. **Install dependencies.**
   Run the following command to install the required packages:

   ```bash
   npm install
   ```

## Usage

- **Start development server:**

  ```bash
  npm run dev
  ```

- **Start production server:**

  ```bash
  npm run start
  ```

- **Build the project:**

  ```bash
  npm run build
  ```

## Docker Commands

This project includes Docker and Docker Compose for containerized development and production.

- **Start development environment:**
  This command builds and starts the development containers (API and database).

  ```bash
  npm run dockercompose:dev
  ```

- **Stop development environment:**

  ```bash
  npm run dockercompose:dev:down
  ```

- **Start production environment:**
  This command builds and starts the production containers in detached mode.

  ```bash
  npm run dockercompose:prod
  ```

- **Stop production environment:**

  ```bash
  npm run dockercompose:prod:down
  ```

## Biome Commands

Biome is used for linting and code formatting.

- **Check code quality (lint & format):**
  Runs Biome in check mode (doesn't fix issues, just reports them).

  ```bash
  npm run biome:check
  ```

- **Fix code formatting:**
  Automatically fixes linting and formatting issues.

  ```bash
  npm run biome:format
  ```

## Development

### Folder Structure

```bash
src
├── app.ts
├── config
│   └── env.ts
├── constants
│   ├── permission.ts
│   ├── role.ts
│   └── status.ts
├── helpers
│   └── route.ts
├── index.ts
├── middleware
│   ├── error.ts
│   ├── logger.ts
│   └── validate.ts
├── modules
│   ├── auth
│   │   ├── auth.controller.ts
│   │   ├── auth.repository.ts
│   │   ├── auth.routes.ts
│   │   ├── auth.service.ts
│   │   └── auth.validator.ts
│   ├── index.ts
│   └── user
│       ├── user.routes.ts
│       └── user.validator.ts
├── scripts
├── types
│   └── httpstatus.ts
└── utils
    ├── api-error.ts
    ├── date.ts
    ├── index.ts
    ├── string.ts
    └── url.ts
```

### Key Features

- **Type-Safe Routing**: Uses TypeScript for compile-time route validation
- **Standardized Error Handling**: Global error handling middleware
- **Validation Middleware**: Built-in validation using Zod schemas
- **Environment Configuration**: Clean separation of environment variables
- **Docker Support**: Pre-configured Docker and Docker Compose files
- **Code Quality**: Biome for linting and formatting

## Environment Variables

The application uses the following environment variables (defined in `.env` files):

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Application environment | `development` |
| `PORT` | Server port | `3000` |
| `DATABASE_URL` | Database connection string | `postgres://postgres:secret@db:5432/mydb` |
