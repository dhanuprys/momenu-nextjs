"use client";

import { useState } from "react";
import type { ThemeEditorAPI } from "@/lib/theme-editor/use-theme-editor";
import type { Block, Section, StyleConfig, TypographyConfig, BackgroundConfig, AnimationConfig } from "@/lib/types";
import StyleEditor from "./style-editor";
import TypographyEditor from "./typography-editor";
import BackgroundEditor from "./background-editor";
import AnimationEditor from "./animation-editor";
import GlobalSettings from "./global-settings";
import { JsonEditor } from "./json-editor";
import { Copy, Trash2, ChevronDown, ChevronRight, Lock, Unlock, MousePointer } from "lucide-react";
import { COUNTDOWN_LAYOUTS, CONTAINER_LAYOUTS, DIVIDER_VARIANTS, GUESTBOOK_DISPLAY_MODES, GALLERY_LAYOUTS, TIMELINE_LAYOUTS } from "@/lib/constants/theme-constants";

interface Props {
  editor: ThemeEditorAPI;
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-neutral-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-3 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors"
      >
        {title}
        {open ? <ChevronDown size={14} className="text-neutral-400" /> : <ChevronRight size={14} className="text-neutral-400" />}
      </button>
      {open && <div className="p-3 pt-0">{children}</div>}
    </div>
  );
}

