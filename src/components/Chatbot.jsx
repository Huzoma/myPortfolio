// src/components/Chatbot.jsx
"use client"

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, RefreshCw, FileText, Sparkles } from 'lucide-react';

const WELCOME_MESSAGE = {
  role: 'model',
  content: "Hi! I'm Uzoma's AI Agent representation. Feel free to ask me anything about my web development experience, projects, or how to contact me!",
};

const SUGGESTIONS = [
  "What is your core tech stack?",
  "Tell me about Synergy Hotels Suites",
  "Are you open to remote work?",
  "How can I contact you?"
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [pendingMessage, setPendingMessage] = useState(null);
  const requestPendingRef = useRef(false);
  const messagesEndRef = useRef(null);
  const isLoading = Boolean(pendingMessage && !pendingMessage.failed);
  const displayedMessages = pendingMessage
    ? [...messages, { role: 'user', content: pendingMessage.text }]
    : messages;

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, pendingMessage]);

  const handleSend = async (textToSend) => {
    const text = (textToSend ?? input).trim();
    if (!text || requestPendingRef.current) return;

    requestPendingRef.current = true;
    setPendingMessage({ text, failed: false });
    if (textToSend === undefined) setInput('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: messages.slice(1),
          message: text
        })
      });

      if (!response.ok) throw new Error('Chat request failed.');

      const { reply } = await response.json();
      if (typeof reply !== 'string' || !reply.trim()) {
        throw new Error('Chat response was empty.');
      }

      setMessages(prev => [...prev, { role: 'user', content: text }, { role: 'model', content: reply }]);
      setPendingMessage(null);
    } catch {
      setPendingMessage({ text, failed: true });
    } finally {
      requestPendingRef.current = false;
    }
  };

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setPendingMessage(null);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-5 py-4 shadow-[0_8px_30px_rgb(37,99,235,0.4)] transition-all hover:scale-105 duration-300 border border-blue-500/30 group cursor-pointer"
        >
          <div className="relative flex items-center justify-center">
            <MessageSquare size={20} className="group-hover:rotate-12 transition-transform duration-300" />
            <span className="absolute -top-1.5 -right-1.5 w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
            <span className="absolute -top-1.5 -right-1.5 w-2 h-2 bg-green-400 rounded-full"></span>
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest">Ask Uzoma AI</span>
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="w-[360px] max-w-[calc(100vw-3rem)] sm:w-[400px] h-[520px] bg-slate-900/95 dark:bg-[#0f0f0f]/95 backdrop-blur-md border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col transition-all duration-300 ease-out origin-bottom-right">
          
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-800/50">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/50 flex items-center justify-center text-blue-500">
                  <Sparkles size={16} className="animate-pulse" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-slate-900"></span>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wide text-white">Uzoma&apos;s Co-Pilot</h4>
                <p className="text-[10px] font-mono text-green-400 uppercase tracking-widest animate-pulse">Agent Active 24/7</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={resetChat}
                disabled={isLoading}
                title="Reset Chat"
                className="text-slate-400 hover:text-white p-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw size={16} />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                title="Close Chat"
                className="text-slate-400 hover:text-white p-1.5 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Scrolling Body */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
            {displayedMessages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[85%] px-4 py-3 text-xs leading-relaxed break-words ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white font-medium shadow-[0_4px_12px_rgba(37,99,235,0.25)]' 
                      : 'bg-white/5 border border-white/10 text-slate-300 font-mono'
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                </div>
                <span className="text-[8px] font-mono text-slate-500 mt-1 uppercase tracking-wider">
                  {msg.role === 'user' ? 'Visitor' : 'AI Agent'}
                </span>
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Control Footer (Suggestions & Input) */}
          <div className="p-4 border-t border-white/10 bg-slate-900">
            
            {/* Quick Suggestions */}
            {!pendingMessage && messages.length === 1 && (
              <div className="mb-4">
                <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-2">Suggested Inquiries:</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(s)}
                      className="text-[10px] bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500 text-slate-300 hover:text-blue-400 px-3 py-1.5 transition-all text-left font-mono cursor-pointer"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div role="status">
              {isLoading && (
                <div className="mb-3 flex items-center gap-2 text-xs text-slate-300 font-mono">
                  <div aria-hidden="true" className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full motion-safe:animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full motion-safe:animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full motion-safe:animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span>Drafting reply…</span>
                </div>
              )}
            </div>

            {pendingMessage?.failed && (
              <div className="mb-3 flex items-center gap-3 text-xs font-mono text-slate-300">
                <p role="alert">Couldn&apos;t get a reply.</p>
                <button
                  type="button"
                  onClick={() => handleSend(pendingMessage.text)}
                  className="text-blue-400 hover:text-blue-300 underline cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Input Form */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, stack, or experience..."
                disabled={isLoading}
                className="min-w-0 flex-grow bg-white/5 border border-white/10 px-4 py-3 text-xs text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:bg-white/10 transition-colors font-mono disabled:opacity-50"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={isLoading || !input.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-white/10 text-white p-3 transition-colors disabled:cursor-not-allowed cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>

            <div className="mt-3 flex justify-between items-center">
              <a 
                href="https://docs.google.com/document/d/1eMO6fuHhQyfydQatEytBUDze3mh7RD4dovcYuBkvl3c/export?format=pdf" 
                target="_blank" 
                rel="noreferrer"
                className="text-[9px] font-mono text-blue-400 hover:text-blue-300 uppercase tracking-widest flex items-center gap-1.5 hover:underline"
              >
                <FileText size={10} />
                Download Uzoma CV
              </a>
              <span className="text-[8px] font-mono text-slate-600 uppercase tracking-widest">
                Protected by Gemini API
              </span>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
