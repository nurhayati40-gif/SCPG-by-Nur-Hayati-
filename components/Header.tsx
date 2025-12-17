import React from 'react';

export const Header: React.FC = () => (
  <header className="text-center mb-8">
    <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
      Smart Color Palette Generator <span className="font-light opacity-75 text-3xl sm:text-4xl">(SCPG)</span>
    </h1>
    <p className="mt-2 text-lg text-gray-400">
      Drop a vibe. Get a palette.
    </p>
  </header>
);