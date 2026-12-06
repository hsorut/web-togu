# =========================================================================
# IEEE TOGÜ Unified Web Container (Single Image: Frontend SPA + Backend API)
# =========================================================================

# Stage 1: Build React Frontend Bundle
FROM node:24-alpine AS frontend-builder

WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

# Stage 2: Production Node.js Server (Serving both API and React SPA)
FROM node:24-alpine

WORKDIR /app
ENV NODE_ENV=production
# Unprivileged users cannot bind ports below 1024, so the app listens on 8080.
ENV PORT=8080

COPY backend/package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY backend/src ./src

# Copy built frontend from Stage 1 into backend/public
COPY --from=frontend-builder /app/frontend/dist ./public

# Run as the image's unprivileged "node" user. Uploaded images live in PostgreSQL, so nothing is written to disk.
USER node

EXPOSE 8080

CMD ["node", "src/server.js"]
