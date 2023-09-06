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



/**
 * Mutation
 */
