# Install Node
FROM node:18-alpine AS builder

# Add a work directory
WORKDIR /app

# Cache and Install dependencies
COPY package.json .
COPY yarn.lock .
RUN yarn install

# Copy app files
COPY . .

# Build the app
RUN yarn build


# Set up entrypoint script
CMD ["docker", "compose", "up"]

# Expose port
EXPOSE 80
