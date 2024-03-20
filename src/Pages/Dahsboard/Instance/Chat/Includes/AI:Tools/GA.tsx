import { AssistantCreateParams } from 'openai/resources/beta/assistants/assistants';

const GA = (): AssistantCreateParams.AssistantToolsFunction => {
  return {
    type: 'function',
    function: {
      name: 'google_analytics',
      description: 'return google analytics (GA) data for the given view id.',
      parameters: {
        type: 'object',
        properties: {
          activeUsers: {
            type: 'string',
            description:
              'The number of distinct users who visited your site or app.',
          },
          sessions: {
            type: 'string',
            description:
              'The number of app screens or web pages your users viewed per session. Repeated views of a single page or screen are counted. (screen_view + page_view events) / sessions.',
          },
          bounceRate: {
            type: 'string',
            description:
              'The percentage of sessions that were not engaged ((Sessions Minus Engaged sessions) divided by Sessions). This metric is returned as a fraction; for example, 0.2761 means 27.61% of sessions were bounces.',
          },
        },
        required: ['google_analytics'],
      },
    },
  };
};
export default GA;
