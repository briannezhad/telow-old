import React from 'react';
import { RouterProvider } from 'react-router-dom';
import './App.css';
import {
  AuthorizerProvider,
  useAuthorizer,
} from '@authorizerdev/authorizer-react';

/**
 * Routers
 */
import AuthRouter from './Routers/Auth';
import MainRouter from './Routers/Main';


function App() {
  const {user, loading} = useAuthorizer();

  if(loading){
    return <h1>Loading...</h1>
  }
  return (
    <AuthorizerProvider
      config={{
        authorizerURL: 'https://auth.telow.com',
        redirectURL: window.location.origin,
        clientID: 'ce41f5c3-410b-4dda-854c-1b0e802a7889', // obtain your client id from authorizer dashboard
      }}
    >
      {
        user ? (
          <RouterProvider router={MainRouter} />
        ) :
        (
          <RouterProvider router={AuthRouter} />
        )
      }
    </AuthorizerProvider>
  );
}

export default App;
