export interface User {
  id: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
}

export interface Chat {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  messages: Message[];
}

export interface Message {
  id: string;
  chat_id: string;
  content: string;
  role: 'user' | 'assistant';
  created_at: string;
  user_id?: string;
}

export interface AuthFormData {
  email: string;
  password: string;
}

export interface CreateChatData {
  title: string;
}

export interface SendMessageData {
  chat_id: string;
  content: string;
  role: 'user' | 'assistant';
}