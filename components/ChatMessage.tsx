import React from 'react';
import type { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === 'bot';

  const botAvatar = (
    <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-sm">
      <img src="/logo-icon.png" alt="Pneumosono Bot" className="w-6 h-6"/>
    </div>
  );

  const userAvatar = (
    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-sm">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
      </svg>
    </div>
  );

  const messageBubbleClasses = isBot
    ? 'bg-white text-gray-800 rounded-b-xl rounded-tr-xl'
    : 'bg-primary-light text-secondary rounded-b-xl rounded-tl-xl';

  const messageContainerClasses = isBot
    ? 'flex items-start gap-3'
    : 'flex flex-row-reverse items-start gap-3';

  return (
    <div className={`py-2 px-4 flex ${messageContainerClasses}`}>
      {isBot ? botAvatar : userAvatar}
      <div className={`p-3 max-w-md shadow-sm ${messageBubbleClasses}`}>
        {typeof message.content === 'string' ? (
          <p className="text-sm whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: message.content.replace(/\n/g, '<br />') }} />
        ) : (
          message.content
        )}
      </div>
    </div>
  );
};

export default ChatMessage;