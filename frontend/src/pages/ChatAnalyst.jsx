import { useState } from 'react';
import { chatWithAI } from '../services/api';

export default function ChatAnalyst() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [sessionId] = useState(`session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
    const [loading, setLoading] = useState(false);

    const suggestedPrompts = [
        "What factors cause campaign decline?",
        "Analyze recent trend performance",
        "Identify saturation indicators",
        "Predict future engagement trends"
    ];

    // Removed dynamic setSessionId logic since we generate one stable session per page load
    // const [sessionId, setSessionId] = useState(null);

    const handleSend = async (messageText = input) => {
        if (!messageText.trim()) return;

        const userMessage = { role: 'user', content: messageText };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const response = await chatWithAI(messageText, sessionId);

            // Session managed by state, reply received


            const aiMessage = { role: 'assistant', content: response.reply };
            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            const errorMessage = {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please check the API key or try again.',
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const handleSuggestedPrompt = (prompt) => {
        setInput(prompt);
        handleSend(prompt);
    };

    return (
        <div className="h-full flex flex-col max-w-5xl mx-auto">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-100 mb-2">AI Analyst Chat</h1>
                <p className="text-gray-400">Ask questions about trends, campaigns, and marketing analytics</p>
            </div>

            {/* Chat Container */}
            <div className="flex-1 flex flex-col min-h-0">
                {messages.length === 0 ? (
                    /* Empty State - Prompt-Centric */
                    <div className="flex-1 flex flex-col items-center justify-center pb-32">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🤖</span>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-100 mb-2">How can I help you today?</h2>
                            <p className="text-gray-500">Choose a prompt below or type your own question</p>
                        </div>

                        {/* Suggested Prompts */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl mb-8">
                            {suggestedPrompts.map((prompt, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSuggestedPrompt(prompt)}
                                    className="bg-[#020617] border border-gray-800 rounded-xl p-4 text-left hover:border-indigo-600 hover:bg-gray-900 transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">💡</span>
                                        <span className="text-gray-300 group-hover:text-gray-100 text-sm">{prompt}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* Message History */
                    <div className="flex-1 overflow-y-auto mb-4 pr-2 space-y-4">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                {msg.role === 'assistant' && (
                                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                                        <span className="text-sm">🤖</span>
                                    </div>
                                )}
                                <div
                                    className={`max-w-[75%] rounded-2xl px-5 py-3 ${msg.role === 'user'
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-[#020617] border border-gray-800 text-gray-100'
                                        }`}
                                >
                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                </div>
                                {msg.role === 'user' && (
                                    <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center ml-3 flex-shrink-0">
                                        <span className="text-sm">U</span>
                                    </div>
                                )}
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
                                    <span className="text-sm">🤖</span>
                                </div>
                                <div className="bg-[#020617] border border-gray-800 text-gray-100 rounded-2xl px-5 py-3">
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Input Area - Prominent and Centered */}
                <div className="bg-[#020617] border border-gray-800 rounded-2xl p-2 shadow-xl">
                    <div className="flex gap-2">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                            className="flex-1 bg-transparent px-4 py-3 text-gray-100 focus:outline-none placeholder-gray-500 text-base"
                            placeholder="Type your message here..."
                            disabled={loading}
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={loading || !input.trim()}
                            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center gap-2"
                        >
                            <span>{loading ? 'Sending...' : 'Send'}</span>
                            <span>→</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
