import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { getAIResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const TripAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello Adventurer! 🌊 I'm your IV 2026 Assistant. Ask me about our schedule, packing list, or trip rules!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    const responseText = await getAIResponse(userText, messages);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div id="assistant" className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="glass w-[90vw] sm:w-[400px] h-[550px] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border-teal-200 animate-in slide-in-from-bottom-10 fade-in duration-300">
          {/* Header */}
          <div className="bg-teal-600 p-6 flex items-center justify-between text-white shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Trip Assistant</h3>
                <p className="text-teal-100 text-xs">AI Guide • Azure Horizon</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-sky-50/30">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl flex gap-3 ${
                    msg.role === 'user'
                      ? 'bg-teal-600 text-white rounded-br-none shadow-md shadow-teal-500/20'
                      : 'bg-white text-teal-950 shadow-sm border border-teal-100 rounded-bl-none'
                  }`}
                >
                  {msg.role === 'model' && <Bot className="w-5 h-5 shrink-0 mt-0.5 text-teal-600" />}
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm border border-teal-100 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-teal-600 animate-spin" />
                  <span className="text-xs text-teal-600 font-bold">Assistant is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-teal-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 px-4 py-3 rounded-xl border border-teal-100 focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm font-medium"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white p-3 rounded-xl transition-all active:scale-95 flex items-center justify-center shadow-lg shadow-teal-600/20"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white p-5 rounded-[2rem] shadow-2xl transition-all duration-300 hover:scale-110 active:scale-90 flex items-center gap-3 group relative"
        >
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 rounded-full border-2 border-white animate-ping"></div>
          <MessageSquare className="w-6 h-6" />
          <span className="font-bold pr-2 hidden sm:inline">Ask Assistant</span>
        </button>
      )}
    </div>
  );
};

export default TripAssistant;