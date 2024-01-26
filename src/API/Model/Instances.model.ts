import { Bug } from "./Bugs.model"
import { Chat } from "./Chats.model"
import { OpenAIAssistant } from "./OpenAIAssistant.model"
export interface Instances {
    domain: string
    domain_screenshot: string
    id: string
    subscription_id: string
    user_id: string
    updated_at: string
    created_at: string
    status: string
    bugs: Bug[], 
    chats: Chat[]
    openai_assistants: OpenAIAssistant[]
}