import { gql} from "@apollo/client";



/**
 * Queries
 */

export const GET_User_Options = gql`
    query GetUserOptions{
        user_options {
            openAI
            user_id
        }
    }
    
`


export const UPDATE_User_Options = gql`
    mutation UpdateUserOptions($user_id: String!, $openAIKey: String!) {
        update_user_options(where: {user_id: {_eq: $user_id}}, _set: {
                openAI: $openAIKey
            }) {
            returning {
                user_id
                openAI
            }
        }
    }

    
`