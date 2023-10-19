import { gql} from "@apollo/client";



/**
 * Queries
 */

export const GET_Single_AI_Response = gql`
    query GetSingleAIResponse($id: uuid!){
        ai_responses(where: {id: {_eq: $id}}) {
            response
            id
            report_id
            api_version
        }
    }
`

export const GET_Single_AI_Response_By_Bug_ID = gql`
    query GetSingleAIResponse($bug_id: Int!){
        ai_responses(where: {report_id: {_eq: $bug_id}}) {
            response
            id
            report_id
            api_version
        }
    }
`


/**
 * Mutation
 */

export const Create_AI_Response = gql`
    mutation CreateAIResponse($response: String!, $bug_id: Int!, $user_id: String!, $api_version: String!) {
        insert_ai_responses(objects: {response: $response, report_id: $bug_id, user_id: $user_id, api_version: $api_version}) {
            returning {
                id
                response
                report_id
                api_version
            }
        }
    }
`
