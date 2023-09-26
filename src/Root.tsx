import React, { useEffect } from 'react';
import {
  AuthorizerProvider,
} from '@authorizerdev/authorizer-react';
import { ChakraProvider } from '@chakra-ui/react'
import App from './App';
import ReactGA from "react-ga4";
ReactGA.initialize("G-N52YVK2TTP");

function Root() {
  return (
      <AuthorizerProvider
      config={{
          authorizerURL: process.env.REACT_APP_AUTH_URL as string,
          redirectURL: window.location.origin,
          clientID: process.env.REACT_APP_AUTH_CLIENT_ID,
      }}
      >
        <ChakraProvider>
            <App />
        </ChakraProvider>
      </AuthorizerProvider>
  );
}

export default Root;
