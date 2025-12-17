import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ColorPalette } from './components/ColorPalette';
import { Loader } from './components/Loader';
import { generatePalette } from './services/geminiService';
import type { PaletteResponse } from './types';

const App: React.FC = () => {
  const [mood, setMood] = useState<string>('Vintage 80s');
  const [paletteInfo, setPaletteInfo] = useState<PaletteResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!mood.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setPaletteInfo(null);

    try {
      const result = await generatePalette(mood);
      setPaletteInfo(result);
    } catch (err) {
      setError(err instanceof Error ? `Failed to generate palette: ${err.message}` : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [mood, isLoading]);

  return (
    <div className={`min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8 flex flex-col items-center transition-all duration-500 ease-in-out ${paletteInfo ? 'justify-start' : 'justify-center'}`}>
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main>
          <InputForm
            mood={mood}
            setMood={setMood}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
          />
          <div className="mt-12 min-h-[300px]">
            {isLoading && <Loader />}
            {error && <div className="text-center text-red-400 bg-red-900/20 p-4 rounded-lg">{error}</div>}
            {paletteInfo && !isLoading && <ColorPalette paletteInfo={paletteInfo} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;