import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/redux';
import { addMessage, setLoading, setError } from '../../../entities/chat/model/store';
import {
  selectMessages,
  selectIsLoading,
  selectAiProvider,
  selectDeepSeekApiKey,
} from '../../../entities/chat/model/selectors';
import { getAIResponse } from '../api/getAIResponse';

/**
 * Хук для отправки сообщения
 */
export const useSendMessage = () => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectIsLoading);
  const aiProvider = useAppSelector(selectAiProvider);
  const deepSeekApiKey = useAppSelector(selectDeepSeekApiKey);
  const messages = useAppSelector(selectMessages);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      // Добавляем сообщение пользователя
      dispatch(addMessage({ text: text.trim(), sender: 'user' }));

      // Показываем индикатор загрузки
      dispatch(setLoading(true));
      dispatch(setError(null));

      try {
        // Получаем историю сообщений для контекста
        const conversationHistory = messages
          .slice(-10) // Последние 10 сообщений для контекста
          .map((msg) => ({
            role: msg.sender === 'user' ? ('user' as const) : ('assistant' as const),
            content: msg.text,
          }));

        // Определяем провайдер: если есть валидный API ключ - используем DeepSeek, иначе Mock
        const hasValidApiKey = deepSeekApiKey && typeof deepSeekApiKey === 'string' && deepSeekApiKey.trim().length > 0;
        const actualProvider = hasValidApiKey ? 'deepseek' : 'mock';

        // Получаем ответ от AI
        const aiResponse = await getAIResponse({
          message: text.trim(),
          conversationHistory,
          provider: actualProvider,
          apiKey: hasValidApiKey ? deepSeekApiKey.trim() : undefined,
        });

        // Добавляем ответ AI
        dispatch(addMessage({ text: aiResponse, sender: 'ai' }));
      } catch (error) {
        console.error('Error getting AI response:', error);
        const errorMessage =
          error instanceof Error
            ? error.message
            : 'Извините, произошла ошибка. Попробуйте ещё раз.';
        dispatch(setError(errorMessage));
        dispatch(
          addMessage({
            text: errorMessage,
            sender: 'ai',
            error: true,
          })
        );
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch, isLoading, deepSeekApiKey, messages]
  );

  return {
    sendMessage,
    isLoading,
  };
};
