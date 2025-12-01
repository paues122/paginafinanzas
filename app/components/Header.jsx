"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Users, Star, Utensils, Heart, Shield, Clock, Search } from "lucide-react";

const Header = () => {
  const heroImage = "/encabezado.png"; // Asegúrate de que esta imagen esté en public

  // Variantes de animación para el contenido
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      {/* Estilos globales para variables de color */}
      <style jsx global>{`
        :root {
          --color-terracota: #e07a5f;
          --color-gold: #d4a574;
        }
        .text-terracota {
          color: var(--color-terracota);
        }
      `}</style>

      <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 min-h-screen">
        
        {/* === HERO SECTION (Estilo del Segundo Código) === */}
        <div className="relative w-full h-[400px] md:h-[600px] lg:h-[700px]">
          {/* IMAGEN */}
          <Image
            src={heroImage}
            alt="Alma y Sazón - Experiencias gastronómicas únicas"
            fill
            className="object-cover"
            priority
            quality={95}
            sizes="100vw"
          />

          {/* DEGRADADO (Overlay) */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />

          {/* TEXTO HERO */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pb-20"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-2xl tracking-tight"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, delay: 0.3 }}
            >
              Alma y Sazón
            </motion.h1>

            <motion.p
              className="mt-4 text-xl md:text-3xl text-white/95 font-light tracking-wider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              S.A. de C.V.
            </motion.p>
          </motion.div>
        </div>

        {/* === CONTENIDO DE INFORMACIÓN (Información del Primer Código) === */}
        {/* Usamos margen negativo (-mt) para que la tarjeta suba sobre la imagen */}
        <motion.div 
          className="relative z-10 -mt-24 md:-mt-32 max-w-6xl mx-auto px-4 pb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-16 border-t-4 border-[var(--color-terracota)]">
            
            <div className="text-center space-y-12">

              {/* Descripción Socios */}
              <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-center gap-6 text-lg text-gray-700">
                <div className="p-4 bg-orange-50 rounded-full">
                  <Users className="w-8 h-8 text-terracota" />
                </div>
                <p className="max-w-3xl leading-relaxed">
                  Sociedad Anónima con <strong>4 socios</strong> apasionados por crear experiencias gastronómicas únicas
                  mediante servicios de <strong>desayunos, brunchs y comidas</strong> para eventos inolvidables.
                </p>
              </motion.div>

              <hr className="border-gray-100 w-1/2 mx-auto" />

              {/* Grid Misión y Visión */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Misión */}
                <motion.div variants={itemVariants} className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-2">
                    <Heart className="w-6 h-6 text-terracota" /> Nuestra Misión
                  </h3>
                  <p className="text-lg text-gray-600 italic leading-relaxed px-4">
                    “Brindamos experiencias gastronómicas únicas que combinan sabor, elegancia y calidez para hacer de cada evento un momento inolvidable.”
                  </p>
                </motion.div>

                {/* Visión */}
                <motion.div variants={itemVariants} className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-2">
                    <Search className="w-6 h-6 text-terracota" /> Visión
                  </h3>
                  <p className="text-lg text-gray-600 italic leading-relaxed px-4">
                    “Ser la empresa líder en banquetes de la región, reconocida por nuestra excelencia, puntualidad y atención personalizada.”
                  </p>
                </motion.div>
              </div>

              {/* Sección Valores */}
              <motion.div variants={itemVariants} className="space-y-6 pt-6">
                <h3 className="text-3xl font-bold text-gray-900">Nuestros Valores</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 max-w-4xl mx-auto text-left bg-gray-50 p-8 rounded-2xl">
                  
                  <div className="flex items-start gap-4">
                    <Shield className="w-6 h-6 text-terracota flex-shrink-0 mt-1" />
                    <div>
                      <strong className="block text-gray-900 text-lg">Honestidad</strong>
                      <span className="text-gray-600">Transparencia total en precios y procesos.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Heart className="w-6 h-6 text-terracota flex-shrink-0 mt-1" />
                    <div>
                      <strong className="block text-gray-900 text-lg">Servicio</strong>
                      <span className="text-gray-600">Escuchamos con empatía y superamos expectativas.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Utensils className="w-6 h-6 text-terracota flex-shrink-0 mt-1" />
                    <div>
                      <strong className="block text-gray-900 text-lg">Calidad</strong>
                      <span className="text-gray-600">Excelencia en cada detalle y platillo.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-terracota flex-shrink-0 mt-1" />
                    <div>
                      <strong className="block text-gray-900 text-lg">Compromiso</strong>
                      <span className="text-gray-600">Puntualidad y responsabilidad absoluta.</span>
                    </div>
                  </div>

                </div>
              </motion.div>

              {/* Producto Estrella */}
              <motion.div variants={itemVariants} className="pt-8">
                <div className="inline-flex flex-col items-center gap-3 bg-gradient-to-r from-amber-100 to-orange-100 px-8 py-6 rounded-2xl shadow-inner">
                  <Star className="w-12 h-12 text-yellow-600 animate-pulse" />
                  <p className="text-xl md:text-2xl font-bold text-gray-800">
                    Producto Estrella: <br className="md:hidden"/> 
                    <span className="text-terracota ml-2">Servicio de comida completo para eventos</span>
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Header;