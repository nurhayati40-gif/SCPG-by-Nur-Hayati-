import React from 'react';
import { ColorSwatch } from './ColorSwatch';
import type { PaletteResponse } from '../types';

interface ColorPaletteProps {
  paletteInfo: PaletteResponse;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({ paletteInfo }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Hex Code Chips */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
        {paletteInfo.colors.map((color) => (
          <ColorSwatch key={color} color={color} />
        ))}
      </div>

      {/* 2. Visual Palette Bar */}
      <div className="flex h-48 md:h-64 rounded-xl overflow-hidden shadow-2xl group">
        {paletteInfo.colors.map((color) => (
          <div
            key={color}
            className="flex-1 transition-all duration-300 ease-in-out group-hover:flex-grow-[1.2] cursor-pointer"
            style={{ backgroundColor: color }}
            title={`Click to copy ${color.toUpperCase()}`}
            onClick={() => navigator.clipboard.writeText(color)}
          />
        ))}
      </div>

      {/* 3. Justification */}
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-2">Aesthetic Justification</h3>
        <p className="bg-gray-800/50 p-4 rounded-xl text-gray-400 leading-relaxed backdrop-blur-sm border border-gray-700/50">
          {paletteInfo.justification}
        </p>
      </div>
    </div>
  );
};