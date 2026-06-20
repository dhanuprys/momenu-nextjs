"use client";

import type { BackgroundConfig } from "@/lib/types";
import { BACKGROUND_TYPES } from "@/lib/constants/theme-constants";
import { HexColorPicker } from "react-colorful";
import { useState, useRef, useEffect } from "react";

interface Props {
  background?: BackgroundConfig;
  onChange: (updater: (prev?: BackgroundConfig) => BackgroundConfig | undefined) => void;
}

export default function BackgroundEditor({ background, onChange }: Props) {
  const [showColorPicker, setShowColorPicker] = useState<"color" | "overlay" | null>(null);
  const colorPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (colorPickerRef.current && !colorPickerRef.current.contains(event.target as Node)) {
        setShowColorPicker(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleTypeChange = (type: BackgroundConfig["type"] | "") => {
    if (type === "") {
      onChange(() => undefined);
      return;
    }
    
    onChange((prev) => {
      // Keep overlay if switching types
      const overlay = prev?.overlay;
      
      if (type === "solid") return { type: "solid", color: "#ffffff", overlay };
      if (type === "gradient") return { type: "gradient", gradient: "linear-gradient(180deg, #ffffff 0%, #000000 100%)", overlay };
      if (type === "video") return { type: "video", videoUrl: "", overlay };
      if (type === "slideshow") return { type: "slideshow", images: [], interval: 3, speed: 1.5, opacity: 1, overlay };
      return { type: "image", imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", size: "cover", position: "center", overlay };
    });
  };

  const updateField = (key: string, value: any) => {
    onChange((prev) => {
      if (!prev) return prev;
      return { ...prev, [key]: value } as BackgroundConfig;
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Latar Belakang</label>
        
        <select
          className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700 mb-2"
          value={background?.type || ""}
          onChange={(e) => handleTypeChange(e.target.value as any)}
        >
          <option value="">Tidak Ada</option>
          <option value={BACKGROUND_TYPES.SOLID}>Warna Solid</option>
          <option value={BACKGROUND_TYPES.GRADIENT}>Gradasi</option>
          <option value={BACKGROUND_TYPES.IMAGE}>Gambar</option>
          <option value={BACKGROUND_TYPES.SLIDESHOW}>Slideshow Gambar</option>
          <option value={BACKGROUND_TYPES.VIDEO}>Video</option>
        </select>

        {background?.type === BACKGROUND_TYPES.SOLID && (
          <div className="relative">
             <span className="text-[10px] text-neutral-500 mb-1 block">Warna Utama</span>
             <div className="flex gap-2 items-center">
               <button
                 onClick={() => setShowColorPicker("color")}
                 className="w-8 h-8 rounded border border-neutral-200 flex items-center justify-center bg-white cursor-pointer"
               >
                 <div className="w-6 h-6 rounded-sm border border-black/10" style={{ backgroundColor: background.color }} />
               </button>
               <input 
                 type="text" 
                 value={background.color}
                 onChange={(e) => updateField("color", e.target.value)}
                 className="flex-1 p-1.5 text-xs border rounded font-mono"
               />
             </div>
             {showColorPicker === "color" && (
               <div ref={colorPickerRef} className="absolute left-0 top-full mt-2 z-50 p-2 bg-white rounded-lg shadow-xl border border-neutral-200">
                 <HexColorPicker color={background.color} onChange={(c) => updateField("color", c)} />
               </div>
             )}
          </div>
        )}

        {background?.type === BACKGROUND_TYPES.GRADIENT && (
          <div>
            <span className="text-[10px] text-neutral-500 mb-1 block">Kode Gradasi CSS</span>
            <textarea
              className="w-full p-1.5 text-xs font-mono bg-white border border-neutral-200 rounded text-neutral-700 h-16 resize-none"
              value={background.gradient}
              onChange={(e) => updateField("gradient", e.target.value)}
              placeholder="linear-gradient(...)"
            />
          </div>
        )}

        {background?.type === BACKGROUND_TYPES.IMAGE && (
          <div className="space-y-2">
            <div>
              <span className="text-[10px] text-neutral-500 mb-1 block">URL Gambar</span>
              <input
                type="text"
                className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                value={background.imageUrl}
                onChange={(e) => updateField("imageUrl", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Ukuran</span>
                <select
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={background.size || "cover"}
                  onChange={(e) => updateField("size", e.target.value)}
                >
                  <option value="cover">Penuh (Cover)</option>
                  <option value="contain">Pas (Contain)</option>
                  <option value="auto">Asli (Auto)</option>
                </select>
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Posisi</span>
                <select
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={background.position || "center"}
                  onChange={(e) => updateField("position", e.target.value)}
                >
                  <option value="center">Tengah</option>
                  <option value="top">Atas</option>
                  <option value="bottom">Bawah</option>
                  <option value="left">Kiri</option>
                  <option value="right">Kanan</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {background?.type === BACKGROUND_TYPES.VIDEO && (
          <div className="space-y-2">
            <div>
              <span className="text-[10px] text-neutral-500 mb-1 block">URL Video (MP4)</span>
              <input
                type="text"
                className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700 font-mono"
                value={background.videoUrl}
                onChange={(e) => updateField("videoUrl", e.target.value)}
              />
            </div>
            <p className="text-[9px] text-neutral-400">
              Catatan: Video akan diputar otomatis, berulang (loop), dan dibisukan (muted) agar sesuai dengan standar browser mobile.
            </p>
          </div>
        )}

        {background?.type === BACKGROUND_TYPES.SLIDESHOW && (
          <div className="space-y-3">
            <div>
              <span className="text-[10px] text-neutral-500 mb-1 block">URL Gambar Slideshow</span>
              <textarea
                className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700 font-mono resize-none h-20"
                placeholder="https://image1.jpg&#10;https://image2.jpg"
                value={background.images?.map(img => img.url).join("\n") || ""}
                onChange={(e) => {
                  const urls = e.target.value.split('\n').map(u => u.trim()).filter(Boolean);
                  const images = urls.map((url, i) => ({ id: `img-${i}`, url }));
                  updateField("images", images);
                }}
              />
              <p className="text-[9px] text-neutral-400 mt-1">Masukkan 1 URL per baris</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Durasi per Slide (Detik)</span>
                <input
                  type="number"
                  step="0.5"
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={background.interval ?? 3}
                  onChange={(e) => updateField("interval", parseFloat(e.target.value) || 3)}
                />
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 mb-1 block">Transisi Animasi (Detik)</span>
                <input
                  type="number"
                  step="0.1"
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                  value={background.speed ?? 1.5}
                  onChange={(e) => updateField("speed", parseFloat(e.target.value) || 1.5)}
                />
              </div>
            </div>
            
            <div>
              <span className="text-[10px] text-neutral-500 mb-1 block">Opasitas Gambar (0.0 - 1.0)</span>
              <input
                type="number"
                step="0.1"
                min="0"
                max="1"
                className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                value={background.opacity ?? 1}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  updateField("opacity", isNaN(val) ? 1 : val);
                }}
              />
            </div>
          </div>
        )}

        {/* Overlay - available for all background types */}
        {background && (
          <div className="relative mt-3 pt-3 border-t border-neutral-100">
             <span className="text-[10px] text-neutral-500 mb-1 block">Lapisan Warna Transparan (Overlay)</span>
             <div className="flex gap-2 items-center">
               <button
                 onClick={() => setShowColorPicker("overlay")}
                 className="w-8 h-8 rounded border border-neutral-200 flex items-center justify-center bg-white cursor-pointer bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAO0lEQVQYV2NkYGAwYkAD////ZwzlYBwkgNUQWQZqHlww1EwGN87///8ZGJgYKXQh1EQGCg2m1kGo2QAADXoMDe0Xf4cAAAAASUVORK5CYII=')]"
               >
                 <div className="w-6 h-6 rounded-sm border border-black/10" style={{ backgroundColor: background.overlay || "transparent" }} />
               </button>
               <input 
                 type="text" 
                 value={background.overlay || ""}
                 onChange={(e) => updateField("overlay", e.target.value || undefined)}
                 className="flex-1 p-1.5 text-xs border rounded font-mono"
                 placeholder="rgba(0,0,0,0.5)"
               />
             </div>
             {showColorPicker === "overlay" && (
               <div ref={colorPickerRef} className="absolute left-0 top-full mt-2 z-50 p-2 bg-white rounded-lg shadow-xl border border-neutral-200">
                 <HexColorPicker 
                   color={background.overlay?.startsWith("#") ? background.overlay : "#000000"} 
                   onChange={(c) => updateField("overlay", c)} 
                 />
                 <div className="text-[9px] text-neutral-500 mt-2 text-center">
                   Gunakan rgba() di input untuk transparansi
                 </div>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
}
