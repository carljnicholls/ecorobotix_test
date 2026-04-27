# Database migration image using node-pg-migrate
FROM node:25-alpine

WORKDIR /app

# Copy package files
COPY package*.json node_modules* ./

# Install dependencies
RUN npm ci --only=production

# Copy migrations
COPY migrations ./migrations

# Set default environment variables
ENV NODE_ENV=${DB_NODE_ENV}

# Default command runs migrations
CMD [ "npm", "run", "migrate" ]
