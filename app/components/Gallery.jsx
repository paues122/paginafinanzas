'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Utensils, 
  Camera, 
  DollarSign, 
  TrendingUp, 
  Calculator, 
  Users, 
  CheckCircle 
} from 'lucide-react';
import Image from 'next/image';

const GalleryAndPricing = () => {
  // --- DATOS DE LA GALERÍA ---
  const events = [
    {
      id: 1,
      title: 'Boda Estelar',
      description: 'Un banquete de ensueño con filetes jugosos y postres que derriten corazones.',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop',
      alt: 'Boda elegante con decoración floral y mesa servida'
    },
    {
      id: 2,
      title: 'Cumpleaños Corporativo',
      description: 'Brunch épico con ensaladas frescas y salmones ahumados que fueron el hit del día.',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop',
      alt: 'Evento corporativo con mesas largas y comida gourmet'
    },
    {
      id: 3,
      title: 'Conferencia Anual',
      description: 'Comida ejecutiva con cremas suaves y tartas que cerraron con broche de oro.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
      alt: 'Conferencia con catering de alta calidad'
    },
    {
      id: 4,
      title: 'Fiesta Familiar',
      description: 'Menú completo con bebidas refrescantes y platos que unieron a toda la familia.',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&h=600&fit=crop',
      alt: 'Celebración familiar con comida casera y ambiente cálido'
    },
    {
      id: 5,
      title: 'Evento Social',
      description: 'Brunch vibrante con opciones para todos los gustos, puro sabor y alegría.',
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&h=600&fit=crop',
      alt: 'Pastelería fina en evento social'
    },
    {
      id: 6,
      title: 'Cena de Gala',
      description: 'Servicio premium con vinos selectos y postres que dejaron a todos sin palabras.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
      alt: 'Cena de gala con iluminación elegante y platos finos'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    // FUSIONAMOS EL FONDO: De rosados/ámbar (comida) a verdes (dinero)
    <section className="py-24 px-4 bg-gradient-to-b from-purple-50 via-amber-50 to-emerald-50 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* ==================== PARTE 1: GALERÍA ==================== */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Galería de Eventos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Cada plato cuenta una historia. Mira lo que hemos creado para nuestros clientes.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {events.map((event) => (
              <motion.article
                key={event.id}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div className="flex items-center gap-3 text-white">
                      <Camera className="w-6 h-6" />
                      <span className="font-semibold text-lg">Ver más fotos</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="w-5 h-5 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {event.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                    <Utensils className="w-5 h-5" />
                    <span>Servicio completo • Personalizado</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* ==================== PARTE 2: PRECIOS Y TRANSPARENCIA ==================== */}
        
        {/* Separador visual opcional */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent opacity-50"></div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-full shadow-lg mb-6">
              <DollarSign className="w-6 h-6" />
              <span className="font-bold text-lg">Precios Transparentes</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Inversión que lo vale 
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sabemos que los números importan. Aquí tienes el desglose exacto de nuestro menú de <strong>$700 MXN</strong>.
            </p>
          </motion.div>

          {/* Tarjeta de Precios */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden max-w-5xl mx-auto"
          >
            <div className="p-8 md:p-16">

              {/* Precio de venta */}
              <motion.div
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100 }}
                className="text-center mb-12 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-3xl p-10 shadow-lg relative overflow-hidden"
              >
                {/* Decoración de fondo */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
                
                <DollarSign className="w-16 h-16 mx-auto mb-4" />
                <p className="text-2xl font-light opacity-95">Precio de Venta por Persona</p>
                <p className="text-6xl md:text-7xl font-bold mt-4">
                  $700 <span className="text-3xl font-normal">MXN</span>
                </p>
                <p className="text-lg mt-4 opacity-90">Incluye: Entrada, Plato Fuerte, Postre y Bebidas</p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-10">

                {/* Columna: Costos */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-gray-50 to-emerald-50 rounded-2xl p-8 border border-emerald-200"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <Calculator className="w-10 h-10 text-emerald-600" />
                    <h3 className="text-2xl font-bold text-gray-900">Costo Variable</h3>
                  </div>
                  <p className="text-4xl font-bold text-emerald-600 mb-6">$380 MXN</p>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-gray-700 border-b border-gray-200 pb-2">
                      <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500"/> Ingredientes</span>
                      <span className="font-bold">$270</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-700 border-b border-gray-200 pb-2">
                      <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500"/> Empaques/Desechables</span>
                      <span className="font-bold">$30</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-700">
                      <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500"/> Mano de Obra</span>
                      <span className="font-bold">$80</span>
                    </div>
                  </div>
                </motion.div>

                {/* Columna: Ganancia */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-8 shadow-xl flex flex-col justify-center relative overflow-hidden"
                >
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl translate-x-10 translate-y-10"></div>

                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <TrendingUp className="w-12 h-12" />
                    <h3 className="text-3xl font-bold">Margen Bruto</h3>
                  </div>
                  <p className="text-6xl font-bold mb-2 relative z-10">
                    $320 <span className="text-2xl font-normal">MXN</span>
                  </p>
                  <p className="text-emerald-100 text-lg mb-6 relative z-10">Por cada menú vendido</p>

                  <div className="mt-auto bg-white/10 rounded-xl p-4 backdrop-blur-sm relative z-10">
                    <div className="flex items-center gap-3">
                      <Users className="w-8 h-8 text-yellow-300" />
                      <div>
                        <p className="text-sm opacity-90">Ejemplo: Evento 100 personas</p>
                        <p className="text-2xl font-bold text-yellow-300">$32,000 MXN</p>
                        <p className="text-xs opacity-75">(Utilidad antes de costos fijos)</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

              </div>

              {/* Footer de la tarjeta */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="text-center mt-12 pt-10 border-t-2 border-dashed border-emerald-200"
              >
                <p className="text-2xl font-bold text-gray-800 mb-2">
                  Claridad total para tu tranquilidad.
                </p>
                <p className="text-lg text-gray-600">
                  Sin letras chiquitas. Solo calidad superior y negocios justos.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default GalleryAndPricing;