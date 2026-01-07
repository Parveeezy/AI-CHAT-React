import { getDeepSeekResponse, DeepSeekMessage } from '../../../shared/api/deepseek';
import { getMockAIResponse } from '../../../shared/api/mock-ai';

export interface GetAIResponseParams {
  message: string;
  conversationHistory?: DeepSeekMessage[];
  provider: 'deepseek' | 'mock';
  apiKey?: string;
}

/**
 * Получить ответ от AI (DeepSeek или Mock)
 * 
 * Логика:
 * - Если есть API ключ и провайдер = 'deepseek' -> используется ТОЛЬКО DeepSeek (без fallback)
 * - Если нет API ключа или провайдер = 'mock' -> используется Mock AI
 */
export const getAIResponse = async (params: GetAIResponseParams): Promise<string> => {
  const { message, conversationHistory = [], provider, apiKey } = params;

  // Проверяем наличие валидного API ключа
  const hasValidApiKey = apiKey && typeof apiKey === 'string' && apiKey.trim().length > 0;

  // Если есть валидный API ключ и провайдер DeepSeek - используем ТОЛЬКО DeepSeek
  if (provider === 'deepseek' && hasValidApiKey) {
    // НЕ делаем fallback на mock - если DeepSeek не работает, пробрасываем ошибку
    return await getDeepSeekResponse(message, conversationHistory, {
      apiKey: apiKey.trim(),
      model: 'deepseek-chat',
      temperature: 0.7,
      maxTokens: 2000,
    });
  }

  // Используем mock AI если нет API ключа или провайдер = 'mock'
  if (import.meta.env.DEV) {
    console.log('Using Mock AI - no API key or provider is mock');
  }
  return await getMockAIResponse(message);
};
