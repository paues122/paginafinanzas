'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  CheckCircle, 
  Coffee, 
  Wine, 
  Cake, 
  Utensils, 
  MessageCircle, 
  X, 
  Send, 
  Sparkles 
} from 'lucide-react';

const MenuSection = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const menuCategories = [
    {
      id: 1,
      title: 'Entradas',
      icon: <Coffee className="w-6 h-6" />, // Icono de entrada/sopa
      gradient: 'from-emerald-500 to-teal-600',
      items: [
        { 
          name: 'Crema de Champiñones', 
          desc: 'Servida caliente con crotones crujientes.', 
          price: 'Incluido', 
          tag: 'Entrada' 
        },
        { 
          name: 'Ensalada Caesar', 
          desc: 'Con aderezo casero clásico y crotones.', 
          price: 'Incluido', 
          tag: 'Fresco' 
        },
      ]
    },
    {
      id: 2,
      title: 'Plato Fuerte',
      icon: <Utensils className="w-6 h-6" />,
      gradient: 'from-red-500 to-pink-600',
      items: [
        { 
          name: 'Filete de Res', 
          desc: 'En salsa de vino tinto con puré de papa y espárragos.', 
          price: '$700 MXN', 
          tag: 'Premium' 
        },
        { 
          name: 'Salmón a la Parrilla', 
          desc: 'Bañado en salsa de eneldo acompañado de vegetales al vapor.', 
          price: '$700 MXN', 
          tag: 'Del Mar' 
        },
      ]
    },
    {
      id: 3,
      title: 'Postre',
      icon: <Cake className="w-6 h-6" />,
      gradient: 'from-purple-500 to-pink-600',
      items: [
        { 
          name: 'Tarta de Limón', 
          desc: 'Clásica tarta cítrica con merengue suave.', 
          price: 'Incluido', 
          tag: 'Dulce' 
        },
        { 
          name: 'Pastel de Tres Leches', 
          desc: 'El tradicional postre húmedo y cremoso.', 
          price: 'Incluido', 
          tag: 'Tradicional' 
        },
      ]
    }
  ];

  const beverages = [
    { 
      name: 'Aguas', 
      desc: 'Sabores naturales del día: Jamaica o Limón.', 
      price: '$45', // Precio estimado individual o incluido según decidas
      icon: <Coffee className="w-8 h-8" />, 
      color: 'text-red-600' 
    },
    { 
      name: 'Refrescos', 
      desc: 'Variedad de refrescos de lata bien fríos.', 
      price: '$35', // Precio estimado individual
      icon: <Wine className="w-8 h-8" />, 
      color: 'text-purple-600' 
    },
  ];

  return (
    // 1. AQUÍ AGREGAMOS EL ID="MENU" PARA QUE EL NAVBAR FUNCIONE
    <section id="menu" className="py-24 px-4 bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">

        {/* Título principal */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 rounded-full shadow-lg mb-6">
            <Menu className="w-6 h-6 text-white" />
            <span className="text-white font-bold text-lg">Menú del Día</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Sabores que <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-pink-600">Enamoran</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Disfruta de nuestra selección especial por <strong>$700 MXN</strong> por persona.
          </p>
        </motion.div>

        {/* Categorías */}
        <div className="space-y-20">
          {menuCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className={`w-14 h-14 bg-gradient-to-r ${category.gradient} rounded-2xl flex items-center justify-center text-white shadow-xl`}>
                  {category.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900">{category.title}</h3>
              </div>

              {/* Ajuste en el grid para centrar elementos si son pocos */}
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 justify-center">
                {category.items.map((dish, idx) => (
                  <motion.div
                    key={dish.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="text-2xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors">{dish.name}</h4>
                      <span className="text-xl font-bold text-amber-600">{dish.price}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6">{dish.desc}</p>
                    <div className="flex items-center gap-3">
                      <span className="px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 font-semibold rounded-full text-sm">
                        {dish.tag}
                      </span>
                      <CheckCircle className="w-6 h-6 text-emerald-500" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bebidas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 shadow-2xl mb-12"
        >
          <h3 className="text-4xl font-bold text-white text-center mb-10">Bebidas</h3>
          <div className="grid md:grid-cols-2 gap-10 justify-items-center">
            {beverages.map((bev, idx) => (
              <motion.div
                key={bev.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="text-center group max-w-sm"
              >
                <div className="mb-6 flex justify-center">
                  <div className="p-6 bg-white/20 backdrop-blur-sm rounded-full group-hover:bg-white/30 transition-all">
                    <div className={bev.color}>{bev.icon}</div>
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">{bev.name}</h4>
                <p className="text-white/90 mb-4">{bev.desc}</p>
                {/* Puedes ocultar el precio si las bebidas también van incluidas */}
                <p className="text-3xl font-bold text-yellow-400">{bev.price}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* BOTÓN FLOTANTE */}
      {!isChatOpen && (
        <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-amber-500 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl cursor-pointer hover:shadow-pink-500/50"
        >
            <MessageCircle className="w-8 h-8" />
            <span className="absolute top-0 right-0 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-green-400 border-2 border-pink-600"></span>
            </span>
        </motion.button>
      )}

      {/* CHAT WINDOW */}
      <AnimatePresence>
        {isChatOpen && (
          <ChatWindow onClose={() => setIsChatOpen(false)} />
        )}
      </AnimatePresence>

    </section>
  );
};

// COMPONENTE INTERNO DEL CHAT
const ChatWindow = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: '¡Hola! 👋 Bienvenido.', sender: 'bot' },
    { id: 2, text: 'Nuestro menú especial de hoy es de $700 MXN por persona. ¿Te gustaría reservar?', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(scrollToBottom, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let botReply = { id: Date.now() + 1, text: '', sender: 'bot' };
      const lowerInput = userMsg.text.toLowerCase();
      
      if (lowerInput.includes('precio') || lowerInput.includes('costo')) {
        botReply.text = 'El costo es de $700 MXN por persona e incluye entrada, plato fuerte y postre.';
      } else if (lowerInput.includes('boda') || lowerInput.includes('evento')) {
        botReply.text = '¡Claro! Manejamos eventos. Déjanos tus datos para cotizarte un paquete a medida.';
      } else if (lowerInput.includes('gracias')) {
        botReply.text = '¡A ti! Estamos para servirte.';
      } else {
        botReply.text = 'Perfecto, tomo nota. ¿Para cuántas personas sería tu visita?';
      }

      setMessages(prev => [...prev, botReply]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 100, scale: 0.9 }}
      className="fixed bottom-0 right-0 md:bottom-6 md:right-6 w-full md:w-[400px] h-[85vh] md:h-[600px] bg-white md:rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-100"
    >
      <div className="bg-gradient-to-r from-amber-500 to-pink-600 p-4 flex items-center justify-between text-white shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-lg">Asistente Virtual</h4>
            <p className="text-xs text-amber-100 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> En línea
            </p>
          </div>
        </div>
        <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <motion.div 
            key={msg.id} 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
              msg.sender === 'user' 
                ? 'bg-gradient-to-r from-amber-500 to-pink-600 text-white rounded-tr-none' 
                : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm flex gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escribe tu mensaje..."
            className="flex-1 bg-gray-100 text-gray-700 px-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-pink-600 text-white p-3 rounded-full hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-pink-200"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuSection;