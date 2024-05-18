import React, { FC, useEffect, useState } from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { useGoogleLogin } from '@react-oauth/google';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Flex,
  Image,
  Select,
  useToast,
} from '@chakra-ui/react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { gapi } from 'gapi-script';
import axios, { AxiosResponse } from 'axios';
import GoogleSearchConsoleIcon from '@assets/thirdparty/google-search-console.svg';
import {
  useGetGoogleSearchConsole,
  useCreateGoogleSearchConsole,
  useUpdatePropertyGoogleSearchConsole,
  useUpdateRefreshTokendGoogleSearchConsole,
} from '../../../../../../API/Hooks/Connects/GoogleSearchConsoleHook';
import useActiveInstanceStore from '../../../../../../States/instancesStore';

interface GoogleSearchConsoleProperty {
  siteUrl: string;
  permissionLevel: string;
}

const GoogleSearchConsole: FC = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance);
  const getGoogleSearchConsole = useGetGoogleSearchConsole(activeInstance!.id);
  const createGoogleSearchConsole = useCreateGoogleSearchConsole();
  const updateViewIdGoogleSearchConsole =
    useUpdatePropertyGoogleSearchConsole();
  const updateRefreshTokenGoogleSearchConsole =
    useUpdateRefreshTokendGoogleSearchConsole();
  const [googleSearchConsoleProperties, setGoogleSearchConsoleProperties] =
    useState<GoogleSearchConsoleProperty[]>([]);
  const [selectedProperty, setSelectedProperty] = useState('');
  const toast = useToast();
  const { user } = useAuthorizer();

  useEffect(() => {
    if (!getGoogleSearchConsole) return;
    const setAuth = () => {
      const url: string = 'https://oauth2.googleapis.com/token';
      const params = new URLSearchParams({
        client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
        client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
        redirect_uri: import.meta.env.VITE_APP_URL,
        grant_type: 'refresh_token',
        refresh_token: getGoogleSearchConsole.refresh_token,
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
              path: 'https://www.googleapis.com/webmasters/v3/sites',
            })
            .then(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (clientResponse: { result: any }) => {
                const accounts = clientResponse.result.siteEntry;
                setGoogleSearchConsoleProperties(accounts);
              },
              (reason: { result: { error: { message: string } } }) => {
                console.error(`Error: ${reason.result.error.message}`);
              }
            );
        })
        .catch((error) => {
          throw new Error(`Error: Failed to receive access token --> ${error}`);
        });
    };

    gapi.load('client:auth2', setAuth);
    if (getGoogleSearchConsole && getGoogleSearchConsole.property) {
      setSelectedProperty(getGoogleSearchConsole.property);
    }
  }, [activeInstance?.id, getGoogleSearchConsole]);

  const handleGoogleLogin = useGoogleLogin({
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    include_granted_scopes: true,
    redirect_uri: import.meta.env.VITE_APP_URL,
    state: 'state_parameter_passthrough_value',
    onSuccess: async (credentialResponse) => {
      await createGoogleSearchConsole(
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
              await updateRefreshTokenGoogleSearchConsole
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
      {getGoogleSearchConsole && (
        <Alert status="info" mb={3}>
          <AlertIcon />
          Select property to connect Google Search Console.
        </Alert>
      )}

      <Box display="flex" flexDirection={{ base: 'column', md: 'row' }}>
        {getGoogleSearchConsole ? (
          <>
            <Select
              value={selectedProperty}
              placeholder="Select Property View"
              maxWidth={{ base: '100%', md: '220px' }}
              marginBottom={{ base: '10px', md: '0' }}
              mr={2}
              onChange={async (event) => {
                const newValue = event.target.value;
                setSelectedProperty(newValue);
                await (
                  await updateViewIdGoogleSearchConsole
                )(activeInstance!.id, newValue).then((updated) => {
                  if (updated.instance_id === activeInstance!.id) {
                    toast({
                      title: 'Property Updated',
                      status: 'success',
                      duration: 1000,
                      isClosable: true,
                    });
                  }
                });
              }}
            >
              {googleSearchConsoleProperties.map((property) => (
                <option key={property.siteUrl} value={property.siteUrl}>
                  {property.siteUrl} - {property.permissionLevel}
                </option>
              ))}
            </Select>
            <Button color="white" background="black" minWidth="220px">
              <Flex textAlign="left">
                <Image
                  src={GoogleSearchConsoleIcon}
                  width="20px"
                  height="20px"
                  mr={3}
                />
                You are connected
              </Flex>
            </Button>
          </>
        ) : (
          <Button onClick={() => handleGoogleLogin()}>
            <Flex textAlign="left">
              <Image
                src={GoogleSearchConsoleIcon}
                width="20px"
                height="20px"
                mr={3}
              />
              Authenticate Google Search Console
            </Flex>
          </Button>
        )}
      </Box>
    </>
  );
};

export default GoogleSearchConsole;
