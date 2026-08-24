# --- STAGE 1: Build Stage ---
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

ENV HUSKY=0

RUN npm ci

COPY . .

# prisma generate reads prisma.config.ts; it does not connect to the database
ENV DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5432/postgres"

RUN npx prisma generate

RUN npm run build

RUN npm prune --production


# --- STAGE 2: Production Stage ---
FROM node:20-alpine AS production

ENV NODE_ENV=production

WORKDIR /app

COPY package*.json ./
COPY prisma.config.ts ./
COPY docker-entrypoint.sh ./

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

RUN chmod +x docker-entrypoint.sh

EXPOSE 5000

ENTRYPOINT ["./docker-entrypoint.sh"]
CMD ["node", "dist/index.js"]
