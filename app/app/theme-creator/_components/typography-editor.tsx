"use client";

import type { TypographyConfig } from "@/lib/types";
import { HexColorPicker } from "react-colorful";
import { useState, useRef, useEffect } from "react";
import { PaintBucket } from "lucide-react";

interface Props {
  typography?: TypographyConfig;
  onChange: (updater: (prev: TypographyConfig) => TypographyConfig) => void;
}

export default function TypographyEditor({ typography = {}, onChange }: Props) {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const colorPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (colorPickerRef.current && !colorPickerRef.current.contains(event.target as Node)) {
        setShowColorPicker(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (key: keyof TypographyConfig, value: any) => {
    onChange((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Gaya Huruf (Tipografi)</label>
        
        <div className="flex gap-2">
          <div className="flex-1">
            <span className="text-[10px] text-neutral-500 mb-1 block">Jenis Huruf</span>
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={typography.fontFamily || ""}
              onChange={(e) => handleChange("fontFamily", e.target.value || undefined)}
            >
              <option value="">Default Tema</option>
              <option value="'Playfair Display', serif">Playfair Display (Serif)</option>
              <option value="'Inter', sans-serif">Inter (Sans-serif)</option>
              <option value="'Lora', serif">Lora (Serif)</option>
              <option value="'Montserrat', sans-serif">Montserrat (Sans-serif)</option>
              <option value="'Dancing Script', cursive">Dancing Script (Cursive)</option>
              <option value="'Great Vibes', cursive">Great Vibes (Cursive)</option>
            </select>
          </div>
          
          <div className="w-16 relative">
             <span className="text-[10px] text-neutral-500 mb-1 block">Warna</span>
             <button
               onClick={() => setShowColorPicker(!showColorPicker)}
               className="w-full h-[28px] rounded border border-neutral-200 flex items-center justify-center bg-white cursor-pointer"
             >
               <div 
                 className="w-5 h-5 rounded-sm border border-black/10" 
                 style={{ backgroundColor: typography.color || "#000000" }} 
               />
             </button>
             {showColorPicker && (
               <div ref={colorPickerRef} className="absolute right-0 top-full mt-2 z-50 p-2 bg-white rounded-lg shadow-xl border border-neutral-200">
                 <HexColorPicker 
                   color={typography.color || "#000000"} 
                   onChange={(color) => handleChange("color", color)} 
                 />
                 <input 
                   type="text" 
                   value={typography.color || ""}
                   onChange={(e) => handleChange("color", e.target.value)}
                   className="w-full mt-2 p-1 text-xs text-center border rounded font-mono"
                   placeholder="#000000"
                 />
               </div>
             )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-2">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Ukuran (Size)</span>
            <input
              type="text"
              placeholder="e.g. 16px, 1rem"
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={(typography.fontSize as string) || ""}
              onChange={(e) => handleChange("fontSize", e.target.value || undefined)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Ketebalan (Weight)</span>
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={typography.fontWeight || ""}
              onChange={(e) => handleChange("fontWeight", e.target.value || undefined)}
            >
              <option value="">Default</option>
              <option value="300">Tipis (300)</option>
              <option value="400">Normal (400)</option>
              <option value="500">Sedang (500)</option>
              <option value="600">Semi Tebal (600)</option>
              <option value="700">Tebal (700)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-2">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Perataan (Align)</span>
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={typography.textAlign || ""}
              onChange={(e) => handleChange("textAlign", e.target.value || undefined)}
            >
              <option value="">Default</option>
              <option value="left">Kiri</option>
              <option value="center">Tengah</option>
              <option value="right">Kanan</option>
              <option value="justify">Rata Kanan Kiri</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Jarak Huruf (Spacing)</span>
            <input
              type="text"
              placeholder="e.g. 2px"
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={(typography.letterSpacing as string) || ""}
              onChange={(e) => handleChange("letterSpacing", e.target.value || undefined)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
