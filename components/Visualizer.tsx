import React from 'react';

interface VisualizerProps {
  slope: number;
  distance: number; // in meters
  heightCm: number; // in cm
}

export const Visualizer: React.FC<VisualizerProps> = ({ slope, distance, heightCm }) => {
  // SVG ViewBox setup
  const width = 400;
  const height = 200;
  const padding = 40;
  
  // Calculate drawing coordinates
  // We want to visualize the triangle proportionally, but clamp extreme slopes so they don't look broken
  // Visually, a 2% slope looks flat, a 35% slope looks steep.
  // We'll scale the height visually to fit the box, but keep the concept clear.
  
  const drawWidth = width - (padding * 2);
  const maxDrawHeight = height - (padding * 2);
  
  // visualSlope factor: mapping actual slope to visual pixels
  // If slope is 100% (45deg), height = width.
  // We limit visual height to maxDrawHeight.
  
  // Real aspect ratio
  const realRatio = slope / 100;
  
  // Determine points
  const startX = padding;
  const startY = height - padding; // Bottom Left
  
  const endX = width - padding; // Bottom Right
  const endY = startY;
  
  // Calculate top point based on slope, but clamp for visual sanity
  // If slope is huge, we don't want it going off screen.
  // If slope is tiny, we want it barely visible but distinct.
  
  // Let's normalize: Assume distance represents the full width (drawWidth)
  // Then visualHeight = drawWidth * (slope / 100)
  let visualHeight = drawWidth * (slope / 100);
  
  // Clamp visual height to maxDrawHeight so it fits in the box
  // If it's too tall (like 35%), we might need to scale down the width or just clamp height.
  // Let's scale the whole triangle to fit.
  
  const scaleFactor = visualHeight > maxDrawHeight ? maxDrawHeight / visualHeight : 1;
  
  const finalDrawWidth = drawWidth * scaleFactor;
  const finalDrawHeight = visualHeight * scaleFactor;
  
  // Center horizontally
  const offsetX = (drawWidth - finalDrawWidth) / 2;
  
  const p1 = { x: startX + offsetX, y: startY }; // Bottom Left
  const p2 = { x: startX + offsetX + finalDrawWidth, y: startY }; // Bottom Right
  const p3 = { x: startX + offsetX + finalDrawWidth, y: startY - finalDrawHeight }; // Top Right (Rise)

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center justify-center shadow-sm">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Esquema Visual</h3>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="max-w-md overflow-visible">
        {/* Ground Line */}
        <line 
          x1={p1.x - 20} 
          y1={p1.y} 
          x2={p2.x + 20} 
          y2={p2.y} 
          stroke="#94a3b8" 
          strokeWidth="2" 
          strokeDasharray="4 4"
        />
        
        {/* Roof Triangle */}
        <path 
          d={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z`} 
          fill="rgba(234, 88, 12, 0.1)" 
          stroke="#ea580c" 
          strokeWidth="3" 
          strokeLinejoin="round"
        />

        {/* Height Line */}
        <line 
          x1={p3.x + 15} 
          y1={p3.y} 
          x2={p2.x + 15} 
          y2={p2.y} 
          stroke="#1e293b" 
          strokeWidth="2"
        />
        <text x={p3.x + 25} y={p3.y + (finalDrawHeight / 2)} fill="#1e293b" fontSize="14" fontWeight="bold" dominantBaseline="middle">
          {heightCm.toFixed(1)} cm
        </text>

        {/* Run Line (Distance) */}
        <text x={p1.x + (finalDrawWidth / 2)} y={p1.y + 25} fill="#64748b" fontSize="14" textAnchor="middle">
          {distance} m (Longitud)
        </text>

        {/* Angle Arc */}
         {/* Simple visualization of angle if slope > 0 */}
         {slope > 0 && (
           <text x={p1.x + 40} y={p1.y - 10} fill="#ea580c" fontSize="12" fontWeight="bold">
             {slope}%
           </text>
         )}
      </svg>
      <p className="text-xs text-gray-400 mt-2 italic">* Esquema ilustrativo, no a escala real.</p>
    </div>
  );
};