import { useQuery, useMutation } from '@apollo/client';
import { GoogleSheetsConnect } from '../../Model/Connects/GoogleSheetsModel';
import {
  CreateGoogleSheetsQuery,
  GetGoogleSheetsQuery,
  UpdateRefreshTokenGoogleSheetsQuery,
} from '../../GraphQL/Connects/GoogleSheetsGraphQL';

export const useGetGoogleSheets = (
  instance_id: string
): GoogleSheetsConnect => {
  const { data } = useQuery(GetGoogleSheetsQuery, {
    variables: { instance_id },
  });
  return data?.google_sheets_connects[0];
};

export const useUpdateRefreshTokendGoogleSheets = async () => {
  const [updateGoogleSheets] = useMutation(UpdateRefreshTokenGoogleSheetsQuery);
  return async (instance_id: string, refresh_token: string) => {
    const { data } = await updateGoogleSheets({
      variables: { instance_id, refresh_token },
      refetchQueries: [
        {
          query: GetGoogleSheetsQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.update_google_sheets_connects.returning[0];
  };
};

export const useCreateGoogleSheets = () => {
  const [insertGoogleSheets] = useMutation(CreateGoogleSheetsQuery);
  return async (userId: string, instance_id: string, code: string) => {
    const { data } = await insertGoogleSheets({
      variables: { user_id: userId, instance_id, code },
      refetchQueries: [
        {
          query: GetGoogleSheetsQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.insert_google_sheets_connects.returning[0];
  };
};
