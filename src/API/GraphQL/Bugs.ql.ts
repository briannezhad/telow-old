import { gql} from "@apollo/client";



/**
 * Queries
 */


export const GET_Bugs_Per_Instance = gql`
    query GetBugsPerInstance($instance_id: uuid!){
        bugs(where: {instance_id: {_eq: $instance_id}}) {
            id
            domain
            URL
            created_at
            updated_at
            type
            message
            language
            instance_id
            ai_response_id
            resolved
            error_code
        }
    }
`

export const GET_Single_Bug = gql`
    query GetSingleBug($id: Int!){
        bugs(where: {id: {_eq: $id}}) {
            user_id
            type
            message
            language
            instance_id
            id
            URL
            error_code
            domain
            created_at
            ai_response_id
        }
    }
`



/**
 * Mutation
 */
