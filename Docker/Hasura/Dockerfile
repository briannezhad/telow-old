# Start from the base image
FROM hasura/graphql-engine:latest.cli-migrations-v3

# Copy Hasura metadata
COPY ./hasura/metadata /hasura-metadata

# Expose the port the app runs on
EXPOSE 8080