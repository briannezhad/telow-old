import React from 'react';
import {
  AuthorizerProvider,
} from '@authorizerdev/authorizer-react';
import { ChakraProvider } from '@chakra-ui/react'
import App from './App';

function Root() {

  return (
      <AuthorizerProvider
      config={{
          authorizerURL: 'https://auth.telow.com',
          redirectURL: window.location.origin,
          clientID: '6384ca63-5ddf-4200-9ff5-bace48dee69f',
      }}
      >
          <ChakraProvider>
              <App />
          </ChakraProvider>
      </AuthorizerProvider>
  );
}

export default Root;
