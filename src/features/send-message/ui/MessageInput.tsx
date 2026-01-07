import { useState, KeyboardEvent } from 'react';
import { useSendMessage } from '../model/useSendMessage';
import './MessageInput.css';

export const MessageInput = () => {
  const [inputValue, setInputValue] = useState('');
  const { sendMessage, isLoading } = useSendMessage();

  const handleSend = () => {
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="message-input-container">
      <div className="message-input-wrapper">
        <textarea
          className="message-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Введите сообщение... (Enter для отправки, Shift+Enter для новой строки)"
          disabled={isLoading}
          rows={1}
        />
        <button
          className="send-button"
          onClick={handleSend}
          disabled={isLoading || !inputValue.trim()}
          aria-label="Отправить сообщение"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </div>
    </div>
  );
};
