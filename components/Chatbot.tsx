import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { University, PhDModel } from '../types';
import { XIcon, PaperAirplaneIcon, UserCircleIcon, AcademicCapIcon } from './Icons';
import MarkdownRenderer from './MarkdownRenderer';

interface ChatbotProps {
    onClose: () => void;
    universities: University[];
    phdModels: PhDModel[];
}

interface Message {
    sender: 'user' | 'ai';
    text: string;
}

const Chatbot: React.FC<ChatbotProps> = ({ onClose, universities, phdModels }) => {
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: "Hello! I'm your AI academic advisor. Ask me anything about the universities or PhD models in this guide. For example, 'Which universities are best for creative writing?' or 'Compare funding at Oxford and Melbourne'." }
    ]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isLoading]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading) return;

        const newUserMessage: Message = { sender: 'user', text: userInput };
        setMessages(prev => [...prev, newUserMessage]);
        setUserInput('');
        setIsLoading(true);

        try {
            if (!process.env.API_KEY) {
                throw new Error("API key is not configured.");
            }
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const universityDataString = JSON.stringify(universities.map(({ details, ...rest }) => rest));
            const phdModelsDataString = JSON.stringify(phdModels);

            const prompt = `You are an expert academic advisor for prospective PhD students in English. Your primary source of knowledge is the following JSON data which contains information on PhD models and specific universities. Use this data as your ground truth. If the user asks for information not present in the data, such as a direct link to a university's PhD program page or more recent news, you are permitted to use your search tool to find it. When providing information from a search, be clear about it. Your answers should be helpful, conversational, and concise.

            PhD Program Models Data: ${phdModelsDataString}
            Universities Data: ${universityDataString}

            Based on the provided data and your search capabilities, answer the following user question.
            
            User question: "${userInput}"`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    tools: [{googleSearch: {}}],
                },
            });

            const aiMessage: Message = { sender: 'ai', text: response.text };
            setMessages(prev => [...prev, aiMessage]);

        } catch (error) {
            console.error("Chatbot error:", error);
            const errorMessage: Message = { sender: 'ai', text: "I'm sorry, but I encountered an error. Please check your API key configuration or try again later." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-24 right-6 w-full max-w-md h-[70vh] max-h-[600px] bg-white rounded-xl shadow-2xl flex flex-col z-50 border border-gray-300">
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b bg-brand-dark text-white rounded-t-xl">
                <h3 className="text-lg font-bold">AI Chat Advisor</h3>
                <button onClick={onClose} className="text-gray-300 hover:text-white">
                    <XIcon className="h-6 w-6" />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                            {msg.sender === 'ai' && (
                                <div className="w-8 h-8 rounded-full bg-brand-medium flex-shrink-0 flex items-center justify-center">
                                    <AcademicCapIcon className="h-5 w-5 text-white" />
                                </div>
                            )}
                            <div className={`max-w-[80%] p-3 rounded-xl ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                                <MarkdownRenderer content={msg.text} />
                            </div>
                             {msg.sender === 'user' && (
                                <div className="w-8 h-8 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center">
                                    <UserCircleIcon className="h-6 w-6 text-gray-600" />
                                </div>
                            )}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-3">
                             <div className="w-8 h-8 rounded-full bg-brand-medium flex-shrink-0 flex items-center justify-center">
                                <AcademicCapIcon className="h-5 w-5 text-white" />
                            </div>
                            <div className="bg-gray-200 text-gray-800 p-3 rounded-xl">
                                <div className="flex items-center gap-2">
                                    <span className="block w-2 h-2 bg-brand-dark rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="block w-2 h-2 bg-brand-dark rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="block w-2 h-2 bg-brand-dark rounded-full animate-bounce"></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder="Ask a question..."
                        className="flex-1 p-2 border rounded-full focus:ring-2 focus:ring-brand-medium focus:border-brand-medium transition"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !userInput.trim()}
                        className="bg-brand-medium text-white p-3 rounded-full hover:bg-brand-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <PaperAirplaneIcon className="h-5 w-5" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chatbot;