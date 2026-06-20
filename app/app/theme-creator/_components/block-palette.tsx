"use client";

import { Type, ImageIcon, Video, MousePointer, Timer, FileText, Minus, MoveVertical, LayoutGrid, CreditCard, MessageSquareHeart, MapPin } from "lucide-react";
import type { BlockType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useDraggable } from "@dnd-kit/core";

const BLOCK_GROUPS = [
  {
    title: "Dasar & Media",
    items: [
      { type: "text" as BlockType, label: "Teks", icon: Type },
      { type: "image" as BlockType, label: "Gambar", icon: ImageIcon },
      { type: "video" as BlockType, label: "Video", icon: Video },
      { type: "button" as BlockType, label: "Tombol", icon: MousePointer },
    ],
  },
  {
    title: "Tata Letak",
    items: [
      { type: "container" as BlockType, label: "Wadah", icon: LayoutGrid },
      { type: "divider" as BlockType, label: "Pembatas", icon: Minus },
      { type: "spacer" as BlockType, label: "Spasi", icon: MoveVertical },
    ],
  },
  {
    title: "Fitur Interaktif",
    items: [
      { type: "map" as BlockType, label: "Peta Lokasi", icon: MapPin },
      { type: "countdown" as BlockType, label: "Waktu", icon: Timer },
      { type: "form" as BlockType, label: "Formulir", icon: FileText },
      { type: "guestbook" as BlockType, label: "Buku Tamu", icon: MessageSquareHeart },
      { type: "bank-account" as BlockType, label: "Amplop", icon: CreditCard },
    ],
  },
];

function DraggableBlockItem({ type, label, icon: Icon, onAddBlock }: any) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { type, isPaletteItem: true, label, iconName: Icon.displayName || Icon.name },
  });

  return (
    <button
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={() => onAddBlock(type)}
      className={cn(
        "flex flex-col items-center gap-2 p-3 rounded-xl border bg-white transition-all text-neutral-600 cursor-grab active:cursor-grabbing",
        isDragging ? "opacity-50 border-blue-500 shadow-md scale-95" : "border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 hover:text-neutral-900 hover:shadow-sm"
      )}
    >
      <Icon size={20} strokeWidth={1.5} />
      <span className="text-[10px] font-medium leading-none text-center">{label}</span>
    </button>
  );
}

export default function BlockPalette({ onAddBlock }: { onAddBlock: (type: BlockType) => void }) {
  return (
    <div className="flex flex-col gap-6">
      {BLOCK_GROUPS.map((group, idx) => (
        <div key={idx}>
          <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-3 px-1">{group.title}</h3>
          <div className="grid grid-cols-2 gap-2">
            {group.items.map((item) => (
              <DraggableBlockItem key={item.type} {...item} onAddBlock={onAddBlock} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
