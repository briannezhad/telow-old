// eslint-disable-next-line import/no-extraneous-dependencies
import { DynamicStructuredTool } from '@langchain/core/tools';
// eslint-disable-next-line import/no-extraneous-dependencies
import { z } from 'zod';

const GoogleAnalyticsTool = () => {
  const tool = new DynamicStructuredTool({
    name: 'google_analytics',
    description:
      'Return Google Analytics (GA) data base on metrics and dimensions with option of date range, Google Analytics (GA) emphasizes events and user engagement metrics, providing a more granular view of user interactions.',
    schema: z.object({
      metrics: z.number().describe('The lower bound of the generated number'),
      dimensions: z
        .number()
        .describe('The upper bound of the generated number'),
      startDate: z.number().describe('The lower bound of the generated number'),
      endDate: z.number().describe('The lower bound of the generated number'),
    }),
    func: async ({ metrics, dimensions, startDate, endDate }) => {
      console.log('Google Analytics Tool', {
        metrics,
        dimensions,
        startDate,
        endDate,
      });
      return JSON.stringify({ metrics, dimensions, startDate, endDate });
    },
  });
  return tool;
};
export default GoogleAnalyticsTool;
