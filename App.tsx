import React from 'react';
import { Calculator } from './components/Calculator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-10 text-center md:text-left md:flex md:items-center md:justify-between border-b border-gray-200 pb-6">
          <div className="flex items-center justify-center md:justify-start mb-4 md:mb-0">
            {/* Logo Placeholder - 3G Aceros Style */}
            <div className="flex items-center space-x-3">
               <div className="h-12 w-12 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden shrink-0 shadow-sm relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-400"></div>
                  <span className="relative font-black text-gray-700 text-lg z-10">3G</span>
               </div>
               <div>
                 <h1 className="text-2xl font-extrabold tracking-tight text-brand-dark">
                   3G <span className="text-brand-accent">ACEROS</span>
                 </h1>
                 <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">Soluciones en Acero y Construcción</p>
               </div>
            </div>
          </div>
          <div className="text-center md:text-right">
             <h2 className="text-lg font-bold text-gray-800">Calculadora de Pendientes</h2>
             <p className="text-sm text-gray-500">Herramienta Técnica Oficial</p>
          </div>
        </header>

        {/* Main Content */}
        <main>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-1 md:p-2">
            <div className="bg-gray-50/50 rounded-xl p-4 md:p-8">
              <div className="max-w-3xl mx-auto text-center mb-8">
                <p className="text-gray-600">
                  Utilice esta herramienta para determinar la <span className="font-semibold text-brand-accent">altura mínima</span> requerida de su estructura según el tipo de cubierta y longitud, garantizando un desagüe correcto y cumpliendo con nuestras normas de instalación.
                </p>
              </div>
              
              <Calculator />
              
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-12 border-t border-gray-200 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} 3G Aceros. Todos los derechos reservados.
          </p>
          <p className="text-xs text-gray-300 mt-2">
            Los cálculos son recomendaciones técnicas generales. Consulte siempre a un ingeniero estructural para proyectos específicos.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;