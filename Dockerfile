# Install Node
FROM node:18.12.1 AS builder

# Add a work directory
RUN mkdir -p /app
WORKDIR /app

# Cache and Install dependencies
COPY package.json /app
COPY yarn.lock /app
RUN yarn install

# Copy app files
COPY . /app

ENV GENERATE_SOURCEMAP=false
ENV REACT_APP_OPENAI_SECRET_KEY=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

# Build the app
RUN yarn build

# Add Serve
FROM nginx:latest

#Transfer Build Files to NGINX
COPY --from=builder /app/build /usr/share/nginx/html

# NGINX Configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Set up entrypoint script
COPY docker-entrypoint.sh /usr/app/docker-entrypoint.sh
RUN chmod +x /usr/app/docker-entrypoint.sh
ENTRYPOINT [ "/usr/app/docker-entrypoint.sh" ]

# Expose port
EXPOSE 80

