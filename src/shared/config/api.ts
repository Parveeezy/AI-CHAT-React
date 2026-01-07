/**
 * Конфигурация API
 * Загружает API ключи из переменных окружения
 */

export const getDeepSeekApiKey = (): string | null => {
  // Сначала проверяем переменную окружения
  const envKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
  if (envKey && typeof envKey === 'string' && envKey.trim()) {
    return envKey.trim();
  }

  // Затем проверяем localStorage (для сохранённых настроек)
  try {
    const savedKey = localStorage.getItem('deepseek_api_key');
    if (savedKey) {
      return savedKey;
    }
  } catch (error) {
    console.warn('Failed to read from localStorage:', error);
  }

  return null;
};

