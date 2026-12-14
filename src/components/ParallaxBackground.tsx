import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

export const ParallaxBackground: React.FC = React.memo(() => {
  const { scrollYProgress } = useScroll();
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -600]);
  
  const springY1 = useSpring(y1, { stiffness: 100, damping: 30 });
  const springY2 = useSpring(y2, { stiffness: 100, damping: 30 });
  const springY3 = useSpring(y3, { stiffness: 100, damping: 30 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Deep Background - Circuit Grid */}
      <motion.div 
        style={{ y: springY1, willChange: "transform" }}
        className="absolute inset-[-10%] circuit-grid opacity-20"
      />
      
      {/* Middle Layer - Floating Data Particles */}
      <motion.div 
        style={{ y: springY2, willChange: "transform" }}
        className="absolute inset-[-20%] flex flex-wrap justify-around items-center opacity-10"
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              duration: 3 + Math.random() * 5, 
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="w-1 h-1 bg-neon-green rounded-full shadow-[0_0_10px_#00FF41]"
            style={{ willChange: "opacity, transform" }}
          />
        ))}
      </motion.div>

      {/* Top Layer - Neon Glow Beams */}
      <motion.div 
        style={{ y: springY3, willChange: "transform" }}
        className="absolute inset-[-30%] opacity-10"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-terminal-cyan rounded-full blur-[180px] opacity-10" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-fire-orange rounded-full blur-[220px] opacity-15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#00FF41] rounded-full blur-[200px] opacity-15" />
      </motion.div>

      {/* Scanline Effect */}
      <div className="scanline" />
    </div>
  );
});
