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

COPY backend/package*.json ./
RUN npm ci --omit=dev

COPY backend/src ./src

# Copy built frontend from Stage 1 into backend/public
COPY --from=frontend-builder /app/frontend/dist ./public

EXPOSE 80 5000

ENV PORT=80
ENV NODE_ENV=production

CMD ["node", "src/server.js"]
