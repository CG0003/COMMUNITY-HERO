import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2, Bot } from 'lucide-react';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: "Hello. I'm City Hero AI, your intelligent neighborhood assistant. How can I help you analyze issues or understand local infrastructure today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || loading) return;

    const userMsg = messageText;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setMessageText('');
    setLoading(true);

    try {
      const res = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { sender: 'bot', text: data.reply || "I'm experiencing an update, but Road departments resolve potholes in 4-5 business days." }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { sender: 'bot', text: "I'm offline right now, but feel free to report potholes via our main dashboard and alert the city works!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Sparkles Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-gradient-to-r from-[#4285F4] via-[#9B72CB] to-[#D96570] text-white shadow-2xl flex items-center justify-center cursor-pointer transition transform hover:scale-105 active:scale-95 group relative"
        >
          <Sparkles className="h-6 w-6 animate-pulse" />
          <span className="absolute right-full mr-3.5 bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl shadow-lg transition opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none">
            💬 Chat with City Hero AI
          </span>
        </button>
      )}

      {/* Chat Window Box */}
      {isOpen && (
        <div className="hyper-glass-interactive rounded-3xl w-80 sm:w-96 h-[480px] shadow-2xl border border-slate-200/50 dark:border-slate-800 flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#4285F4] via-[#9B72CB] to-[#D96570] text-white p-4 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-white" />
              <div>
                <span className="font-display font-bold text-sm block">City Hero AI</span>
                <span className="text-[10px] text-white/80 font-mono tracking-wider">ONLINE</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/15 rounded-lg text-white">
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Messages Container */}
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-950/20">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-2xl max-w-[80%] text-xs font-medium leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-violet-200 dark:bg-violet-900/40 text-[#4a3b69] dark:text-violet-200 rounded-tr-none shadow-md shadow-violet-500/10'
                    : 'bg-white dark:bg-slate-800 text-[#4a3b69] dark:text-violet-200 border border-violet-100 dark:border-violet-700/50 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-800 border border-slate-100 p-3 rounded-2xl rounded-tl-none flex gap-2 items-center">
                  <Loader2 className="h-3.5 w-3.5 text-primary-500 animate-spin" />
                  <span className="text-[10px] text-slate-400 font-mono">AI Typing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSendMessage} className="p-3 hyper-glass-interactive border-t border-white/40 dark:border-slate-700/50 flex gap-2 shrink-0">
            <input
              type="text"
              required
              placeholder="Ask about water leaks, safety, rewards..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="submit"
              className="p-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl flex items-center justify-center cursor-pointer shadow-md"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
