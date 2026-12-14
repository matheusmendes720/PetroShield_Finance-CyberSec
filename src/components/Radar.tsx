import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const Radar: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const [blips, setBlips] = useState<{ id: number; x: number; y: number; opacity: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 2) % 360);
    }, 50);

    const blipInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newBlip = {
          id: Date.now(),
          x: 30 + Math.random() * 40,
          y: 30 + Math.random() * 40,
          opacity: 1,
        };
        setBlips((prev) => [...prev.slice(-5), newBlip]);
      }
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(blipInterval);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black/40 rounded-3xl overflow-hidden border border-white/5 group">
      <div className="absolute top-4 right-6 text-[10px] font-hacker text-neon-green opacity-80 uppercase tracking-widest animate-pulse">Zone-ALFA</div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-hacker text-neon-green opacity-40 text-center leading-none z-10 transition-opacity group-hover:opacity-80">
        SCANNING...<br />
        <span className="text-[8px] opacity-60">TARGET: P-93_EXTRACTOR</span>
      </div>
      
      {/* Radar Circles */}
      <div className="relative w-64 h-64 border border-neon-green/10 rounded-full flex items-center justify-center">
        <div className="w-48 h-48 border border-neon-green/10 rounded-full" />
        <div className="w-32 h-32 border border-neon-green/10 rounded-full" />
        <div className="w-16 h-16 border border-neon-green/10 rounded-full" />
        
        {/* Crosshair */}
        <div className="absolute w-full h-px bg-neon-green/5" />
        <div className="absolute h-full w-px bg-neon-green/5" />

        {/* Sweeper */}
        <motion.div 
          className="absolute w-1/2 h-1/2 origin-bottom-right"
          style={{ 
            rotate: rotation,
            background: 'conic-gradient(from 0deg at 100% 100%, transparent 0deg, rgba(0, 255, 65, 0.15) 80deg, transparent 81deg)'
          }}
        />

        {/* Blips */}
        {blips.map((blip) => (
          <motion.div
            key={blip.id}
            initial={{ opacity: 1, scale: 0 }}
            animate={{ opacity: [1, 0.4, 1], scale: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute w-2 h-2 bg-neon-green rounded-full shadow-[0_0_15px_#00FF41] z-20"
            style={{ left: `${blip.x}%`, top: `${blip.y}%` }}
          />
        ))}
      </div>
      
      {/* Distance Markers */}
      <div className="absolute bottom-4 left-6 flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="w-1 h-1 bg-neon-green/20 rounded-full" />
        ))}
      </div>
    </div>
  );
};
