import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Shield, User, Zap } from 'lucide-react';
import axios from 'axios';

const AICompanion = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I'm AntiGravity, your personal safety companion. How can I help you stay safe today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/safety/chat`, {
        message: input
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      
      setMessages(prev => [...prev, { role: 'ai', content: res.data.data.reply }]);
    } catch (err) {
      console.error('Chat failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-safe text-primary rounded-full shadow-lg shadow-safe/20 flex items-center justify-center z-[100]"
      >
        <AnimatePresence mode='wait'>
          {isOpen ? <X key="x" size={24} /> : <MessageSquare key="msg" size={24} />}
        </AnimatePresence>
        {!isOpen && (
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0, 0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-safe rounded-full"
          />
        )}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-80 md:w-96 h-[500px] glass-card flex flex-col z-[100] shadow-2xl border-white/10"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-safe/20 flex items-center justify-center text-safe">
                  <Shield size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold">AntiGravity AI</h4>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-safe animate-pulse" />
                    <span className="text-[10px] text-surface/40 font-bold uppercase">Ready to protect</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-accent text-white rounded-tr-none' 
                      : 'bg-white/5 border border-white/10 text-surface/80 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-tl-none flex gap-1">
                    <div className="w-1 h-1 bg-surface/40 rounded-full animate-bounce" />
                    <div className="w-1 h-1 bg-surface/40 rounded-full animate-bounce delay-75" />
                    <div className="w-1 h-1 bg-surface/40 rounded-full animate-bounce delay-150" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-white/5 flex gap-2">
              <input
                type="text"
                placeholder="Ask me for safety advice..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:border-safe/50 focus:outline-none transition-colors"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-12 h-12 bg-safe text-primary rounded-xl flex items-center justify-center hover:bg-safe/90 transition-all disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </form>

            {/* Quick Actions */}
            <div className="px-4 pb-4 flex gap-2 overflow-x-auto custom-scrollbar no-scrollbar">
              {['I feel unsafe', 'Safe route home', 'Trigger SOS'].map(action => (
                <button
                  key={action}
                  onClick={() => setInput(action)}
                  className="whitespace-nowrap px-3 py-1.5 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-surface/40 hover:text-safe hover:border-safe/20 transition-all"
                >
                  {action}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AICompanion;
