import React from 'react';
import { RouterProvider} from 'react-router-dom';
import './App.css';
import {
  useAuthorizer,
} from '@authorizerdev/authorizer-react';


/**
 * Routers
 */
import AuthRouter from './Routers/Auth';
import MainRouter from './Routers/Main';

function App() {
  const { user } = useAuthorizer()
  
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
