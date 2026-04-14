import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/faqs';

const suggestedQuestions = [
  "What is a waiting period?",
  "How do cashless claims work?",
  "What is NCB?",
  "Are pre-existing diseases covered?",
  "What is Room Rent Cap?",
  "What is OPD benefit?",
];

const findAnswer = (input) => {
  const q = input.toLowerCase();
  const keywords = {
    'waiting': 0, 'cashless': 1, 'portab': 2, 'ncb': 3, 'no claim': 3,
    'pre-existing': 4, 'existing': 4, 'individual': 5, 'family floater': 5,
    '80d': 6, 'tax': 6, 'maternity': 7, 'room rent': 8, 'opd': 9,
    'valid': 10, 'day care': 11, 'daycare': 11,
  };
  for (const [key, idx] of Object.entries(keywords)) {
    if (q.includes(key)) return FAQS[idx];
  }
  return null;
};

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi! I'm MehtaBot 🤖 — your AI health insurance guide. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  const send = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(m => [...m, { from: 'user', text: msg }]);

    setTimeout(() => {
      const match = findAnswer(msg);
      const reply = match
        ? match.a
        : "I'm not sure about that yet! Try asking about waiting periods, cashless claims, NCB, room rent cap, or tax benefits.";
      setMessages(m => [...m, { from: 'bot', text: reply }]);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 700);

    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[3000] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-[360px] flex flex-col overflow-hidden"
            style={{ height: '520px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-navy to-navy-light px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center shadow-lg">
                <Bot className="w-5 h-5 text-navy"/>
              </div>
              <div>
                <div className="font-bold text-white text-sm">MehtaBot</div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 bg-teal rounded-full animate-pulse"></span><span className="text-[10px] text-gray-300">Online • Health Insurance Expert</span></div>
              </div>
              <button onClick={() => setOpen(false)} className="ml-auto text-gray-400 hover:text-white transition">
                <ChevronDown className="w-5 h-5"/>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar bg-gray-50/50">
              {messages.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-2 ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.from === 'bot' && <div className="w-7 h-7 bg-navy rounded-full flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-4 h-4 text-gold"/></div>}
                  <div className={`px-4 py-3 rounded-2xl text-sm max-w-[80%] leading-relaxed ${m.from === 'user' ? 'bg-navy text-white rounded-br-md' : 'bg-white text-navy shadow-sm border border-gray-100 rounded-bl-md'}`}>
                    {m.text}
                  </div>
                  {m.from === 'user' && <div className="w-7 h-7 bg-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1"><User className="w-4 h-4 text-navy"/></div>}
                </motion.div>
              ))}
              <div ref={bottomRef}/>
            </div>

            {/* Suggestions */}
            {messages.length < 3 && (
              <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
                {suggestedQuestions.slice(0, 3).map((q, i) => (
                  <button key={i} onClick={() => send(q)} className="flex-shrink-0 text-xs bg-navy/5 hover:bg-gold/10 text-navy font-bold px-3 py-2 rounded-full border border-navy/10 hover:border-gold transition whitespace-nowrap">
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gray-100 flex gap-3">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Ask me anything..."
                className="flex-1 text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
              <button onClick={() => send()} className="w-11 h-11 bg-gold text-navy rounded-xl flex items-center justify-center btn-hover shadow-md flex-shrink-0">
                <Send className="w-5 h-5"/>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-16 h-16 bg-gradient-to-br from-gold to-gold-light text-navy rounded-full shadow-2xl shadow-gold/40 flex items-center justify-center"
      >
        <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute inset-0 rounded-full bg-gold/30 pointer-events-none"></motion.div>
        {open ? <X className="w-7 h-7 relative z-10" /> : <MessageCircle className="w-7 h-7 relative z-10" />}
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-teal rounded-full flex items-center justify-center">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
          </span>
        )}
      </motion.button>
    </div>
  );
};
export default ChatWidget;
