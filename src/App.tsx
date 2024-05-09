import { RouterProvider } from 'react-router-dom';
import './App.scss';
import { useAuthorizer } from '@authorizerdev/authorizer-react';
import { Box, Center, Spinner, Text } from '@chakra-ui/react';
import { ApolloProvider } from '@apollo/client';
import { TourProvider } from '@reactour/tour';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Lottie from 'lottie-react';
// eslint-disable-next-line
import formbricks from '@formbricks/js';
import LiveSupport from './Shared/SupportChat/SupportChat';
import AuthRouter from './Routers/Auth';
import MainRouter from './Routers/Main';
import { OpenAIProvider } from './Contexts/OpenAIContext';
import getApolloClient from './Service/Apollo';
import MobileToDesktop from './assets/lotties/MobileToDesktop.json';

const steps = [
  {
    selector: '.Instances',
    content:
      'Instances are the things you want to keep track of when identifying bugs.',
  },
  {
    selector: '.addInstance',
    content: 'Lets create a new instance.',
  },
  {
    selector: '.addInstanceInput',
    content:
      "Please enter your website address, ensuring that you use the correct protocol like 'http' or 'https,' and then press the 'Enter/Return' key on your keyboard.",
  },
  {
    selector: '.InstanceCard',
    content: 'Now, choose the instance you recently created.',
  },
  {
    selector: '.InstanceMenu',
    content: 'This is your Instance menu.',
  },
  {
    selector: '.InstanceContainer',
    content:
      'This is the instance container where you can view all the bugs, details, search for bugs, or perform any actions related to identifying issues and finding solutions.',
  },
];

const App = () => {
  const { user, loading, token } = useAuthorizer();
  const apollo = getApolloClient(token?.id_token as string);

  if (loading) {
    return (
      <div style={{ width: '100%', height: '100%', position: 'fixed' }}>
        <Center w="100%" h="100%" bg="white" color="#000">
          <Spinner margin="auto" size="md" />
        </Center>
      </div>
    );
  }

  if (window !== undefined) {
    formbricks.init({
      environmentId: import.meta.env.VITE_FORMBRICKS_ENVIRONMENT_ID,
      apiHost: 'https://forms.telow.com',
      userId: user?.email,
    });
  } else {
    console.error('Window object not accessible to init Formbricks');
  }

  return (
    <ApolloProvider client={apollo}>
      {user ? (
        <TourProvider steps={steps}>
          <GoogleOAuthProvider
            clientId={import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID}
          >
            <OpenAIProvider>
              <Box
                display={{ lg: 'none' }}
                style={{
                  position: 'fixed',
                  zIndex: 10000,
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'rgba(0,0,0,1)',
                  alignContent: 'center',
                  color: 'white',
                }}
                px={10}
                textAlign="center"
              >
                <Box maxW="400px" margin="auto">
                  <Lottie animationData={MobileToDesktop} loop />
                  <Text>
                    Telow is currently not available on mobile devices. Please
                    use a desktop or laptop to access the platform.
                  </Text>
                </Box>
              </Box>
              <RouterProvider router={MainRouter} />
              <LiveSupport user={user} />
            </OpenAIProvider>
          </GoogleOAuthProvider>
        </TourProvider>
      ) : (
        <RouterProvider router={AuthRouter} />
      )}
    </ApolloProvider>
  );
};

export default App;
