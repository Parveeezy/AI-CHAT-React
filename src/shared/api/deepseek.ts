/**
 * DeepSeek API Client
 * Интеграция с DeepSeek AI API
 */

export interface DeepSeekMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface DeepSeekRequest {
  model: string;
  messages: DeepSeekMessage[];
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

export interface DeepSeekResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface DeepSeekConfig {
  apiKey: string;
  baseUrl?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

const DEFAULT_CONFIG: Partial<DeepSeekConfig> = {
  baseUrl: 'https://api.deepseek.com',
  model: 'deepseek-chat',
  temperature: 0.7,
  maxTokens: 2000,
};

/**
 * Получить ответ от DeepSeek API
 */
export const getDeepSeekResponse = async (
  userMessage: string,
  conversationHistory: DeepSeekMessage[] = [],
  config: DeepSeekConfig
): Promise<string> => {
  const {
    apiKey,
    baseUrl = DEFAULT_CONFIG.baseUrl,
    model = DEFAULT_CONFIG.model,
    temperature = DEFAULT_CONFIG.temperature,
    maxTokens = DEFAULT_CONFIG.maxTokens,
  } = config;

  if (!apiKey) {
    throw new Error('DeepSeek API key is required');
  }

  const systemMessage: DeepSeekMessage = {
    role: 'system',
    content: 'Ты дружелюбный и умный AI-ассистент. Отвечай на русском языке, будь полезным, точным и вежливым. Если не знаешь ответа, честно скажи об этом.',
  };

  const messages: DeepSeekMessage[] = [
    systemMessage,
    ...conversationHistory,
    {
      role: 'user',
      content: userMessage,
    },
  ];

  const requestBody: DeepSeekRequest = {
    model: model!,
    messages,
    temperature,
    max_tokens: maxTokens,
    stream: false,
  };

  try {
    // DeepSeek API использует стандартный OpenAI-совместимый формат
    const response = await fetch(`${baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error?.message || 
        `DeepSeek API error: ${response.status} ${response.statusText}`
      );
    }

    const data: DeepSeekResponse = await response.json();
    
    if (!data.choices || data.choices.length === 0) {
      throw new Error('No response from DeepSeek API');
    }

    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error('DeepSeek API Error:', error);
    throw error;
  }
};

/**
 * Проверка доступности API ключа
 */
export const validateDeepSeekApiKey = async (apiKey: string): Promise<{ valid: boolean; error?: string }> => {
    try {
      const response = await fetch('https://api.deepseek.com/v1/models', {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });
  
      if (response.ok) {
        return { valid: true };
      } else {
        const errorText = await response.text();
        return { valid: false, error: `HTTP ${response.status}: ${errorText}` };
      }
    } catch (error: any) {
      return { valid: false, error: error.message };
    }
  };
