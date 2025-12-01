'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  MapPin, 
  Leaf, 
  Heart, 
  ChefHat, 
  Sparkles, 
  Settings, 
  Target 
} from 'lucide-react';

const AnalisisMercado = () => {
  return (
    <section className="py-24 px-4 bg-gray-50 overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto">

        {/* Título principal de la sección */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-pink-600 text-white px-6 py-3 rounded-full shadow-lg mb-6">
            <TrendingUp className="w-6 h-6" />
            <span className="font-bold text-lg">Visión Estratégica</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Análisis de Mercado
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Entendemos nuestro entorno para ofrecer experiencias que superan las expectativas actuales.
          </p>
        </motion.div>

        {/* Bloque: Situación Actual + Imagen */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          
          {/* Columna de Texto */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Situación Actual */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                <MapPin className="text-amber-500 w-6 h-6" />
                Situación Actual
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                En <strong>Celaya y municipios cercanos</strong> existe una demanda activa y validada; los clientes están acostumbrados a contratar servicios de banquetes y catering.
              </p>
              <p className="text-gray-600 leading-relaxed">
                El mercado ofrece diversidad de precios: desde proveedores accesibles con servicios básicos hasta opciones sofisticadas con menús premium y vajilla de lujo.
              </p>
            </div>

            {/* Segmentación (Insertada aquí para flujo visual) */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                <Target className="text-pink-600 w-6 h-6" />
                Segmentación Geográfica
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="w-2 h-2 mt-2 bg-pink-500 rounded-full flex-shrink-0" />
                  <span><strong>Ubicación:</strong> Celaya, Guanajuato y municipios cercanos.</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="w-2 h-2 mt-2 bg-pink-500 rounded-full flex-shrink-0" />
                  <span><strong>Cobertura:</strong> Local y regional (eventos en salones, jardines o domicilios).</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Columna de Imagen */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-full min-h-[400px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-pink-600 rounded-3xl transform rotate-3 opacity-20 blur-lg"></div>
            <img 
              src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop" 
              alt="Catering elegante evento" 
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-white"
            />
          </motion.div>
        </div>

        {/* Título Sección Tendencias */}
        <div className="text-center mb-10">
          <h3 className="text-3xl font-bold text-gray-900">Tendencias del Mercado</h3>
          <p className="text-gray-500 mt-2">Adaptamos nuestra oferta a lo que el mundo actual exige</p>
        </div>

        {/* Grid de Tendencias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Sostenibilidad */}
          <TrendCard 
            icon={<Leaf className="w-8 h-8 text-green-500" />}
            title="Sostenibilidad y Local"
            desc="Uso de ingredientes de la región y de temporada. Evitamos plásticos y reducimos desperdicios."
          />

          {/* Card 2: Saludables */}
          <TrendCard 
            icon={<Heart className="w-8 h-8 text-red-500" />}
            title="Opciones Saludables"
            desc="Dietas especiales (vegetarianas, veganas, sin gluten) y platillos con enfoque en nutrición ligera."
          />

          {/* Card 3: Experiencias */}
          <TrendCard 
            icon={<ChefHat className="w-8 h-8 text-amber-500" />}
            title="Experiencias Interactivas"
            desc="Estaciones de comida en vivo, barras de postres y coctelería donde el invitado participa."
          />

           {/* Card 4: Creatividad */}
           <TrendCard 
            icon={<Sparkles className="w-8 h-8 text-purple-500" />}
            title="Presentación Creativa"
            desc="Mesas dulces y detalles visuales estéticos que generan valor 'instagrameable'."
          />

           {/* Card 5: Personalización */}
           <TrendCard 
            icon={<Settings className="w-8 h-8 text-blue-500" />}
            title="Personalización Total"
            desc="Paquetería flexible donde el cliente elige y adapta cada opción a su gusto."
          />
        </div>

      </div>
    </section>
  );
};

// Componente auxiliar para las tarjetas de tendencias
const TrendCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300"
  >
    <div className="bg-gray-50 w-14 h-14 rounded-full flex items-center justify-center mb-4">
      {icon}
    </div>
    <h4 className="text-xl font-bold text-gray-800 mb-2">{title}</h4>
    <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

export default AnalisisMercado;