import { gql } from '@apollo/client';

/**
 * Queries
 */

export const GetGAConnectQuery = gql`
  query GetGAConnects {
    ga_connects {
      id
      created_at
      updated_at
      token
      user_id
      instance_id
    }
  }
`;

export const UpdateGAConnectQuery = gql`
  mutation UpdateGAConnect($id: Int!, $token: String!) {
    update_ga_connects(where: { id: { _eq: $id } }, _set: { token: $token }) {
      returning {
        id
        created_at
        updated_at
        token
        user_id
        instance_id
      }
    }
  }
`;

export const CreateGAConnectQuery = gql`
  mutation InsertGAConnect(
    $user_id: String!
    $instance_id: uuid!
    $token: String!
  ) {
    insert_ga_connects(
      objects: { user_id: $user_id, instance_id: $instance_id, token: $token }
    ) {
      returning {
        id
        created_at
        updated_at
        token
        user_id
        instance_id
      }
    }
  }
`;
