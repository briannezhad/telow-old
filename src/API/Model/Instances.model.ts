import { AI_Response } from "./AI.model"

export interface Instances {
    domain: string
    domain_screenshot: string
    id: string
    subscription_id: string
    user_id: string
    updated_at: string
    created_at: string
    status: string
    reports: [{
        url: string
        domain: string
        created_at: string
        instance_id: string
        message: string
        type: string
        language: string
        ai_suggestion: string
        resolved: string
        ai_responses: AI_Response
    }]
}
