import { gql } from '@apollo/client';

/**
 * Queries
 */

export const GetWooCommerceConnectQuery = gql`
  query GetWooCommerces($instance_id: uuid!) {
    woocommerce_connects(where: { instance_id: { _eq: $instance_id } }) {
      id
      created_at
      updated_at
      shop_url
      consumer_key
      consumer_secret
      user_id
      instance_id
    }
  }
`;

export const UpdateWooCommerceConnectQuery = gql`
  mutation UpdateWooCommerce(
    $instance_id: uuid!
    $consumer_secret: String!
    $shop_url: String!
    $consumer_key: String!
  ) {
    update_woocommerce_connects(
      where: { instance_id: { _eq: $instance_id } }
      _set: {
        consumer_secret: $consumer_secret
        shop_url: $shop_url
        consumer_key: $consumer_key
      }
    ) {
      returning {
        id
        created_at
        updated_at
        shop_url
        consumer_key
        consumer_secret
        user_id
        instance_id
      }
    }
  }
`;

export const CreateWooCommerceConnectQuery = gql`
  mutation InsertWooCommerce(
    $user_id: String!
    $instance_id: uuid!
    $shop_url: String!
    $consumer_secret: String!
    $consumer_key: String!
  ) {
    insert_woocommerce_connects(
      objects: {
        user_id: $user_id
        instance_id: $instance_id
        consumer_key: $consumer_key
        consumer_secret: $consumer_secret
        shop_url: $shop_url
      }
    ) {
      returning {
        id
        created_at
        updated_at
        shop_url
        consumer_key
        user_id
        instance_id
      }
    }
  }
`;
