// app/page.tsx

import Navbar from "./components/Navbar"; // 👈 IMPORTA EL NAVBAR
import Header from "./components/Header";
import QuienesSomos from "./components/QuienesSomos";
import MenuSection from "./components/MenuSection";
import Gallery from "./components/Gallery";
import TermsSection from "./components/TermsSection";
import EstructuraLegal from "./components/EstructuraLegal";
import AnalisisMercado from "./components/AnalisisMercado";
import PlanOperaciones from "./components/PlanOperaciones"; 
import PoliticasFinancieras from "./components/PoliticasFinancieras";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* El Navbar va afuera de las secciones para que flote */}
      <Navbar /> 

      {/* SECCIÓN INICIO */}
      <div id="inicio">
        <Header />
      </div>

      <QuienesSomos />

      {/* SECCIÓN MENÚ */}
      <div id="menu">
        <MenuSection />
      </div>

      {/* SECCIÓN GALERÍA */}
      <div id="galeria">
        <Gallery />
      </div>


      {/* SECCIÓN TÉRMINOS */}
      <div id="terminos">
        <TermsSection />
      </div>

        {/* 🛑 NUEVA SECCIÓN DE ESTRUCTURA LEGAL */}
        <div id="legal"> 
          <EstructuraLegal />
        </div>

      <section id="mercado"> {/* <--- ¡Esto es clave para que el botón funcione! */}
        <AnalisisMercado />
      </section>

      {/* SECCIÓN POLÍTICAS FINANCIERAS */}
      <div id="politicas">
        <PoliticasFinancieras />
      </div>

{/* SECCIÓN PLAN DE OPERACIONES */}
      <div id="operaciones">
        <PlanOperaciones />
      </div>
    </div>
  );
}