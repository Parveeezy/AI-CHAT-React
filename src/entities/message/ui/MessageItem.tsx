import { Message } from '../model/types';
import { formatMessageTime } from '../model/utils';
import './MessageItem.css';

interface MessageItemProps {
  message: Message;
}

export const MessageItem = ({ message }: MessageItemProps) => {
  return (
    <div className={`message message-${message.sender} ${message.error ? 'message-error' : ''}`}>
      <div className="message-content">
        <div className="message-text">{message.text}</div>
        <div className="message-time">{formatMessageTime(message.timestamp)}</div>
      </div>
    </div>
  );
};
