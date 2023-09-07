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

# Install Server
RUN yarn global add serve

# Build the app
RUN yarn build

#Open Port 80
EXPOSE 80

# Start NGINX
CMD ["serve", "-s", "build"]
