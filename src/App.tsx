import { RouterProvider} from 'react-router-dom';
import './App.scss';
import {useAuthorizer} from '@authorizerdev/authorizer-react';
import { Center, Spinner} from '@chakra-ui/react';
import LiveSupport from './Components/LiveSupport/LiveSupport';
import AuthRouter from './Routers/Auth';
import MainRouter from './Routers/Main';
import { ApolloClient, ApolloProvider, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { TourProvider } from '@reactour/tour'
import { OpenAIProvider } from './Contexts/OpenAIContext';

const steps = [
  {
    selector: '.Instances',
    content: 'Instances are the things you want to keep track of when identifying bugs.',
  },
  {
    selector: '.addInstance',
    content: 'Lets create a new instance.',
  },
  {
    selector: '.addInstanceInput',
    content: "Please enter your website address, ensuring that you use the correct protocol like 'http' or 'https,' and then press the 'Enter/Return' key on your keyboard.",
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
    content: 'This is the instance container where you can view all the bugs, details, search for bugs, or perform any actions related to identifying issues and finding solutions.',
  },
]

function App() {
  const { user, loading, token } = useAuthorizer()

  const httpLink = createHttpLink({
      uri: process.env.REACT_APP_API_URL,
  });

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
            <TourProvider steps={steps}>
              <OpenAIProvider>
                <RouterProvider router={MainRouter}/>
                <LiveSupport user={user} />
              </OpenAIProvider>
            </TourProvider>
            </>
          ):(
            <RouterProvider router={AuthRouter}/>
          )
        }
      </ApolloProvider>
  );
}

export default App;
