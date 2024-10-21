// eslint-disable-next-line import/no-extraneous-dependencies
import { DynamicStructuredTool } from '@langchain/core/tools';
// eslint-disable-next-line import/no-extraneous-dependencies
import { z } from 'zod';
import axios from 'axios';
import { WooCommerceConnect } from '../../../../../../API/Model/Connects/WooCommerceModel';

const WooCommerceTool = (wooCommerceConnect: WooCommerceConnect) => {
  /**
   * List of all items base on endpoint in the WooCommerce Store.
   * @returns {Promise<string>} A promise that resolves to a string containing all the items <endpoint> in the WooCommerce store.
   */
  const callEndpoint = (endpoint: string) => {
    if (!wooCommerceConnect) {
      return 'WooCommerce connect is not set up.';
    }
    const url = `${wooCommerceConnect.shop_url}/wp-json/wc/v3/${endpoint}?consumer_key=${wooCommerceConnect.consumer_key}&consumer_secret=${wooCommerceConnect.consumer_secret}`;
    return axios
      .get(url)
      .then((response) => {
        if (response.data.length === 0)
          return `No ${endpoint} found in your WooCommerce store.`;
        return JSON.stringify(response.data);
      })
      .catch((error) => {
        return JSON.stringify(error.response || error.message);
      });
  };

  const tool = new DynamicStructuredTool({
    name: 'woocommerce',
    description:
      'Capture and analyze data from your WooCommerce store online. This stores are ecommerces stores setup by user to sell product online.',
    schema: z.object({
      operation: z
        .enum([
          'list-all-coupons',
          'list-all-customers',
          'list-all-orders',
          'list-all-order-notes',
          'list-all-refunds',
          'list-all-products',
          'list-all-product-variations',
          'list-all-product-attributes',
          'list-all-attribute-terms',
          'list-all-product-categories',
          'list-all-shipping-classes',
          'list-all-product-tags',
          'list-all-product-reviews',
          'list-all-reports',
          'list-all-tax-rates',
          'list-all-tax-classes',
          'list-all-settings-groups',
          'list-all-setting-options',
          'list-all-payment-gateways',
          'list-all-shipping-zones',
          'list-all-locations-of-a-shipping-zone',
          'list-all-shipping-methods-from-a-shipping-zone',
          'list-all-shipping-methods',
          'list-all-system-status-items',
          'list-all-tools-from-system-status',
          'list-all-data',
          'list-all-continents',
          'list-all-countries',
          'list-all-currencies',
        ])
        .describe(
          'The type of operation to execute in regarding eCommerce store online.'
        ),
      id: z
        .string()
        .optional()
        .describe(
          'The id is used for attributes, variations, settings, and product. Ids can either be number or string.'
        ),
    }),
    func: async ({ operation, id }) => {
      console.log(operation, id);
      switch (operation) {
        case 'list-all-coupons':
          return callEndpoint('coupons');
        case 'list-all-customers':
          return callEndpoint('customers');
        case 'list-all-orders':
          return callEndpoint('orders');
        case 'list-all-order-notes':
          return callEndpoint('notes');
        case 'list-all-refunds':
          return callEndpoint('refunds');
        case 'list-all-products':
          return callEndpoint('products');
        case 'list-all-product-variations':
          if (id !== undefined) {
            return callEndpoint(`products/${id}/variations`);
          }
          throw new Error('ID is required for listing all product variations.');
        case 'list-all-product-attributes':
          return callEndpoint('products/attributes');
        case 'list-all-attribute-terms':
          if (id !== undefined) {
            return callEndpoint(`products/attributes/${id}/terms`);
          }
          throw new Error('ID is required for listing all attribute terms.');
        case 'list-all-product-categories':
          return callEndpoint('products/categories');
        case 'list-all-shipping-classes':
          return callEndpoint('products/shipping_classes');
        case 'list-all-product-tags':
          return callEndpoint('products/tags');
        case 'list-all-product-reviews':
          return callEndpoint('products/reviews');
        case 'list-all-reports':
          return callEndpoint('reports');
        case 'list-all-tax-rates':
          return callEndpoint('taxes');
        case 'list-all-tax-classes':
          return callEndpoint('taxes/classes');
        case 'list-all-settings-groups':
          return callEndpoint('settings');
        case 'list-all-setting-options':
          return 'This feature is not yet supported.';
        case 'list-all-payment-gateways':
          return 'This feature is not yet supported.';

        case 'list-all-shipping-zones':
          return callEndpoint('shipping/zones');
        case 'list-all-locations-of-a-shipping-zone':
          if (id !== undefined) {
            return callEndpoint(`shipping/zones/${id}/locations`);
          }
          throw new Error(
            'ID is required for listing all locations of a shipping zone.'
          );

        case 'list-all-shipping-methods-from-a-shipping-zone':
          if (id !== undefined) {
            return callEndpoint(`shipping/zones/${id}/methods`);
          }
          throw new Error(
            'ID is required for listing all shipping methods from a shipping zone.'
          );
        case 'list-all-shipping-methods':
          return callEndpoint('shipping_methods');
        case 'list-all-system-status-items':
          return callEndpoint('system_status');
        case 'list-all-tools-from-system-status':
          return callEndpoint('system_status/tools');
        case 'list-all-data':
          return 'This feature is not yet supported.';
        case 'list-all-continents':
          return 'This feature is not yet supported.';
        case 'list-all-countries':
          return callEndpoint('data/countries');
        case 'list-all-currencies':
          return callEndpoint('data/currencies');
        default:
          return "Couldn't retrieve that data from your woocommerce store.";
      }
    },
  });
  return tool;
};
export default WooCommerceTool;
