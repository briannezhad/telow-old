import { useQuery, useMutation } from '@apollo/client';
import { GoogleDriveConnect } from '../../Model/Connects/GoogleDriveModel';
import {
  CreateGoogleDriveQuery,
  GetGoogleDriveQuery,
  UpdateRefreshTokenGoogleDriveQuery,
} from '../../GraphQL/Connects/GoogleDriveGraphQL';

export const useGetGoogleDrive = (instance_id: string): GoogleDriveConnect => {
  const { data } = useQuery(GetGoogleDriveQuery, {
    variables: { instance_id },
  });
  return data?.google_drive_connects[0];
};

export const useUpdateRefreshTokendGoogleDrive = async () => {
  const [updateGoogleDrive] = useMutation(UpdateRefreshTokenGoogleDriveQuery);
  return async (instance_id: string, refresh_token: string) => {
    const { data } = await updateGoogleDrive({
      variables: { instance_id, refresh_token },
      refetchQueries: [
        {
          query: GetGoogleDriveQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.update_google_drive_connects.returning[0];
  };
};

export const useCreateGoogleDrive = () => {
  const [insertGoogleDrive] = useMutation(CreateGoogleDriveQuery);
  return async (userId: string, instance_id: string, code: string) => {
    const { data } = await insertGoogleDrive({
      variables: { user_id: userId, instance_id, code },
      refetchQueries: [
        {
          query: GetGoogleDriveQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.insert_google_drive_connects.returning[0];
  };
};
