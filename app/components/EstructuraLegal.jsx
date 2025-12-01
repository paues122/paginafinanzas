// components/EstructuraLegal.jsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Gavel, Scale, Handshake, Briefcase, CheckCircle } from 'lucide-react';

const EstructuraLegal = () => {
  return (
    // Usa un fondo que contraste con la sección anterior/siguiente, similar al estilo que usas.
    <section className="py-24 px-4 bg-white overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto">

        {/* Título principal */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          {/* Tag con el color de tu marca (Ámbar/Rosa) */}
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-pink-600 text-white px-6 py-3 rounded-full shadow-lg mb-6">
            <Gavel className="w-6 h-6" />
            <span className="font-bold text-lg">Marco Corporativo</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Estructura Legal y Societaria
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            La solidez de nuestro negocio se basa en una figura jurídica que garantiza transparencia y crecimiento.
          </p>
        </motion.div>

        {/* Contenido de la Estructura Legal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-w-4xl mx-auto p-8 md:p-12 lg:p-16"
        >
            <div className="flex items-center gap-6 mb-8 border-b pb-6 border-gray-100">
                <Scale className="w-16 h-16 text-amber-500 flex-shrink-0" />
                <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                    Alma y Sazón S.A. de C.V.
                </h3>
            </div>
            
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Alma y Sazón S.A. de C.V. se constituye como una **Sociedad Anónima de Capital
                Variable**, figura jurídica regulada por la Ley General de Sociedades Mercantiles
                (LGSM). Esta estructura permite limitar la responsabilidad de los socios al monto de
                sus aportaciones, facilitar la entrada de nuevos inversionistas y ofrecer credibilidad ante
                clientes y proveedores.
            </p>

            {/* Ventajas - Estilo de lista destacada */}
            <div className="bg-gradient-to-r from-amber-50 to-pink-50 p-6 md:p-8 rounded-2xl border border-pink-100">
                <div className="flex items-center gap-4 mb-6">
                    <Handshake className="w-8 h-8 text-pink-600" />
                    <h4 className="text-2xl font-bold text-gray-800">Ventajas de la S.A. de C.V.</h4>
                </div>
                <ul className="space-y-4 text-gray-700">
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0" />
                        <span><strong>Responsabilidad limitada:</strong> Los socios limitan su riesgo al monto de sus aportaciones.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0" />
                        <span><strong>Facilidad para transmitir acciones:</strong> Simplifica la reestructuración interna y la venta de participación.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0" />
                        <span><strong>Escalabilidad:</strong> Permite futuras rondas de inversión y aumento de capital variable.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-pink-500 mt-1 flex-shrink-0" />
                        <span><strong>Imagen corporativa sólida:</strong> Ofrece mayor formalidad y confianza a nivel comercial y financiero.</span>
                    </li>
                </ul>
            </div>
            
        </motion.div>

      </div>
    </section>
  );
};

export default EstructuraLegal;