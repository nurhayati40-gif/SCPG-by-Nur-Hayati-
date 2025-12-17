import React, { useState } from 'react';
import { ClipboardIcon } from './icons/ClipboardIcon';

interface ColorSwatchProps {
  color: string;
}

// This component is now a "chip" for displaying a hex code.
export const ColorSwatch: React.FC<ColorSwatchProps> = ({ color }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    if (isCopied) return;
    navigator.clipboard.writeText(color);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 px-4 py-2 bg-gray-800/60 rounded-full text-gray-300 font-mono text-sm hover:bg-gray-700/80 transition-all duration-200 transform hover:scale-105"
      aria-label={`Copy color ${color}`}
      disabled={isCopied}
    >
      <div className="w-5 h-5 rounded-full border-2 border-white/20" style={{ backgroundColor: color }} />
      <span className="tracking-wider">{color.toUpperCase()}</span>
      <div className="w-4 h-4 ml-1 relative flex items-center justify-center">
          <span className={`transition-opacity duration-300 ${isCopied ? 'opacity-0' : 'opacity-60'}`}>
            <ClipboardIcon className="w-4 h-4 text-gray-400" />
          </span>
          <span className={`absolute transition-opacity duration-300 ${isCopied ? 'opacity-100' : 'opacity-0'} text-purple-400 font-bold`}>
            ✓
          </span>
      </div>
    </button>
  );
};