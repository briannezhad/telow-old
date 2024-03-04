import axios, { AxiosResponse } from 'axios';
import useApolloClient from '../../../../../Service/Apollo';
import { GetSingleInstanceQuery } from '../../../../../API/GraphQL/InstancesGraphQL';
import { GAConnect } from '../../../../../API/Model/Connects/GAModel';

/**
 * Instance Information Query
 * @param id
 * @returns
 */
const useGetSingleInstance = async (id?: string): Promise<string> => {
  const apolloClient = useApolloClient();
  try {
    const { data } = await apolloClient.query({
      query: GetSingleInstanceQuery,
      variables: { id },
    });
    return JSON.stringify(data?.instances[0]);
  } catch (error) {
    return error as string;
  }
};

/**
 * Goolge Analytics API Query
 * @param gaConnect
 * @returns
 */

const queryGoogleAnalytics = async (gaConnect: GAConnect): Promise<string> => {
  if (!gaConnect)
    return 'You must connect to Google Analytics and select view that is related to this project first.';
  const setAuth = () => {
    const url: string = 'https://oauth2.googleapis.com/token';
    const params = new URLSearchParams({
      client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
      client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
      grant_type: 'refresh_token',
      refresh_token: gaConnect.refresh_token,
    });

    axios
      .post(url, params, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      })
      .then((response: AxiosResponse) => {
        gapi.auth.setToken({
          access_token: response.data.access_token,
          expires_in: (365 * 24 * 60 * 60).toString(),
          error: '',
          state: '',
        });

        gapi.client
          .request({
            method: 'POST',
            path: `https://analyticsdata.googleapis.com/v1beta/${gaConnect.view_id}:runReport`,
            body: JSON.stringify({
              dateRanges: [{ startDate: '90daysAgo', endDate: 'today' }],
              dimensions: [
                { name: 'date' },
                { name: 'hour' },
                { name: 'minute' },
              ],
              metrics: [
                { name: 'activeUsers' },
                { name: 'newUsers' },
                { name: 'sessions' },
                { name: 'bounceRate' },
              ],
            }),
          })
          .then(
            (gaResponse) => {
              console.log(gaResponse);
              return JSON.stringify(gaResponse.result);
            },
            (error) => {
              console.error(error);
            }
          );
      })
      .catch((error) => {
        throw new Error(`Error: Failed to receive access token --> ${error}`);
      });
  };

  gapi.load('client:auth2', setAuth);
  return 'Success';
};

export { useGetSingleInstance, queryGoogleAnalytics };
