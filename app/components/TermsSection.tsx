"use client";

import React from "react";
import { motion } from "framer-motion"; // 👈 ¡ESTA ES LA LÍNEA QUE FALTABA!

const TermsSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Título animado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900">Términos y Condiciones</h2>
          <div className="w-24 h-1 bg-terracota mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Contenido */}
        <div className="grid md:grid-cols-2 gap-8 text-gray-700">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <h3 className="font-bold text-xl mb-3 text-gray-900">Reservaciones</h3>
            <p>Se requiere un anticipo del 50% para confirmar cualquier fecha. El resto deberá liquidarse 48 horas antes del evento sin excepción.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <h3 className="font-bold text-xl mb-3 text-gray-900">Cancelaciones</h3>
            <p>Cancelaciones con menos de 15 días de anticipación no son reembolsables debido a la compra de insumos y reserva de personal.</p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default TermsSection;