
import React from 'react';
import { MicIcon } from './Icons';

interface VoiceOverlayProps {
  onClose: () => void;
}

const VoiceOverlay: React.FC<VoiceOverlayProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-medical-primary/95 backdrop-blur-md flex flex-col items-center justify-center text-white">
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 p-3 hover:bg-white/10 rounded-full transition-colors"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-poppins font-bold mb-4">Listening...</h2>
        <p className="text-white/60 text-lg">Speak your symptoms or clinical questions.</p>
      </div>

      <div className="relative flex items-center justify-center h-48 mb-12">
        {/* Animated Waveform Blocks */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((h, i) => (
            <div 
              key={i}
              className="w-1.5 bg-white rounded-full transition-all duration-200 animate-pulse"
              style={{ 
                height: `${h * 8}px`,
                animationDelay: `${i * 0.1}s`,
                opacity: 0.3 + (h / 12) * 0.7
              }}
            />
          ))}
        </div>
        
        {/* Central Pulse Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-white/20 rounded-full animate-ping absolute" />
            <div className="w-20 h-20 bg-white text-medical-primary rounded-full flex items-center justify-center shadow-2xl relative z-10">
                <MicIcon className="w-10 h-10" />
            </div>
        </div>
      </div>

      <button 
        onClick={onClose}
        className="bg-white text-medical-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl hover:scale-105"
      >
        Stop Listening
      </button>
    </div>
  );
};

export default VoiceOverlay;
