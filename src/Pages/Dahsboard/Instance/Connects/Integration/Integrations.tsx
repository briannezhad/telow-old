import { FC } from 'react';

/**
 * Importing all the icons for the integrations
 */
import GoogleAnalyticsIcon from '@assets/thirdparty/google-analytics.svg';
import WooCommerceIcon from '@assets/thirdparty/WooCommerce.svg';
import GoogleSearchConsoleIcon from '@assets/thirdparty/google-search-console.svg';

/**
 * Importing all the connections for the integrations
 */
import GAConnect from './Connections/GoogleAnalytics';
import WooCommerce from './Connections/WooCommerce';
import GoogleSearchConsole from './Connections/GoogleSearchConsole';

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
  {
    name: 'Google Search Console ',
    svgIcon: GoogleSearchConsoleIcon,
    AuthViewComponent: GoogleSearchConsole,
  },
];

export default Integrations;
