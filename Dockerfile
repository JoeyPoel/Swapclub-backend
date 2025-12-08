# -----------------------
# 1. Build Stage
# -----------------------
FROM node:20-alpine AS builder

WORKDIR /app

# Install all dependencies
COPY package*.json ./
RUN npm install

# Copy Prisma schema and generate client
COPY prisma ./prisma
RUN npx prisma generate

# Copy source code and build
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# -----------------------
# 2. Run Stage
# -----------------------
FROM node:20-alpine

WORKDIR /app


# Copy package.json and install production dependencies
COPY package*.json ./
RUN npm install

# Copy compiled JS
COPY --from=builder /app/dist ./dist
# Copy Prisma schema (needed for client runtime)
COPY --from=builder /app/prisma ./prisma

# Generate Prisma client in production node_modules
RUN npm install 
RUN npx prisma generate --no-engine

EXPOSE 3002

# Default runtime environment: enable verbose logging in container by default.
# You can override this at docker run time with `-e VERBOSE_LOGGING=false`.
ENV VERBOSE_LOGGING=true

# Start the compiled server (server.ts starts the listener). Previously the
# image started dist/app.js which only exports the Express app and does not
# call listen(), so no server would start.
CMD ["node", "dist/server.js"]