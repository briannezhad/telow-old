# Fetching the minified node image on apline linux
FROM node:18.14.0

# Declaring env
ENV NODE_ENV production

# Setting up the work directory
WORKDIR /express

# Copying all the files in our project
COPY . .

# Installing dependencies
RUN npm install

# Starting our application
CMD [ "node", "server.js" ]

# Exposing server port
EXPOSE 5000