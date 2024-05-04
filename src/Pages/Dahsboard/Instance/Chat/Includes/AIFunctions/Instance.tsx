import { useQuery } from '@apollo/client';
import { GetSingleInstanceQuery } from '../../../../../../API/GraphQL/InstancesGraphQL';

/**
 * Instance Information Query
 * @param id
 * @returns
 */
const useGetSingleInstance = async (id?: string): Promise<string> => {
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { data } = await useQuery(GetSingleInstanceQuery, {
      variables: { id },
    });
    return JSON.stringify(data?.instances[0]);
  } catch (error) {
    return error as string;
  }
};

export default useGetSingleInstance;
