import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import MarkdownRenderer from './MarkdownRenderer';

interface ChatProps {
    messages: Message[];
    onSendMessage: (message: string) => void;
    isSending: boolean;
}

const Chat: React.FC<ChatProps> = ({ messages, onSendMessage, isSending }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (input.trim()) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="p-8 border-t text-left">
            <h3 className="text-2xl font-bold text-brand-dark mb-4">AI Advisor</h3>
            <div className="bg-gray-50 p-6 rounded-md h-96 overflow-y-auto">
                {messages.map((msg, index) => (
                    <div key={index} className={`mb-4 ${msg.isUser ? 'text-right' : 'text-left'}`}>
                        <div className={`inline-block p-3 rounded-lg ${msg.isUser ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            <MarkdownRenderer content={msg.text} />
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className="mt-4 flex">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-grow p-2 border rounded-l-md focus:ring-2 focus:ring-brand-medium focus:border-brand-medium"
                    placeholder="Type your message..."
                    disabled={isSending}
                />
                <button
                    onClick={handleSend}
                    disabled={isSending || !input.trim()}
                    className="bg-brand-medium text-white font-bold py-2 px-4 rounded-r-md hover:bg-brand-dark transition-colors disabled:opacity-50"
                >
                    {isSending ? 'Sending...' : 'Send'}
                </button>
            </div>
        </div>
    );
};

export default Chat;