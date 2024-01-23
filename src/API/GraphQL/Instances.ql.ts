import { gql} from "@apollo/client";



/**
 * Queries
 */

export const GET_Instances = gql`
    query GetInstances{
        instances {
            domain
            created_at
            domain_screenshot
            subscription_id
            id
            updated_at
            user_id
            status
            reports {
                url
                domain
                created_at
                instance_id
                message
                type
                language
                resolved
                id
            }
            messages {
                instance_id
                messages
                user_id
                updated_at
                created_at
                id
            }
            openai_assistants {
                id
                assistant
                thread
                created_at
                updated_at
                instance_id
                user_id
            }
        }
    }
    
`

export const GET_Single_Instance = gql`
    query GetSingleInstance($id: uuid!){
        instances(where: {id: {_eq: $id}}) {
            domain
            domain_screenshot
            id
            subscription_id
            user_id
            updated_at
            created_at
            status
            reports {
                url
                id
                domain
                created_at
                instance_id
                message
                type
                language
                resolved
                note
            }
            messages {
                instance_id
                messages
                user_id
                updated_at
                created_at
                id
            }
            openai_assistants {
                id
                assistant
                thread
                created_at
                updated_at
                instance_id
                user_id
            }
        }
    }
`



/**
 * Mutation
 */
export const Create_Instance = gql`
    mutation CreateInstance($domain: String!, $domain_screenshot: String!, $user_id: String!, $subscription_id: String!) {
        insert_instances(objects: {domain: $domain, domain_screenshot: $domain_screenshot, user_id: $user_id, subscription_id: $subscription_id}) {
            returning {
                id
                domain
                subscription_id
            }
        }
    }
`

export const Update_Instance_Status = gql`
    mutation UpdateInstanceStatus($id: uuid!, $status: String!) {
        update_instances(where: {id: {_eq: $id}}, _set: {
            status: $status
        }) {
            returning {
                id
                updated_at
                user_id
                created_at
                domain
                domain_screenshot
                subscription_id
            }
        }
    }
`

export const Update_Instance_Status_By_Sub_ID = gql`
    mutation UpdateInstanceStatus($sub_id: String!, $status: String!) {
        update_instances(where: {subscription_id: {_eq: $sub_id}}, _set: {
            status: $status
        }) {
            returning {
                id
            }
        }
    }
`