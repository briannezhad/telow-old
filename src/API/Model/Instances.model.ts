export interface Instances {
    domain: string
    domain_screenshot: string
    id: string
    subscription_id: string
    user_id: string
    updated_at: string
    created_at: string
    bugs: [{
        URL: string
        domain: string
        created_at: string
        instance_id: string
        message: string
        type: string
        user_id: string
        language: string
        ai_suggestion: string
        resolved: string
    }]
}
