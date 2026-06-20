"use client";

import { useState, useRef, useEffect } from "react";
import { toPng } from "html-to-image";
import { Download, X, Loader2, Sparkles, Image as ImageIcon } from "lucide-react";
import ThemeRenderer from "@/components/theme-engine/theme-renderer";
import { Theme } from "@/lib/types";

interface BannerGeneratorProps {
  theme: Theme;
  onClose: () => void;
}

export default function BannerGenerator({ theme, onClose }: BannerGeneratorProps) {
  const [status, setStatus] = useState<"idle" | "capturing" | "assembling" | "rendering" | "done">("idle");
  const [resultImages, setResultImages] = useState<{name: string, url: string}[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<number>(0);
  
  // Ref untuk DOM elements
  const hiddenRenderRef = useRef<HTMLDivElement>(null);
  const layoutsRef = useRef<HTMLDivElement>(null);
  
  // Data sementara
  const [sectionImages, setSectionImages] = useState<string[]>([]);

  const hasStarted = useRef(false);

  useEffect(() => {
    // Memulai proses saat komponen dimount
    if (!hasStarted.current) {
      hasStarted.current = true;
      startGeneration();
    }
  }, []);

  const startGeneration = async () => {
    try {
      setStatus("capturing");
      
      // Tunggu DOM merender versi hidden
      await new Promise(r => setTimeout(r, 1000));
      
      const container = hiddenRenderRef.current;
      if (!container) throw new Error("Render container not found");
      
      const sections = Array.from(container.querySelectorAll(".banner-section-capture")) as HTMLElement[];
      const images: string[] = [];
      
      for (const sec of sections) {
        const dataUrl = await toPng(sec, { 
          cacheBust: true, 
          skipFonts: true,
          imagePlaceholder: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
          style: { transform: "none" },
          filter: (node) => {
            if (node.tagName === 'IFRAME' || node.tagName === 'VIDEO') return false;
            return true;
          }
        });
        images.push(dataUrl);
      }
      
      setSectionImages(images);
      setStatus("assembling");
      
      // Tunggu React merender grid
      await new Promise(r => setTimeout(r, 1000));
      setStatus("rendering");
      
      const layoutsContainer = layoutsRef.current;
      if (!layoutsContainer) throw new Error("Layouts container not found");
      
      const layoutNodes = Array.from(layoutsContainer.querySelectorAll(".banner-layout-capture")) as HTMLElement[];
      const layoutNames = ["Stacked Deck", "Flat Grid", "Fan Spread"];
      const finalImages: {name: string, url: string}[] = [];
      
      for (let i = 0; i < layoutNodes.length; i++) {
        const finalImage = await toPng(layoutNodes[i], { 
          cacheBust: true,
          skipFonts: true,
          pixelRatio: 2, 
          imagePlaceholder: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
          style: { transform: "none" },
          filter: (node) => {
            if (node.tagName === 'IFRAME' || node.tagName === 'VIDEO') return false;
            return true;
          }
        });
        finalImages.push({ name: layoutNames[i], url: finalImage });
      }
      
      setResultImages(finalImages);
      setStatus("done");
      
    } catch (error) {
      console.error("Failed to generate banner:", error);
      setStatus("idle");
      alert("Gagal membuat banner. Silakan coba lagi.");
      onClose();
    }
  };

  const handleDownload = () => {
    if (resultImages.length === 0) return;
    const a = document.createElement("a");
    a.href = resultImages[selectedVariant].url;
    a.download = `${theme.meta.name.replace(/\s+/g, '-').toLowerCase()}-${resultImages[selectedVariant].name.replace(/\s+/g, '-').toLowerCase()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
      
      {/* ─── HIDDEN RENDERER (FASE 1) ─── */}
      {status === "capturing" && (
        <div className="fixed top-0 left-0 -z-50 opacity-0 pointer-events-none" style={{ width: "375px" }}>
          <div ref={hiddenRenderRef} className="flex flex-col gap-10">
            {theme.sections.map((section, i) => (
              <div key={i} className="banner-section-capture w-full min-h-[812px] bg-white overflow-hidden relative" style={{ height: "812px" }}>
                <ThemeRenderer 
                  theme={{ 
                    ...theme, 
                    global: {
                      ...theme.global,
                      navigation: undefined,
                      music: undefined
                    },
                    sections: [
                      { id: "dummy-cover", name: "Dummy Cover", blocks: [] },
                      section
                    ] 
                  }} 
                  isOpened={true} 
                  onAction={() => {}} 
                  fullHeight={true} 
                  disableAnimations={true}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── GRID ASSEMBLER (FASE 2) ─── */}
      {(status === "assembling" || status === "rendering") && (
        <div className="fixed top-0 left-0 -z-40 opacity-0 pointer-events-none flex flex-col gap-10">
          <div ref={layoutsRef} className="flex flex-col gap-10">
            
            {/* Layout 1: Stacked Deck */}
            <div className="banner-layout-capture w-[1200px] h-[800px] flex items-center justify-center p-20 bg-gradient-to-br from-[#e6d0b3] to-[#d4b998] overflow-hidden">
              <div 
                className="flex justify-center items-center relative w-full h-full" 
                style={{
                  transform: "perspective(1200px) rotateX(10deg) rotateY(-15deg) scale(0.95)",
                  transformStyle: "preserve-3d"
                }}
              >
                {sectionImages.slice(0, 4).map((src, i) => (
                  <div 
                    key={i} 
                    className="absolute rounded-[2.5rem] overflow-hidden bg-white border-8 border-white/90"
                    style={{
                      width: "320px",
                      height: "690px",
                      left: `calc(50% - 160px + ${(i - 1.5) * 200}px)`,
                      transform: `translateZ(${i * 30}px) translateY(${Math.abs(i - 1.5) * 20}px)`,
                      boxShadow: "-15px 25px 50px rgba(0,0,0,0.25)",
                      zIndex: i
                    }}
                  >
                    <img src={src} alt="Section" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Layout 2: Flat Grid */}
            <div className="banner-layout-capture w-[1200px] h-[800px] flex items-center justify-center p-12 bg-[#fdfbf7] overflow-hidden">
              <div className="w-full h-full flex gap-8 items-center justify-center">
                {sectionImages.slice(0, 4).map((src, i) => (
                  <div 
                    key={i} 
                    className="w-[260px] h-[560px] rounded-[2rem] overflow-hidden shadow-2xl bg-white border-[6px] border-white"
                  >
                    <img src={src} alt="Section" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Layout 3: Fan Spread */}
            <div className="banner-layout-capture w-[1200px] h-[800px] flex items-center justify-center p-20 bg-gradient-to-tr from-neutral-800 to-neutral-900 overflow-hidden">
              <div className="flex justify-center items-center relative w-full h-full">
                {sectionImages.slice(0, 4).map((src, i) => {
                  const rotation = (i - 1.5) * 12; 
                  const yOffset = Math.abs(i - 1.5) * 40;
                  return (
                    <div 
                      key={i} 
                      className="absolute rounded-[2rem] overflow-hidden bg-white border-4 border-white/80 shadow-2xl"
                      style={{
                        width: "320px",
                        height: "690px",
                        transformOrigin: "bottom center",
                        transform: `rotate(${rotation}deg) translateY(${yOffset}px)`,
                        zIndex: i
                      }}
                    >
                      <img src={src} alt="Section" className="w-full h-full object-cover" />
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ─── MODAL UI (HASIL) ─── */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b flex justify-between items-center bg-neutral-50 shrink-0">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Sparkles size={18} className="text-amber-500" />
            3D Banner Generator
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-200 rounded-full transition-colors text-neutral-500">
            <X size={20} />
          </button>
        </div>
        
        <div className="flex-1 overflow-auto p-6 flex flex-col items-center bg-neutral-100 min-h-[400px]">
          {status !== "done" ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-neutral-500">
              <Loader2 size={40} className="animate-spin text-blue-500" />
              <div className="text-sm font-medium">
                {status === "capturing" && "Memotret bagian tema..."}
                {status === "assembling" && "Menyusun ragam tata letak..."}
                {status === "rendering" && "Mengambil gambar resolusi tinggi..."}
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col gap-6">
              
              {/* Variant Selector */}
              <div className="flex justify-center gap-4 mb-4">
                {resultImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedVariant(i)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${
                      selectedVariant === i 
                        ? "bg-neutral-900 text-white shadow-md scale-105" 
                        : "bg-white text-neutral-600 hover:bg-neutral-200 border border-neutral-300"
                    }`}
                  >
                    <ImageIcon size={16} />
                    {img.name}
                  </button>
                ))}
              </div>

              {/* Preview */}
              <div className="w-full flex justify-center">
                <div className="w-full max-w-4xl rounded-xl overflow-hidden shadow-lg border-4 border-white bg-white transition-all duration-300">
                  <img 
                    src={resultImages[selectedVariant].url} 
                    alt={`Banner Variant ${selectedVariant + 1}`} 
                    className="w-full h-auto" 
                  />
                </div>
              </div>

              <div className="flex justify-center mt-4">
                <button 
                  onClick={handleDownload}
                  className="flex items-center gap-2 bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-neutral-800 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  <Download size={18} />
                  Unduh {resultImages[selectedVariant].name}
                </button>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
