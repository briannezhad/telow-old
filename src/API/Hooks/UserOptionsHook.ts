import { useQuery } from "@apollo/client";
import { UserOptions } from "../Model/UserOptionsModel";
import { GET_User_Options } from "../GraphQL/UserOptionsGraphQL";

export const useGetUserOptions = (): UserOptions => {
    const { data }  = useQuery(GET_User_Options)
    return data?.user_options[0]
}
