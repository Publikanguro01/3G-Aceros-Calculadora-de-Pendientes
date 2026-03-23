import React, { useState, useEffect } from 'react';
import { MaterialType, MATERIALS, calculateRoofData } from '../constants';
import { Visualizer } from './Visualizer';

export const Calculator: React.FC = () => {
  const [distance, setDistance] = useState<string>('5');
  const [material, setMaterial] = useState<MaterialType>(MaterialType.GALVANIZED_COMMON);
  const [isHeavyRain, setIsHeavyRain] = useState<boolean>(false);
  
  const [result, setResult] = useState<{
    recommendedSlope: number;
    heightCm: number;
    materialName: string;
  } | null>(null);

  // Auto-calculate on changes
  useEffect(() => {
    const distNum = parseFloat(distance);
    if (!isNaN(distNum) && distNum > 0) {
      const data = calculateRoofData(distNum, material, isHeavyRain);
      setResult(data);
    } else {
      setResult(null);
    }
  }, [distance, material, isHeavyRain]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Input Section */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h2 className="text-xl font-bold text-brand-blue mb-4 flex items-center">
            <span className="bg-brand-accent text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
            Parámetros del Techo
          </h2>
          
          <div className="space-y-4">
            {/* Distance Input */}
            <div>
              <label htmlFor="distance" className="block text-sm font-medium text-gray-700 mb-1">
                Longitud / Distancia Horizontal (m)
              </label>
              <div className="relative rounded-md shadow-sm">
                <input
                  type="number"
                  id="distance"
                  className="block w-full rounded-lg border-gray-300 pl-4 pr-12 py-3 focus:border-brand-accent focus:ring-brand-accent sm:text-lg border"
                  placeholder="0.00"
                  value={distance}
                  onChange={(e) => setDistance(e.target.value)}
                  step="0.1"
                  min="0"
                />
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                  <span className="text-gray-500 sm:text-sm">metros</span>
                </div>
              </div>
            </div>

            {/* Material Select */}
            <div>
              <label htmlFor="material" className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de Material / Cubierta
              </label>
              <select
                id="material"
                className="block w-full rounded-lg border-gray-300 py-3 pl-4 pr-10 text-base focus:border-brand-accent focus:outline-none focus:ring-brand-accent border sm:text-sm appearance-none bg-white transition-colors"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: `right 0.5rem center`,
                  backgroundRepeat: `no-repeat`,
                  backgroundSize: `1.5em 1.5em`,
                  paddingRight: `2.5rem`
                }}
                value={material}
                onChange={(e) => setMaterial(e.target.value as MaterialType)}
              >
                {MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-gray-500">
                {MATERIALS.find(m => m.id === material)?.description}
              </p>
            </div>

            {/* Heavy Rain Checkbox */}
            <div className="relative flex items-start py-2 mt-4">
              <div className="min-w-0 flex-1 text-sm">
                <label htmlFor="heavy-rain" className="font-medium text-gray-700 select-none cursor-pointer">
                  ¿Zona de lluvias intensas?
                </label>
                <p id="comments-description" className="text-gray-500 text-xs mt-1">
                  Añade un margen de seguridad adicional del 1% para concreto y lámina común.
                </p>
              </div>
              <div className="ml-3 flex h-5 items-center mt-0.5">
                <input
                  id="heavy-rain"
                  aria-describedby="comments-description"
                  name="heavy-rain"
                  type="checkbox"
                  checked={isHeavyRain}
                  onChange={(e) => setIsHeavyRain(e.target.checked)}
                  className="h-5 w-5 rounded border-gray-300 text-brand-accent focus:ring-brand-accent cursor-pointer accent-brand-accent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-7 space-y-6">
        {result ? (
          <>
            <div className="bg-brand-blue text-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                  <div>
                    <h2 className="text-2xl font-bold">Resultados del Cálculo</h2>
                    <p className="text-brand-light text-sm opacity-80 mt-1">
                      Basado en estándares 3G Aceros para {result.materialName}
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 px-4 py-1 bg-white/10 rounded-full text-xs font-medium border border-white/20">
                    Normativa Vigente
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/10 rounded-lg p-5 backdrop-blur-sm border border-white/10">
                    <p className="text-sm font-medium text-gray-300 uppercase tracking-wide">Pendiente Recomendada</p>
                    <div className="flex items-baseline mt-2">
                      <span className="text-5xl font-extrabold text-brand-accent">{result.recommendedSlope}%</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      Mínimo sugerido para un desagüe eficiente.
                    </p>
                  </div>

                  <div className="bg-white/10 rounded-lg p-5 backdrop-blur-sm border border-white/10">
                    <p className="text-sm font-medium text-gray-300 uppercase tracking-wide">Altura Mínima (h)</p>
                    <div className="flex items-baseline mt-2">
                      <span className="text-5xl font-extrabold text-white">{result.heightCm.toFixed(1)}</span>
                      <span className="ml-2 text-xl font-medium text-gray-400">cm</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      Elevación requerida en el punto más alto.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-start">
                    <svg className="h-6 w-6 text-brand-accent mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      <strong className="text-white block mb-1">Recomendación Técnica:</strong>
                      Para {distance}m de longitud usando {result.materialName.toLowerCase()}, se recomienda una pendiente del {result.recommendedSlope}%. 
                      Asegure un traslape correcto y sellado en pijas para evitar filtraciones por capilaridad, especialmente si la pendiente es menor al 10%.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Visualizer 
              slope={result.recommendedSlope} 
              distance={parseFloat(distance)} 
              heightCm={result.heightCm} 
            />
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 text-center">
            <svg className="h-16 w-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900">Esperando datos</h3>
            <p className="text-gray-500 mt-1">Ingresa la longitud y el material para ver el cálculo.</p>
          </div>
        )}
      </div>
    </div>
  );
};