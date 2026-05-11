'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send } from 'lucide-react';

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ id: string; text: string; sender: 'user' | 'agent'; isEscalation?: boolean }[]>([
    { id: '1', text: 'Hi there! 👋 How can we help you today with your IT or Visa processing needs?', sender: 'agent' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const newUserMessage = { id: Date.now().toString(), text: userText, sender: 'user' as const };
    const currentMessages = [...messages, newUserMessage];
    setMessages(currentMessages);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: currentMessages }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch chat response');
      }

      const data = await response.json();
      let text = data.text || "";
      let isEscalation = false;
      
      if (text.includes('[ESCALATE_TO_HUMAN]')) {
        isEscalation = true;
        text = text.replace('[ESCALATE_TO_HUMAN]', '').trim();
      }
      
      if (text || isEscalation) {
         setMessages(prev => [
          ...prev,
          { 
            id: (Date.now() + 1).toString(), 
            text: text || "I'll need to transfer you to a human agent for further assistance.", 
            sender: 'agent',
            isEscalation
          }
        ]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [
        ...prev,
        { 
          id: (Date.now() + 1).toString(), 
          text: 'Oops, our systems are slightly busy. Please try again or use our WhatsApp for immediate assistance.', 
          sender: 'agent' 
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed bottom-6 left-6 z-50"
          >
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl hover:bg-blue-700 hover:scale-110 transition-all duration-300 relative group"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="absolute left-full ml-4 bg-gray-900 text-white text-xs font-semibold py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Live Chat
                <span className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></span>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 left-6 sm:bottom-6 sm:left-6 z-50 w-[calc(100vw-3rem)] sm:w-80 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col"
            style={{ height: '450px', maxHeight: 'calc(100vh - 48px)' }}
          >
            {/* Header */}
            <div className="bg-blue-600 px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-inner">
                  JS
                </div>
                <div>
                  <h4 className="text-white font-semibold flex items-center gap-2">
                    Customer Support
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                    </span>
                  </h4>
                  <p className="text-blue-100 text-xs text-opacity-90">We typically reply in minutes</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'} mb-4`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-2 ${
                      message.sender === 'user' 
                        ? 'bg-blue-600 text-white rounded-br-sm shadow-md shadow-blue-500/20' 
                        : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-bl-sm'
                    }`}
                  >
                    <div className="text-[15px] leading-relaxed break-words whitespace-pre-wrap">{message.text}</div>
                  </div>
                  {message.isEscalation && (
                    <div className="mt-2 flex flex-col gap-2 w-full max-w-[85%]">
                      <a
                        href="https://wa.me/8801572177768?text=Hi%2C%20I%20am%20chatting%20from%20your%20website%20and%20need%20further%20assistance."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-500 hover:bg-green-600 text-white text-center text-sm font-medium py-2 px-4 rounded-lg shadow-sm transition-colors"
                      >
                        Chat on WhatsApp
                      </a>
                      <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="bg-slate-800 hover:bg-slate-900 text-white text-center text-sm font-medium py-2 px-4 rounded-lg shadow-sm transition-colors"
                      >
                        Fill Contact Form
                      </a>
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-800 border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3 flex items-center space-x-1.5">
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 bg-gray-400 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-gray-400 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 bg-gray-400 rounded-full"
                    />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
              <form onSubmit={handleSendMessage} className="flex gap-2 relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-slate-50 border border-gray-200 rounded-full px-4 py-2.5 text-[15px] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <Send className="w-4 h-4 ml-[-2px] mt-[2px]" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
