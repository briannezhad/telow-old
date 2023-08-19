# Pull the base image
FROM node:18-alpine

# Set the working direction
WORKDIR /app

# Install app dependencies
COPY package.json ./
COPY yarn.lock ./

RUN yarn install

# Add App
COPY . .

# Expose React App
EXPOSE 3000

CMD ["yarn", "start"]
