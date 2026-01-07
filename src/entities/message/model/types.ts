/**
 * Сущность: Message
 * Типы для сообщений в чате
 */

export type MessageSender = 'user' | 'ai';

export interface Message {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: number;
  error?: boolean;
}

export interface MessageCreateParams {
  text: string;
  sender: MessageSender;
  error?: boolean;
}
