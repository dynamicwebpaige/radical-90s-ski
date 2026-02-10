
import React, { useState, useEffect, useRef } from 'react';
import { setupLiveSession, generateSkiGearExample } from '../services/geminiService';
import { SkiGear } from '../types';

interface Props {
  onGearSelected: (gearDescription: string) => void;
}

const PRESET_STYLES = [
  { name: 'Neon Lightning', style: 'Electric Blue and Hot Pink' },
  { name: 'Arctic Blast', style: 'Silver, Cyan, and Magenta' },
  { name: 'Electric Sunset', style: 'Orange, Yellow, and Purple' }
];

const VoiceView: React.FC<Props> = ({ onGearSelected }) => {
  const [transcriptions, setTranscriptions] = useState<{ text: string, isUser: boolean }[]>([]);
  const [isConnecting, setIsConnecting] = useState(true);
  const [examples, setExamples] = useState<SkiGear[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const currentSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    // Generate examples using NanoBanana
    const loadExamples = async () => {
      const results = await Promise.all(PRESET_STYLES.map(async (s, i) => {
        const url = await generateSkiGearExample(s.style);
        return {
          id: String(i),
          name: s.name,
          description: s.style,
          imageUrl: url || `https://picsum.photos/seed/ski-${i}/200/200`
        };
      }));
      setExamples(results);
    };
    loadExamples();

    // Setup Live Session
    let closeSession: (() => void) | null = null;

    const initLive = async () => {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const session = await setupLiveSession(
        (buffer) => {
          if (!audioContextRef.current) return;
          const source = audioContextRef.current.createBufferSource();
          source.buffer = buffer;
          source.connect(audioContextRef.current.destination);
          
          const now = audioContextRef.current.currentTime;
          const startTime = Math.max(now, nextStartTimeRef.current);
          source.start(startTime);
          nextStartTimeRef.current = startTime + buffer.duration;
          
          currentSourcesRef.current.add(source);
          source.onended = () => currentSourcesRef.current.delete(source);
        },
        (text, isUser) => {
          setTranscriptions(prev => [...prev.slice(-4), { text, isUser }]);
        },
        () => {
          currentSourcesRef.current.forEach(s => s.stop());
          currentSourcesRef.current.clear();
          nextStartTimeRef.current = 0;
        },
        () => setIsConnecting(false)
      );
      closeSession = session.close;
    };

    initLive();

    return () => {
      closeSession?.();
      audioContextRef.current?.close();
    };
  }, []);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-black p-4 retro-border text-[#33faff] bungee-font text-center animate-pulse">
        {isConnecting ? "LINKING TO BAYSIDE SATELLITE..." : "BAYSIDE BOBBY IS ONLINE!"}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {examples.map(item => (
          <div 
            key={item.id} 
            className="bg-white p-2 retro-border hover:scale-105 transition-transform cursor-pointer group"
            onClick={() => onGearSelected(item.description)}
          >
            <div className="aspect-square bg-gray-200 overflow-hidden mb-2 border-2 border-black">
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="bungee-font text-sm text-center group-hover:text-[#ff00ff]">{item.name}</div>
          </div>
        ))}
      </div>

      <div className="flex-1 bg-[#ffff00] p-4 retro-border overflow-y-auto max-h-[200px] flex flex-col space-y-2">
        {transcriptions.map((t, i) => (
          <div key={i} className={`flex ${t.isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-2 font-bold text-sm ${t.isUser ? 'bg-black text-white' : 'bg-white text-black border-2 border-black'}`}>
              <span className="opacity-50 text-[10px] block bungee-font">{t.isUser ? 'YOU' : 'BOBBY'}</span>
              {t.text}
            </div>
          </div>
        ))}
        {transcriptions.length === 0 && (
          <div className="text-black opacity-30 text-center bungee-font mt-8">VOICE ACTIVATED... SAY SOMETHING RAD!</div>
        )}
      </div>

      <div className="text-center italic text-sm font-bold animate-bounce text-black">
        "CLICK A STYLE ABOVE OR JUST TELL BOBBY WHAT YOU WANT!"
      </div>
    </div>
  );
};

export default VoiceView;
