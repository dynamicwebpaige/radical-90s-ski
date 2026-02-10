
import React, { useState, useEffect } from 'react';

const GeneratingView: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = [
    "LOADING NEON PARTICLES...",
    "CALIBRATING FLUORESCENT DYE...",
    "POLISHING THE GOGGLES...",
    "UPDATING YOUR VIBE...",
    "TOTALLY PROCESSING...",
    "GETTING FRESH..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center space-y-12 py-20">
      <div className="relative w-32 h-32">
        <div className="absolute inset-0 border-8 border-t-[#ff00ff] border-r-[#ffff00] border-b-[#33faff] border-l-black rounded-full animate-spin"></div>
        <div className="absolute inset-4 bg-black rounded-full flex items-center justify-center">
          <i className="fas fa-snowflake text-white text-4xl animate-pulse"></i>
        </div>
      </div>

      <div className="bg-black p-6 retro-border -rotate-2">
        <h2 className="bungee-font text-2xl text-[#ffff00] animate-pulse">
          {messages[messageIndex]}
        </h2>
      </div>

      <div className="w-full max-w-xs h-6 bg-white border-4 border-black p-1">
        <div className="h-full bg-[#33faff] animate-[loading_10s_ease-in-out_infinite]" style={{ width: '60%' }}></div>
      </div>

      <style>{`
        @keyframes loading {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default GeneratingView;
