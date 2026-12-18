# syntax=docker/dockerfile:1

# ---------- 1. Build the frontend (Vite SPA) ----------
FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
RUN npm run build

# ---------- 2. Install backend deps + generate Prisma client ----------
FROM node:20 AS backend-deps
WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json ./
# Includes devDependencies (ts-node, typescript, prisma), which the runtime needs.
RUN npm ci --no-audit --no-fund
COPY backend/prisma ./prisma
# Prisma client already generated locally on host (no download in Docker)

# ---------- 3. Runtime image ----------
FROM node:20 AS runtime
ENV NODE_ENV=production
ENV PORT=3005
ENV DATABASE_URL=file:/data/prod.db
ENV CORS_ORIGIN=https://your-app.easypanel.host
ENV JWT_SECRET=your-super-secret-jwt-key-change-in-easypanel

WORKDIR /app/backend

COPY --from=backend-deps /app/backend/package.json ./
COPY --from=backend-deps /app/backend/node_modules ./node_modules
# Copy pre-generated Prisma client files
COPY --from=backend-deps /app/backend/node_modules/.prisma ./node_modules/.prisma
COPY --from=backend-deps /app/backend/prisma ./prisma
COPY backend/src ./src
COPY backend/tsconfig.json ./tsconfig.json
COPY backend/docker-entrypoint.sh ./docker-entrypoint.sh

# Built frontend, served by Express at /app/frontend/dist
COPY --from=frontend-build /app/frontend/dist /app/frontend/dist

EXPOSE 3005
CMD ["sh", "./docker-entrypoint.sh"]
