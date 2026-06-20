"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { BackgroundSlideshow as BgSlideshowConfig } from "@/lib/types";

interface Props {
  config: BgSlideshowConfig;
}

export function BackgroundSlideshow({ config }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!config.images || config.images.length <= 1) return;
    
    // Default interval 3 seconds if not provided
    const intervalMs = (config.interval || 3) * 1000;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % config.images.length);
    }, intervalMs);
    
    return () => clearInterval(timer);
  }, [config]);

  if (!config.images || config.images.length === 0) return null;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={currentIndex}
          src={config.images[currentIndex].url}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: config.opacity !== undefined ? config.opacity : 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: config.speed !== undefined ? config.speed : 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      {config.overlay && (
        <div 
          className="absolute inset-0 z-10" 
          style={{ background: config.overlay }} 
        />
      )}
    </div>
  );
}
