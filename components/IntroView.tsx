
import React from 'react';

interface Props {
  onStart: () => void;
}

const IntroView: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-10">
      <div className="relative">
        <div className="absolute inset-0 bg-black rotate-3 -z-10 retro-border scale-105"></div>
        <div className="bg-[#ff00ff] p-6 retro-border">
          <h2 className="bungee-font text-4xl text-white mb-4">GET RADICAL!</h2>
          <p className="text-black font-bold text-xl uppercase tracking-tighter">
            WANT TO LOOK TOTALLY FLY ON THE SLOPES?<br/>
            OUR NANO-TECH WILL SUIT YOU UP IN NEON!
          </p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="bg-[#ffff00] text-black bungee-font text-2xl px-12 py-4 retro-border hover:bg-white hover:scale-110 transition-transform active:translate-y-1"
      >
        START SESSION
      </button>

      <div className="flex gap-4 mt-8">
        <img src="https://picsum.photos/seed/ski1/200/200" className="w-24 h-24 retro-border rotate-6" alt="Retro Ski 1" />
        <img src="https://picsum.photos/seed/ski2/200/200" className="w-24 h-24 retro-border -rotate-3" alt="Retro Ski 2" />
        <img src="https://picsum.photos/seed/ski3/200/200" className="w-24 h-24 retro-border rotate-12" alt="Retro Ski 3" />
      </div>
    </div>
  );
};

export default IntroView;
