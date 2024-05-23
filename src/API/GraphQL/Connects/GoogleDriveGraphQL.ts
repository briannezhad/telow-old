import { gql } from '@apollo/client';

/**
 * Queries
 */

export const GetGoogleDriveQuery = gql`
  query GetGoogleDrive($instance_id: uuid!) {
    google_drive_connects(where: { instance_id: { _eq: $instance_id } }) {
      id
      created_at
      updated_at
      refresh_token
      code
      user_id
      instance_id
    }
  }
`;

export const UpdateRefreshTokenGoogleDriveQuery = gql`
  mutation UpdateGoogleDrive($instance_id: uuid!, $refresh_token: String!) {
    update_google_drive_connects(
      where: { instance_id: { _eq: $instance_id } }
      _set: { refresh_token: $refresh_token }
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

export const CreateGoogleDriveQuery = gql`
  mutation InsertGoogleDrive(
    $user_id: String!
    $instance_id: uuid!
    $code: String!
  ) {
    insert_google_drive_connects(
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
