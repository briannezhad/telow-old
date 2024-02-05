import React, { FC } from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { Button, Flex, Image } from '@chakra-ui/react';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import useGetGAConnect, {
  useCreateGAConnect,
} from '../../../../../API/Hooks/Connects/GAHook';
import GoogleAnalyticsIcon from '../../../../../Assets/thirdparty/google-analytics.svg';
import useActiveInstanceStore from '../../../../../States/instancesStore';

const GAConnect: FC = () => {
  const getGAConnects = useGetGAConnect();
  const createGAConnect = useCreateGAConnect();

  const activeInstance = useActiveInstanceStore((state) => state.instance);
  const { user } = useAuthorizer();

  const handleGoogleLoginSuccess = async (token: string) => {
    try {
      await createGAConnect(user!.id, activeInstance!.id, token);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID}>
      {getGAConnects ? (
        <Button>
          <Flex textAlign="left">
            <Image
              src={GoogleAnalyticsIcon}
              width="20px"
              height="20px"
              mr={3}
            />
            You are connected
          </Flex>
        </Button>
      ) : (
        <GoogleLogin
          onSuccess={async (credentialResponse) => {
            if (credentialResponse.credential) {
              handleGoogleLoginSuccess(credentialResponse.credential);
            }
          }}
          onError={() => {
            console.log('Google Login Failed');
          }}
        />
      )}
    </GoogleOAuthProvider>
  );
};

export default GAConnect;
