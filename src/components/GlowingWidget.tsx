import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface GlowingWidgetProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  delay?: number;
}

export const GlowingWidget: React.FC<GlowingWidgetProps> = React.memo(({ 
  children, 
  className, 
  glowColor = "rgba(0, 255, 65, 0.4)",
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      className={cn(
        "relative p-[1px] rounded-3xl overflow-hidden group/widget",
        className
      )}
      style={{ willChange: "transform, opacity" }}
    >
      {/* Animated Tracing Border */}
      <div 
        className="absolute inset-[-50%] animate-[rotate_6s_linear_infinite]"
        style={{
          background: `conic-gradient(transparent, transparent, transparent, ${glowColor})`,
          willChange: "transform"
        }}
      />
      
      {/* Interior Glass Content */}
      <div className="relative z-10 w-full h-full glass-premium rounded-[23px] overflow-hidden">
        {/* Sublte inner glow overlay */}
        <div className="absolute inset-0 bg-neon-green/[0.02] pointer-events-none group-hover/widget:bg-neon-green/[0.04] transition-colors duration-500" />
        {children}
      </div>

      {/* Outer soft glow fallback */}
      <div className="absolute inset-0 rounded-3xl neon-shadow-green opacity-20 group-hover/widget:opacity-40 transition-opacity duration-700 pointer-events-none" />
    </motion.div>
  );
});
