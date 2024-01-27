import GoogleAnalyticsIcon from '../../../../Assets/thirdparty/google-analytics.svg';
import JiraIcon from '../../../../Assets/thirdparty/jira.svg';

type IntegrationProps = {
  name: string;
  svgIcon: string; // replace `any` with the actual type if possible
  handler: () => void;
};

const Integrations: IntegrationProps[] = [
  {
    name: 'Google Analytics',
    svgIcon: GoogleAnalyticsIcon,
    handler: () => {
      console.log('Google Analytics');
    },
  },
  {
    name: 'Jira',
    svgIcon: JiraIcon,
    handler: () => {
      console.log('Jira');
    },
  },
];

export default Integrations;
