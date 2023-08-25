import { gql} from "@apollo/client";

export const Create_Instance = gql`
    mutation CreateInstance($domain: String!, $domain_screenshot: String!, $user_id: String!) {
        insert_instances(objects: {domain: $domain, domain_screenshot: $domain_screenshot, user_id: $user_id}) {
            returning {
                id
                domain
            }
        }
    }
    
`