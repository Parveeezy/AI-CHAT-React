import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/redux';
import { setDeepSeekApiKey, setAiProvider } from '../../../entities/chat/model/store';
import {
  selectAiProvider,
  selectDeepSeekApiKey,
} from '../../../entities/chat/model/selectors';
import { validateDeepSeekApiKey } from '../../../shared/api/deepseek';
import { getDeepSeekApiKey } from '../../../shared/config/api';
import './AiSettings.css';

export const AiSettings = () => {
  const dispatch = useAppDispatch();
  const aiProvider = useAppSelector(selectAiProvider);
  const deepSeekApiKey = useAppSelector(selectDeepSeekApiKey);
  const [apiKey, setApiKey] = useState(deepSeekApiKey || '');
  const [isValidating, setIsValidating] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Загружаем API ключ из переменных окружения при монтировании
  useEffect(() => {
    const envKey = getDeepSeekApiKey();
    if (envKey && !deepSeekApiKey) {
      // Если есть ключ в env, но нет в store, устанавливаем его
      dispatch(setDeepSeekApiKey(envKey));
      setApiKey(envKey);
    } else if (deepSeekApiKey) {
      setApiKey(deepSeekApiKey);
    }
  }, [dispatch, deepSeekApiKey]);

  const handleSaveApiKey = async () => {
    if (!apiKey.trim()) {
      dispatch(setDeepSeekApiKey(null));
      dispatch(setAiProvider('mock'));
      return;
    }

    setIsValidating(true);
    try {
      const isValid = await validateDeepSeekApiKey(apiKey.trim());
      if (isValid) {
        dispatch(setDeepSeekApiKey(apiKey.trim()));
        dispatch(setAiProvider('deepseek'));
        alert('DeepSeek API ключ успешно сохранён!');
      } else {
        alert('Неверный API ключ. Проверьте правильность ввода.');
      }
    } catch (error) {
      console.error('API key validation error:', error);
      alert('Ошибка при проверке API ключа. Попробуйте ещё раз.');
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="ai-settings">
      <button
        className="ai-settings-toggle"
        onClick={() => setShowSettings(!showSettings)}
        title="Настройки AI"
      >
        ⚙️
      </button>
      {showSettings && (
        <div className="ai-settings-panel">
          <h3>Настройки AI</h3>
          <div className="ai-settings-content">
            <label>
              <span>Текущий провайдер:</span>
              <strong>{aiProvider === 'deepseek' ? 'DeepSeek' : 'Mock AI'}</strong>
            </label>
            <label>
              <span>DeepSeek API Key:</span>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Введите API ключ DeepSeek"
              />
            </label>
            <div className="ai-settings-actions">
              <button
                onClick={handleSaveApiKey}
                disabled={isValidating}
                className="save-button"
              >
                {isValidating ? 'Проверка...' : 'Сохранить'}
              </button>
              <button
                onClick={() => {
                  setApiKey('');
                  dispatch(setDeepSeekApiKey(null));
                  dispatch(setAiProvider('mock'));
                }}
                className="clear-button"
              >
                Очистить
              </button>
            </div>
            <p className="ai-settings-hint">
              Получите API ключ на{' '}
              <a
                href="https://platform.deepseek.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                platform.deepseek.com
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
