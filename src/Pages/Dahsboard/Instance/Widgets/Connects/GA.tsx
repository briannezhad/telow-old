import { FC, useEffect, useState } from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { Box, Text } from '@chakra-ui/react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { gapi } from 'gapi-script';
import axios, { AxiosResponse } from 'axios';
import { useGetGAConnect } from '../../../../../API/Hooks/Connects/GAHook';
import useActiveInstanceStore from '../../../../../States/instancesStore';
import { GAConnect } from '../../../../../API/Model/Connects/GAModel';

const GAConnectWidget: FC = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance);
  const getGAConnects = useGetGAConnect(activeInstance!.id);
  const [gaData, setGAData] = useState<GAPIResponseRow[]>([]);

  const getGAMetrics = async (gaConnect: GAConnect) => {
    gapi.client
      .request({
        method: 'POST',
        path: `https://analyticsdata.googleapis.com/v1beta/${gaConnect.view_id}:runReport`,
        body: JSON.stringify({
          dateRanges: [{ startDate: '360daysAgo', endDate: 'today' }],
          dimensions: [{ name: 'country' }],
          metrics: [{ name: 'activeUsers' }],
        }),
      })
      .then(
        (response) => {
          setGAData(response.result);
          //   console.log(response.result);
        },
        (error) => {
          console.error(error);
        }
      );
  };

  useEffect(() => {
    if (!getGAConnects) return;
    const setAuth = () => {
      const url: string = 'https://oauth2.googleapis.com/token';
      const params = new URLSearchParams({
        client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
        client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
        grant_type: 'refresh_token',
        refresh_token: getGAConnects.refresh_token,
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
          getGAMetrics(getGAConnects);
        })
        .catch((error) => {
          throw new Error(`Error: Failed to receive access token --> ${error}`);
        });
    };

    gapi.load('client:auth2', setAuth);
  }, [getGAConnects]);

  return (
    <Box display="flex">
      {getGAConnects ? (
        <>dd</>
      ) : (
        <Box>
          <Text>Google Analytics Account not Connected</Text>
        </Box>
      )}
    </Box>
  );
};

export default GAConnectWidget;

export interface DimensionValue {
  value: string;
}

export interface MetricValue {
  value: string;
}

export interface GAPIResponseRow {
  dimensionValues: DimensionValue[];
  metricValues: MetricValue[];
}
