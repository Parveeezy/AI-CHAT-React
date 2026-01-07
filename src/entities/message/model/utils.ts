import { Message, MessageCreateParams } from './types';

/**
 * Создать новое сообщение
 */
export const createMessage = (params: MessageCreateParams): Message => {
  return {
    id: generateMessageId(),
    timestamp: Date.now(),
    error: false,
    ...params,
  };
};

/**
 * Генерация уникального ID для сообщения
 */
export const generateMessageId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
};

/**
 * Форматирование времени сообщения
 */
export const formatMessageTime = (timestamp: number): string => {
  return new Date(timestamp).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

