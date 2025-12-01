'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  Users, 
  Truck, 
  ChefHat, 
  ClipboardCheck, 
  GraduationCap, 
  MapPin, 
  Package,
  MessageCircle, // Iconos para el chat
  X,
  Send,
  Sparkles
} from 'lucide-react';

const PlanOperaciones = () => {
  // Estado para el Chat
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <section id="operaciones" className="py-24 px-4 bg-white overflow-hidden border-t border-gray-100 relative">
      <div className="max-w-7xl mx-auto">

        {/* CABECERA DE LA SECCIÓN */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full mb-6 text-sm font-medium tracking-wide">
            <ClipboardCheck className="w-4 h-4" />
            <span>Excelencia Operativa</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            Plan de Operaciones
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto font-light">
            La maquinaria detrás de cada evento: una estructura jerárquica clara y una logística impecable garantizan el éxito.
          </p>
        </motion.div>

        {/* PARTE 1: ESTRUCTURA ORGANIZACIONAL */}
        <div className="mb-24">
            <h3 className="text-3xl font-serif font-bold text-gray-800 mb-10 text-center md:text-left border-l-4 border-amber-500 pl-4">
              Estructura Organizacional
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <RoleCard 
                    icon={<Briefcase className="text-pink-600" />} 
                    title="Directora General" 
                    desc="Supervisión integral de operaciones, finanzas y atención directa al cliente."
                    highlight
                />
                <RoleCard 
                    icon={<ChefHat className="text-amber-600" />} 
                    title="Chef Principal" 
                    desc="Diseño de menús, coordinación absoluta de la cocina y control estricto de calidad." 
                />
                 <RoleCard 
                    icon={<Truck className="text-blue-600" />} 
                    title="Encargado Logístico" 
                    desc="Coordinación de transporte, tiempos de entrega y montaje del evento." 
                />
                <RoleCard 
                    icon={<ClipboardCheck className="text-purple-600" />} 
                    title="Auxiliar Administrativo" 
                    desc="Gestión de contratos, pagos, facturación y relación con proveedores." 
                />
                 <RoleCard 
                    icon={<Users className="text-green-600" />} 
                    title="Equipo de Cocina (4)" 
                    desc="Preparación de alimentos bajo estándares de tiempo y presentación." 
                />
                 <RoleCard 
                    icon={<Users className="text-gray-600" />} 
                    title="Meseros (8)" 
                    desc="Atención profesional a los comensales durante el transcurso del evento." 
                />
            </div>
        </div>

        {/* PARTE 2: LOGÍSTICA Y RECURSOS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
             <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative h-[500px] rounded-t-full rounded-b-3xl overflow-hidden shadow-2xl"
            >
                <div className="absolute inset-0 bg-black/20 z-10"></div>
                <img 
                    src="https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?q=80&w=2062&auto=format&fit=crop" 
                    alt="Chef emplatando profesionalmente" 
                    className="w-full h-full object-cover"
                />
                 <div className="absolute bottom-8 left-8 z-20 bg-white/90 backdrop-blur px-6 py-4 rounded-2xl shadow-lg max-w-xs">
                    <p className="font-serif font-bold text-gray-900 text-lg">Base Operativa</p>
                    <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                        <MapPin className="w-4 h-4 text-pink-500" /> Celaya, Guanajuato
                    </p>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
            >
                <h3 className="text-3xl font-serif font-bold text-gray-800">
                    Logística y Recursos
                </h3>
                
                <div className="space-y-6">
                    <ResourceItem 
                        title="Transporte Especializado" 
                        text="Vehículos propios y rentados acondicionados para el traslado seguro de alimentos y materiales delicados."
                    />
                    <ResourceItem 
                        title="Equipamiento Completo" 
                        text="Infraestructura propia: estufas industriales, mesas de trabajo, refrigeración, cuchillería profesional, vajilla y mobiliario."
                    />
                    <ResourceItem 
                        title="Control de Inventario" 
                        text="Sistema de control semanal para insumos perecederos y no perecederos, garantizando frescura y reduciendo mermas."
                    />
                </div>
            </motion.div>
        </div>

        {/* PARTE 3: CAPACITACIÓN */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-amber-500 to-pink-600 rounded-3xl p-10 md:p-16 text-white text-center shadow-xl relative overflow-hidden"
        >
            <GraduationCap className="absolute top-[-20px] left-[-20px] w-48 h-48 text-white/10 rotate-12" />
            <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-serif font-bold mb-6">Personal y Capacitación Continua</h3>
                <p className="text-lg text-amber-100 mb-8 max-w-2xl mx-auto">
                    Nuestro equipo se adapta a la magnitud del evento mediante contratación temporal estratégica, siempre bajo cuatro pilares de formación:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    <TrainingPill text="Atención al Cliente" />
                    <TrainingPill text="Higiene de Alimentos" />
                    <TrainingPill text="Protocolo de Servicio" />
                    <TrainingPill text="Incentivos por Desempeño" />
                </div>
            </div>
        </motion.div>

      </div>

      {/* --- BOTÓN FLOTANTE DEL CHAT --- */}
      {!isChatOpen && (
        <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-amber-500 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl cursor-pointer hover:shadow-pink-500/50"
        >
            <MessageCircle className="w-8 h-8" />
            <span className="absolute top-0 right-0 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-green-400 border-2 border-pink-600"></span>
            </span>
        </motion.button>
      )}

      {/* --- VENTANA DE CHAT --- */}
      <AnimatePresence>
        {isChatOpen && (
          <ChatWindow onClose={() => setIsChatOpen(false)} />
        )}
      </AnimatePresence>

    </section>
  );
};

// --- COMPONENTES AUXILIARES ---

const ChatWindow = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: '¡Hola! 👋 Soy tu asistente de Operaciones y Ventas.', sender: 'bot' },
    { id: 2, text: '¿Tienes dudas sobre nuestra logística o te gustaría cotizar un evento?', sender: 'bot' }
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
      
      if (lowerInput.includes('precio') || lowerInput.includes('cotiza')) {
        botReply.text = 'Claro, para cotizar necesitamos saber fecha, lugar y número de invitados. ¿Podrías darme esos datos?';
      } else if (lowerInput.includes('menu') || lowerInput.includes('comida')) {
        botReply.text = 'Manejamos desde cocina internacional hasta antojitos mexicanos gourmet. ¿Qué estilo buscas?';
      } else {
        botReply.text = '¡Entendido! Un asesor humano revisará tu mensaje y te contactará en breve para darte atención personalizada.';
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

const RoleCard = ({ icon, title, desc, highlight }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className={`p-6 rounded-2xl border transition-all ${highlight ? 'bg-gray-50 border-amber-200 shadow-md' : 'bg-white border-gray-100 hover:shadow-lg'}`}
    >
        <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-white rounded-full shadow-sm border border-gray-100">{icon}</div>
            <h4 className="font-bold text-gray-900">{title}</h4>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
    </motion.div>
);

const ResourceItem = ({ title, text }) => (
    <div className="flex gap-4">
        <div className="mt-1">
            <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
            <div className="w-0.5 h-full bg-gray-100 mx-auto mt-1"></div>
        </div>
        <div>
            <h4 className="font-bold text-gray-800 text-lg mb-1">{title}</h4>
            <p className="text-gray-600">{text}</p>
        </div>
    </div>
);

const TrainingPill = ({ text }) => (
    <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-xl py-3 px-4 font-medium text-sm">
        {text}
    </div>
);

export default PlanOperaciones;