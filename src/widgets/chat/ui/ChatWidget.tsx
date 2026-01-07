import { useRef, useEffect } from 'react';
import { useAppSelector } from '../../../shared/lib/redux';
import { selectMessages, selectIsLoading } from '../../../entities/chat/model/selectors';
import { MessageItem } from '../../../entities/message/ui/MessageItem';
import { TypingIndicator } from '../../../shared/ui/TypingIndicator/TypingIndicator';
import { MessageInput } from '../../../features/send-message/ui/MessageInput';
import { AiSettings } from '../../../features/ai-settings/ui/AiSettings';
import './ChatWidget.css';

export const ChatWidget = () => {
  const messages = useAppSelector(selectMessages);
  const isLoading = useAppSelector(selectIsLoading);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="chat-widget">
      <div className="chat-widget-header">
        <div>
          <h1>Universal Chat by Parviz</h1>
          <p className="chat-widget-subtitle">Чат с AI-ассистентом</p>
        </div>
        <AiSettings />
      </div>
      <div className="chat-widget-messages">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="message message-ai">
            <div className="message-content">
              <TypingIndicator />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput />
    </div>
  );
};
