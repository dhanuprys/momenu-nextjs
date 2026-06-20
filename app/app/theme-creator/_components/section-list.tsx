"use client";

import { useState } from "react";
import { Plus, Trash2, ChevronUp, ChevronDown, LayoutTemplate } from "lucide-react";
import type { Section } from "@/lib/types";
import { sectionTemplates } from "@/lib/theme-editor/section-templates";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";

interface SectionListProps {
  sections: Section[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAdd: (section: Section) => void;
  onRemove: (id: string) => void;
  onMove: (from: number, to: number) => void;
}

export default function SectionList({ sections, selectedId, onSelect, onAdd, onRemove, onMove }: SectionListProps) {
  const [showTemplates, setShowTemplates] = useState(false);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">Bagian (Section)</h3>
        <button
          onClick={() => setShowTemplates(!showTemplates)}
          className="p-1 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors"
          title="Tambah Bagian"
        >
          <Plus size={14} />
        </button>
      </div>

      {showTemplates && (
        <div className="mb-4 p-2 bg-neutral-50 rounded-lg border border-neutral-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold text-neutral-600 uppercase">Pilih Template</span>
            <button onClick={() => setShowTemplates(false)} className="text-neutral-400 hover:text-neutral-700">
              <Plus size={12} className="rotate-45" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {sectionTemplates.map((tpl) => {
              const Icon = (Icons as any)[tpl.icon] || LayoutTemplate;
              return (
                <button
                  key={tpl.id}
                  onClick={() => {
                    onAdd(tpl.factory());
                    setShowTemplates(false);
                  }}
                  className="flex items-center gap-2 p-2 rounded-md hover:bg-white border border-transparent hover:border-neutral-200 text-left transition-all group"
                >
                  <div className="p-1.5 bg-neutral-200 rounded text-neutral-600 group-hover:bg-blue-100 group-hover:text-blue-600">
                    <Icon size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-neutral-800">{tpl.name}</div>
                    <div className="text-[9px] text-neutral-500 line-clamp-1">{tpl.description}</div>
                  </div>
                  <Plus size={14} className="text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto no-scrollbar space-y-1.5 -mx-1 px-1">
        {sections.map((section, index) => {
          const isSelected = selectedId === section.id;
          return (
            <div
              key={section.id}
              onClick={() => onSelect(section.id)}
              className={cn(
                "group flex flex-col p-2 rounded-lg border transition-all cursor-pointer",
                isSelected
                  ? "bg-blue-50 border-blue-200 shadow-sm"
                  : "bg-white border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50"
              )}
            >
              <div className="flex items-center gap-2">
                <div className="flex flex-col">
                  <button
                    onClick={(e) => { e.stopPropagation(); if (index > 0) onMove(index, index - 1); }}
                    className="text-neutral-300 hover:text-neutral-600 disabled:opacity-30 p-0.5"
                    disabled={index === 0}
                  >
                    <ChevronUp size={12} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); if (index < sections.length - 1) onMove(index, index + 1); }}
                    className="text-neutral-300 hover:text-neutral-600 disabled:opacity-30 p-0.5"
                    disabled={index === sections.length - 1}
                  >
                    <ChevronDown size={12} />
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <div className={cn("text-xs font-semibold truncate", isSelected ? "text-blue-700" : "text-neutral-700")}>
                    {section.name || `Bagian ${index + 1}`}
                  </div>
                  <div className="text-[10px] text-neutral-400 truncate font-mono">
                    {section.id}
                  </div>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); onRemove(section.id); }}
                  className="opacity-0 group-hover:opacity-100 p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded transition-all"
                  title="Hapus Bagian"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}
        {sections.length === 0 && (
          <div className="text-center p-4 text-xs text-neutral-500 italic border border-dashed rounded-lg">
            Tidak ada bagian. Tambahkan dari template.
          </div>
        )}
      </div>
    </div>
  );
}
