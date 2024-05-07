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
  const listAll = (endpoint: string) => {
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
    }),
    func: async ({ operation }: { operation: string }) => {
      switch (operation) {
        case 'list-all-coupons':
          return listAll('coupons');
          break;
        case 'list-all-customers':
          return listAll('customers');
          break;
        case 'list-all-orders':
          return listAll('orders');
          break;
        case 'list-all-order-notes':
          return listAll('notes');
          break;
        case 'list-all-refunds':
          return listAll('refunds');
          break;
        case 'list-all-products':
          return listAll('products');
          break;
        case 'list-all-product-variations':
        case 'list-all-product-attributes':
        case 'list-all-attribute-terms':
        case 'list-all-product-categories':
        case 'list-all-shipping-classes':
        case 'list-all-product-tags':
        case 'list-all-product-reviews':
        case 'list-all-reports':
        case 'list-all-tax-rates':
        case 'list-all-tax-classes':
        case 'list-all-settings-groups':
        case 'list-all-setting-options':
        case 'list-all-payment-gateways':
        case 'list-all-shipping-zones':
        case 'list-all-locations-of-a-shipping-zone':
        case 'list-all-shipping-methods-from-a-shipping-zone':
        case 'list-all-shipping-methods':
        case 'list-all-system-status-items':
        case 'list-all-tools-from-system-status':
        case 'list-all-data':
        case 'list-all-continents':
        case 'list-all-countries':
        case 'list-all-currencies':
          return 'Data retrieved successfully from your WooCommerce store.';
        default:
          return "Couldn't retrieve that data from your woocommerce store.";
      }
    },
  });
  return tool;
};
export default WooCommerceTool;
