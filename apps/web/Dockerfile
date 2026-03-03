# Base image for building
FROM node:20-bookworm-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# Install system dependencies for native builds
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    libc6-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install dependencies (root + all workspaces)
FROM base AS deps
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./
# Copy all package.json files for pnpm to resolve workspace graph
COPY apps/web/package.json ./apps/web/package.json
COPY packages/embed/package.json ./packages/embed/package.json

# Hoist dependencies to avoid symlink issues in some Docker environments
RUN pnpm config set shamefully-hoist true
RUN pnpm install --no-frozen-lockfile

# Build the Next.js application
FROM deps AS builder
COPY . .
WORKDIR /app/apps/web
# Run build with standalone output (configured in next.config.ts)
RUN pnpm build

# Final production image
FROM node:20-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copy built assets
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "apps/web/server.js"]
