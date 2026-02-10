
import React from 'react';

interface Props {
  imageUrl: string | null;
  onReset: () => void;
}

const ResultView: React.FC<Props> = ({ imageUrl, onReset }) => {
  if (!imageUrl) return null;

  return (
    <div className="flex flex-col items-center space-y-6 h-full">
      <h2 className="bungee-font text-4xl text-black neon-glow italic -rotate-1">BOOYAH!</h2>
      
      <div className="relative group">
        <div className="absolute -inset-2 bg-gradient-to-tr from-[#ff00ff] via-[#ffff00] to-[#33faff] animate-pulse -z-10 retro-border"></div>
        <div className="bg-white p-3 retro-border">
          <img 
            src={imageUrl} 
            alt="Your Radical Ski Look" 
            className="max-w-full md:max-h-[400px] object-contain border-4 border-black" 
          />
        </div>
        <div className="absolute top-2 right-2 bg-black text-white px-2 py-1 bungee-font text-[10px] rotate-12">
          BAYSIDE APPROVED
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onReset}
          className="bg-[#ffff00] text-black bungee-font px-6 py-3 retro-border hover:bg-black hover:text-white transition-all"
        >
          <i className="fas fa-redo mr-2"></i> NEW STYLE
        </button>
        
        <button
          onClick={() => window.print()}
          className="bg-[#ff00ff] text-white bungee-font px-6 py-3 retro-border hover:bg-white hover:text-black transition-all"
        >
          <i className="fas fa-print mr-2"></i> PRINT POSTER
        </button>
      </div>

      <p className="text-black font-bold text-center uppercase max-w-xs">
        SHARE THIS WITH THE WHOLE GANG AT THE MAX! 
        STAY COOL, SKI FOOL!
      </p>
    </div>
  );
};

export default ResultView;
