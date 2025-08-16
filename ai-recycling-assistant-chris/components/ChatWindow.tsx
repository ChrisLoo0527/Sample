import React, { useEffect, useRef } from 'react';
import type { ChatMessage } from '../types';
import { ChrisIcon, UserIcon } from './Icons';

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

const LoadingIndicator: React.FC = () => (
    <div className="flex space-x-1 items-center p-1">
        <div className="w-2 h-2 bg-green-800/50 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-green-800/50 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-green-800/50 rounded-full animate-bounce"></div>
    </div>
);

const ChatMessageItem: React.FC<{ message: ChatMessage; isLast: boolean; isLoading: boolean }> = ({ message, isLast, isLoading }) => {
    const isModel = message.role === 'model';

    return (
        <div className={`flex items-start gap-3 my-4 animate-fade-in ${isModel ? 'justify-start' : 'justify-end'}`}>
            {isModel && (
                <div className="w-8 h-8 rounded-full flex-shrink-0">
                    <ChrisIcon className="w-full h-full rounded-full object-cover" />
                </div>
            )}
            <div className={`max-w-md p-3 rounded-2xl shadow-sm ${isModel ? 'bg-green-100 text-gray-800 rounded-tl-none' : 'bg-blue-500 text-white rounded-br-none'}`}>
                {isModel && isLast && isLoading && !message.content ? (
                    <LoadingIndicator />
                ) : (
                    <div className="whitespace-pre-wrap">{message.content}</div>
                )}
            </div>
            {!isModel && (
                <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <UserIcon className="w-5 h-5 text-blue-700" />
                </div>
            )}
        </div>
    );
};

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-6">
      {messages.map((msg, index) => (
        <ChatMessageItem 
            key={index} 
            message={msg} 
            isLast={index === messages.length - 1}
            isLoading={isLoading}
        />
      ))}
    </div>
  );
};

export default ChatWindow;