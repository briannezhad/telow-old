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