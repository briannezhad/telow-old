import { RouterProvider} from 'react-router-dom';
import './App.scss';
import {
  useAuthorizer,
} from '@authorizerdev/authorizer-react';

import { Center, Spinner} from '@chakra-ui/react';
import LiveSupport from './Components/LiveSupport/LiveSupport';
import AWS from 'aws-sdk';


/**
 * Routers
 */
import AuthRouter from './Routers/Auth';
import MainRouter from './Routers/Main';
import { ApolloClient, ApolloProvider, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

function App() {
  const { user, loading, token } = useAuthorizer()

  const httpLink = createHttpLink({
      uri: 'https://api.telow.com/v1/graphql'
  });

  // AWS.config.update({
  //   region: process.env.REACT_APP_AWS_ACCESS_REGION,
  //   accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY,
  //   secretAccessKey: process.env.REACT_APP_AWS_SECRET_KEY
  // })

  const authLink = setContext((_, { headers }) => {
      return {
          headers: {
          ...headers,
          authorization: token ? `Bearer ${token?.id_token}` : "",
          }
      }
  });

  const client = new ApolloClient({
      link: authLink.concat(httpLink),
      cache: new InMemoryCache(),
  });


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
      <ApolloProvider client={client}>
        {
          user ? (
            <>
            <RouterProvider router={MainRouter}/>
            <LiveSupport user={user} />
            </>
          ):(
            <RouterProvider router={AuthRouter}/>
          )
        }
      </ApolloProvider>
  );
}

export default App;
