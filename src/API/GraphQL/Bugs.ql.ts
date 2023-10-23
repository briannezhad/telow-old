import { gql} from "@apollo/client";



/**
 * Queries
 */


export const GET_Bugs_Per_Instance = gql`
    query GetBugsPerInstance($instance_id: uuid!){
        reports(where: {instance_id: {_eq: $instance_id}}) {
            id
            domain
            url
            created_at
            updated_at
            type
            message
            language
            instance_id
            resolved
            error_code
            note
            ai_responses {
                response
                user_id
                id
                api_version
            }
        }
    }
`

export const GET_Single_Bug = gql`
    query GetSingleBug($id: Int!){
        reports(where: {id: {_eq: $id}}) {
            type
            message
            language
            instance_id
            id
            url
            error_code
            domain
            created_at
            note
            ai_responses {
                response
                user_id
                id
                api_version
            }
        }
    }
`



export const UPDATE_Bug_Note = gql`
    mutation UpdateBugNote($id: Int!, $note: String!) {
        update_reports(where: {id: {_eq: $id}}, _set: {
                note: $note
            }) {
            returning {
                id
                note
            }
        }
    }
`

