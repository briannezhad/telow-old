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
            bugs {
                URL
                domain
                created_at
                instance_id
                message
                type
                user_id
                language
                resolved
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
            bugs {
                URL
                domain
                created_at
                instance_id
                message
                type
                user_id
                language
                resolved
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

export const Delete_Instance = gql`
    mutation DeleteInstance($id: uuid!) {
        delete_instances(where: {id: {_eq: $id}}) {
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