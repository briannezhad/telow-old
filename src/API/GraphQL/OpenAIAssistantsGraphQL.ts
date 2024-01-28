import { gql } from '@apollo/client';

/**
 * Queries
 */

export const GetOpenAIAssistantQuery = gql`
  query GetOpenAIAssistant($instance_id: uuid!) {
    openai_assistants(where: { instance_id: { _eq: $instance_id } }) {
      id
      assistant
      thread
      created_at
      updated_at
      instance_id
      user_id
    }
  }
`;

/**
 * Mutation
 */

export const CreateAssistantQuery = gql`
  mutation CreateAssistant(
    $assistant: json!
    $thread: json!
    $instance_id: uuid!
    $user_id: String!
  ) {
    insert_openai_assistants(
      objects: {
        assistant: $assistant
        thread: $thread
        instance_id: $instance_id
        user_id: $user_id
      }
    ) {
      returning {
        id
        assistant
        created_at
        updated_at
        instance_id
        user_id
        thread
      }
    }
  }
`;

export const DeleteAssistantByInstanceId = gql`
  mutation DeleteAssistant($instance_id: uuid!) {
    delete_openai_assistants(where: { instance_id: { _eq: $instance_id } }) {
      returning {
        id
      }
    }
  }
`;
