export interface Instances {
    domain: string
    domain_screenshot: string
    id: string
    user_id: string
    updated_at: string
    created_at: string
    bugs: [{
        URL: string
        domain: string
        created_at: string
        message: string
        type: string
        user_id: string
    }]
}