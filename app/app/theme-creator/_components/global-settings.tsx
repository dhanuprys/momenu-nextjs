"use client";

import { useState } from "react";
import type { ThemeEditorAPI } from "@/lib/theme-editor/use-theme-editor";
import { Globe, Palette, Type, Navigation, ChevronDown, ChevronRight, Sparkles, Music } from "lucide-react";
import { cn } from "@/lib/utils";
import { COVER_TRANSITIONS, NAVIGATION_POSITIONS, NAVIGATION_LAYOUTS } from "@/lib/constants/theme-constants";

function Accordion({ title, icon: Icon, children, defaultOpen = false }: { title: string; icon?: any; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-neutral-200 last:border-0 bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-3 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon size={14} className="text-neutral-500" />}
          {title}
        </div>
        {open ? <ChevronDown size={14} className="text-neutral-400" /> : <ChevronRight size={14} className="text-neutral-400" />}
      </button>
      {open && <div className="p-3 pt-0">{children}</div>}
    </div>
  );
}

export default function GlobalSettings({ editor }: { editor: ThemeEditorAPI }) {
  const { theme, updateGlobal } = editor;
  const global = theme.global || {};

  return (
    <div className="flex flex-col h-full bg-neutral-50">
      <div className="p-4 border-b border-neutral-200 bg-white">
        <div className="flex items-center gap-2 mb-1">
          <Globe size={16} className="text-blue-500" />
          <h3 className="text-sm font-bold text-neutral-800">Pengaturan Global</h3>
        </div>
        <p className="text-[10px] text-neutral-500">Edit gaya visual yang diterapkan ke seluruh tema.</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Colors */}
        <Accordion title="Palet Warna" icon={Palette} defaultOpen={true}>
          <div className="space-y-3">
            {[
              { key: "primary", label: "Warna Utama (Primary)", desc: "Digunakan untuk teks utama atau latar utama" },
              { key: "accent", label: "Aksen (Accent)", desc: "Digunakan untuk tombol, ornamen, atau *highlight*" },
              { key: "dark", label: "Warna Gelap (Dark)", desc: "Digunakan untuk teks pada latar terang" },
              { key: "cream", label: "Krem (Cream)", desc: "Digunakan untuk latar belakang alternatif" },
            ].map((color) => {
              const val = global.colors?.[color.key as keyof typeof global.colors] || "";
              return (
                <div key={color.key} className="space-y-1">
                  <span className="text-[10px] font-semibold text-neutral-700">{color.label}</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={val}
                      onChange={(e) => updateGlobal((g) => ({ ...g, colors: { ...g?.colors, [color.key]: e.target.value } }))}
                      className="w-6 h-6 rounded cursor-pointer border-0 p-0"
                    />
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => updateGlobal((g) => ({ ...g, colors: { ...g?.colors, [color.key]: e.target.value } }))}
                      className="flex-1 p-1.5 text-[10px] border border-neutral-200 rounded font-mono uppercase"
                    />
                  </div>
                  <p className="text-[9px] text-neutral-400 leading-tight">{color.desc}</p>
                </div>
              );
            })}
          </div>
        </Accordion>

        {/* Typography */}
        <Accordion title="Tipografi" icon={Type}>
          <div className="space-y-3">
            <div>
              <span className="text-[10px] font-semibold text-neutral-700 block mb-1">Font Utama (Heading)</span>
              <input
                type="text"
                placeholder="e.g. 'Cinzel', serif"
                value={global.fonts?.heading || ""}
                onChange={(e) => updateGlobal((g) => ({ ...g, fonts: { ...g?.fonts, heading: e.target.value } }))}
                className="w-full p-2 text-xs border border-neutral-200 rounded font-mono"
              />
            </div>
            <div>
              <span className="text-[10px] font-semibold text-neutral-700 block mb-1">Font Teks (Body)</span>
              <input
                type="text"
                placeholder="e.g. 'Lora', serif"
                value={global.fonts?.body || ""}
                onChange={(e) => updateGlobal((g) => ({ ...g, fonts: { ...g?.fonts, body: e.target.value } }))}
                className="w-full p-2 text-xs border border-neutral-200 rounded font-mono"
              />
            </div>
            <div>
              <span className="text-[10px] font-semibold text-neutral-700 block mb-1">Google Fonts Import URL</span>
              <p className="text-[9px] text-neutral-400 mb-1 leading-tight">Masukkan tag href langsung dari Google Fonts.</p>
              <input
                type="text"
                value={global.fonts?.urls?.[0] || ""}
                onChange={(e) => updateGlobal((g) => ({ ...g, fonts: { ...g?.fonts, urls: [e.target.value] } }))}
                className="w-full p-2 text-[10px] border border-neutral-200 rounded font-mono"
              />
            </div>
          </div>
        </Accordion>

        {/* Navigation */}
        <Accordion title="Navigasi" icon={Navigation}>
          <div className="space-y-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={global.navigation?.enabled || false}
                onChange={(e) => updateGlobal((g) => ({ ...g, navigation: { ...g?.navigation, enabled: e.target.checked } }))}
                className="accent-blue-600"
              />
              <span className="text-xs font-semibold text-neutral-700">Tampilkan Navigasi Melayang</span>
            </label>

            {global.navigation?.enabled && (
              <div className="space-y-3">
                <div>
                  <span className="text-[10px] font-semibold text-neutral-700 block mb-1">Posisi</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateGlobal((g) => ({ ...g, navigation: { ...g?.navigation, position: NAVIGATION_POSITIONS.TOP } }))}
                      className={cn("flex-1 p-1.5 text-xs rounded border text-center transition-colors", global.navigation.position === NAVIGATION_POSITIONS.TOP ? "bg-blue-50 border-blue-200 text-blue-700 font-bold" : "bg-white border-neutral-200 hover:bg-neutral-50")}
                    >
                      Atas
                    </button>
                    <button
                      onClick={() => updateGlobal((g) => ({ ...g, navigation: { ...g?.navigation, position: NAVIGATION_POSITIONS.BOTTOM } }))}
                      className={cn("flex-1 p-1.5 text-xs rounded border text-center transition-colors", global.navigation.position !== NAVIGATION_POSITIONS.TOP ? "bg-blue-50 border-blue-200 text-blue-700 font-bold" : "bg-white border-neutral-200 hover:bg-neutral-50")}
                    >
                      Bawah
                    </button>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-neutral-700 block mb-1">Tata Letak (Layout)</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateGlobal((g) => ({ ...g, navigation: { ...g?.navigation, layout: NAVIGATION_LAYOUTS.FLOATING } }))}
                      className={cn("flex-1 p-1.5 text-xs rounded border text-center transition-colors", (!global.navigation.layout || global.navigation.layout === NAVIGATION_LAYOUTS.FLOATING) ? "bg-blue-50 border-blue-200 text-blue-700 font-bold" : "bg-white border-neutral-200 hover:bg-neutral-50")}
                    >
                      Melayang
                    </button>
                    <button
                      onClick={() => updateGlobal((g) => ({ ...g, navigation: { ...g?.navigation, layout: NAVIGATION_LAYOUTS.STICKY } }))}
                      className={cn("flex-1 p-1.5 text-xs rounded border text-center transition-colors", global.navigation.layout === NAVIGATION_LAYOUTS.STICKY ? "bg-blue-50 border-blue-200 text-blue-700 font-bold" : "bg-white border-neutral-200 hover:bg-neutral-50")}
                    >
                      Menempel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Accordion>

        {/* Music */}
        <Accordion title="Musik Latar" icon={Music}>
          <div className="space-y-3">
            <div>
              <span className="text-[10px] font-semibold text-neutral-700 block mb-1">URL Audio (MP3)</span>
              <input
                type="text"
                placeholder="https://..."
                value={global.music?.url || ""}
                onChange={(e) => updateGlobal((g) => ({ ...g, music: { ...g?.music, url: e.target.value } }))}
                className="w-full p-2 text-xs border border-neutral-200 rounded font-mono"
              />
            </div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={global.music?.autoplay ?? true}
                  onChange={(e) => updateGlobal((g) => ({ ...g, music: { ...g?.music, url: g?.music?.url || "", autoplay: e.target.checked } }))}
                  className="accent-blue-600"
                />
                <span className="text-[10px] font-semibold text-neutral-700">Autoplay</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={global.music?.loop ?? true}
                  onChange={(e) => updateGlobal((g) => ({ ...g, music: { ...g?.music, url: g?.music?.url || "", loop: e.target.checked } }))}
                  className="accent-blue-600"
                />
                <span className="text-[10px] font-semibold text-neutral-700">Loop</span>
              </label>
            </div>
          </div>
        </Accordion>

        {/* Cover Transition */}
        <Accordion title="Transisi Sampul" icon={Sparkles}>
          <div className="space-y-3">
            <div>
              <span className="text-[10px] font-semibold text-neutral-700 block mb-1">Gaya Buka Undangan</span>
              <select
                className="w-full p-2 text-xs bg-white border border-neutral-200 rounded"
                value={global.coverTransition || "slide-up"}
                onChange={(e) => updateGlobal((g) => ({ ...g, coverTransition: e.target.value as any }))}
              >
                {COVER_TRANSITIONS.map(transition => (
                  <option key={transition.value} value={transition.value}>
                    {transition.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[9px] text-neutral-400 leading-tight">
              Animasi ini akan diputar saat tamu mengklik tombol &quot;Buka Undangan&quot;.
            </p>
          </div>
        </Accordion>
      </div>
    </div>
  );
}
