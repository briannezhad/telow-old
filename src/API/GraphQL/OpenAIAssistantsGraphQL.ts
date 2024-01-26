import { gql} from "@apollo/client";



/**
 * Queries
 */


export const GET_OpenAI_Assistant = gql`
    query GetOpenAIAssistant($instance_id: uuid!){
        openai_assistants(where: {instance_id: {_eq: $instance_id}}) {
            id
            assistant
            thread
            created_at
            updated_at
            instance_id
            user_id
        }
    }
`


/**
 * Mutation
 */

export const Create_OpenAI_Assistant = gql`
    mutation CreateAssistant($assistant: json!, $thread:  json!, $instance_id: uuid!, $user_id: String!) {
        insert_openai_assistants(objects: {assistant: $assistant, thread: $thread, instance_id: $instance_id, user_id: $user_id}) {
            returning {
                id
                assistant
                created_at
                updated_at
                instance_id
                user_id
                thread
            }
        }
    }
`

export const Delete_OpenAI_Assistant_By_Instance_ID = gql`
    mutation DeleteAssistant($instance_id: uuid!) {
        delete_openai_assistants(where: {instance_id: {_eq: $instance_id}}) {
            returning {
                id
            }
        }
    }
`
