'use client'; // ← ¡OBLIGATORIO en Next.js App Router!

import React, { useState, useEffect, useRef } from 'react';

const ElementInspector = ({ children, buttonPosition = 'top-right' }) => {
  const [isInspecting, setIsInspecting] = useState(false);
  const [hoveredElement, setHoveredElement] = useState(null);
  const [selectedElement, setSelectedElement] = useState(null);
  const [showAIInput, setShowAIInput] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const originalStyles = useRef(new Map());
  const panelRef = useRef(null);

  // === Limpieza al desmontar ===
  useEffect(() => {
    return () => {
      document.body.style.cursor = 'default';
      if (hoveredElement) {
        hoveredElement.style.outline = '';
        hoveredElement.style.backgroundColor = '';
      }
    };
  }, []);

  // === Modo inspección: hover + click ===
  useEffect(() => {
    if (!isInspecting) return;

    const handleMouseOver = (e) => {
      if (e.target.closest('[data-inspector-ui]')) return;
      e.stopPropagation();
      setHoveredElement(e.target);

      e.target.style.outline = '3px solid #3b82f6';
      e.target.style.outlineOffset = '2px';
      e.target.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
    };

    const handleMouseOut = (e) => {
      if (e.target.closest('[data-inspector-ui]')) return;
      e.stopPropagation();
      if (hoveredElement) {
        hoveredElement.style.outline = '';
        hoveredElement.style.backgroundColor = '';
      }
      setHoveredElement(null);
    };

    const handleClick = (e) => {
      if (e.target.closest('[data-inspector-ui]')) return;
      e.preventDefault();
      e.stopPropagation();

      // Guardar estilos originales
      const el = e.target;
      const styles = window.getComputedStyle(el);
      originalStyles.current.set(el, {
        color: styles.color,
        backgroundColor: styles.backgroundColor,
        fontSize: styles.fontSize,
        fontWeight: styles.fontWeight,
        padding: styles.padding,
        margin: styles.margin,
        borderRadius: styles.borderRadius,
        border: styles.border,
        textContent: el.textContent,
        display: styles.display,
        textAlign: styles.textAlign,
      });

      setSelectedElement(el);
      setIsInspecting(false);
      setShowAIInput(true);
      setAiPrompt('');
    };

    document.addEventListener('mouseover', handleMouseOver, true);
    document.addEventListener('mouseout', handleMouseOut, true);
    document.addEventListener('click', handleClick, true);
    document.body.style.cursor = 'crosshair';

    return () => {
      document.removeEventListener('mouseover', handleMouseOver, true);
      document.removeEventListener('mouseout', handleMouseOut, true);
      document.removeEventListener('click', handleClick, true);
      document.body.style.cursor = 'default';
      if (hoveredElement) {
        hoveredElement.style.outline = '';
        hoveredElement.style.backgroundColor = '';
      }
    };
  }, [isInspecting, hoveredElement]);

  // === Resaltar elemento seleccionado ===
  useEffect(() => {
    if (selectedElement && showAIInput) {
      selectedElement.style.outline = '3px solid #10b981';
      selectedElement.style.outlineOffset = '2px';
      selectedElement.style.boxShadow = '0 0 0 6px rgba(16, 185, 129, 0.2)';
    }
  }, [selectedElement, showAIInput]);

  // === Posicionar panel AI correctamente (incluso con scroll) ===
  useEffect(() => {
    if (!showAIInput || !selectedElement || !panelRef.current) return;

    const updatePosition = () => {
      if (!panelRef.current || !selectedElement) return;

      const rect = selectedElement.getBoundingClientRect();
      const panel = panelRef.current;
      const panelWidth = 340;
      const panelHeight = 70;
      const gap = 12;

      let top = rect.bottom + gap;
      let left = rect.left + rect.width / 2 - panelWidth / 2;

      // Ajustar si se sale de la pantalla
      if (top + panelHeight > window.innerHeight) {
        top = rect.top - panelHeight - gap;
      }
      if (left < 10) left = 10;
      if (left + panelWidth > window.innerWidth - 10) {
        left = window.innerWidth - panelWidth - 10;
      }
      if (top < 10) top = 10;

      panel.style.top = `${window.scrollY + top}px`;
      panel.style.left = `${left}px`;
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [showAIInput, selectedElement]);

  // === Procesar comando de IA ===
  const processAIRequest = async () => {
    if (!aiPrompt.trim() || !selectedElement) return;

    setIsProcessing(true);
    const prompt = aiPrompt.toLowerCase().trim();

    // Cambiar texto
    if (prompt.includes('cambiar texto') || prompt.includes('texto a ') || prompt.includes('pon')) {
      const match = prompt.match(/(texto a |pon |cambiar a )["']?([^"']+)["']?/);
      if (match) selectedElement.textContent = match[2];
    }

    // Colores
    if (prompt.includes('rojo')) selectedElement.style.color = '#ef4444';
    if (prompt.includes('azul')) selectedElement.style.color = '#3b82f6';
    if (prompt.includes('verde')) selectedElement.style.color = '#10b981';
    if (prompt.includes('blanco')) selectedElement.style.color = '#ffffff';
    if (prompt.includes('negro')) selectedElement.style.color = '#000000';

    // Fondo
    if (prompt.includes('fondo rojo')) selectedElement.style.backgroundColor = '#fee2e2';
    if (prompt.includes('fondo azul')) selectedElement.style.backgroundColor = '#dbeafe';
    if (prompt.includes('fondo verde')) selectedElement.style.backgroundColor = '#d1fae5';

    // Tamaño texto
    if (prompt.includes('más grande') || prompt.includes('grande')) {
      const size = parseInt(window.getComputedStyle(selectedElement).fontSize) || 16;
      selectedElement.style.fontSize = `${size + 6}px`;
    }
    if (prompt.includes('más pequeño') || prompt.includes('pequeño')) {
      const size = parseInt(window.getComputedStyle(selectedElement).fontSize) || 16;
      selectedElement.style.fontSize = `${Math.max(12, size - 4)}px`;
    }

    // Negrita
    if (prompt.includes('negrita') || prompt.includes('bold')) {
      selectedElement.style.fontWeight = '700';
    }

    // Centrar
    if (prompt.includes('centrar') || prompt.includes('centro')) {
      selectedElement.style.textAlign = 'center';
    }

    // Ocultar
    if (prompt.includes('ocultar') || prompt.includes('esconder')) {
      selectedElement.style.opacity = '0.3';
      selectedElement.style.pointerEvents = 'none';
    }

    setIsProcessing(false);
    setAiPrompt('');
  };

  const closeAIInput = () => {
    if (selectedElement) {
      selectedElement.style.outline = '';
      selectedElement.style.boxShadow = '';
    }
    setShowAIInput(false);
    setSelectedElement(null);
    setAiPrompt('');
  };

  const getPositionClasses = () => {
    switch (buttonPosition) {
      case 'top-left': return 'top-6 left-6';
      case 'top-right': return 'top-6 right-6';
      case 'bottom-left': return 'bottom-6 left-6';
      case 'bottom-right': return 'bottom-6 right-6';
      default: return 'top-6 right-6';
    }
  };

  return (
    <>
      {children}

      {/* Botón activar inspector */}
      <button
        onClick={() => setIsInspecting(!isInspecting)}
        className={`fixed ${getPositionClasses()} z-50 w-14 h-14 bg-black text-white rounded-full shadow-2xl flex items-center justify-center text-2xl font-bold hover:bg-gray-800 transition-all ${isInspecting ? 'ring-4 ring-green-400' : ''}`}
        title="Activar Inspector de Elementos (IA)"
        data-inspector-ui
      >
        {isInspecting ? 'ON' : 'AI'}
      </button>

      {/* Panel de IA flotante */}
      {showAIInput && (
        <div
          ref={panelRef}
          data-inspector-ui
          className="fixed z-50 bg-white border-2 border-gray-300 rounded-xl shadow-2xl flex items-center gap-3 p-4"
          style={{ minWidth: '340px' }}
        >
          <button onClick={closeAIInput} className="text-gray-500 hover:text-gray-700">
            X
          </button>
          <input
            type="text"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), processAIRequest())}
            placeholder="Ej: hazlo más grande, ponlo en verde, cambia texto a '¡Reserva ya!'"
            className="flex-1 px-3 py-2 text-base border-0 focus:outline-none"
            autoFocus
          />
          <button
            onClick={processAIRequest}
            disabled={isProcessing || !aiPrompt.trim()}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
          >
            {isProcessing ? '...' : 'Go'}
          </button>
        </div>
      )}
    </>
  );
};

export default ElementInspector;