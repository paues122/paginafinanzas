'use client'; // ← IMPORTANTE: esto lo convierte en Client Component

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: '¡Hola! Soy el asistente de Alma y Sazón. ¿En qué puedo ayudarte hoy? ¿Un banquete épico para tu evento?',
      sender: 'bot'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  // Aparece el botón después de 2 segundos (para no molestar al entrar)
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), text: inputText, sender: 'user' }]);
    setInputText('');

    // Respuesta automática del bot
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: '¡Perfecto! En breve te contactaremos para armar el menú de tus sueños. ¿Algo más en lo que te pueda ayudar?',
        sender: 'bot'
      }]);
    }, 1200);
  };

  return (
    <>
      {/* Botón flotante */}
      <motion.button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full shadow-xl z-50 flex items-center justify-center hover:shadow-2xl transition-all"
        initial={{ scale: 0 }}
        animate={isVisible ? { scale: 1 } : { scale: 0 }}
        whileHover={{ scale: 1.1, rotate: 360 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="w-8 h-8" />
      </motion.button>

      {/* Ventana del chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-80 sm:w-96 h-96 sm:h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 z-50 overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-6 h-6" />
                <span className="font-bold text-lg">Alma y Sazón</span>
              </div>
              <button
                onClick={toggleChat}
                className="hover:bg-white/20 rounded-full p-1 transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mensajes */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-green-500 text-white'
                        : 'bg-white text-gray-800 shadow-md border'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t bg-white flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center disabled:bg-gray-300 transition"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;