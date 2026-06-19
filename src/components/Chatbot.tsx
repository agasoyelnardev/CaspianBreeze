import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Sparkles, User, HelpCircle } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface ChatbotProps {
  language: 'AZ' | 'EN';
}

export default function Chatbot({ language }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Quick prompt suggestions tailored to Azerbaijani and English
  const AZ_SUGGESTIONS = [
    "Xəzər Sultan Penthouse qiyməti nə qədərdir?",
    "Hava limanı transferi pulludur?",
    "Uşaqlarla gəlmək olar? Maksimum neçə nəfər?",
    "Ön-ödəniş tələb olunur?"
  ];

  const EN_SUGGESTIONS = [
    "How much is the Caspian Sultan Penthouse?",
    "Is airport transfer free?",
    "What services are included in the Spa?",
    "Do you require pre-payment?"
  ];

  const suggestions = language === 'AZ' ? AZ_SUGGESTIONS : EN_SUGGESTIONS;

  // Initial greeting based on translation
  useEffect(() => {
    if (messages.length === 0) {
      const greeting = language === 'AZ' 
        ? "Salam! Mən Caspian Breeze Virtual Butler xidmətinizəm. Bizim ultra-lüks suitlərimiz, villalarımız, termal spa və eksklüziv xidmətlərimiz haqqında sizə məlumat verməkdən çox şad olaram. Necə kömək edə bilərəm?"
        : "Welcome! I am your Caspian Breeze Virtual Butler. I would be thrilled to assist you with inquiries about our ultra-luxury suites, private villas, thermal spa, and exclusive concierge services. How may I serve you today?";
      setMessages([{ role: 'model', text: greeting }]);
    }
  }, [language, messages.length]);

  // Scroll to bottom whenever messages list grows
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: messages // Pass preceding chat state for contextual continuity
        })
      });

      if (!response.ok) {
        throw new Error('Network error');
      }

      const data = await response.json();
      const botMsg: ChatMessage = { role: 'model', text: data.text || '...' };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg = language === 'AZ'
        ? "Üzr istəyirik, sual-cavab sisteminə qoşulmaq mümkün olmadı. Lütfən yenidən yoxlayın və ya bizim qeydiyyat şöbəsi ilə əlaqə saxlayın."
        : "We apologize, but we've encountered a connection issue. Please try again or contact our front desk.";
      setMessages(prev => [...prev, { role: 'model', text: errorMsg }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="chatbot-container">
      <AnimatePresence>
        {/* Floating Chat Overlay panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mb-4 w-[calc(100vw-32px)] sm:w-96 h-[500px] bg-zinc-950/95 backdrop-blur-lg border border-zinc-800/80 rounded-2xl flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Elegant Header with Glowing Ambient gold gradient */}
            <div className="p-4 bg-gradient-to-r from-zinc-900/40 via-zinc-900 to-zinc-950 border-b border-zinc-800/60 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-9 w-9 rounded-full bg-amber-500/10 border border-amber-500/35 flex items-center justify-center text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                  <Bot className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-1.5 font-serif">
                    Caspian Butler <Sparkles className="h-3 w-3 text-amber-400" />
                  </h3>
                  <p className="text-[10px] text-zinc-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    {language === 'AZ' ? 'Xidmətinizdədir • 24/7' : 'At your service • 24/7'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Conversation Flow list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
              {messages.map((msg, index) => {
                const isBot = msg.role === 'model';
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={index}
                    className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    {isBot && (
                      <div className="h-7 w-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500 shrink-0">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[80%] shadow-md whitespace-pre-wrap ${
                        isBot
                          ? 'bg-zinc-900/60 text-zinc-300 border border-zinc-800/50 rounded-tl-none font-light'
                          : 'bg-gradient-to-br from-amber-600 to-amber-500 text-black font-semibold rounded-tr-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {!isBot && (
                      <div className="h-7 w-7 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-500 shrink-0">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Bot Loading/Typing State indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5 justify-start">
                  <div className="h-7 w-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500 shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="p-3 bg-zinc-900/60 border border-zinc-800/50 rounded-2xl rounded-tl-none text-zinc-300 flex items-center space-x-1.5 py-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-bounce"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggesion Prompt chips container */}
            {messages.length <= 2 && !isLoading && (
              <div className="px-4 pb-2 pt-1 border-t border-zinc-900">
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-extrabold flex items-center gap-1.5 mb-2">
                  <HelpCircle className="h-3 w-3 text-amber-500" />
                  {language === 'AZ' ? 'Mütəxəssis sualları:' : 'Sample Questions:'}
                </p>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                  {suggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => handleSendMessage(sug)}
                      className="text-[11px] text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/30 px-2.5 py-1.5 rounded-xl transition-all text-left duration-300 cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Interactive User Input form footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="p-3 bg-zinc-900/30 border-t border-zinc-900 flex items-center space-x-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={language === 'AZ' ? 'Sualınızı yazın...' : 'Ask your butler...'}
                className="flex-1 bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none transition-colors"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="h-9 w-9 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-700 disabled:from-zinc-800 disabled:to-zinc-800 text-black disabled:text-zinc-500 flex items-center justify-center transition-all duration-300 transform active:scale-95 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-700 text-black shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none relative group cursor-pointer"
        aria-label="Toggle Live Chatbot"
      >
        <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 opacity-30 group-hover:opacity-100 blur-md transition-opacity duration-300 animate-pulse" />
        <span className="relative z-10">
          {isOpen ? <X className="h-6 w-6 stroke-[2.5]" /> : <MessageSquare className="h-6 w-6 stroke-[2.5]" />}
        </span>
      </button>
    </div>
  );
}
