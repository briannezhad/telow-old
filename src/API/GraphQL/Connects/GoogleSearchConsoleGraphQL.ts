import { gql } from '@apollo/client';

/**
 * Queries
 */

export const GetGoogleSearchConsoleQuery = gql`
  query GetGoogleSearchConsoles($instance_id: uuid!) {
    google_search_console_connects(
      where: { instance_id: { _eq: $instance_id } }
    ) {
      id
      created_at
      updated_at
      refresh_token
      code
      property
      user_id
      instance_id
    }
  }
`;

export const UpdatePropertyGoogleSearchConsoleQuery = gql`
  mutation UpdateGoogleSearchConsole($instance_id: uuid!, $property: String!) {
    update_google_search_console_connects(
      where: { instance_id: { _eq: $instance_id } }
      _set: { property: $property }
    ) {
      returning {
        id
        created_at
        updated_at
        refresh_token
        code
        property
        user_id
        instance_id
      }
    }
  }
`;

export const UpdateRefreshTokenGoogleSearchConsoleQuery = gql`
  mutation UpdateGoogleSearchConsole(
    $instance_id: uuid!
    $refresh_token: String!
  ) {
    update_google_search_console_connects(
      where: { instance_id: { _eq: $instance_id } }
      _set: { refresh_token: $refresh_token }
    ) {
      returning {
        id
        created_at
        updated_at
        refresh_token
        code
        property
        user_id
        instance_id
      }
    }
  }
`;

export const CreateGoogleSearchConsoleQuery = gql`
  mutation InsertGoogleSearchConsole(
    $user_id: String!
    $instance_id: uuid!
    $code: String!
  ) {
    insert_google_search_console_connects(
      objects: { user_id: $user_id, instance_id: $instance_id, code: $code }
    ) {
      returning {
        id
        created_at
        updated_at
        refresh_token
        code
        user_id
        instance_id
      }
    }
  }
`;
