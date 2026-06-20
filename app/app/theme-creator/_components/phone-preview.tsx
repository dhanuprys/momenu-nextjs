"use client";

import { useState, createContext, useContext, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Theme, Block, BackgroundConfig, EditableConfig, MusicConfig, NavigationConfig } from "@/lib/types";
import { cn } from "@/lib/utils";
import { isEditable, getEditableConfig, parseBgStyles, parseStyles, parseAnimation, getCoverAnimConfig } from "@/components/theme-engine/render-helpers";
import { ImagePlaceholder, VideoPlaceholder } from "@/components/theme-engine/placeholders";
import { MusicPlayer } from "@/components/theme-engine/music-player";
import { NavigationBar } from "@/components/theme-engine/navigation-bar";
import { CountdownDisplay } from "@/components/theme-engine/countdown-display";
import { BLOCK_TYPES, CONTAINER_LAYOUTS, GALLERY_LAYOUTS, DIVIDER_VARIANTS, BUTTON_ACTION_TYPES, ATTENDANCE_STATUS } from "@/lib/constants/theme-constants";
import { BackgroundSlideshow } from "@/components/theme-engine/background-slideshow";
import { generateResponsiveCss } from "@/components/theme-engine/responsive-css";

import { useDroppable } from "@dnd-kit/core";

// ─── Preview Context ─────────────────────────────────────
export const PreviewCtx = createContext<{
  showPlaceholders: boolean;
  showEditableHints: boolean;
  selectedBlockId: string | null;
  onBlockClick: (id: string) => void;
  guestName?: string;
}>({
  showPlaceholders: true,
  showEditableHints: true,
  selectedBlockId: null,
  onBlockClick: () => {},
  guestName: "Bapak/Ibu Tamu Undangan",
});


// ─── Sub-components ──────────────────────────────────────
function EditableIndicator({ block }: { block: Block }) {
  const { showEditableHints } = useContext(PreviewCtx);
  if (!showEditableHints || !isEditable(block)) return null;
  const config = getEditableConfig(block);
  const label = config?.label || block.name || "Editable";
  return (
    <div className="absolute -top-2 -right-2 z-100 flex items-center gap-1 bg-blue-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-md shadow-md pointer-events-none uppercase tracking-wider">
      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
      {label}
    </div>
  );
}



// ─── Section Renderer ────────────────────────────────────
function SectionRenderer({ section, onAction, bottomPadding }: { section: Theme["sections"][0]; onAction: (a: any) => void; bottomPadding?: number }) {
  const { isOver, setNodeRef } = useDroppable({ id: section.id, data: { type: "section", sectionId: section.id } });

  const sectionCss: React.CSSProperties = { overflowX: "hidden", ...parseStyles(section.style), minHeight: section.style?.minHeight || "100%", position: "relative" };
  const bg = section.style?.background;
  const overlay = bg?.overlay;

  return (
    <section ref={setNodeRef} id={section.id} className={cn("w-full transition-colors relative", section.className, isOver && "ring-4 ring-inset ring-blue-500/50")} style={sectionCss}>
      {bg?.type === "video" && bg.videoUrl && (
        <video 
          src={bg.videoUrl} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0" 
        />
      )}
      {bg?.type === "slideshow" && <BackgroundSlideshow config={bg} />}
      {overlay && <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundColor: overlay, borderRadius: "inherit" }} />}
      <div className="relative z-10 flex flex-col items-center w-full h-full" style={{ display: "contents" }}>
        {section.blocks.map((block) => <BlockRenderer key={block.id} block={block} onAction={onAction} />)}
        {!!bottomPadding && <div className="w-full shrink-0 pointer-events-none" style={{ height: bottomPadding }} />}
      </div>
    </section>
  );
}

