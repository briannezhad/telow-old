// eslint-disable-next-line import/no-extraneous-dependencies
import { DynamicTool } from '@langchain/core/tools';
import getApolloClient from '../../../../../../Service/Apollo';
import { GetSingleInstanceQuery } from '../../../../../../API/GraphQL/InstancesGraphQL';
/**
 * Tool Definition and Function
 */
const InstanceTool = (id: string, token: string) => {
  const tool = new DynamicTool({
    name: 'instance',
    description: 'Get instance information.',
    func: async () => {
      const variables = {
        id,
      };

      try {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const { data } = await getApolloClient(token).query({
          query: GetSingleInstanceQuery,
          variables,
        });
        return JSON.stringify(data?.instances[0]);
      } catch (error) {
        console.error('Error', error);
        return JSON.stringify({ error: 'Error fetching instance' });
      }
    },
  });
  return tool;
};

export default InstanceTool;
