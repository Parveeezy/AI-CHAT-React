import { RootState } from '../../../app/store';

export const selectMessages = (state: RootState) => state.chat.messages;

export const selectIsLoading = (state: RootState) => state.chat.isLoading;

export const selectError = (state: RootState) => state.chat.error;

export const selectAiProvider = (state: RootState) => state.chat.aiProvider;

export const selectDeepSeekApiKey = (state: RootState) => state.chat.deepSeekApiKey;
