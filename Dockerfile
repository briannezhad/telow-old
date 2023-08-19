# Pull the base image
FROM node:18-alpine as builder
ENV NODE_ENV production

# Set the working direction
WORKDIR /app

# Install app dependencies
COPY package.json ./
COPY yarn.lock ./

RUN yarn install --production

# Add App
COPY . .

RUN yarn build

#Serve Content with NGINX
FROM nginx:latest as production
ENV NODE_ENV production

#Copy Build App to NGNIX
COPY --from=builder /app/build /usr/share/nginx/html

# Add your nginx.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose React App
EXPOSE 80

# Start NGNIX
CMD ["nginx", "-g", "daemon off;"]