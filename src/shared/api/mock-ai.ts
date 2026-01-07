/**
 * Mock AI Service - используется как fallback
 * когда DeepSeek API недоступен или не настроен
 */

export const getMockAIResponse = async (userMessage: string): Promise<string> => {
  // Имитация задержки сети
  await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 700));

  const lowerMessage = userMessage.toLowerCase().trim();

  // Улучшенные правила для ответов
  if (lowerMessage.includes('привет') || lowerMessage.includes('здравствуй')) {
    return 'Привет! Рад тебя видеть! Чем могу помочь?';
  }

  if (lowerMessage.includes('как дела') || lowerMessage.includes('как ты')) {
    return 'У меня всё отлично! Готов помочь тебе с любыми вопросами. Что тебя интересует?';
  }

  if (lowerMessage.includes('пока') || lowerMessage.includes('до свидания')) {
    return 'До свидания! Было приятно пообщаться! Удачи!';
  }

  if (lowerMessage.includes('спасибо')) {
    return 'Пожалуйста! Всегда рад помочь! Если будут ещё вопросы - обращайся.';
  }

  if (lowerMessage.includes('что ты умеешь') || lowerMessage.includes('помощь') || lowerMessage.includes('возможности')) {
    return 'Я могу отвечать на вопросы, помогать с различными задачами, поддерживать беседу и многое другое! Просто напиши мне, что тебя интересует.';
  }

  if (lowerMessage.includes('время') || lowerMessage.includes('который час')) {
    const now = new Date();
    return `Сейчас ${now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`;
  }

  if (lowerMessage.includes('дата')) {
    const now = new Date();
    return `Сегодня ${now.toLocaleDateString('ru-RU', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })}`;
  }

  if (lowerMessage.includes('погода')) {
    return 'К сожалению, я не могу узнать текущую погоду. Но могу помочь с другими вопросами!';
  }

  // Если сообщение заканчивается знаком вопроса
  if (userMessage.trim().endsWith('?')) {
    return 'Интересный вопрос! Для более точного ответа рекомендую настроить DeepSeek API. А пока могу сказать, что это требует дополнительного изучения.';
  }

  // Общие улучшенные ответы
  const responses = [
    'Понял тебя! Расскажи подробнее, что именно тебя интересует?',
    'Интересно! Давай обсудим это подробнее. Что ещё хотел бы узнать?',
    'Хорошо, я тебя слушаю. Продолжай, пожалуйста.',
    'Понятно. Есть ещё что-то, чем могу помочь?',
    'Спасибо за сообщение! Чем ещё могу быть полезен?',
    'Отлично! Продолжаем разговор. Что дальше?',
  ];

  return responses[Math.floor(Math.random() * responses.length)];
};
