import { useQuery, useMutation } from '@apollo/client';
import { GoogleSearchConsoleConnect } from '../../Model/Connects/GoogleSearchConsoleModel';
import {
  CreateGoogleSearchConsoleQuery,
  GetGoogleSearchConsoleQuery,
  UpdateRefreshTokenGoogleSearchConsoleQuery,
  UpdatePropertyGoogleSearchConsoleQuery,
} from '../../GraphQL/Connects/GoogleSearchConsoleGraphQL';

export const useGetGoogleSearchConsole = (
  instance_id: string
): GoogleSearchConsoleConnect => {
  const { data } = useQuery(GetGoogleSearchConsoleQuery, {
    variables: { instance_id },
  });
  return data?.google_search_console_connects[0];
};

export const useUpdatePropertyGoogleSearchConsole = async () => {
  const [updateGoogleSearchConsole] = useMutation(
    UpdatePropertyGoogleSearchConsoleQuery
  );
  return async (instance_id: string, property: string) => {
    const { data } = await updateGoogleSearchConsole({
      variables: { instance_id, property },
      refetchQueries: [
        {
          query: GetGoogleSearchConsoleQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.update_google_search_console_connects.returning[0];
  };
};

export const useUpdateRefreshTokendGoogleSearchConsole = async () => {
  const [updateGoogleSearchConsole] = useMutation(
    UpdateRefreshTokenGoogleSearchConsoleQuery
  );
  return async (instance_id: string, refresh_token: string) => {
    const { data } = await updateGoogleSearchConsole({
      variables: { instance_id, refresh_token },
      refetchQueries: [
        {
          query: GetGoogleSearchConsoleQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.update_google_search_console_connects.returning[0];
  };
};

export const useCreateGoogleSearchConsole = () => {
  const [insertGoogleSearchConsole] = useMutation(
    CreateGoogleSearchConsoleQuery
  );
  return async (userId: string, instance_id: string, code: string) => {
    const { data } = await insertGoogleSearchConsole({
      variables: { user_id: userId, instance_id, code },
      refetchQueries: [
        {
          query: GetGoogleSearchConsoleQuery,
          variables: { instance_id },
        },
      ],
      awaitRefetchQueries: true,
    });
    return data.insert_google_search_console_connects.returning[0];
  };
};
