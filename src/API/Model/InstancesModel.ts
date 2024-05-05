import { GAConnect } from './Connects/GAModel';
import { Conversation } from './Converations';

export interface Instances {
  domain: string;
  id: string;
  subscription_id: string;
  user_id: string;
  updated_at: string;
  created_at: string;
  status: string;
  conversations: Conversation[];
  ga_connect: GAConnect;
}
