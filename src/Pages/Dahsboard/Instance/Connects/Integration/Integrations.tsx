import { FC } from 'react';
import GoogleAnalyticsIcon from '../../../../../Assets/thirdparty/google-analytics.svg';
import JiraIcon from '../../../../../Assets/thirdparty/jira.svg';
import GAConnect from './Connections/GA';

type IntegrationProps = {
  name: string;
  svgIcon: string; // replace `any` with the actual type if possible
  AuthViewComponent?: FC;
};

const Integrations: IntegrationProps[] = [
  {
    name: 'Google Analytics',
    svgIcon: GoogleAnalyticsIcon,
    AuthViewComponent: GAConnect,
  },
  {
    name: 'Jira',
    svgIcon: JiraIcon,
    AuthViewComponent: undefined,
  },
];

export default Integrations;
