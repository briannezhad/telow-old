// eslint-disable-next-line import/no-extraneous-dependencies
import { DynamicTool } from '@langchain/core/tools';
import getApolloClient from '../../../../../../Service/Apollo';
import { GetSingleInstanceQuery } from '../../../../../../API/GraphQL/InstancesGraphQL';

const InstanceTool = (id: string, token: string) => {
  const tool = new DynamicTool({
    name: 'instance',
    description:
      'Retrieve instance, project, or domain information from Telow API.',
    func: async () => {
      try {
        return await getApolloClient(token)
          .query({
            query: GetSingleInstanceQuery,
            variables: {
              id,
            },
          })
          .then((res) => {
            return JSON.stringify(res.data.instances[0]);
          })
          .catch((error) => error);
      } catch (error) {
        return JSON.stringify({ error });
      }
    },
  });
  return tool;
};

export default InstanceTool;
