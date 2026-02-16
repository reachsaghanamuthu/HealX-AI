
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

export type Theme = 'light' | 'dark';
