# Use an official Node.js runtime as a parent image
FROM node:18

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY ./ExpressAPI/package.json /app/package.json

# Install app dependencies
RUN yarn install --production --ignore-engines

# Copy the rest of the application code to the working directory
COPY . .

# Expose the port your Express.js application will run on (change 3000 to your desired port)
EXPOSE 5000

# Define the command to run your Express.js application
CMD ["node", "server.js"] 