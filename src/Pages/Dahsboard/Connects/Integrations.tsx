import GoogleAnalyticsIcon from '../../../Assets/thirdparty/google-analytics.svg'
import JiraIcon from '../../../Assets/thirdparty/jira.svg'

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