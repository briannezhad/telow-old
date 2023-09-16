import { gql} from "@apollo/client";



/**
 * Queries
 */

export const GET_User_Options = gql`
    query GetUserOptions{
        user_options {
            openAI
            stripeId
            user_id
        }
    }
    
`


export const UPDATE_User_Options_OpenAI = gql`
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

export const UPDATE_User_Options_StripeID = gql`
    mutation UpdateUserOptions($user_id: String!, $stripeId: String!) {
        update_user_options(where: {user_id: {_eq: $user_id}}, _set: {
                stripeId: $stripeId
            }) {
            returning {
                user_id
                stripeId
            }
        }
    }
`