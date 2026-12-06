import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const AnimatedBackground: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={cn('fixed inset-0 pointer-events-none overflow-hidden z-0', className)}>
      {/* Top primary ambient glow with subtle GPU drift */}
      <motion.div
        animate={{
          x: ['-50%', '-47%', '-53%', '-50%'],
          y: [0, 14, -8, 0],
          scale: [1, 1.04, 0.98, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-[22%] left-1/2 w-[min(720px,95vw)] h-[420px] bg-layra-primary/10 rounded-full blur-[130px] will-change-transform"
      />

      {/* Bottom right cyan ambient glow */}
      <motion.div
        animate={{
          x: [0, -18, 12, 0],
          y: [0, -12, 10, 0],
          scale: [1, 0.96, 1.05, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-[20%] right-[4%] w-[min(560px,85vw)] h-[420px] bg-layra-secondary/8 rounded-full blur-[120px] will-change-transform"
      />

      {/* Subtle fine geometric grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(to right, #8B7CFF 1px, transparent 1px), linear-gradient(to bottom, #8B7CFF 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
};
