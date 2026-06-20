"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Disc3, Play } from "lucide-react";
import type { MusicConfig } from "@/lib/types";

export function MusicPlayer({ music, isOpened }: { music?: MusicConfig; isOpened: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  useEffect(() => { 
    if (music && isOpened && music.autoplay && audioRef.current) { 
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {}); 
    } 
  }, [isOpened, music]);
  
  useEffect(() => { 
    if (!isOpened && audioRef.current && isPlaying) { 
      audioRef.current.pause(); 
      audioRef.current.currentTime = 0; 
      setIsPlaying(false); 
    } 
  }, [isOpened, isPlaying]);
  
  if (!music) return null;
  
  const togglePlay = () => { 
    if (audioRef.current) { 
      if (isPlaying) audioRef.current.pause(); 
      else audioRef.current.play().catch(() => {}); 
      setIsPlaying(!isPlaying); 
    } 
  };
  
  return (
    <>
      <audio ref={audioRef} src={music.url} loop={music.loop ?? true} />
      <AnimatePresence>
        {isOpened && (
          <motion.button initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ delay: 0.8, type: "spring" }} onClick={togglePlay}
            className="absolute bottom-28 right-4 z-50 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-white/40 flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
            {isPlaying ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}><Disc3 size={24} className="text-neutral-700" /></motion.div> : <Play size={22} className="ml-1 text-neutral-700" />}
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
