# Build stage
FROM node:20.10.0 AS builder

WORKDIR /app
COPY . /app

RUN yarn install

# Corrected command to list the contents of the src directory
RUN ls src

# Optionally, to specifically check the Assets/images directory:
RUN ls src/assets/images

RUN yarn build

# Serve stage
FROM nginx:alpine

# Copy the build output to replace the default nginx contents.
COPY --from=builder /app/build /usr/share/nginx/html

# Expose port 80 to the Docker host, so we can access it
# from the outside.
EXPOSE 80
