import { useQuery, useMutation } from '@apollo/client';
import { GAConnect } from '../../Model/Connects/GAModel';
import {
  CreateGAConnectQuery,
  GetGAConnectQuery,
  UpdateGAConnectQuery,
} from '../../GraphQL/Connects/GAGraphQL';

const useGetGAConnect = (): GAConnect => {
  const { data } = useQuery(GetGAConnectQuery);
  return data?.ga_connects[0];
};

export const useUpdateGAConnect = async (id: number, token: string) => {
  const [updateGAConnect] = useMutation(UpdateGAConnectQuery);
  const { data } = await updateGAConnect({
    variables: { id, token },
    refetchQueries: [GetGAConnectQuery],
    awaitRefetchQueries: true,
  });
  return data.ga_connects[0];
};

export const useCreateGAConnect = () => {
  const [insertGAConnect] = useMutation(CreateGAConnectQuery);
  return async (userId: string, instanceId: string, token: string) => {
    const { data } = await insertGAConnect({
      variables: { user_id: userId, instance_id: instanceId, token },
      refetchQueries: [GetGAConnectQuery],
      awaitRefetchQueries: true,
    });
    return data.insert_ga_connects.returning[0];
  };
};

export default useGetGAConnect;
