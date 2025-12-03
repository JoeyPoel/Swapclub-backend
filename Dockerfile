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
RUN npm install --only=production

# Copy compiled JS
COPY --from=builder /app/dist ./dist
# Copy Prisma schema (needed for client runtime)
COPY --from=builder /app/prisma ./prisma

# Generate Prisma client in production node_modules
RUN npm install --only=production
RUN npx prisma generate --no-engine

EXPOSE 3000
CMD ["node", "dist/app.js"]
