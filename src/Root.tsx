import React, { useEffect } from 'react';
import {
  AuthorizerProvider,
} from '@authorizerdev/authorizer-react';
import { ChakraProvider } from '@chakra-ui/react'
import App from './App';

function Root() {

  console.log(process.env.REACT_APP_AUTH_URL)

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