export default function PropertyInspector({ editor }: Props) {
  const { selectedBlock, selectedSection, updateBlock, updateSection, removeBlock, addBlock, findSectionForBlock } = editor;

  if (selectedBlock) {
    const b = selectedBlock;
    const isEditable = b.editable === true || (typeof b.editable === "object" && b.editable !== null);
    
    return (
      <div className="flex flex-col h-full bg-white">
        <div className="p-3 border-b border-neutral-200 bg-neutral-50 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-neutral-800">Properti Blok</h3>
            <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{b.type}</div>
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => {
                const sectionId = findSectionForBlock(b.id);
                if (sectionId) addBlock(sectionId, b.type as any); // Simplification: appends to bottom
              }}
              className="p-1.5 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200 rounded"
              title="Duplikat"
            >
              <Copy size={14} />
            </button>
            <button
              onClick={() => removeBlock(b.id)}
              className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded"
              title="Hapus Blok"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {/* Content Editor */}
          <Accordion title="Konten (Data)" defaultOpen={true}>
            {b.type === "text" && (
              <div className="space-y-2">
                <span className="text-[10px] text-neutral-500 block">Teks</span>
                <textarea
                  className="w-full p-2 text-xs border border-neutral-200 rounded min-h-[80px]"
                  value={(b as any).content.text}
                  onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, text: e.target.value } }))}
                />
                <span className="text-[10px] text-neutral-500 block mt-2">Tag HTML</span>
                <select
                  className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded"
                  value={(b as any).content.as || "p"}
                  onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, as: e.target.value } }))}
                >
                  <option value="h1">Heading 1 (Sangat Besar)</option>
                  <option value="h2">Heading 2 (Besar)</option>
                  <option value="h3">Heading 3 (Sedang)</option>
                  <option value="p">Paragraf (Normal)</option>
                  <option value="span">Span (Inline)</option>
                </select>
              </div>
            )}
            
            {b.type === "image" && (
              <div className="space-y-2">
                <span className="text-[10px] text-neutral-500 block">URL Gambar</span>
                <input
                  type="text"
                  className="w-full p-2 text-xs border border-neutral-200 rounded"
                  value={(b as any).content.src}
                  onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, src: e.target.value } }))}
                />
                <span className="text-[10px] text-neutral-500 block mt-2">Alt Text</span>
                <input
                  type="text"
                  className="w-full p-2 text-xs border border-neutral-200 rounded"
                  value={(b as any).content.alt}
                  onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, alt: e.target.value } }))}
                />
              </div>
            )}

            {b.type === "video" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">URL Video (MP4)</span>
                  <input
                    type="text"
                    className="w-full p-2 text-xs border border-neutral-200 rounded font-mono"
                    value={(b as any).content.src}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, src: e.target.value } }))}
                  />
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={(b as any).content.autoplay} onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, autoplay: e.target.checked } }))} className="w-3 h-3 accent-blue-600" />
                    <span className="text-[10px] text-neutral-600 font-semibold">Autoplay</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={(b as any).content.loop} onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, loop: e.target.checked } }))} className="w-3 h-3 accent-blue-600" />
                    <span className="text-[10px] text-neutral-600 font-semibold">Loop</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={(b as any).content.controls} onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, controls: e.target.checked } }))} className="w-3 h-3 accent-blue-600" />
                    <span className="text-[10px] text-neutral-600 font-semibold">Controls</span>
                  </label>
                </div>
              </div>
            )}

            {b.type === "button" && (
              <div className="space-y-2">
                <span className="text-[10px] text-neutral-500 block">Label Tombol</span>
                <input
                  type="text"
                  className="w-full p-2 text-xs border border-neutral-200 rounded"
                  value={(b as any).content.label}
                  onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, label: e.target.value } }))}
                />
              </div>
            )}

            {b.type === "countdown" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Tanggal & Waktu Acara</span>
                  <input
                    type="datetime-local"
                    className="w-full p-2 text-xs border border-neutral-200 rounded font-mono"
                    value={(() => {
                      const d = new Date((b as any).content.targetDate);
                      if (isNaN(d.getTime())) return "";
                      return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
                    })()}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, targetDate: new Date(e.target.value).toISOString() } }))}
                  />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Tata Letak (Layout)</span>
                  <select
                    className="w-full p-2 text-xs bg-white border border-neutral-200 rounded"
                    value={(b as any).content.layout || COUNTDOWN_LAYOUTS.HORIZONTAL}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, layout: e.target.value } }))}
                  >
                    <option value={COUNTDOWN_LAYOUTS.HORIZONTAL}>Mendatar (Horizontal)</option>
                    <option value={COUNTDOWN_LAYOUTS.VERTICAL}>Menurun (Vertical)</option>
                    <option value={COUNTDOWN_LAYOUTS.GRID}>Kotak 2x2 (Grid)</option>
                    <option value={COUNTDOWN_LAYOUTS.BOXED}>Berbingkai (Boxed)</option>
                    <option value={COUNTDOWN_LAYOUTS.CIRCLE}>Lingkaran (Circle)</option>
                    <option value={COUNTDOWN_LAYOUTS.MINIMAL}>Minimalis (Minimal)</option>
                  </select>
                </div>
              </div>
            )}

            {b.type === "container" && (
              <div className="space-y-2">
                <span className="text-[10px] text-neutral-500 block">Layout Sub-Blok</span>
                <select
                  className="w-full p-2 text-xs bg-white border border-neutral-200 rounded"
                  value={(b as any).content.layout || CONTAINER_LAYOUTS.FLEX}
                  onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, layout: e.target.value } }))}
                >
                  <option value={CONTAINER_LAYOUTS.FLEX}>Flexbox</option>
                  <option value={CONTAINER_LAYOUTS.GRID}>Grid</option>
                  <option value={CONTAINER_LAYOUTS.MASONRY}>Masonry</option>
                  <option value={CONTAINER_LAYOUTS.CAROUSEL}>Carousel</option>
                  <option value={CONTAINER_LAYOUTS.ABSOLUTE}>Bebas (Absolute)</option>
                </select>
              </div>
            )}

            {b.type === "divider" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Garis (Variant)</span>
                  <select
                    className="w-full p-2 text-xs bg-white border border-neutral-200 rounded"
                    value={(b as any).content.variant || DIVIDER_VARIANTS.LINE}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, variant: e.target.value } }))}
                  >
                    <option value={DIVIDER_VARIANTS.LINE}>Garis Penuh (Solid)</option>
                    <option value={DIVIDER_VARIANTS.DOTTED}>Titik-titik (Dotted)</option>
                    <option value={DIVIDER_VARIANTS.DASHED}>Putus-putus (Dashed)</option>
                    <option value={DIVIDER_VARIANTS.ORNAMENT}>Ornamen (Gambar)</option>
                  </select>
                </div>
                {(b as any).content.variant === "ornament" ? (
                  <div>
                    <span className="text-[10px] text-neutral-500 block mb-1">URL Ornamen</span>
                    <input
                      type="text"
                      className="w-full p-2 text-xs border border-neutral-200 rounded"
                      value={(b as any).content.ornamentSrc || ""}
                      onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, ornamentSrc: e.target.value } }))}
                    />
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <span className="text-[10px] text-neutral-500 block mb-1">Ketebalan</span>
                      <input
                        type="number"
                        className="w-full p-2 text-xs border border-neutral-200 rounded"
                        value={(b as any).content.thickness || 1}
                        onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, thickness: parseFloat(e.target.value) } }))}
                      />
                    </div>
                    <div className="flex-1">
                      <span className="text-[10px] text-neutral-500 block mb-1">Warna</span>
                      <input
                        type="color"
                        className="w-full h-[30px] p-0 border-0 rounded"
                        value={(b as any).content.color || "#000000"}
                        onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, color: e.target.value } }))}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {b.type === "spacer" && (
              <div className="space-y-2">
                <span className="text-[10px] text-neutral-500 block">Tinggi Ruang Kosong</span>
                <input
                  type="text"
                  className="w-full p-2 text-xs border border-neutral-200 rounded"
                  placeholder="e.g. 40px"
                  value={(b as any).content.height || "40px"}
                  onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, height: e.target.value } }))}
                />
              </div>
            )}

            {b.type === "map" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Google Maps Embed URL</span>
                  <textarea
                    className="w-full p-2 text-xs border border-neutral-200 rounded font-mono min-h-[80px]"
                    placeholder="<iframe src='...' /> or raw URL"
                    value={(b as any).content.embedUrl || ""}
                    onChange={(e) => {
                      let val = e.target.value;
                      if (val.includes("src=")) {
                        const match = val.match(/src="([^"]+)"/);
                        if (match) val = match[1];
                      }
                      updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, embedUrl: val } }));
                    }}
                  />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Tinggi Peta</span>
                  <input
                    type="text"
                    className="w-full p-2 text-xs border border-neutral-200 rounded"
                    placeholder="e.g. 250px"
                    value={(b as any).content.height || "250"}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, height: e.target.value } }))}
                  />
                </div>
              </div>
            )}

            {b.type === "bank-account" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Nama Bank / Dompet Digital</span>
                  <input
                    type="text"
                    className="w-full p-2 text-xs border border-neutral-200 rounded"
                    value={(b as any).content.bankName || ""}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, bankName: e.target.value } }))}
                  />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Nama Rekening</span>
                  <input
                    type="text"
                    className="w-full p-2 text-xs border border-neutral-200 rounded"
                    value={(b as any).content.accountName || ""}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, accountName: e.target.value } }))}
                  />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Nomor Rekening</span>
                  <input
                    type="text"
                    className="w-full p-2 text-xs border border-neutral-200 rounded font-mono"
                    value={(b as any).content.accountNumber || ""}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, accountNumber: e.target.value } }))}
                  />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">URL QRIS (Opsional)</span>
                  <input
                    type="text"
                    className="w-full p-2 text-xs border border-neutral-200 rounded"
                    value={(b as any).content.qrCodeUrl || ""}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, qrCodeUrl: e.target.value } }))}
                  />
                </div>
              </div>
            )}

            {b.type === "guestbook" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Bentuk Tampilan</span>
                  <select
                    className="w-full p-2 text-xs bg-white border border-neutral-200 rounded"
                    value={(b as any).content.displayMode || GUESTBOOK_DISPLAY_MODES.LIST}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, displayMode: e.target.value } }))}
                  >
                    <option value={GUESTBOOK_DISPLAY_MODES.LIST}>Daftar (List)</option>
                    <option value={GUESTBOOK_DISPLAY_MODES.MASONRY}>Acak (Masonry)</option>
                    <option value={GUESTBOOK_DISPLAY_MODES.MARQUEE}>Berjalan (Marquee)</option>
                  </select>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Batas Tampil (Limit)</span>
                  <input
                    type="number"
                    className="w-full p-2 text-xs border border-neutral-200 rounded"
                    value={(b as any).content.limit || 5}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, limit: parseInt(e.target.value) } }))}
                  />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Label Tombol Formulir</span>
                  <input
                    type="text"
                    className="w-full p-2 text-xs border border-neutral-200 rounded"
                    value={(b as any).content.formLabel || "Kirim Ucapan"}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, formLabel: e.target.value } }))}
                  />
                </div>
              </div>
            )}

            {b.type === "gallery" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Tata Letak (Layout)</span>
                  <select
                    className="w-full p-2 text-xs bg-white border border-neutral-200 rounded"
                    value={(b as any).content.layout || GALLERY_LAYOUTS.MASONRY}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, layout: e.target.value } }))}
                  >
                    <option value={GALLERY_LAYOUTS.MASONRY}>Acak (Masonry)</option>
                    <option value={GALLERY_LAYOUTS.CAROUSEL}>Geser (Carousel)</option>
                    <option value={GALLERY_LAYOUTS.GRID}>Kotak (Grid)</option>
                  </select>
                </div>
                <div className="-mx-3 -mb-3 mt-4 border-t border-neutral-200 flex flex-col h-[50vh]">
                  <div className="px-3 py-2 bg-neutral-100/50 border-b border-neutral-200 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider">Daftar Foto (JSON)</span>
                  </div>
                  <JsonEditor
                    className="flex-1"
                    value={(b as any).content.images || []}
                    onChange={(parsed) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, images: parsed } }))}
                  />
                </div>
              </div>
            )}

            {b.type === "timeline" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Tata Letak (Layout)</span>
                  <select
                    className="w-full p-2 text-xs bg-white border border-neutral-200 rounded"
                    value={(b as any).content.layout || TIMELINE_LAYOUTS.VERTICAL}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, layout: e.target.value } }))}
                  >
                    <option value={TIMELINE_LAYOUTS.VERTICAL}>Menurun (Vertical)</option>
                    <option value={TIMELINE_LAYOUTS.CARDS}>Kartu Berderet (Cards)</option>
                  </select>
                </div>
                <div className="-mx-3 -mb-3 mt-4 border-t border-neutral-200 flex flex-col h-[50vh]">
                  <div className="px-3 py-2 bg-neutral-100/50 border-b border-neutral-200 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider">Daftar Acara (JSON)</span>
                  </div>
                  <JsonEditor
                    className="flex-1"
                    value={(b as any).content.events || []}
                    onChange={(parsed) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, events: parsed } }))}
                  />
                </div>
              </div>
            )}

            {b.type === "form" && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] text-neutral-500 block mb-1">Target API (Action URL)</span>
                  <input
                    type="text"
                    className="w-full p-2 text-xs border border-neutral-200 rounded font-mono"
                    value={(b as any).content.action || ""}
                    onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, action: e.target.value } }))}
                  />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <span className="text-[10px] text-neutral-500 block mb-1">Method</span>
                    <select
                      className="w-full p-2 text-xs bg-white border border-neutral-200 rounded"
                      value={(b as any).content.method || "POST"}
                      onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, method: e.target.value } }))}
                    >
                      <option value="POST">POST</option>
                      <option value="PUT">PUT</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] text-neutral-500 block mb-1">Tombol Submit</span>
                    <input
                      type="text"
                      className="w-full p-2 text-xs border border-neutral-200 rounded"
                      value={(b as any).content.submitLabel || "Kirim"}
                      onChange={(e) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, submitLabel: e.target.value } }))}
                    />
                  </div>
                </div>
                <div className="-mx-3 -mb-3 mt-4 border-t border-neutral-200 flex flex-col h-[50vh]">
                  <div className="px-3 py-2 bg-neutral-100/50 border-b border-neutral-200 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider">Daftar Input (JSON)</span>
                  </div>
                  <JsonEditor
                    className="flex-1"
                    value={(b as any).content.fields || []}
                    onChange={(parsed) => updateBlock(b.id, (prev) => ({ ...prev, content: { ...(prev as any).content, fields: parsed } }))}
                  />
                </div>
              </div>
            )}
          </Accordion>

          {/* Editable Control */}
          <Accordion title="Pengaturan Klien (Editable)" defaultOpen={true}>
            <div className="space-y-3">
              <label className="flex items-start gap-2 cursor-pointer group">
                <div className="mt-0.5">
                  <input
                    type="checkbox"
                    className="w-3.5 h-3.5 accent-blue-600 cursor-pointer"
                    checked={isEditable}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      updateBlock(b.id, (prev) => ({
                        ...prev,
                        editable: checked ? { label: prev.name || "Konten Baru" } : false
                      }));
                    }}
                  />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-neutral-800 flex items-center gap-1.5">
                    {isEditable ? <Unlock size={12} className="text-blue-500" /> : <Lock size={12} className="text-neutral-400" />}
                    Bisa Diubah Klien
                  </div>
                  <div className="text-[10px] text-neutral-500 mt-0.5">
                    Jika aktif, klien bisa mengubah teks/gambar ini melalui dashboard.
                  </div>
                </div>
              </label>

              {isEditable && (
                <div className="pl-6 space-y-2 pt-1">
                  <div>
                    <span className="text-[10px] text-neutral-500 block mb-1">Label di Dashboard Klien</span>
                    <input
                      type="text"
                      className="w-full p-1.5 text-xs border border-neutral-200 rounded"
                      placeholder="e.g. Nama Pengantin Pria"
                      value={typeof b.editable === "object" ? b.editable.label || "" : ""}
                      onChange={(e) => updateBlock(b.id, (prev) => ({
                        ...prev,
                        editable: { ...(typeof prev.editable === "object" ? prev.editable : {}), label: e.target.value }
                      }))}
                    />
                  </div>
                </div>
              )}
            </div>
          </Accordion>

          {/* Background */}
          <Accordion title="Latar Belakang (Background)">
            <BackgroundEditor
              background={b.style?.background}
              onChange={(updater) => updateBlock(b.id, (prev) => ({
                ...prev,
                style: { ...prev.style, background: updater(prev.style?.background) }
              }))}
            />
          </Accordion>

          {/* Style / Layout */}
          <Accordion title="Gaya Lanjutan (Layout, Spasi, Teks)">
            <StyleEditor
              style={b.style}
              onChange={(updater) => updateBlock(b.id, (prev) => ({
                ...prev,
                style: updater(prev.style || {})
              }))}
            />
          </Accordion>

          {/* Animation */}
          <Accordion title="Animasi">
            <AnimationEditor
              animation={b.animation}
              onChange={(updater) => updateBlock(b.id, (prev) => ({
                ...prev,
                animation: updater(prev.animation)
              }))}
            />
          </Accordion>
        </div>
      </div>
    );
  }

  if (selectedSection) {
    const s = selectedSection;
    return (
      <div className="flex flex-col h-full bg-white">
        <div className="p-3 border-b border-neutral-200 bg-neutral-50">
          <h3 className="text-xs font-bold text-neutral-800">Properti Bagian (Section)</h3>
          <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{s.id}</div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          <Accordion title="Pengaturan Dasar" defaultOpen={true}>
            <div className="space-y-2">
              <span className="text-[10px] text-neutral-500 block">Nama Bagian (Internal)</span>
              <input
                type="text"
                className="w-full p-2 text-xs border border-neutral-200 rounded"
                value={s.name || ""}
                onChange={(e) => updateSection(s.id, (prev) => ({ ...prev, name: e.target.value }))}
                placeholder="e.g. Bagian Pasangan"
              />
            </div>
          </Accordion>

          {/* Background */}
          <Accordion title="Latar Belakang (Background)" defaultOpen={true}>
            <BackgroundEditor
              background={s.style?.background}
              onChange={(updater) => updateSection(s.id, (prev) => ({
                ...prev,
                style: { ...prev.style, background: updater(prev.style?.background) }
              }))}
            />
          </Accordion>

          {/* Ornamen / Decorations */}
          <Accordion title="Ornamen / Dekorasi (Overlay)" defaultOpen={false}>
            <div className="-mx-3 -mb-3 flex flex-col h-[50vh]">
              <div className="px-3 py-2 bg-neutral-100/50 border-b border-neutral-200 flex justify-between items-center">
                <span className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider">Daftar Ornamen (JSON)</span>
              </div>
              <JsonEditor
                className="flex-1"
                value={s.decorations || []}
                onChange={(parsed) => updateSection(s.id, (prev) => ({ ...prev, decorations: parsed }))}
              />
            </div>
          </Accordion>

          {/* Style / Layout */}
          <Accordion title="Gaya Lanjutan (Layout, Spasi, Teks)">
            <StyleEditor
              style={s.style}
              onChange={(updater) => updateSection(s.id, (prev) => ({
                ...prev,
                style: updater(prev.style || {})
              }))}
            />
          </Accordion>
        </div>
      </div>
    );
  }

  return <GlobalSettings editor={editor} />;
}