// ─── Block Renderer ──────────────────────────────────────
function BlockRenderer({ block, onAction }: { block: Block; onAction: (a: any) => void }) {
  const { showPlaceholders, showEditableHints, selectedBlockId, onBlockClick, guestName } = useContext(PreviewCtx);
  if (block.visible === false) return null;
  const css = parseStyles(block.style);
  const motionProps = parseAnimation(block.animation);
  const isSelected = selectedBlockId === block.id;

  const wrapperClick = (e: React.MouseEvent) => { e.stopPropagation(); onBlockClick(block.id); };
  const ring = isSelected ? "ring-2 ring-blue-500 ring-offset-1" : "";

  switch (block.type) {
    case BLOCK_TYPES.TEXT: {
      const Tag = block.content.as || "p";
      const MotionTag = (motion as any)[Tag];
      
      let renderedText = block.content.text;
      if (guestName) {
        renderedText = renderedText.replace(/\{\{guestName\}\}/g, guestName);
      }

      return (
        <div className={cn("relative cursor-pointer", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <MotionTag className={block.className} id={block.id} style={css} {...motionProps}>
            {block.content.html ? <span dangerouslySetInnerHTML={{ __html: renderedText }} /> : renderedText}
          </MotionTag>
        </div>
      );
    }
    case BLOCK_TYPES.IMAGE: {
      const c = block.content;
      const editConfig = getEditableConfig(block);
      const canReplace = editConfig?.canReplace !== false;
      // If width/height are provided in content, apply them to the wrapper to guarantee shape bounds
      const wrapperStyle: React.CSSProperties = { position: "relative", overflow: "hidden", WebkitMaskImage: "-webkit-radial-gradient(white, black)", transform: "translateZ(0)", maxWidth: "100%", ...css };
      if (c.width) wrapperStyle.width = c.width;
      if (c.height) wrapperStyle.height = c.height;
      if (css.borderRadius === "50%" || css.borderRadius === "100%") {
        wrapperStyle.aspectRatio = "1 / 1";
      }

      return (
        <motion.div className={cn("relative cursor-pointer", ring, block.className)} id={block.id} style={wrapperStyle} {...motionProps} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          {showPlaceholders && c.src ? (
            <>
              <img src={c.src} alt={c.alt} style={{ width: "100%", height: "100%", objectFit: c.objectFit || "cover", objectPosition: c.objectPosition, display: "block", borderRadius: "inherit" }} />
              {c.overlay && <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: c.overlay, borderRadius: "inherit" }} />}
              {isEditable(block) && canReplace && showEditableHints && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/20 transition-colors rounded-[inherit] group">
                  <span className="opacity-0 group-hover:opacity-100 text-white text-[10px] font-bold bg-black/50 px-2 py-1 rounded transition-opacity">Klik untuk ganti</span>
                </div>
              )}
            </>
          ) : <ImagePlaceholder width={c.width} height={c.height} />}
        </motion.div>
      );
    }
    case BLOCK_TYPES.VIDEO: {
      const c = block.content;
      return (
        <div className={cn("relative cursor-pointer w-full flex justify-center", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <motion.div className={cn("w-full overflow-hidden rounded-xl", block.className)} style={{ ...css }} id={block.id} {...motionProps}>
            {c.src ? (
              <video 
                src={c.src} 
                autoPlay={c.autoplay} 
                loop={c.loop} 
                muted={c.muted} 
                controls={c.controls}
                playsInline
                style={{ width: "100%", height: "auto", objectFit: "cover", display: "block", borderRadius: "inherit" }} 
              />
            ) : <VideoPlaceholder />}
          </motion.div>
        </div>
      );
    }
    case BLOCK_TYPES.BUTTON:
      return (
        <div className={cn("relative cursor-pointer w-full flex justify-center", ring)} onClick={wrapperClick}>
          <motion.button className={cn("hover:opacity-90 active:scale-95 transition-transform shadow-lg cursor-pointer", block.className)} id={block.id} style={css} {...motionProps}
            onClick={(e) => { e.stopPropagation(); onAction(block.content.action); }}>
            {block.content.label}
          </motion.button>
        </div>
      );
    case BLOCK_TYPES.DIVIDER: {
      const c = block.content;
      if (c.variant === DIVIDER_VARIANTS.ORNAMENT && c.ornamentSrc) return <div className={cn("cursor-pointer w-full flex justify-center", ring)} onClick={wrapperClick}><motion.img src={c.ornamentSrc} alt="" style={{ width: "60%", margin: "0 auto", ...css }} {...motionProps} /></div>;
      return (
        <div className={cn("cursor-pointer w-full flex justify-center", ring)} onClick={wrapperClick}>
          <motion.hr className={block.className} {...motionProps} style={{ width: "80%", border: "none", borderTop: `${c.thickness || 1}px ${c.variant === DIVIDER_VARIANTS.DOTTED ? "dotted" : c.variant === DIVIDER_VARIANTS.DASHED ? "dashed" : "solid"} ${c.color || "#ddd"}`, margin: "0 auto", ...css }} />
        </div>
      );
    }
    case BLOCK_TYPES.SPACER:
      return <div className={cn("cursor-pointer", ring)} onClick={wrapperClick} style={{ height: block.content.height, ...css }} />;
    case BLOCK_TYPES.CONTAINER: {
      const c = block.content;
      return (
        <motion.div className={cn("cursor-pointer", ring, block.className)} id={block.id} style={css} {...motionProps} onClick={wrapperClick}>
          {c.layout === CONTAINER_LAYOUTS.CAROUSEL ? (
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 w-full [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {c.blocks.map((b) => (
                <div key={b.id} className="snap-center shrink-0 w-[80%] max-w-[280px] h-full flex flex-col justify-start">
                  <BlockRenderer block={b} onAction={onAction} />
                </div>
              ))}
            </div>
          ) : c.layout === CONTAINER_LAYOUTS.MASONRY ? (
            <div className="columns-2 gap-4 w-full">
              {c.blocks.map((b) => (
                <div key={b.id} className="break-inside-avoid mb-4 w-full inline-block">
                  <BlockRenderer block={b} onAction={onAction} />
                </div>
              ))}
            </div>
          ) : (
            c.blocks.map((b) => <BlockRenderer key={b.id} block={b} onAction={onAction} />)
          )}
        </motion.div>
      );
    }
    case BLOCK_TYPES.COUNTDOWN: {
      const c = block.content;
      return (
        <div className={cn("relative cursor-pointer w-full flex justify-center", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <motion.div className={block.className} style={{ ...css }} id={block.id} {...motionProps}>
            <CountdownDisplay targetDate={c.targetDate} layout={c.layout} labels={c.labels} expiredText={c.expiredText} />
          </motion.div>
        </div>
      );
    }
    case BLOCK_TYPES.FORM: {
      const c = block.content;
      return (
        <div className={cn("relative cursor-pointer w-full flex justify-center", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <motion.form className={cn("flex flex-col gap-3", block.className)} id={block.id} style={css} {...motionProps} onSubmit={(e) => { e.preventDefault(); onAction({ type: "submit", action: c.action }); }}>
            {c.fields?.map((field: any) => (
              <div key={field.id} className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold opacity-80">{field.label} {field.required && <span className="text-red-500">*</span>}</label>
                {field.type === "textarea" ? (
                  <textarea placeholder={field.placeholder} required={field.required} className="w-full p-2 text-xs border border-black/20 rounded bg-white/50 focus:outline-none focus:ring-1 focus:ring-black/50 min-h-[80px]" style={{ color: "inherit" }} />
                ) : field.type === "select" ? (
                  <select defaultValue="" required={field.required} className="w-full p-2 text-xs border border-black/20 rounded bg-white/50 focus:outline-none focus:ring-1 focus:ring-black/50" style={{ color: "inherit" }}>
                    <option value="" disabled>{field.placeholder || "Pilih salah satu"}</option>
                    {field.options?.map((opt: any, i: number) => <option key={i} value={opt.value} className="text-black">{opt.label}</option>)}
                  </select>
                ) : field.type === "radio" ? (
                  <div className="flex flex-col gap-1 mt-1">
                    {field.options?.map((opt: any, i: number) => (
                      <label key={i} className="flex items-center gap-2 text-[11px] cursor-pointer">
                        <input type="radio" name={field.id} value={opt.value} required={field.required} className="accent-current" />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                ) : (
                  <input type={field.type || "text"} placeholder={field.placeholder} required={field.required} className="w-full p-2 text-xs border border-black/20 rounded bg-white/50 focus:outline-none focus:ring-1 focus:ring-black/50" style={{ color: "inherit" }} />
                )}
              </div>
            ))}
            <button type="submit" className="mt-2 w-full py-2.5 text-xs font-bold uppercase tracking-wider rounded border border-current bg-transparent hover:bg-black/5 transition-colors" style={{ color: "inherit" }}>
              {c.submitLabel || "Kirim"}
            </button>
          </motion.form>
        </div>
      );
    }
    case BLOCK_TYPES.BANK_ACCOUNT: {
      const c = block.content;
      return (
        <div className={cn("relative cursor-pointer w-full flex justify-center", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <motion.div className={cn("w-full p-5 rounded-2xl border flex flex-col items-center text-center", block.className)} id={block.id} style={{ borderColor: "currentColor", backgroundColor: "rgba(255,255,255,0.05)", backdropFilter: "blur(4px)", ...css }} {...motionProps}>
            {c.qrCodeUrl && <img src={c.qrCodeUrl} alt="QRIS" className="w-32 h-32 rounded-lg mb-3 object-cover bg-white p-2" />}
            <div className="font-bold text-sm tracking-widest">{c.bankName}</div>
            <div className="text-lg font-mono my-1 tracking-wider">{c.accountNumber}</div>
            <div className="text-[10px] uppercase tracking-widest opacity-80 mb-4">A.N. {c.accountName}</div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(c.accountNumber);
                alert("Nomor rekening disalin!");
              }}
              className="py-2 px-6 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-black/5 transition-colors border border-current bg-transparent"
              style={{ color: "inherit" }}
            >
              {c.copyLabel || "Salin No. Rekening"}
            </button>
          </motion.div>
        </div>
      );
    }
    case BLOCK_TYPES.GUESTBOOK: {
      const c = block.content;
      // Dummy data for guestbook
      const dummyWishes = [
        { name: "Andi & Keluarga", message: "Selamat menempuh hidup baru! Semoga samawa selalu.", time: "1 jam yang lalu" },
        { name: "Budi", message: "Lancar sampai hari H ya bro!", time: "3 jam yang lalu" },
        { name: "Citra", message: "So happy for both of you ❤️", time: "Kemarin" },
      ];
      return (
        <div className={cn("relative cursor-pointer w-full flex justify-center", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <motion.div className={cn("w-full flex flex-col gap-4", block.className)} id={block.id} style={css} {...motionProps}>
            
            {/* Inline Wish Message Card */}
            <form className="w-full flex flex-col gap-3 p-4 rounded-xl border" style={{ borderColor: "rgba(255,255,255,0.2)", backgroundColor: "rgba(255,255,255,0.05)" }} onSubmit={(e) => { e.preventDefault(); alert("Ucapan Terkirim!"); }}>
              <input type="text" placeholder="Nama Anda" required className="w-full p-2 text-[11px] border-b border-white/20 bg-transparent focus:outline-none placeholder:opacity-50" style={{ color: "inherit" }} />
              <textarea placeholder="Tulis doa & harapan..." required className="w-full p-2 text-[11px] border-b border-white/20 bg-transparent focus:outline-none min-h-[60px] placeholder:opacity-50" style={{ color: "inherit" }} />
              <select defaultValue="" className="w-full p-2 text-[11px] border-b border-white/20 bg-transparent focus:outline-none opacity-80" style={{ color: "inherit" }}>
                <option value="" disabled>Konfirmasi Kehadiran</option>
                <option value={ATTENDANCE_STATUS.HADIR} className="text-black">Hadir</option>
                <option value={ATTENDANCE_STATUS.TIDAK} className="text-black">Tidak Hadir</option>
              </select>
              <button type="submit" className="mt-3 py-2.5 w-full rounded text-[10px] font-bold uppercase tracking-widest hover:bg-black/5 transition-colors border border-current bg-transparent" style={{ color: "inherit" }}>
                {c.formLabel || "Kirim Ucapan"}
              </button>
            </form>

            <div className="w-full flex flex-col gap-3 mt-2">
              {dummyWishes.slice(0, c.limit || 5).map((wish, i) => (
                <div key={i} className="p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10" style={{ borderColor: "currentColor", backgroundColor: "rgba(255,255,255,0.03)" }}>
                  <div className="flex justify-between items-end mb-1">
                    <span className="font-bold text-[11px] tracking-wide">{wish.name}</span>
                    <span className="text-[9px] opacity-60">{wish.time}</span>
                  </div>
                  <p className="text-[11px] opacity-80 leading-relaxed italic">"{wish.message}"</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      );
    }
    case BLOCK_TYPES.MAP: {
      const c = block.content;
      return (
        <div className={cn("relative w-full cursor-pointer flex justify-center", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <motion.div className={cn("w-full overflow-hidden rounded-xl border border-white/20 pointer-events-none", block.className)} style={{ ...css }} id={block.id} {...motionProps}>
            <iframe src={c.embedUrl} width="100%" height={c.height || "300"} style={{ border: 0, backgroundColor: "#e5e5e5" }} allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </motion.div>
        </div>
      );
    }
    case BLOCK_TYPES.GALLERY: {
      const c = block.content;
      return (
        <div className={cn("relative w-full cursor-pointer", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <motion.div className={cn("w-full pointer-events-none", block.className)} id={block.id} style={css} {...motionProps}>
            {c.layout === GALLERY_LAYOUTS.CAROUSEL ? (
              <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 w-full">
                {c.images.map((img: any) => (
                  <div key={img.id} className="snap-center shrink-0 w-[80%] max-w-[280px] h-64 flex flex-col justify-start">
                    <img src={img.url} alt={img.alt || "Gallery Image"} className="w-full h-full object-cover rounded-xl" />
                  </div>
                ))}
              </div>
            ) : c.layout === "grid" ? (
              <div className="grid grid-cols-2 gap-4 w-full">
                {c.images.map((img: any) => (
                  <div key={img.id} className="w-full aspect-square">
                    <img src={img.url} alt={img.alt || "Gallery Image"} className="w-full h-full object-cover rounded-xl" />
                  </div>
                ))}
              </div>
            ) : (
              // Masonry default
              <div className="columns-2 gap-4 w-full">
                {c.images.map((img: any) => (
                  <div key={img.id} className="break-inside-avoid mb-4 w-full inline-block">
                    <img src={img.url} alt={img.alt || "Gallery Image"} className="w-full h-auto object-cover rounded-xl" />
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      );
    }
    case BLOCK_TYPES.TIMELINE: {
      const c = block.content;
      return (
        <div className={cn("relative w-full cursor-pointer flex justify-center", ring)} onClick={wrapperClick}>
          <EditableIndicator block={block} />
          <motion.div className={cn("w-full flex flex-col items-center pointer-events-none", block.className)} id={block.id} style={css} {...motionProps}>
            {c.events.map((ev: any, idx: number) => (
              <div key={ev.id} className="w-full flex flex-col items-center">
                <h3 className="text-xl font-semibold mb-2 text-center" style={{ fontFamily: "inherit" }}>{ev.title}</h3>
                <p className="text-sm text-center mb-1 font-medium">{ev.date}</p>
                <p className="text-xs text-center opacity-80 mb-4 tracking-wide">{ev.time}</p>
                
                {ev.location && (
                  <p className="text-xs text-center mt-4 opacity-90 leading-relaxed" dangerouslySetInnerHTML={{ __html: ev.location }} />
                )}

                {idx < c.events.length - 1 && (
                  <div className="w-[60%] border-t border-current opacity-30 my-6" />
                )}
              </div>
            ))}
          </motion.div>
        </div>
      );
    }
    default:
      return <div className="text-xs text-neutral-400 text-center p-2">[Unsupported: {(block as any).type}]</div>;
  }
}


// ─── Phone Preview ───────────────────────────────────────
export default function PhonePreview({ theme, isOpened, onAction, deviceMode = "mobile" }: { theme: Theme; isOpened: boolean; onAction: (a: any) => void; deviceMode?: "mobile" | "tablet" | "desktop" }) {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  
  const coverSection = theme.sections[0];
  const contentSections = theme.sections.slice(1);
  const fontUrls = theme.global?.fonts?.urls || [];

  const handleAction = (a: any) => {
    if (a.type === "modal" && a.modalId) {
      setActiveModal(a.modalId);
    } else {
      onAction(a);
    }
  };

  const cssVars = useMemo(() => {
    const vars: any = {};
    if (theme.global?.colors) {
      Object.entries(theme.global.colors).forEach(([key, value]) => {
        vars[`--color-${key}`] = value;
      });
    }
    return vars;
  }, [theme.global?.colors]);

  const coverAnim = useMemo(() => getCoverAnimConfig(theme.global?.coverTransition), [theme.global?.coverTransition]);
  const responsiveCss = useMemo(() => generateResponsiveCss(theme), [theme]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: responsiveCss }} />
      {fontUrls.map((url, i) => <link key={i} rel="stylesheet" href={url} crossOrigin="anonymous" />)}
      <div className="w-full h-full bg-white rounded-[44px] shadow-2xl border-[12px] border-neutral-900 overflow-hidden relative ring-1 ring-neutral-900/10 @container" style={cssVars}>
        {deviceMode === "mobile" && (
          <div className="absolute top-0 inset-x-0 h-8 z-50 flex items-center justify-between px-6 pointer-events-none">
            <div className="w-1/3 text-[10px] font-semibold pt-1 text-white mix-blend-difference">9:41</div>
            <div className="w-1/3 flex justify-center"><div className="w-24 h-6 bg-black rounded-xl" /></div>
            <div className="w-1/3" />
          </div>
        )}
        <div className="h-full w-full overflow-hidden relative bg-[var(--color-cream,#f5f5f5)] text-[var(--color-dark,#111)]">
          <MusicPlayer music={theme.global?.music} isOpened={isOpened} />
          {theme.global?.navigation && <NavigationBar config={theme.global.navigation} isOpened={isOpened} />}
          <div className="h-full w-full overflow-y-auto overflow-x-hidden no-scrollbar">
            {contentSections.map((section, idx) => (
              <SectionRenderer 
                key={section.id} 
                section={section} 
                onAction={handleAction} 
                bottomPadding={idx === contentSections.length - 1 && theme.global?.navigation?.enabled && theme.global?.navigation?.position !== "top" ? (theme.global.navigation.layout === "sticky" ? 72 : 128) : 0}
              />
            ))}
          </div>
          <AnimatePresence>
            {!isOpened && coverSection && (
              <motion.div key="cover" initial={coverAnim.initial} animate={(coverAnim as any).animate} exit={coverAnim.exit} transition={coverAnim.transition} className="absolute inset-0 z-40 bg-white origin-center">
                <SectionRenderer section={coverSection} onAction={handleAction} />
              </motion.div>
            )}
            
            {activeModal === "rsvp" && (
              <motion.div
                key="modal-rsvp"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ y: 50, scale: 0.95 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={{ y: 50, scale: 0.95 }}
                  className="bg-white rounded-2xl w-full overflow-hidden shadow-2xl"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-serif text-neutral-900">RSVP</h3>
                      <button onClick={() => setActiveModal(null)} className="text-neutral-400 hover:text-neutral-800 p-1">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      </button>
                    </div>
                    <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setActiveModal(null); alert("RSVP Terkirim!"); }}>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-neutral-600">Nama Lengkap</label>
                        <input type="text" required className="p-2.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-500" placeholder="Masukkan nama..." />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-neutral-600">Kehadiran</label>
                        <select required className="p-2.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-500 bg-white">
                          <option value="hadir">Ya, saya akan hadir</option>
                          <option value="tidak">Maaf, saya tidak bisa hadir</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-neutral-600">Jumlah Tamu</label>
                        <input type="number" min="1" max="5" defaultValue="1" required className="p-2.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-500" />
                      </div>
                      <button type="submit" className="mt-4 w-full py-3 bg-neutral-900 text-white rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors">
                        Kirim RSVP
                      </button>
                    </form>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
