# Stage 1: Install production dependencies
FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev


# Stage 2: Run the backend
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Copy dependencies from first stage
COPY --from=dependencies /app/node_modules ./node_modules

# Copy backend source code
COPY . .

# Create folders and give permission to Node user
RUN mkdir -p logs uploads && \
    chown -R node:node /app

# Run as non-root user
USER node

EXPOSE 5000

CMD ["npm", "start"]