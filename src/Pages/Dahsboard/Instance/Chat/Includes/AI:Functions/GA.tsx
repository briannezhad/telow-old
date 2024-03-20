import axios, { AxiosResponse } from 'axios';
import { GAConnect } from '../../../../../../API/Model/Connects/GAModel';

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
              dateRanges: [{ startDate: '360daysAgo', endDate: 'today' }],
              dimensions: [{ name: 'country' }],
              metrics: [
                { name: 'activeUsers' },
                { name: 'sessions' },
                { name: 'bounceRate' },
              ],
            }),
          })
          .then(
            (gaResponse) => {
              console.log(JSON.stringify(gaResponse.result));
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

export default queryGoogleAnalytics;
