import { FC } from 'react';

/**
 * Importing all the icons for the integrations
 */
import GoogleAnalyticsIcon from '@assets/thirdparty/google-analytics.svg';
import WooCommerceIcon from '@assets/thirdparty/WooCommerce.svg';

/**
 * Importing all the connections for the integrations
 */
import GAConnect from './Connections/GoogleAnalytics';
import WooCommerce from './Connections/WooCommerce';

type IntegrationProps = {
  name: string;
  svgIcon: string; // replace `any` with the actual type if possible
  AuthViewComponent?: FC;
};

/**
 * Integrations array
 */
const Integrations: IntegrationProps[] = [
  {
    name: 'Google Analytics',
    svgIcon: GoogleAnalyticsIcon,
    AuthViewComponent: GAConnect,
  },
  {
    name: 'WooCommerce',
    svgIcon: WooCommerceIcon,
    AuthViewComponent: WooCommerce,
  },
];

export default Integrations;
