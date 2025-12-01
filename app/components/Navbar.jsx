"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Utensils, 
  Image as ImageIcon, 
  DollarSign, 
  Menu, 
  X, 
  FileText, 
  Users, 
  Gavel,
  TrendingUp,
  Briefcase 
} from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Detectar Scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tus enlaces actualizados
  const navLinks = [
    { name: "Inicio", href: "#inicio", icon: <Home className="w-4 h-4" /> },
    { name: "Quiénes Somos", href: "#quienes-somos", icon: <Users className="w-4 h-4" /> },
    { name: "Menú", href: "#menu", icon: <Utensils className="w-4 h-4" /> },
    { name: "Galería", href: "#galeria", icon: <ImageIcon className="w-4 h-4" /> },
    { name: "Términos", href: "#terminos", icon: <FileText className="w-4 h-4" /> },
    { name: "Legal", href: "#legal", icon: <Gavel className="w-4 h-4" /> },
    { name: "Mercado", href: "#mercado", icon: <TrendingUp className="w-4 h-4" /> },
    { name: "Políticas", href: "#politicas", icon: <Briefcase className="w-4 h-4" /> }, // Acorté "Políticas Financieras" // Acorté "Análisis de Mercado" a "Mercado" para espacio
    { name: "Operaciones", href: "#operaciones", icon: <Briefcase className="w-4 h-4" /> }, // Acorté "Plan de Operaciones"
    
  ];

  // Lógica de visualización
  const isHomePage = pathname === "/";
  const isTransparent = isHomePage && !isScrolled;
  const getCurrentHash = () => typeof window !== 'undefined' ? window.location.hash : '';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isTransparent
            ? "bg-transparent border-transparent py-5"
            : "bg-white/90 backdrop-blur-md shadow-lg border-gray-100 py-3"
        }`}
      >
        {/* CAMBIO 1: Usamos w-full y px-4 a px-8 para dar espacio a los lados */}
        <div className="w-full px-4 md:px-8 flex items-center justify-between">
          
          {/* LOGO */}
          <Link href="#inicio" className="flex items-center gap-3 group shrink-0">
            <div className={`w-10 h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 ${
                isTransparent && !isScrolled ? "bg-white/20 backdrop-blur-sm" : "bg-gradient-to-br from-amber-500 to-pink-600"
            }`}>
              <Utensils className={`w-6 h-6 ${isTransparent && !isScrolled ? "text-white" : "text-white"}`} />
            </div>
            
            <div className="flex flex-col">
              <h1 className={`text-xl md:text-2xl font-bold tracking-tight ${isTransparent ? "text-white" : "text-gray-900"}`}>
                Alma y <span className={isTransparent ? "text-amber-200" : "text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-pink-600"}>Sazón</span>
              </h1>
            </div>
          </Link>

          {/* MENÚ ESCRITORIO */}
          {/* CAMBIO 2: 'hidden xl:flex' oculta el menú largo en laptops pequeñas y muestra hamburguesa */}
          <nav className="hidden xl:flex items-center gap-1"> 
            {navLinks.map((link) => {
              const isActive = getCurrentHash() === link.href;
              
              // CAMBIO 3: px-3 en vez de px-5 para ahorrar espacio horizontal
              let buttonClass = "flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap";
              
              if (isActive) {
                buttonClass += " bg-gradient-to-r from-amber-500 to-pink-600 text-white shadow-md transform hover:-translate-y-0.5";
              } else if (isTransparent) {
                buttonClass += " text-white/90 hover:bg-white/20 hover:text-white";
              } else {
                buttonClass += " text-gray-600 hover:bg-gray-100 hover:text-amber-600";
              }

              return (
                <Link key={link.name} href={link.href} className={buttonClass}>
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* BOTÓN MÓVIL (Se muestra ahora en pantallas < xl) */}
          <button
            className={`xl:hidden p-2 rounded-lg transition-colors ${
               isTransparent ? "text-white hover:bg-white/20" : "text-gray-700 hover:bg-gray-100"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* MENÚ MÓVIL DESPLEGABLE */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[70px] left-0 right-0 bg-white z-40 border-t border-gray-100 shadow-xl xl:hidden overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <ul className="flex flex-col p-6 space-y-2">
              {navLinks.map((link) => {
                 const isActive = getCurrentHash() === link.href;
                 return (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)} 
                      className={`flex items-center gap-4 px-6 py-4 rounded-xl transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-amber-500 to-pink-600 text-white shadow-lg"
                          : "text-gray-700 hover:bg-gray-50 hover:text-amber-600"
                      }`}
                    >
                      <div className={`${isActive ? "text-white" : "text-amber-500"}`}>
                        {link.icon}
                      </div>
                      <span className="font-medium">{link.name}</span>
                    </Link>
                  </li>
                 );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;