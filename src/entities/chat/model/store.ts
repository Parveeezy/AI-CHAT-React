import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MessageCreateParams } from '../../message/model/types';
import { createMessage } from '../../message/model/utils';
import { ChatState } from './types';
import { getDeepSeekApiKey } from '../../../shared/config/api';


// Инициализация с API ключом из переменных окружения или localStorage
const initialApiKey = getDeepSeekApiKey();
const hasValidInitialKey = initialApiKey && typeof initialApiKey === 'string' && initialApiKey.trim().length > 0;

const initialState: ChatState = {
  messages: [
    createMessage({
      text: hasValidInitialKey
        ? 'Привет! Я AI-ассистент на базе DeepSeek. Чем могу помочь?'
        : 'Привет! Я AI-ассистент. Для использования DeepSeek API настройте API ключ в настройках (⚙️).',
      sender: 'ai',
    }),
  ],
  isLoading: false,
  error: null,
  aiProvider: hasValidInitialKey ? 'deepseek' : 'mock',
  deepSeekApiKey: hasValidInitialKey ? initialApiKey.trim() : null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state: ChatState, action: PayloadAction<MessageCreateParams>) => {
      const newMessage = createMessage(action.payload);
      state.messages.push(newMessage);
    },
    setLoading: (state: ChatState, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state: ChatState, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearChat: (state: ChatState) => {
      state.messages = [
        createMessage({
          text: 'Чат очищен. Чем могу помочь?',
          sender: 'ai',
        }),
      ];
      state.error = null;
    },
    setAiProvider: (state: ChatState, action: PayloadAction<'deepseek' | 'mock'>) => {
      state.aiProvider = action.payload;
    },
    setDeepSeekApiKey: (state: ChatState, action: PayloadAction<string | null>) => {
      // Проверяем, что ключ валидный (не null и не пустая строка)
      const isValidKey = action.payload && typeof action.payload === 'string' && action.payload.trim().length > 0;
      
      if (isValidKey) {
        state.deepSeekApiKey = action.payload.trim();
        state.aiProvider = 'deepseek';
        // Сохраняем в localStorage
        try {
          localStorage.setItem('deepseek_api_key', action.payload.trim());
        } catch (error) {
          console.warn('Failed to save API key to localStorage:', error);
        }
      } else {
        state.deepSeekApiKey = null;
        state.aiProvider = 'mock';
        // Удаляем из localStorage
        try {
          localStorage.removeItem('deepseek_api_key');
        } catch (error) {
          console.warn('Failed to remove API key from localStorage:', error);
        }
      }
    },
    removeMessage: (state: ChatState, action: PayloadAction<string>) => {
      state.messages = state.messages.filter((msg) => msg.id !== action.payload);
    },
  },
});

export const {
  addMessage,
  setLoading,
  setError,
  clearChat,
  setAiProvider,
  setDeepSeekApiKey,
  removeMessage,
} = chatSlice.actions;

export default chatSlice.reducer;
