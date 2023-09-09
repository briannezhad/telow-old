export interface Bug {
    id: string
    domain: string
    URL: string
    created_at: string
    updated_at: string
    type: string
    message: string
    language: string
    instance_id: string
    resolved: string
    error_code: string
    ai_responses: [{
        response: string
        user_id: string
        id: string
    }]
}
