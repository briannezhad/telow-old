// eslint-disable-next-line import/no-extraneous-dependencies
import { DynamicStructuredTool } from '@langchain/core/tools';
// eslint-disable-next-line import/no-extraneous-dependencies
import { z } from 'zod';
import axios from 'axios';
import { GoogleSearchConsoleConnect } from '../../../../../../API/Model/Connects/GoogleSearchConsoleModel';

const GoogleSearchConsoleTool = (
  googleSearchConsoleConnect: GoogleSearchConsoleConnect
) => {
  /**
   * Run the report based on the dimensions and date range
   * @param dimensions
   * @param startDate
   * @param endDate
   * @returns {Promise<string>} A promise that resolves to a string containing the Google Analytics data.
   */
  const runReport = async (
    startDate: string,
    endDate: string,
    dimensions: string[],
    type: string,
    rowLimit: number,
    startRow: number
  ) => {
    if (!googleSearchConsoleConnect) {
      return 'Google Search Console connect is not set up.';
    }
    const url: string = 'https://oauth2.googleapis.com/token';
    const params = new URLSearchParams({
      client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
      client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
      grant_type: 'refresh_token',
      refresh_token: googleSearchConsoleConnect.refresh_token,
    });

    try {
      const authResponse = await axios.post(url, params.toString(), {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      const accessToken = authResponse.data.access_token;

      return await axios
        .post(
          `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(googleSearchConsoleConnect.property)}/searchAnalytics/query`,
          {
            startDate,
            endDate,
            dimensions,
            type,
            rowLimit,
            startRow,
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
          }
        )
        .then((response) => JSON.stringify(response.data))
        .catch((error) => {
          return JSON.stringify(error.response.data.error);
        });
    } catch (error) {
      return JSON.stringify(error);
    }
  };

  const tool = new DynamicStructuredTool({
    name: 'google_search_console',
    description:
      'Query your google search traffic data with filters and parameters that you define.',
    schema: z.object({
      startDate: z
        .string()
        .describe(
          'Start date of the requested date range, in YYYY-MM-DD format, in PT time (UTC - 7:00/8:00). Must be less than or equal to the end date. This value is included in the range.'
        ),
      endDate: z
        .string()
        .describe(
          'End date of the requested date range, in YYYY-MM-DD format, in PT time (UTC - 7:00/8:00). Must be greater than or equal to the start date. This value is included in the range.'
        ),
      dimensions: z
        .array(z.string())
        .optional()
        .describe(
          `Zero or more dimensions to group results by. Results are grouped in the order that you supply these dimensions. You can use any dimension name in dimensionFilterGroups[].filters[].dimension as well as "date". The grouping dimension values are combined to create a unique key for each result row. If no dimensions are specified, all values will be combined into a single row. There is no limit to the number of dimensions that you can group by, but you cannot group by the same dimension twice. Example: [country, device]}. Valid values are: aggregationType, country, country_code, country_code_alpha_3, dataFreshness, dataSource, dataSourceLogo, date_actual, date, day_of_month, day_of_week, device, executionId, hour, lastDownloaded, lastSubmitted, month_only, month_day, page, quarter, query, search_appearance, searchType, configName, siteUrl, path, type, week, year, month, year_quarter, year_week`
        ),
      type: z
        .string()
        .optional()
        .describe(
          `Filter results to the following type: "discover": Discover results "googleNews": Results from news.google.com and the Google News app on Android and iOS. Doesn't include results from the "News" tab in Google Search. "news": Search results from the "News" tab in Google Search. "image": Search results from the "Image" tab in Google Search. "video": Video search results "web": [Default] Filter results to the combined ("All") tab in Google Search. Does not include Discover or Google News results.`
        ),
      rowLimit: z
        .number()
        .optional()
        .describe(
          'Valid range is 1–25,000; Default is 1,000] The maximum number of rows to return. To page through results, use the startRow offset.'
        ),
      startRow: z
        .number()
        .optional()
        .describe(
          'Zero-based index of the first row in the response. Must be a non-negative number. If startRow exceeds the number of results for the query, the response will be a successful response with zero rows.'
        ),
      dataState: z
        .string()
        .optional()
        .describe(
          'If "all" (case-insensitive), data will include fresh data. If "final" (case-insensitive) or if this parameter is omitted, the returned data will include only finalized data.'
        ),
    }),
    func: async ({
      startDate,
      endDate,
      dimensions,
      type,
      rowLimit,
      startRow,
    }) => {
      return runReport(
        startDate,
        endDate,
        dimensions || [],
        type || 'web',
        rowLimit || 1000,
        startRow || 0
      );
    },
  });
  return tool;
};
export default GoogleSearchConsoleTool;
