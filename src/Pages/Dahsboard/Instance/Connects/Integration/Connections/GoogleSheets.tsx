import React, { FC, useEffect } from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { useGoogleLogin } from '@react-oauth/google';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Code,
  Text,
  Flex,
  Image,
  useToast,
} from '@chakra-ui/react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { gapi } from 'gapi-script';
import axios, { AxiosResponse } from 'axios';
import GoogleSheetsIcon from '@assets/thirdparty/google-sheets.svg';
import GoogleDrivesIcon from '@assets/thirdparty/google-drive.svg';
import {
  useGetGoogleSheets,
  useCreateGoogleSheets,
  useUpdateRefreshTokendGoogleSheets,
} from '../../../../../../API/Hooks/Connects/GoogleSheetsHook';
import useActiveInstanceStore from '../../../../../../States/instancesStore';

const GoogleSheets: FC = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance);
  const getGoogleSheets = useGetGoogleSheets(activeInstance!.id);
  const createGoogleSheets = useCreateGoogleSheets();
  const updateRefreshTokenGoogleSheets = useUpdateRefreshTokendGoogleSheets();
  const toast = useToast();
  const { user } = useAuthorizer();

  useEffect(() => {
    if (!getGoogleSheets) return;
    const setAuth = () => {
      const url: string = 'https://oauth2.googleapis.com/token';
      const params = new URLSearchParams({
        client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
        client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
        redirect_uri: import.meta.env.VITE_APP_URL,
        grant_type: 'refresh_token',
        refresh_token: getGoogleSheets.refresh_token,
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
        })
        .catch((error) => {
          throw new Error(`Error: Failed to receive access token --> ${error}`);
        });
    };

    gapi.load('client:auth2', setAuth);
  }, [activeInstance?.id, getGoogleSheets]);

  const handleGoogleLogin = useGoogleLogin({
    scope: [
      'https://www.googleapis.com/auth/spreadsheets',
      'https://www.googleapis.com/auth/drive.readonly',
    ].join(' '),
    include_granted_scopes: true,
    redirect_uri: import.meta.env.VITE_APP_URL,
    state: 'state_parameter_passthrough_value',
    onSuccess: async (credentialResponse) => {
      await createGoogleSheets(
        user!.id,
        activeInstance!.id,
        credentialResponse.code
      ).then(() => {
        const url: string = 'https://oauth2.googleapis.com/token';
        const params = new URLSearchParams({
          code: credentialResponse.code,
          client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
          client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
          redirect_uri: import.meta.env.VITE_APP_URL,
          grant_type: 'authorization_code',
        });
        axios
          .post(url, params, {
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          })
          .then(async (response: AxiosResponse) => {
            await (
              await updateRefreshTokenGoogleSheets
            )(activeInstance!.id, response.data.refresh_token);
          })
          .catch((error) => {
            throw new Error(
              `Error: Failed to receive access token --> ${error}`
            );
          });
      });
    },
    flow: 'auth-code',
    onError: (error) => {
      toast({
        title: 'Error',
        description: error.error_description,
        status: 'error',
        duration: 1000,
        isClosable: true,
      });
    },
  });

  return (
    <>
      {getGoogleSheets && (
        <Alert status="info" mb={3}>
          <AlertIcon />
          <Text>
            You can now include any Google Sheet in your chat by typing
            <Code px={1}>@</Code> and selecting the file.
          </Text>
        </Alert>
      )}

      <Box display="flex" flexDirection={{ base: 'column', md: 'row' }}>
        {getGoogleSheets ? (
          <Button color="white" background="black" minWidth="220px">
            <Flex textAlign="left">
              <Image src={GoogleSheetsIcon} width="20px" height="20px" mr={3} />
              <Image src={GoogleDrivesIcon} width="20px" height="20px" mr={3} />
              You are connected
            </Flex>
          </Button>
        ) : (
          <Button onClick={() => handleGoogleLogin()}>
            <Flex textAlign="left">
              <Image src={GoogleSheetsIcon} width="20px" height="20px" mr={3} />
              <Image src={GoogleDrivesIcon} width="20px" height="20px" mr={3} />
              Authenticate Google Sheets
            </Flex>
          </Button>
        )}
      </Box>
    </>
  );
};

export default GoogleSheets;
