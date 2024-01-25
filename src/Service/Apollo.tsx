import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { useAuthorizer } from '@authorizerdev/authorizer-react';

export const useApolloClient = () => {
    const { token } = useAuthorizer();

    const httpLink = createHttpLink({
        uri: process.env.REACT_APP_API_URL,
    });

    const authLink = setContext((_, { headers }) => ({
        headers: {
            ...headers,
            authorization: token ? `Bearer ${token.id_token}` : "",
        }
    }));

    const client = new ApolloClient({
        link: authLink.concat(httpLink),
        cache: new InMemoryCache(),
    });

    return client;
};