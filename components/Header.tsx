
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-black p-4 flex justify-between items-center border-b-4 border-black">
      <h1 className="text-[#ffff00] bungee-font text-2xl md:text-3xl neon-glow italic">
        SKI-O-MATIC <span className="text-[#ff00ff]">3000</span>
      </h1>
      <div className="flex gap-2">
        <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white animate-pulse"></div>
        <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
        <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white"></div>
      </div>
    </header>
  );
};

export default Header;
