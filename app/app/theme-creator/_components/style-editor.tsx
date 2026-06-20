"use client";

import { useState } from "react";
import type { StyleConfig } from "@/lib/types";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Monitor, Smartphone, Tablet } from "lucide-react";

import { DISPLAY_TYPES, FLEX_DIRECTIONS } from "@/lib/constants/theme-constants";

interface Props {
  style?: StyleConfig;
  onChange: (updater: (prev: StyleConfig) => StyleConfig) => void;
}

export default function StyleEditor({ style = {}, onChange }: Props) {
  const [breakpoint, setBreakpoint] = useState<"base" | "md" | "lg">("base");

  const handleChange = (key: keyof StyleConfig, value: any) => {
    onChange((prev) => {
      if (breakpoint === "base") {
        return { ...prev, [key]: value };
      } else if (breakpoint === "md") {
        return { ...prev, md: { ...(prev.md || {}), [key]: value } };
      } else if (breakpoint === "lg") {
        return { ...prev, lg: { ...(prev.lg || {}), [key]: value } };
      }
      return prev;
    });
  };

  const handleBorderChange = (key: keyof NonNullable<StyleConfig['border']>, value: any) => {
    const currentBorder = currentStyle.border || {};
    handleChange("border", { ...currentBorder, [key]: value });
  };

  const getSpacingString = (val: any): string => {
    if (typeof val === "string" || typeof val === "number") return String(val);
    if (typeof val === "object" && val !== null) {
      // Very naive mapping of SpacingConfig to a string representation if needed, but we'll use a single text input for now.
      return `${val.top || '0px'} ${val.right || '0px'} ${val.bottom || '0px'} ${val.left || '0px'}`;
    }
    return "";
  };

  const handleTypographyChange = (key: keyof NonNullable<StyleConfig['typography']>, value: any) => {
    const currentTypography = currentStyle.typography || {};
    handleChange("typography", { ...currentTypography, [key]: value });
  };

  const currentStyle = breakpoint === "base" ? style : (style[breakpoint] || {});

  const getPlaceholder = (baseValue: any, defaultText: string) => {
    if (breakpoint !== "base" && baseValue) return `(Mewarisi) ${baseValue}`;
    return defaultText;
  };

  return (
    <div className="space-y-4">
      {/* Breakpoint Switcher */}
      <Tabs value={breakpoint} onValueChange={(v) => setBreakpoint(v as any)}>
        <TabsList className="h-8 w-full grid grid-cols-3">
          <TabsTrigger value="base" className="text-[10px] py-1"><Smartphone size={12} className="mr-1.5" /> Mobile</TabsTrigger>
          <TabsTrigger value="md" className="text-[10px] py-1"><Tablet size={12} className="mr-1.5" /> Tablet</TabsTrigger>
          <TabsTrigger value="lg" className="text-[10px] py-1"><Monitor size={12} className="mr-1.5" /> Desktop</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Layout & Alignment */}
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Tata Letak</label>
        <div className="grid grid-cols-2 gap-2">
          <select
            className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
            value={currentStyle.display || ""}
            onChange={(e) => handleChange("display", e.target.value || undefined)}
          >
            <option value="">{getPlaceholder(style.display, "Default")}</option>
            <option value={DISPLAY_TYPES.BLOCK}>Block</option>
            <option value={DISPLAY_TYPES.FLEX}>Flex</option>
            <option value={DISPLAY_TYPES.GRID}>Grid</option>
            <option value={DISPLAY_TYPES.INLINE_BLOCK}>Inline Block</option>
            <option value={DISPLAY_TYPES.NONE}>Sembunyikan</option>
          </select>

          {currentStyle.display === DISPLAY_TYPES.FLEX && (
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={currentStyle.flexDirection || ""}
              onChange={(e) => handleChange("flexDirection", e.target.value || undefined)}
            >
              <option value="">{getPlaceholder(style.flexDirection, "Arah Flex...")}</option>
              <option value={FLEX_DIRECTIONS.ROW}>Baris (Row)</option>
              <option value={FLEX_DIRECTIONS.COLUMN}>Kolom (Column)</option>
            </select>
          )}
        </div>
        
        {currentStyle.display === DISPLAY_TYPES.FLEX && (
          <div className="grid grid-cols-2 gap-2">
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={currentStyle.justifyContent || ""}
              onChange={(e) => handleChange("justifyContent", e.target.value || undefined)}
            >
              <option value="">{getPlaceholder(style.justifyContent, "Horizontal...")}</option>
              <option value="flex-start">Kiri/Atas</option>
              <option value="center">Tengah</option>
              <option value="flex-end">Kanan/Bawah</option>
              <option value="space-between">Jarak Penuh</option>
            </select>
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={currentStyle.alignItems || ""}
              onChange={(e) => handleChange("alignItems", e.target.value || undefined)}
            >
              <option value="">{getPlaceholder(style.alignItems, "Vertikal...")}</option>
              <option value="flex-start">Atas/Kiri</option>
              <option value="center">Tengah</option>
              <option value="flex-end">Bawah/Kanan</option>
            </select>
            <div className="col-span-2 flex items-center gap-2 mt-1">
              <span className="text-[10px] text-neutral-500 w-16">Jarak (Gap)</span>
              <input
                type="text"
                placeholder={getPlaceholder(style.gap, "e.g. 16px")}
                className="flex-1 p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
                value={(currentStyle.gap as string) || ""}
                onChange={(e) => handleChange("gap", e.target.value || undefined)}
              />
            </div>
          </div>
        )}
      </div>

      {/* Sizing */}
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Ukuran</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Lebar (Width)</span>
            <input
              type="text"
              placeholder="100% atau 200px"
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={(currentStyle.width as string) || ""}
              onChange={(e) => handleChange("width", e.target.value || undefined)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Tinggi (Height)</span>
            <input
              type="text"
              placeholder="100% atau 200px"
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={(currentStyle.height as string) || ""}
              onChange={(e) => handleChange("height", e.target.value || undefined)}
            />
          </div>
        </div>
      </div>

      {/* Opacity & Radius */}
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Tampilan</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Transparansi (0-1)</span>
            <input
              type="number"
              step="0.1"
              min="0"
              max="1"
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={currentStyle.opacity ?? ""}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                handleChange("opacity", isNaN(val) ? undefined : val);
              }}
            />
          </div>
        </div>
      </div>

      {/* Typography */}
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Tipografi (Teks)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Ukuran Font</span>
            <input
              type="text"
              placeholder={getPlaceholder(style.typography?.fontSize, "e.g. 16px atau 1.5rem")}
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={(currentStyle.typography?.fontSize as string) || ""}
              onChange={(e) => handleTypographyChange("fontSize", e.target.value || undefined)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Ketebalan Font</span>
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={currentStyle.typography?.fontWeight || ""}
              onChange={(e) => handleTypographyChange("fontWeight", e.target.value || undefined)}
            >
              <option value="">{breakpoint !== "base" && style.typography?.fontWeight ? `(Mewarisi) ${style.typography.fontWeight}` : "Default"}</option>
              <option value="normal">Normal</option>
              <option value="bold">Tebal (Bold)</option>
              <option value="300">Tipis (Light)</option>
              <option value="600">Sedang (Semi Bold)</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Warna Teks</span>
            <div className="flex gap-1">
              <input
                type="color"
                className="w-6 h-6 p-0 border-0 rounded cursor-pointer shrink-0"
                value={currentStyle.typography?.color || "#000000"}
                onChange={(e) => handleTypographyChange("color", e.target.value)}
              />
              <input
                type="text"
                placeholder={getPlaceholder(style.typography?.color, "Default")}
                className="flex-1 w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700 uppercase"
                value={currentStyle.typography?.color || ""}
                onChange={(e) => handleTypographyChange("color", e.target.value || undefined)}
              />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Rata Teks</span>
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={currentStyle.typography?.textAlign || ""}
              onChange={(e) => handleTypographyChange("textAlign", e.target.value || undefined)}
            >
              <option value="">{breakpoint !== "base" && style.typography?.textAlign ? `(Mewarisi) ${style.typography.textAlign}` : "Default"}</option>
              <option value="left">Kiri</option>
              <option value="center">Tengah</option>
              <option value="right">Kanan</option>
              <option value="justify">Rata Kiri Kanan</option>
            </select>
          </div>
        </div>
      </div>

      {/* Spacing */}
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Jarak (Spacing)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Margin Luar</span>
            <input
              type="text"
              placeholder={getPlaceholder(getSpacingString(style.margin), "e.g. 10px 20px")}
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={getSpacingString(currentStyle.margin)}
              onChange={(e) => handleChange("margin", e.target.value || undefined)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Padding Dalam</span>
            <input
              type="text"
              placeholder={getPlaceholder(getSpacingString(style.padding), "e.g. 10px 20px")}
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={getSpacingString(currentStyle.padding)}
              onChange={(e) => handleChange("padding", e.target.value || undefined)}
            />
          </div>
        </div>
      </div>

      {/* Border */}
      <div className="space-y-2">
        <label className="text-[10px] font-semibold text-neutral-500 uppercase">Garis Tepi (Border)</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Lengkung (Radius)</span>
            <input
              type="text"
              placeholder={getPlaceholder(style.border?.radius, "e.g. 8px")}
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={(currentStyle.border?.radius as string) || ""}
              onChange={(e) => handleBorderChange("radius", e.target.value || undefined)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Ketebalan (Width)</span>
            <input
              type="text"
              placeholder={getPlaceholder(style.border?.width, "e.g. 1px")}
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={(currentStyle.border?.width as string) || ""}
              onChange={(e) => handleBorderChange("width", e.target.value || undefined)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Gaya (Style)</span>
            <select
              className="w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700"
              value={currentStyle.border?.style || ""}
              onChange={(e) => handleBorderChange("style", e.target.value || undefined)}
            >
              <option value="">{breakpoint !== "base" && style.border?.style ? `(Mewarisi) ${style.border.style}` : "Default"}</option>
              <option value="solid">Solid</option>
              <option value="dashed">Dashed</option>
              <option value="dotted">Dotted</option>
              <option value="none">None</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500">Warna (Color)</span>
            <div className="flex gap-1">
              <input
                type="color"
                className="w-6 h-6 p-0 border-0 rounded cursor-pointer shrink-0"
                value={currentStyle.border?.color || "#000000"}
                onChange={(e) => handleBorderChange("color", e.target.value)}
              />
              <input
                type="text"
                placeholder={getPlaceholder(style.border?.color, "#000000")}
                className="flex-1 w-full p-1.5 text-xs bg-white border border-neutral-200 rounded text-neutral-700 uppercase"
                value={currentStyle.border?.color || ""}
                onChange={(e) => handleBorderChange("color", e.target.value || undefined)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
