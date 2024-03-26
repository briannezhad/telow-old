# Build stage
FROM node:20.10.0 AS builder

WORKDIR /app
COPY . /app

RUN yarn install

RUN ls 
RUN cd /app && ls

RUN yarn build

# Serve stage
FROM nginx:alpine

# Copy the build output to replace the default nginx contents.
COPY --from=builder /app/build /usr/share/nginx/html

# Expose port 80 to the Docker host, so we can access it
# from the outside.
EXPOSE 80

# The default command of the nginx image starts nginx for us, so we don't need to add a CMD command
# unless we want to customize the startup command or configuration.
