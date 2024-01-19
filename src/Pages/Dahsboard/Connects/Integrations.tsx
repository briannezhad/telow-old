import GoogleAnalyticsIcon from '../../../assets/thirdparty/google-analytics.svg'
import JiraIcon from '../../../assets/thirdparty/jira.svg'

export const Integrations: any = () => {
    return [
        {
            name: 'Google Analytics',
            svgIcon: GoogleAnalyticsIcon,
            handler: () => {
              console.log('Google Analytics')
            }
          },
          {
            name: 'Jira',
            svgIcon: JiraIcon,
            handler: () => {
              console.log('Jira')
            }
          }
    ]
}