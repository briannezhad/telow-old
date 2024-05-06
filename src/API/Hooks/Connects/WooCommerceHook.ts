import { useQuery, useMutation } from '@apollo/client';
import { WooCommerceConnect } from '../../Model/Connects/WooCommerceModel';
import {
  CreateWooCommerceConnectQuery,
  GetWooCommerceConnectQuery,
  UpdateWooCommerceConnectQuery,
} from '../../GraphQL/Connects/WooCommerceQL';

export const useGetWooCommerceConnect = (
  instance_id: string
): WooCommerceConnect => {
  const { data } = useQuery(GetWooCommerceConnectQuery, {
    variables: { instance_id },
  });
  return data?.woocommerce_connects[0];
};

export const useUpdateWooCommerceConnect = async () => {
  const [updateWooCommerceConnect] = useMutation(UpdateWooCommerceConnectQuery);
  return async (
    instance_id: string,
    shop_url: string,
    consumer_key: string,
    consumer_secret: string
  ) => {
    const { data } = await updateWooCommerceConnect({
      variables: { instance_id, shop_url, consumer_key, consumer_secret },
      refetchQueries: [
        {
          query: GetWooCommerceConnectQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.update_woocommerce_connects.returning[0];
  };
};

export const useCreateWooCommerceConnect = () => {
  const [insertWooCommerceConnect] = useMutation(CreateWooCommerceConnectQuery);
  return async (
    userId: string,
    instance_id: string,
    shop_url: string,
    consumer_key: string,
    consumer_secret: string
  ) => {
    const { data } = await insertWooCommerceConnect({
      variables: {
        user_id: userId,
        instance_id,
        shop_url,
        consumer_key,
        consumer_secret,
      },
      refetchQueries: [
        {
          query: GetWooCommerceConnectQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.insert_woocommerce_connects.returning[0];
  };
};
