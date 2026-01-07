/**
 * Сущность: Chat
 * Типы для состояния чата
 */

import { Message } from '../../message/model/types';

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  aiProvider: 'deepseek' | 'mock';
  deepSeekApiKey: string | null;
}
