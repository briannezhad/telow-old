import axios from 'axios';
import { GAConnect } from '../../../../../../API/Model/Connects/GAModel';

type DimensionHeader = {
  name: string;
};

type MetricHeader = {
  name: string;
  type: string;
};

type Row = {
  dimensionValues: Array<{ value: string }>;
  metricValues: Array<{ value: string }>;
};

type Data = {
  dimensionHeaders: DimensionHeader[];
  metricHeaders: MetricHeader[];
  rows: Row[];
};

type TransformedRow = Record<string, string>;

const transformDataset: (data: Data) => TransformedRow[] = (data) => {
  return data.rows.map((row) => {
    const transformed: TransformedRow = {};

    row.dimensionValues.forEach((dimension, index) => {
      const headerName = data.dimensionHeaders[index]?.name;
      if (headerName) {
        transformed[headerName] = dimension.value;
      }
    });

    row.metricValues.forEach((metric, index) => {
      const headerName = data.metricHeaders[index]?.name;
      if (headerName) {
        transformed[headerName] = metric.value;
      }
    });

    return transformed;
  });
};

/**
 * Goolge Analytics API Query
 * @param gaConnect
 * @returns
 */
const queryGoogleAnalytics = async (
  gaConnect: GAConnect,
  metrics: string[],
  dimensions: string[],
  startDate: string = new Date(new Date().setDate(new Date().getDate() - 360))
    .toISOString()
    .split('T')[0],
  endDate: string = new Date().toISOString().split('T')[0]
): Promise<string> => {
  if (!gaConnect) {
    return 'You must connect to Google Analytics first.';
  }

  const setAuthAndFetchData = async () => {
    try {
      const url: string = 'https://oauth2.googleapis.com/token';
      const params = new URLSearchParams({
        client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
        client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
        grant_type: 'refresh_token',
        refresh_token: gaConnect.refresh_token,
      });

      const authResponse = await axios.post(url, params.toString(), {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      const accessToken = authResponse.data.access_token;

      const gaResponse = await axios.post(
        `https://analyticsdata.googleapis.com/v1beta/${gaConnect.view_id}:runReport`,
        {
          dateRanges: [{ startDate, endDate }],
          metrics: metrics.map((metric) => ({ name: metric })),
          dimensions: dimensions.map((dimension) => ({ name: dimension })),
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      console.log(JSON.stringify(transformDataset(gaResponse.data)));
      return JSON.stringify(transformDataset(gaResponse.data));
    } catch (error) {
      console.error(`Error: Failed to query GA4 data --> ${error}`);
      throw new Error(`Error: Failed to query GA4 data --> ${error}`);
    }
  };

  gapi.load('client:auth2', setAuthAndFetchData);

  return 'No Data Found';
};

export default queryGoogleAnalytics;
