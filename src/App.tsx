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
      'Welcome to your Instances—the command center of your digital domain within Telow. Each Instance represents a unique entity where your data sources converge, allowing you to seamlessly interact with Telow AI. This is where all your conversations take place and settings are customized to your needs.',
  },
  {
    selector: '.addInstance',
    content:
      'Let’s get started by creating a new Instance! This will be your own personalized workspace where you can connect your data sources and begin interacting with Telow AI.',
  },
  {
    selector: '.addInstanceInput',
    content:
      "Please enter your website address, including the correct protocol (e.g., 'http' or 'https'). After entering the address, press the 'Create' button to proceed.",
  },
  {
    selector: '.InstanceCards',
    content:
      'Now, please select the instance you recently created from the list below to continue.',
  },
  {
    selector: '.ActiveInstance',
    content:
      'From here, you can begin adding connections to your instance and start engaging with Telow AI about yout data. Enjoy the experience!',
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
        <TourProvider
          steps={steps}
          styles={{
            badge: (base) => ({
              ...base,
              backgroundColor: '#E8FFBE',
              color: 'black',
            }),
            dot: (base, state) => ({
              ...base,
              background: state?.current
                ? 'linear-gradient(180deg, #303030, #565656)'
                : 'linear-gradient(180deg, #a6a6a6, #c7c7c7)',
            }),
          }}
        >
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
