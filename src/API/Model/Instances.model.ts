
import { AI_Response } from "./AI.model"
import { Bug } from "./Bugs.model"
import { Message } from "./Messages.model"
export interface Instances {
    domain: string
    domain_screenshot: string
    id: string
    subscription_id: string
    user_id: string
    updated_at: string
    created_at: string
    status: string
    reports: Bug[], 
    messages: Message[]
}