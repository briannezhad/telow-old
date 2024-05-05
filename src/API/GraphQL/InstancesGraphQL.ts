import { gql } from '@apollo/client';

/**
 * Queries
 */

export const GetInstancesQuery = gql`
  query GetInstances {
    instances(where: { status: { _eq: "active" } }) {
      domain
      created_at
      subscription_id
      id
      updated_at
      user_id
      status
      conversations {
        id
        created_at
        updated_at
        instance_id
        user_id
        messages
      }
      ga_connect {
        view_id
        user_id
        created_at
        id
      }
    }
  }
`;

export const GetSingleInstanceQuery = gql`
  query GetSingleInstance($id: uuid!) {
    instances(where: { id: { _eq: $id }, status: { _eq: "active" } }) {
      domain
      id
      subscription_id
      user_id
      updated_at
      created_at
      status
      conversations {
        id
        created_at
        updated_at
        instance_id
        user_id
        messages
      }
      ga_connect {
        view_id
        user_id
        created_at
        id
      }
    }
  }
`;

/**
 * Mutation
 */
export const CreateInstanceQuery = gql`
  mutation CreateInstance(
    $domain: String!
    $user_id: String!
    $subscription_id: String!
  ) {
    insert_instances(
      objects: {
        domain: $domain
        user_id: $user_id
        subscription_id: $subscription_id
      }
    ) {
      returning {
        id
        domain
        subscription_id
      }
    }
  }
`;

export const UpdateInstanceStatusQuery = gql`
  mutation UpdateInstanceStatus($id: uuid!, $status: String!) {
    update_instances(where: { id: { _eq: $id } }, _set: { status: $status }) {
      returning {
        id
        updated_at
        user_id
        created_at
        domain
        subscription_id
      }
    }
  }
`;

export const UpdateInstanceStatusByIdQuery = gql`
  mutation UpdateInstanceStatus($sub_id: String!, $status: String!) {
    update_instances(
      where: { subscription_id: { _eq: $sub_id } }
      _set: { status: $status }
    ) {
      returning {
        id
      }
    }
  }
`;
