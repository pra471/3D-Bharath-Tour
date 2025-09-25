'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface VoiceVisualizerProps {
  isActive: boolean;
  className?: string;
}

export default function VoiceVisualizer({ isActive, className = '' }: VoiceVisualizerProps) {
  const bars = Array.from({ length: 5 }, (_, i) => i);

  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      {bars.map((bar) => (
        <motion.div
          key={bar}
          className="w-1 bg-current rounded-full"
          animate={isActive ? {
            height: [4, 16, 4],
            opacity: [0.4, 1, 0.4]
          } : {
            height: 4,
            opacity: 0.4
          }}
          transition={{
            duration: 1.2,
            repeat: isActive ? Infinity : 0,
            delay: bar * 0.1,
            ease: "easeInOut"
          }}
          style={{ height: 4 }}
        />
      ))}
    </div>
  );
}