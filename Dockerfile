# Install Node
FROM node:19.5.0-alpine AS builder

# Add a work directory
RUN mkdir -p /app
WORKDIR /app

# Cache and Install dependencies
COPY package.json /app
COPY yarn.lock /app
RUN yarn install

# Copy app files
COPY . /app

# Build the app
RUN yarn build

# Add Serve
FROM nginx:latest

#Transfer Build Files to NGINX
COPY --from=builder /app/build /usr/share/nginx/html

#Open Port 80
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]
