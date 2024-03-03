import { Bug } from './BugsModel';
import { Chat } from './ChatsModel';
import { GAConnect } from './GAConnect';
import { OpenAIAssistant } from './OpenAIAssistantModel';

export interface Instances {
  domain: string;
  domain_screenshot: string;
  id: string;
  subscription_id: string;
  user_id: string;
  updated_at: string;
  created_at: string;
  status: string;
  bugs: Bug[];
  chats: Chat[];
  openai_assistants: OpenAIAssistant[];
  ga_connect: GAConnect;
}
