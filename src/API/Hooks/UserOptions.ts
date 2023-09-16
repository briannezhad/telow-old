import { useQuery } from "@apollo/client";
import { UserOptions } from "../Model/UserOptions.model";
import { GET_User_Options } from "../GraphQL/UserOptions.ql";

export const useGetUserOptions = (): UserOptions => {
    const { data }  = useQuery(GET_User_Options)
    return data?.user_options[0]
}
