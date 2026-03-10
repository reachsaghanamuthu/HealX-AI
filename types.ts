
export type AuthView = 'login' | 'signup' | 'forgot-password';

export enum Role {
  USER = 'user',
  AI = 'ai'
}

export interface Attachment {
  id: string;
  type: 'image' | 'pdf' | 'csv';
  url: string;
  name: string;
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
  attachments?: Attachment[];
}

export interface ChatHistory {
  id: string;
  title: string;
  messages: Message[];
  timestamp: Date;
}

export type Theme = 'light' | 'dark';
export type PageView = 'chat' | 'insights' | 'status' | 'settings';
