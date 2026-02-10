
import React, { useRef, useEffect, useState } from 'react';

interface Props {
  onCapture: (photo: string) => void;
}

const CaptureView: React.FC<Props> = ({ onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        setStream(s);
        if (videoRef.current) videoRef.current.srcObject = s;
      } catch (err) {
        console.error("Camera access denied", err);
      }
    }
    startCamera();
    return () => stream?.getTracks().forEach(track => track.stop());
  }, []);

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0);
        const photo = canvasRef.current.toDataURL('image/png');
        onCapture(photo);
      }
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <h2 className="bungee-font text-3xl text-black">SMILE FOR THE CAM!</h2>
      <div className="relative w-full max-w-md aspect-video bg-black retro-border overflow-hidden">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 pointer-events-none border-[20px] border-transparent outline-[4px] outline-dashed outline-[#ffff00] opacity-50"></div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
      
      <button
        onClick={takePhoto}
        className="bg-[#ff00ff] text-white bungee-font text-xl px-10 py-4 retro-border hover:bg-black transition-colors"
      >
        <i className="fas fa-camera mr-2"></i> SNAP IT!
      </button>
    </div>
  );
};

export default CaptureView;
