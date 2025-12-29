
import React from 'react';
import { MotivationalResponse } from '../types';

interface MotivationalCardProps {
  data: MotivationalResponse;
}

export const MotivationalCard: React.FC<MotivationalCardProps> = ({ data }) => {
  return (
    <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl p-8 text-white text-center shadow-xl transform transition-all duration-700 animate-bounce-short">
      <div className="text-6xl mb-4 animate-pulse">{data.emoji}</div>
      <h2 className="text-2xl font-bold mb-2">Objetivo Alcançado!</h2>
      <p className="text-emerald-50 italic text-lg leading-relaxed">
        "{data.message}"
      </p>
    </div>
  );
};
