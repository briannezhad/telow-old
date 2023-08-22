import React from 'react';
import { RouterProvider} from 'react-router-dom';
import './App.scss';
import {
  useAuthorizer,
} from '@authorizerdev/authorizer-react';

import { Center, Container, Spinner, position } from '@chakra-ui/react';


/**
 * Routers
 */
import AuthRouter from './Routers/Auth';
import MainRouter from './Routers/Main';

function App() {
  const { user, loading } = useAuthorizer()

  if (loading) {
    return (
      <div style={{width: '100%', height: '100%', position: 'fixed'}}>
        <Center w='100%' h='100%' bg='white' color='#000'>
          <Spinner margin={'auto'} size='md' />
        </Center>
      </div>
    )
  }
  
  return (
    <>
      {
        user ? (
          <RouterProvider router={MainRouter}/>
        ):(
          <RouterProvider router={AuthRouter}/>
        )
      }
    </>
  );
}

export default App;
