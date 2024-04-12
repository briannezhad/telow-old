import { gql } from '@apollo/client';

/**
 * Queries
 */

export const GetConversationsQuery = gql`
  query GetConversations($instance_id: uuid!) {
    conversations(where: { instance_id: { _eq: $instance_id } }) {
      id
      messages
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

export const CreateConversationQuery = gql`
  mutation CreateConversation(
    $messages: json!
    $instance_id: uuid!
    $user_id: String!
  ) {
    insert_conversations(
      objects: {
        messages: $messages
        instance_id: $instance_id
        user_id: $user_id
      }
    ) {
      returning {
        id
        created_at
        updated_at
        instance_id
        user_id
        messages
      }
    }
  }
`;

export const UpdateConversationMessageQuery = gql`
  mutation UpdateConversationMessages(
    $id: uuid!
    $user_id: String!
    $instance_id: uuid!
    $messages: json!
  ) {
    update_conversations(
      where: {
        user_id: { _eq: $user_id }
        instance_id: { _eq: $instance_id }
        id: { _eq: $id }
      }
      _set: { messages: $messages }
    ) {
      returning {
        instance_id
        messages
        user_id
        updated_at
        created_at
        id
      }
    }
  }
`;

export const DeleteConversationByInstanceId = gql`
  mutation DeleteConversation($instance_id: uuid!) {
    delete_conversations(where: { instance_id: { _eq: $instance_id } }) {
      returning {
        id
      }
    }
  }
`;
