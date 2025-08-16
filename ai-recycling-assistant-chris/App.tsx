import React, { useState, useEffect, useCallback } from 'react';
import type { Chat } from '@google/genai';
import type { ChatMessage } from './types';
import { createChatSession } from './services/geminiService';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';
import { ChrisIcon } from './components/Icons';

const App: React.FC = () => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            const chatSession = createChatSession();
            setChat(chatSession);
            setMessages([
                {
                    role: 'model',
                    content: "Hello! I'm Chris ♻️. Ask me anything about recycling, and let's make our planet greener together! 🌱"
                }
            ]);
        } catch (e) {
            console.error(e);
            setError("Failed to initialize. Please ensure your API key is correctly configured.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleSendMessage = useCallback(async (userInput: string) => {
        if (!chat || isLoading) return;

        setIsLoading(true);
        setError(null);

        const userMessage: ChatMessage = { role: 'user', content: userInput };
        setMessages(prevMessages => [...prevMessages, userMessage, { role: 'model', content: '' }]);

        try {
            const stream = await chat.sendMessageStream({ message: userInput });
            let accumulatedText = '';
            for await (const chunk of stream) {
                accumulatedText += chunk.text;
                setMessages(prevMessages => {
                    const newMessages = [...prevMessages];
                    newMessages[newMessages.length - 1].content = accumulatedText;
                    return newMessages;
                });
            }
        } catch (e: unknown) {
            console.error(e);
            const errorMessage = "Sorry, I couldn't process that. Please try again. 😔";
            setError(errorMessage);
            setMessages(prevMessages => {
                const newMessages = [...prevMessages];
                newMessages[newMessages.length - 1].content = errorMessage;
                return newMessages;
            });
        } finally {
            setIsLoading(false);
        }
    }, [chat, isLoading]);

    return (
        <div className="bg-gradient-to-br from-green-100 via-blue-100 to-green-200 min-h-screen flex flex-col items-center justify-center font-sans p-4">
            <div className="w-full max-w-2xl h-[95vh] max-h-[800px] bg-white/70 backdrop-blur-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-white/30">
                <header className="p-4 border-b border-gray-200/50 flex items-center space-x-3 bg-white/50">
                    <div className="w-12 h-12 rounded-full">
                       <ChrisIcon className="w-full h-full rounded-full object-cover"/>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-800">Chris</h1>
                        <p className="text-sm text-green-600">Your Recycling Assistant</p>
                    </div>
                </header>

                <ChatWindow messages={messages} isLoading={isLoading} />

                <footer className="p-4 bg-white/50 border-t border-gray-200/50">
                    {error && <p className="text-red-500 text-center text-sm mb-2">{error}</p>}
                    <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
                </footer>
            </div>
             <p className="text-xs text-gray-400 mt-4">Powered by AI. Be mindful of personal information.</p>
        </div>
    );
};

export default App;