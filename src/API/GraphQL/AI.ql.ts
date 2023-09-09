import { gql} from "@apollo/client";



/**
 * Queries
 */

export const GET_Single_AI_Response = gql`
    query GetSingleAIResponse($id: uuid!){
        ai_responses(where: {id: {_eq: $id}}) {
            response
            id
            bug_id
        }
    }
`



/**
 * Mutation
 */

export const Create_AI_Response = gql`
    mutation CreateAIResponse($response: String!, $bug_id: Int!, $user_id: String!) {
        insert_ai_responses(objects: {response: $response, bug_id: $bug_id, user_id: $user_id}) {
            returning {
                id
                response
                bug_id
            }
        }
    }
`
