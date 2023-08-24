import { gql} from "@apollo/client";

export const GET_Instances = gql`
    query GetInstances{
        instances {
            domain
            domain_screenshot
            id
            user_id
            updated_at
            created_at
        }
    }
    
`