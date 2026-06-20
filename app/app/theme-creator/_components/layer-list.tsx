"use client";

import { ChevronUp, ChevronDown, Trash2, Layers } from "lucide-react";
import type { Section, Block } from "@/lib/types";
import { cn } from "@/lib/utils";

interface LayerListProps {
  section: Section | undefined;
  selectedBlockId: string | null;
  onSelectBlock: (id: string) => void;
  onRemoveBlock: (id: string) => void;
  onMoveBlock: (from: number, to: number) => void;
}

export default function LayerList({ section, selectedBlockId, onSelectBlock, onRemoveBlock, onMoveBlock }: LayerListProps) {
  if (!section) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-neutral-400">
        <Layers size={24} className="mb-2 opacity-50" />
        <p className="text-xs">Pilih salah satu bagian (section) untuk melihat daftar lapisannya.</p>
      </div>
    );
  }

  if (section.blocks.length === 0) {
    return (
      <div className="text-center p-4 text-xs text-neutral-500 italic border border-dashed rounded-lg">
        Tidak ada blok di bagian ini.
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">Lapisan: {section.name || section.id}</h3>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-1.5 -mx-1 px-1">
        {section.blocks.map((block, index) => {
          const isSelected = selectedBlockId === block.id;
          const label = (block as any).editable?.label || block.type;
          
          return (
            <div
              key={block.id}
              onClick={() => onSelectBlock(block.id)}
              className={cn(
                "group flex items-center gap-2 p-2 rounded-lg border transition-all cursor-pointer",
                isSelected
                  ? "bg-blue-50 border-blue-200 shadow-sm"
                  : "bg-white border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50"
              )}
            >
              <div className="flex flex-col">
                <button
                  onClick={(e) => { e.stopPropagation(); onMoveBlock(index, index - 1); }}
                  className="text-neutral-300 hover:text-neutral-600 disabled:opacity-30 p-0.5"
                  disabled={index === 0}
                >
                  <ChevronUp size={12} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onMoveBlock(index, index + 1); }}
                  className="text-neutral-300 hover:text-neutral-600 disabled:opacity-30 p-0.5"
                  disabled={index === section.blocks.length - 1}
                >
                  <ChevronDown size={12} />
                </button>
              </div>
              <div className="flex-1 min-w-0">
                <div className={cn("text-xs font-semibold truncate", isSelected ? "text-blue-700" : "text-neutral-700")}>
                  {label}
                </div>
                <div className="text-[10px] text-neutral-400 truncate font-mono uppercase">
                  {block.type}
                </div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onRemoveBlock(block.id); }}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded transition-all"
                title="Hapus Blok"
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
