import { useApolloClient } from '../../../Service/Apollo';
import { GET_Single_Instance } from '../../../API/GraphQL/InstancesGraphQL';

export const useGetSingleInstance = async(id?: string) => {
    const apolloClient = useApolloClient();
    try {
        const { data } = await apolloClient.query({
            query: GET_Single_Instance,
            variables: { id },
        });
        console.log('data', data);
        return JSON.stringify(data?.instances[0]);
    } catch (error) {
        console.error('Error fetching instance with Apollo:', error);
        return error
    }
};