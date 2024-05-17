import { AuthorizerProvider } from '@authorizerdev/authorizer-react';
import { ChakraProvider } from '@chakra-ui/react';
import ReactGA from 'react-ga4';
// eslint-disable-next-line import/no-extraneous-dependencies
import { PrimeReactProvider } from 'primereact/api';
// eslint-disable-next-line import/no-extraneous-dependencies

import App from './App';
import theme from './theme';
import './Root.scss';
// eslint-disable-next-line import/no-extraneous-dependencies
import 'primereact/resources/themes/mira/theme.css';

ReactGA.initialize('G-N52YVK2TTP');

const Root = () => {
  return (
    <AuthorizerProvider
      config={{
        authorizerURL: import.meta.env.VITE_AUTH_URL as string,
        redirectURL: window.location.origin,
        clientID: import.meta.env.VITE_AUTH_CLIENT_ID,
      }}
    >
      <PrimeReactProvider>
        <ChakraProvider theme={theme}>
          <App />
        </ChakraProvider>
      </PrimeReactProvider>
    </AuthorizerProvider>
  );
};

export default Root;
