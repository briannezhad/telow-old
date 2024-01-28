import { gql } from '@apollo/client';

/**
 * Queries
 */

export const GetChatsQuery = gql`
  query GetMessages($id: Int!) {
    messages(where: { id: { _eq: $id } }) {
      instance_id
      messages
      user_id
      updated_at
      created_at
      id
    }
  }
`;

/**
 * Mutation
 */

export const CreateChatsQuery = gql`
  mutation CreateMessages(
    $messages: json!
    $instance_id: uuid!
    $user_id: String!
  ) {
    insert_messages(
      objects: {
        messages: $messages
        instance_id: $instance_id
        user_id: $user_id
      }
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

export const UpdateChatsQuery = gql`
  mutation UpdateMessages(
    $user_id: String!
    $instance_id: uuid!
    $messages: json!
  ) {
    update_chats(
      where: { user_id: { _eq: $user_id }, instance_id: { _eq: $instance_id } }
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
