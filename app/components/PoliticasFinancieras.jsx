'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ScrollText, 
  CreditCard, 
  HandCoins, 
  TrendingUp, 
  AlertCircle, 
  BellRing, 
  Phone, 
  MailWarning, 
  Gavel,
  Clock,
  CheckCircle2
} from 'lucide-react';

const PoliticasFinancieras = () => {
  return (
    <section className="py-24 px-4 bg-slate-50 overflow-hidden border-t border-gray-200 relative">
      <div className="max-w-7xl mx-auto">

        {/* CABECERA */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-blue-900 text-blue-100 px-4 py-2 rounded-full mb-6 text-sm font-medium tracking-wide shadow-md">
            <HandCoins className="w-4 h-4 text-amber-400" />
            <span>Transparencia y Claridad</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            Políticas Financieras y de Cobranza
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            Establecemos bases claras para una relación comercial sana, garantizando el compromiso mutuo y la viabilidad de tu evento.
          </p>
        </motion.div>

        {/* SECCIÓN 1: BASES DEL CONTRATO (Imagen + Texto Principal) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            {/* Columna de Texto Principal */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-blue-100 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10"></div>
                <h3 className="text-3xl font-serif font-bold text-blue-900 mb-8 flex items-center gap-3">
                    <ScrollText className="w-8 h-8 text-amber-500" />
                    Bases de Contratación
                </h3>
                
                <div className="space-y-6 text-gray-700">
                    <PolicyPoint 
                        icon={<CreditCard className="text-blue-600" />}
                        title="Anticipo Requerido"
                        text="Se requiere un **anticipo del 60%** del costo total al momento de reservar para bloquear la fecha y comenzar la logística."
                    />
                     <PolicyPoint 
                        icon={<ScrollText className="text-blue-600" />}
                        title="Contrato Obligatorio"
                        text="Todo servicio requiere un contrato firmado que especifique plazos, montos, penalizaciones y descuentos acordados."
                    />
                    <PolicyPoint 
                        icon={<Clock className="text-blue-600" />}
                        title="Plazo Máximo de Crédito"
                        text="El saldo restante (hasta el 40%) debe liquidarse máximo **1 mes después del evento**."
                    />
                </div>
            </motion.div>

             {/* Nueva Imagen: Profesional/Financiera */}
             <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
            >
                <div className="absolute inset-0 bg-blue-900/30 mix-blend-multiply z-10"></div>
                <img 
                    src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop" 
                    alt="Firma de contrato y planificación financiera" 
                    className="w-full h-full object-cover"
                />
                 <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-blue-900 to-transparent z-20">
                    <p className="text-white font-serif text-xl font-bold">Compromiso Mutuo</p>
                    <p className="text-blue-200 text-sm">Tu tranquilidad está garantizada por escrito.</p>
                </div>
            </motion.div>
        </div>

        {/* SECCIÓN 2: INCENTIVOS VS PENALIZACIONES (Tarjetas de Contraste) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            {/* Tarjeta de Incentivo (Verde/Dorado) */}
            <motion.div 
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-emerald-50 to-teal-100 p-8 rounded-3xl border border-emerald-200 shadow-lg"
            >
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-4 bg-emerald-500 text-white rounded-2xl shadow-md">
                        <TrendingUp className="w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="text-2xl font-serif font-bold text-emerald-900">Incentivo por Pronto Pago</h4>
                        <p className="text-emerald-700 text-sm">Premia tu puntualidad</p>
                    </div>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                    Obtén un <span className="font-bold text-emerald-600 bg-emerald-100 px-2 rounded">Descuento del 3%</span> sobre el saldo pendiente si liquidas dentro de los primeros **10 días** posteriores al evento.
                </p>
            </motion.div>

            {/* Tarjeta de Penalización (Roja/Naranja) */}
             <motion.div 
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-rose-50 to-orange-100 p-8 rounded-3xl border border-rose-200 shadow-lg"
            >
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-4 bg-rose-500 text-white rounded-2xl shadow-md">
                        <AlertCircle className="w-8 h-8" />
                    </div>
                    <div>
                        <h4 className="text-2xl font-serif font-bold text-rose-900">Penalización por Retraso</h4>
                        <p className="text-rose-700 text-sm">Evita cargos adicionales</p>
                    </div>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                    Se aplicará un <span className="font-bold text-rose-600 bg-rose-100 px-2 rounded">Interés moratorio del 2% mensual</span> sobre el saldo vencido a partir del día siguiente a la fecha límite de pago.
                </p>
            </motion.div>
        </div>

        {/* SECCIÓN 3: LÍNEA DE TIEMPO DE SEGUIMIENTO */}
        <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-gray-100">
            <h3 className="text-3xl font-serif font-bold text-center text-gray-900 mb-12">
                Proceso de Seguimiento y Cobranza
            </h3>
            
            <div className="relative max-w-4xl mx-auto">
                {/* Línea conectora vertical */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-blue-100 -ml-0.5 md:transform md:-translate-x-1/2"></div>

                <TimelineItem 
                    icon={<BellRing className="text-blue-500" />}
                    bg="bg-blue-500"
                    title="1. Recordatorio Preventivo"
                    time="5 días antes del vencimiento"
                    desc="Enviamos un mensaje amigable recordando la fecha próxima de pago del saldo pendiente."
                    side="left"
                />
                 <TimelineItem 
                    icon={<Phone className="text-amber-500" />}
                    bg="bg-amber-500"
                    title="2. Gestión al Vencimiento"
                    time="Día del vencimiento"
                    desc="Contacto directo (telefónico o mensaje) para confirmar el pago o acordar la logística de liquidación."
                    side="right"
                />
                <TimelineItem 
                    icon={<MailWarning className="text-orange-500" />}
                    bg="bg-orange-500"
                    title="3. Notificación Formal"
                    time="10 días post-vencimiento"
                    desc="Envío de carta formal solicitando la liquidación inmediata. Se pierde el derecho al incentivo."
                    side="left"
                />
                 <TimelineItem 
                    icon={<Clock className="text-rose-500" />}
                    bg="bg-rose-500"
                    title="4. Última Instancia (Prórroga)"
                    time="+ 5 días hábiles extra"
                    desc="Se puede ofrecer una única extensión de 5 días, aplicando inmediatamente la penalización del 2%."
                    side="right"
                />
                 <TimelineItem 
                    icon={<Gavel className="text-red-700" />}
                    bg="bg-red-700"
                    title="5. Escalación Legal"
                    time="Después de 30 días de retraso"
                    desc="El caso se transfiere a una agencia de cobranza o asesor legal externo para su recuperación."
                    side="left"
                    isLast
                />
            </div>
        </div>

      </div>
    </section>
  );
};

// --- Componentes Auxiliares ---

const PolicyPoint = ({ icon, title, text }) => (
    <div className="flex gap-4 items-start">
        <div className="p-2 bg-blue-50 rounded-lg mt-1 shrink-0">{icon}</div>
        <div>
            <h5 className="text-xl font-bold text-gray-800 mb-2">{title}</h5>
            {/* Usamos dangerouslySetInnerHTML para permitir negritas en el texto */}
            <p className="text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        </div>
    </div>
);

const TimelineItem = ({ icon, bg, title, time, desc, side, isLast }) => {
    const isLeft = side === 'left';
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            className={`relative flex items-center gap-8 mb-12 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} ${isLast ? 'mb-0' : ''}`}
        >
            {/* Icono Central */}
            <div className={`absolute left-8 md:left-1/2 transform -translate-x-1/2 w-16 h-16 ${bg} rounded-full flex items-center justify-center shadow-lg z-10 border-4 border-white`}>
                <div className="text-white w-8 h-8">{icon}</div>
            </div>

            {/* Contenido de la tarjeta */}
            <div className={`ml-24 md:ml-0 w-full md:w-1/2 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3 ${bg}`}>{time}</span>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{title}</h4>
                    <p className="text-gray-600">{desc}</p>
                </div>
            </div>
        </motion.div>
    );
}

export default PoliticasFinancieras;